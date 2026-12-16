package probe

import (
	"bytes"
	"context"
	"crypto/rand"
	"crypto/tls"
	"encoding/hex"
	"errors"
	"fmt"
	"net"
	"net/textproto"
	"strconv"
	"strings"
	"time"

	"mailprobe/internal/freemail"
	"mailprobe/internal/ssrf"
)

const (
	KindGTUBE       = "gtube"
	KindEICAR       = "eicar"
	KindEICARZip    = "eicar_zip"
	KindEICARZipPwd = "eicar_zip_pwd"

	StatusAccepted = "accepted"
	StatusRejected = "rejected"
	StatusBlocked  = "blocked"

	GTUBE = "XJS*C4JDBQADN1.NSBN3*2IDNEN*GTUBE-STANDARD-ANTI-UBE-TEST-EMAIL*C.34X"
	EICAR = `X5O!P%@AP[4\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*`

	dialTimeout    = 15 * time.Second
	sessionTimeout = 45 * time.Second
	maxMsgLen      = 300
	maxLogLines    = 80
	maxLogText     = 300
)

type Error struct {
	Code   string
	Detail string
}

func (e *Error) Error() string { return e.Code + ": " + e.Detail }

type SMTPLine struct {
	Dir  string `json:"dir"`
	Text string `json:"text"`
	Ms   int64  `json:"ms"`
	Code int    `json:"code,omitempty"`
}

type MXInfo struct {
	Host string `json:"host"`
	Pref uint16 `json:"pref"`
}

type TLSCertInfo struct {
	Subject    string `json:"subject"`
	NotAfter   string `json:"not_after"`
	HostnameOK bool   `json:"hostname_ok"`
	Expired    bool   `json:"expired"`
}

type Result struct {
	Status      string       `json:"status"`
	Kind        string       `json:"kind"`
	Email       string       `json:"email"`
	Domain      string       `json:"domain"`
	MX          string       `json:"mx"`
	MXIP        string       `json:"mx_ip"`
	SMTPCode    int          `json:"smtp_code"`
	SMTPMessage string       `json:"smtp_message"`
	Detail      string       `json:"detail"`
	Error       string       `json:"error"`
	MailFrom    string       `json:"mail_from,omitempty"`
	Helo        string       `json:"helo,omitempty"`
	EgressIP    string       `json:"egress_ip,omitempty"`
	StartTLS    bool         `json:"starttls"`
	TLSVersion  string       `json:"tls_version,omitempty"`
	TLSCert     *TLSCertInfo `json:"tls_cert,omitempty"`
	DKIMSigned  bool         `json:"dkim_signed,omitempty"`
	DurationMs  int64        `json:"duration_ms,omitempty"`
	SMTPLog     []SMTPLine   `json:"smtp_log,omitempty"`
	MXList      []MXInfo     `json:"mx_list,omitempty"`
}

type Prober struct {
	Resolver      Resolver
	From          string
	Helo          string
	Port          string
	AllowLoopback bool
	DKIM          *DKIMConfig
}

func New(from, helo string, allowLoopback bool) *Prober {
	return &Prober{
		Resolver:      NewDNSResolver(),
		From:          from,
		Helo:          helo,
		Port:          "25",
		AllowLoopback: allowLoopback,
	}
}

func ValidKind(kind string) bool {
	return kind == KindGTUBE || IsEICARKind(kind)
}

func tlsVersionName(v uint16) string {
	switch v {
	case tls.VersionTLS13:
		return "TLS 1.3"
	case tls.VersionTLS12:
		return "TLS 1.2"
	case tls.VersionTLS11:
		return "TLS 1.1"
	case tls.VersionTLS10:
		return "TLS 1.0"
	default:
		return fmt.Sprintf("0x%04x", v)
	}
}

func fillTLS(res *Result, state tls.ConnectionState, serverName string) {
	res.TLSVersion = tlsVersionName(state.Version)
	if len(state.PeerCertificates) == 0 {
		return
	}
	cert := state.PeerCertificates[0]
	subject := cert.Subject.CommonName
	if subject == "" && len(cert.DNSNames) > 0 {
		subject = cert.DNSNames[0]
	}
	res.TLSCert = &TLSCertInfo{
		Subject:    subject,
		NotAfter:   cert.NotAfter.UTC().Format(time.RFC3339),
		HostnameOK: cert.VerifyHostname(serverName) == nil,
		Expired:    time.Now().After(cert.NotAfter),
	}
}

func ParseEmail(raw string) (addr, domain string, err error) {
	s := strings.TrimSpace(raw)
	if s == "" || len(s) > 254 || strings.ContainsAny(s, " \t\r\n<>(),;:\\\"[]") {
		return "", "", errors.New("invalid email")
	}
	if strings.Count(s, "@") != 1 {
		return "", "", errors.New("invalid email")
	}
	at := strings.IndexByte(s, '@')
	local, dom := s[:at], strings.ToLower(s[at+1:])
	if local == "" || len(local) > 64 || strings.HasPrefix(local, ".") || strings.HasSuffix(local, ".") || strings.Contains(local, "..") {
		return "", "", errors.New("invalid email")
	}
	for _, r := range local {
		if r > 126 || r < 33 {
			return "", "", errors.New("invalid email")
		}
	}
	if len(dom) > 253 || !strings.Contains(dom, ".") {
		return "", "", errors.New("invalid email")
	}
	labels := strings.Split(dom, ".")
	for _, l := range labels {
		if l == "" || len(l) > 63 || l[0] == '-' || l[len(l)-1] == '-' {
			return "", "", errors.New("invalid email")
		}
		for _, r := range l {
			if !(r >= 'a' && r <= 'z' || r >= '0' && r <= '9' || r == '-') {
				return "", "", errors.New("invalid email")
			}
		}
	}
	if last := labels[len(labels)-1]; len(last) < 2 || strings.Trim(last, "0123456789") == "" {
		return "", "", errors.New("invalid email")
	}
	return local + "@" + dom, dom, nil
}

func messageID(helo string) string {
	b := make([]byte, 12)
	_, _ = rand.Read(b)
	return "<" + hex.EncodeToString(b) + "@" + helo + ">"
}

func header(from, to, subject, helo, contentType string, now time.Time) string {
	var b strings.Builder
	b.WriteString("From: <" + from + ">\r\n")
	b.WriteString("To: <" + to + ">\r\n")
	b.WriteString("Subject: " + subject + "\r\n")
	b.WriteString("Date: " + now.UTC().Format(time.RFC1123Z) + "\r\n")
	b.WriteString("Message-ID: " + messageID(helo) + "\r\n")
	b.WriteString("MIME-Version: 1.0\r\n")
	b.WriteString("Content-Type: " + contentType + "\r\n")
	return b.String()
}

func BuildGTUBE(from, to, helo string, now time.Time) []byte {
	var b bytes.Buffer
	b.WriteString(header(from, to, "[mailprobe] GTUBE antispam self-test", helo, "text/plain; charset=utf-8", now))
	b.WriteString("Content-Transfer-Encoding: 7bit\r\n\r\n")
	b.WriteString("This is a harmless mailprobe self-test of your mail gateway antispam filter.\r\n")
	b.WriteString("The line below is the standard GTUBE test string.\r\n\r\n")
	b.WriteString(GTUBE + "\r\n")
	return b.Bytes()
}

func wrap76(s string) string {
	var b strings.Builder
	for len(s) > 76 {
		b.WriteString(s[:76] + "\r\n")
		s = s[76:]
	}
	b.WriteString(s + "\r\n")
	return b.String()
}

func (p *Prober) Build(kind, to string, now time.Time) []byte {
	switch kind {
	case KindEICAR:
		return BuildEICAR(p.From, to, p.Helo, now)
	case KindEICARZip:
		return BuildEICARZip(p.From, to, p.Helo, now)
	case KindEICARZipPwd:
		return BuildEICARZipPwd(p.From, to, p.Helo, now)
	default:
		return BuildGTUBE(p.From, to, p.Helo, now)
	}
}

func (p *Prober) blocked(ip net.IP) bool {
	if p.AllowLoopback && ip.IsLoopback() {
		return false
	}
	return ssrf.IsBlockedIP(ip)
}

func (p *Prober) Run(ctx context.Context, email, kind string) (*Result, error) {
	addr, domain, err := ParseEmail(email)
	if err != nil {
		return nil, &Error{Code: "invalid_email", Detail: "Некорректный адрес электронной почты."}
	}
	res := &Result{Kind: kind, Email: addr, Domain: domain}

	if freemail.IsDomain(domain) {
		res.Status = StatusBlocked
		res.Error = "freemail_domain"
		res.Detail = "Домен " + domain + " принадлежит публичному почтовому сервису. Проверка доступна только для корпоративной почты."
		return res, nil
	}

	mxs, err := p.mxHosts(ctx, domain)
	if err != nil {
		return nil, err
	}

	res.MXList = make([]MXInfo, 0, len(mxs))
	for _, m := range mxs {
		res.MXList = append(res.MXList, MXInfo{Host: m.Host, Pref: m.Pref})
	}

	for _, m := range mxs {
		if freemail.IsMX(m.Host) {
			res.Status = StatusBlocked
			res.MX = m.Host
			res.Error = "freemail_mx"
			res.Detail = "MX-сервер " + m.Host + " принадлежит публичному почтовому провайдеру. Проверка доступна только для корпоративных почтовых шлюзов."
			return res, nil
		}
	}

	host, ip, err := p.pickTarget(ctx, mxs)
	if err != nil {
		return nil, err
	}
	res.MX = host
	res.MXIP = ip.String()

	msg := p.Build(kind, addr, time.Now())
	if p.DKIM.Enabled() {
		signed, err := SignDKIM(msg, p.DKIM)
		if err != nil {
			return nil, &Error{Code: "dkim_sign_failed", Detail: "Не удалось подписать письмо DKIM."}
		}
		msg = signed
		res.DKIMSigned = true
	}
	p.deliver(ctx, res, host, ip, addr, msg)
	return res, nil
}

func (p *Prober) mxHosts(ctx context.Context, domain string) ([]MX, error) {
	raw, err := p.Resolver.LookupMX(ctx, domain)
	if err != nil {
		return nil, &Error{Code: "mx_unresolvable", Detail: "Не удалось получить MX-записи домена."}
	}
	if len(raw) > 0 {
		mxs := sortMX(raw)
		if len(mxs) == 0 {
			return nil, &Error{Code: "no_mx", Detail: "Домен не принимает почту (Null MX)."}
		}
		return mxs, nil
	}
	ips, err := p.Resolver.LookupIP(ctx, domain)
	if err != nil {
		return nil, &Error{Code: "mx_unresolvable", Detail: "Не удалось получить MX-записи домена."}
	}
	if len(ips) == 0 {
		return nil, &Error{Code: "no_mx", Detail: "У домена нет MX-записей и адресных A/AAAA-записей."}
	}
	return []MX{{Host: domain}}, nil
}

func (p *Prober) pickTarget(ctx context.Context, mxs []MX) (string, net.IP, error) {
	resolved := false
	for _, m := range mxs {
		ips, err := p.Resolver.LookupIP(ctx, m.Host)
		if err != nil || len(ips) == 0 {
			continue
		}
		resolved = true
		var good []net.IP
		for _, ip := range ips {
			if !p.blocked(ip) {
				good = append(good, ip)
			}
		}
		if len(good) == 0 {
			continue
		}
		for _, ip := range good {
			if ip.To4() != nil {
				return m.Host, ip, nil
			}
		}
		return m.Host, good[0], nil
	}
	if resolved {
		return "", nil, &Error{Code: "mx_blocked_ssrf", Detail: "MX-серверы домена указывают на недопустимые адреса."}
	}
	return "", nil, &Error{Code: "mx_unresolvable", Detail: "Не удалось определить IP-адрес MX-сервера."}
}

func shorten(s string) string {
	s = strings.Join(strings.Fields(s), " ")
	if len(s) > maxMsgLen {
		s = s[:maxMsgLen]
	}
	return s
}

func clipRunes(s string, n int) string {
	if len(s) <= n {
		return s
	}
	r := []rune(s)
	for len(string(r)) > n {
		r = r[:len(r)-1]
	}
	return string(r)
}

func hasSTARTTLS(msg string) bool {
	lines := strings.Split(msg, "\n")
	for _, l := range lines[1:] {
		if f := strings.Fields(l); len(f) > 0 && strings.EqualFold(f[0], "STARTTLS") {
			return true
		}
	}
	return false
}

func (p *Prober) deliver(ctx context.Context, res *Result, mxHost string, ip net.IP, rcpt string, msg []byte) {
	start := time.Now()
	res.MailFrom = p.From
	res.Helo = p.Helo
	defer func() { res.DurationMs = time.Since(start).Milliseconds() }()

	logLine := func(dir, text string, code int) {
		if len(res.SMTPLog) >= maxLogLines {
			return
		}
		res.SMTPLog = append(res.SMTPLog, SMTPLine{
			Dir:  dir,
			Text: clipRunes(text, maxLogText),
			Ms:   time.Since(start).Milliseconds(),
			Code: code,
		})
	}

	stage := "подключение"
	fail := func(err error) {
		var te *textproto.Error
		if errors.As(err, &te) {
			res.Status = StatusRejected
			res.SMTPCode = te.Code
			res.SMTPMessage = shorten(te.Msg)
			res.Detail = fmt.Sprintf("Сервер отклонил письмо на этапе: %s.", stage)
			return
		}
		res.Status = StatusRejected
		res.Error = "send_failed"
		res.Detail = fmt.Sprintf("Не удалось выполнить SMTP-сессию на этапе: %s.", stage)
	}

	d := net.Dialer{Timeout: dialTimeout}
	conn, err := d.DialContext(ctx, "tcp", net.JoinHostPort(ip.String(), p.Port))
	if err != nil {
		fail(err)
		return
	}
	if host, _, err := net.SplitHostPort(conn.LocalAddr().String()); err == nil {
		res.EgressIP = host
	}
	deadline := time.Now().Add(sessionTimeout)
	if cd, ok := ctx.Deadline(); ok && cd.Before(deadline) {
		deadline = cd
	}
	_ = conn.SetDeadline(deadline)
	tp := textproto.NewConn(conn)
	defer func() { tp.Close() }()

	expect := func(class int) (string, int, error) {
		var parts []string
		code := 0
		for {
			line, err := tp.ReadLine()
			if err != nil {
				return "", 0, err
			}
			if len(line) < 3 {
				return "", 0, textproto.ProtocolError("malformed SMTP response")
			}
			c, err := strconv.Atoi(line[:3])
			if err != nil || (len(line) > 3 && line[3] != ' ' && line[3] != '-') {
				return "", 0, textproto.ProtocolError("malformed SMTP response")
			}
			text := ""
			if len(line) > 4 {
				text = line[4:]
			}
			logLine("S", text, c)
			parts = append(parts, text)
			code = c
			if len(line) > 3 && line[3] == '-' {
				continue
			}
			break
		}
		m := strings.Join(parts, "\n")
		if code/100 != class {
			return "", code, &textproto.Error{Code: code, Msg: m}
		}
		return m, code, nil
	}
	cmd := func(class int, format string, args ...any) (string, int, error) {
		line := fmt.Sprintf(format, args...)
		logLine("C", line, 0)
		if err := tp.PrintfLine("%s", line); err != nil {
			return "", 0, err
		}
		return expect(class)
	}

	stage = "приветствие сервера"
	if _, _, err := expect(2); err != nil {
		fail(err)
		return
	}
	stage = "EHLO"
	caps, _, err := cmd(2, "EHLO %s", p.Helo)
	if err != nil {
		fail(err)
		return
	}
	if hasSTARTTLS(caps) {
		stage = "STARTTLS"
		_, _, err := cmd(2, "STARTTLS")
		var te *textproto.Error
		switch {
		case err == nil:
			tlsConn := tls.Client(conn, &tls.Config{InsecureSkipVerify: true, ServerName: mxHost})
			if err := tlsConn.HandshakeContext(ctx); err != nil {
				fail(err)
				return
			}
			tp = textproto.NewConn(tlsConn)
			res.StartTLS = true
			fillTLS(res, tlsConn.ConnectionState(), mxHost)
			stage = "EHLO после STARTTLS"
			if _, _, err := cmd(2, "EHLO %s", p.Helo); err != nil {
				fail(err)
				return
			}
		case errors.As(err, &te):
		default:
			fail(err)
			return
		}
	}
	stage = "MAIL FROM"
	if _, _, err := cmd(2, "MAIL FROM:<%s>", p.From); err != nil {
		fail(err)
		return
	}
	stage = "RCPT TO"
	if _, _, err := cmd(2, "RCPT TO:<%s>", rcpt); err != nil {
		fail(err)
		return
	}
	stage = "DATA"
	if _, _, err := cmd(3, "DATA"); err != nil {
		fail(err)
		return
	}
	stage = "передача письма"
	logLine("C", fmt.Sprintf("<message body, %d bytes>", len(msg)), 0)
	w := tp.DotWriter()
	if _, err := w.Write(msg); err != nil {
		fail(err)
		return
	}
	if err := w.Close(); err != nil {
		fail(err)
		return
	}
	logLine("C", ".", 0)
	m, code, err := expect(2)
	if err != nil {
		fail(err)
		return
	}
	res.Status = StatusAccepted
	res.SMTPCode = code
	res.SMTPMessage = shorten(m)
	res.Detail = "Письмо принято почтовым шлюзом без отклонения."
	_ = conn.SetDeadline(time.Now().Add(3 * time.Second))
	_, _, _ = cmd(2, "QUIT")
}
