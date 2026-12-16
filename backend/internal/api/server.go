package api

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"

	"mailprobe/internal/probe"
	"mailprobe/internal/rate"
)

const (
	maxBodyBytes = 4 << 10

	burstWindow = 10 * time.Second
	hourlyLimit = 10
)

type Server struct {
	Prober   *probe.Prober
	Limiter  *rate.Limiter
	EgressIP string
}

func New(p *probe.Prober, egressIP string) *Server {
	return &Server{Prober: p, Limiter: rate.New(), EgressIP: egressIP}
}

func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", s.handleHealth)
	mux.HandleFunc("GET /api/v1/meta", s.handleMeta)
	mux.HandleFunc("POST /api/v1/probe", s.handleProbe)
	return withNoStore(mux)
}

func withNoStore(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		next.ServeHTTP(w, r)
	})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, code, detail string, retryAfter time.Duration) {
	payload := map[string]any{"error": code}
	if detail != "" {
		payload["detail"] = detail
	}
	if retryAfter > 0 {
		sec := int(retryAfter.Round(time.Second).Seconds())
		if sec < 1 {
			sec = 1
		}
		w.Header().Set("Retry-After", strconv.Itoa(sec))
		payload["retry_after"] = sec
	}
	writeJSON(w, status, payload)
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		parts := strings.Split(xff, ",")
		return strings.TrimSpace(parts[0])
	}
	if xri := r.Header.Get("X-Real-IP"); xri != "" {
		return strings.TrimSpace(xri)
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (s *Server) handleMeta(w http.ResponseWriter, r *http.Request) {
	meta := map[string]any{
		"mail_from": s.Prober.From,
		"helo":      s.Prober.Helo,
		"egress_ip": s.EgressIP,
		"rate": map[string]any{
			"burst_seconds": int(burstWindow / time.Second),
			"hourly":        hourlyLimit,
			"per_kind":      true,
		},
		"markers": map[string]string{
			"gtube": "https://spamassassin.apache.org/gtube/",
			"eicar": "https://www.eicar.org/download-anti-malware-testfile/",
		},
		"eicar_kinds": []string{
			probe.KindEICAR,
			probe.KindEICARZip,
			probe.KindEICARZipPwd,
		},
		"eicar_zip_password": probe.ZipPassword,
		"notes": map[string]string{
			"scope": "smtp_only",
			"auth":  "Publish SPF for EGRESS_IP and the DKIM TXT from meta when signing is enabled",
		},
	}
	if s.Prober.DKIM.Enabled() {
		meta["dkim"] = map[string]any{
			"enabled":   true,
			"domain":    s.Prober.DKIM.Domain,
			"selector":  s.Prober.DKIM.Selector,
			"dns_name":  s.Prober.DKIM.DNSName(),
			"dns_value": s.Prober.DKIM.DNSValue,
		}
	} else {
		meta["dkim"] = map[string]any{"enabled": false}
	}
	writeJSON(w, http.StatusOK, meta)
}

type probeBody struct {
	Email string `json:"email"`
	Kind  string `json:"kind"`
}

func (s *Server) handleProbe(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(io.LimitReader(r.Body, maxBodyBytes+1))
	if err != nil || len(body) > maxBodyBytes {
		writeErr(w, http.StatusBadRequest, "invalid_body", "", 0)
		return
	}
	var req probeBody
	if err := json.Unmarshal(body, &req); err != nil || !probe.ValidKind(req.Kind) {
		writeErr(w, http.StatusBadRequest, "invalid_body", "", 0)
		return
	}
	if _, _, err := probe.ParseEmail(req.Email); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_email", "Некорректный адрес электронной почты.", 0)
		return
	}

	key := "probe:" + clientIP(r) + ":" + req.Kind
	if ok, retry := s.Limiter.Allow(key+":burst", 1, burstWindow); !ok {
		writeErr(w, http.StatusTooManyRequests, "rate_limited", "", retry)
		return
	}
	if ok, retry := s.Limiter.Allow(key+":hour", hourlyLimit, time.Hour); !ok {
		writeErr(w, http.StatusTooManyRequests, "rate_limited", "", retry)
		return
	}

	ctx, cancel := context.WithTimeout(r.Context(), 50*time.Second)
	defer cancel()
	res, err := s.Prober.Run(ctx, req.Email, req.Kind)
	if err != nil {
		writeProbeErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, res)
}

func writeProbeErr(w http.ResponseWriter, err error) {
	var pe *probe.Error
	if errors.As(err, &pe) {
		status := http.StatusUnprocessableEntity
		switch pe.Code {
		case "invalid_email":
			status = http.StatusBadRequest
		case "mx_blocked_ssrf":
			status = http.StatusForbidden
		case "send_failed":
			status = http.StatusBadGateway
		case "dkim_sign_failed":
			status = http.StatusInternalServerError
		}
		writeErr(w, status, pe.Code, pe.Detail, 0)
		return
	}
	writeErr(w, http.StatusInternalServerError, "internal", "", 0)
}
