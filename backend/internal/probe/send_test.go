package probe

import (
	"bufio"
	"context"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"crypto/x509/pkix"
	"encoding/base64"
	"errors"
	"math/big"
	"net"
	"strings"
	"testing"
	"time"
)

func TestParseEmail(t *testing.T) {
	ok := map[string]string{
		"user@corp.example":      "user@corp.example",
		" User@Corp.Example ":    "User@corp.example",
		"a.b+tag@sub.corp.co.uk": "a.b+tag@sub.corp.co.uk",
	}
	for in, want := range ok {
		got, _, err := ParseEmail(in)
		if err != nil || got != want {
			t.Errorf("ParseEmail(%q) = %q, %v; want %q", in, got, err, want)
		}
	}
	bad := []string{
		"", "user", "user@", "@corp.example", "user@corp", "a@b@corp.example",
		"us er@corp.example", "user@corp..example", "user@-corp.example",
		".user@corp.example", "user..x@corp.example", "user@1.2.3.4", "user@corp.example.",
		"<user@corp.example>",
	}
	for _, in := range bad {
		if _, _, err := ParseEmail(in); err == nil {
			t.Errorf("ParseEmail(%q) should fail", in)
		}
	}
}

func TestBuildGTUBE(t *testing.T) {
	msg := string(BuildGTUBE("from@x.example", "to@corp.example", "helo.example", time.Now()))
	for _, s := range []string{
		"Subject: [mailprobe] GTUBE antispam self-test\r\n",
		"To: <to@corp.example>\r\n",
		"Content-Type: text/plain",
		"\r\n" + GTUBE + "\r\n",
	} {
		if !strings.Contains(msg, s) {
			t.Errorf("message lacks %q", s)
		}
	}
}

func TestBuildEICAR(t *testing.T) {
	msg := string(BuildEICAR("from@x.example", "to@corp.example", "helo.example", time.Now()))
	for _, s := range []string{
		"Subject: [mailprobe] EICAR antivirus self-test\r\n",
		"multipart/mixed",
		`filename="eicar.com"`,
		"Content-Transfer-Encoding: base64",
	} {
		if !strings.Contains(msg, s) {
			t.Errorf("message lacks %q", s)
		}
	}
	i := strings.Index(msg, "filename=\"eicar.com\"\r\n\r\n")
	rest := msg[i+len("filename=\"eicar.com\"\r\n\r\n"):]
	rest = rest[:strings.Index(rest, "\r\n--")]
	raw, err := base64.StdEncoding.DecodeString(strings.ReplaceAll(rest, "\r\n", ""))
	if err != nil || string(raw) != EICAR {
		t.Fatalf("attachment = %q, %v", raw, err)
	}
}

func TestBuildEICARZip(t *testing.T) {
	msg := string(BuildEICARZip("from@x.example", "to@corp.example", "helo.example", time.Now()))
	if !strings.Contains(msg, `filename="eicar.zip"`) {
		t.Fatal("missing zip filename")
	}
	i := strings.Index(msg, "filename=\"eicar.zip\"\r\n\r\n")
	rest := msg[i+len("filename=\"eicar.zip\"\r\n\r\n"):]
	rest = rest[:strings.Index(rest, "\r\n--")]
	raw, err := base64.StdEncoding.DecodeString(strings.ReplaceAll(rest, "\r\n", ""))
	if err != nil || len(raw) < 4 || string(raw[:2]) != "PK" {
		t.Fatalf("zip payload = %q, %v", raw, err)
	}
}

func TestBuildEICARZipPwd(t *testing.T) {
	msg := string(BuildEICARZipPwd("from@x.example", "to@corp.example", "helo.example", time.Now()))
	if !strings.Contains(msg, "password: "+ZipPassword) {
		t.Fatal("body should mention zip password")
	}
	i := strings.Index(msg, "filename=\"eicar.zip\"\r\n\r\n")
	rest := msg[i+len("filename=\"eicar.zip\"\r\n\r\n"):]
	rest = rest[:strings.Index(rest, "\r\n--")]
	raw, err := base64.StdEncoding.DecodeString(strings.ReplaceAll(rest, "\r\n", ""))
	if err != nil || len(raw) < 4 || string(raw[:2]) != "PK" {
		t.Fatalf("encrypted zip payload = %q, %v", raw, err)
	}
}

func TestValidKind(t *testing.T) {
	for _, k := range []string{KindGTUBE, KindEICAR, KindEICARZip, KindEICARZipPwd} {
		if !ValidKind(k) {
			t.Fatalf("ValidKind(%q) = false", k)
		}
	}
	if ValidKind("spam") {
		t.Fatal("spam must be invalid")
	}
}

type fakeResolver struct {
	mx  []MX
	ips map[string][]net.IP
	err error
}

func (f *fakeResolver) LookupMX(ctx context.Context, d string) ([]MX, error) { return f.mx, f.err }
func (f *fakeResolver) LookupIP(ctx context.Context, h string) ([]net.IP, error) {
	return f.ips[h], nil
}

func fakeSMTP(t *testing.T, rcptReply string) (string, chan string) {
	t.Helper()
	return fakeSMTPTLS(t, rcptReply, nil)
}

func testTLSConfig(t *testing.T) *tls.Config {
	t.Helper()
	key, err := ecdsa.GenerateKey(elliptic.P256(), rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	tmpl := &x509.Certificate{
		SerialNumber: big.NewInt(1),
		Subject:      pkix.Name{CommonName: "mx.corp.example"},
		NotBefore:    time.Now().Add(-time.Hour),
		NotAfter:     time.Now().Add(time.Hour),
	}
	der, err := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	if err != nil {
		t.Fatal(err)
	}
	return &tls.Config{Certificates: []tls.Certificate{{Certificate: [][]byte{der}, PrivateKey: key}}}
}

func fakeSMTPTLS(t *testing.T, rcptReply string, tlsCfg *tls.Config) (string, chan string) {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { ln.Close() })
	got := make(chan string, 1)
	go func() {
		c, err := ln.Accept()
		if err != nil {
			return
		}
		defer c.Close()
		r := bufio.NewReader(c)
		w := func(s string) { c.Write([]byte(s + "\r\n")) }
		upgraded := false
		w("220 fake ESMTP")
		var data strings.Builder
		for {
			line, err := r.ReadString('\n')
			if err != nil {
				return
			}
			u := strings.ToUpper(strings.TrimSpace(line))
			switch {
			case strings.HasPrefix(u, "EHLO"):
				if tlsCfg != nil && !upgraded {
					w("250-fake\r\n250-STARTTLS\r\n250 8BITMIME")
				} else {
					w("250-fake\r\n250 8BITMIME")
				}
			case u == "STARTTLS":
				w("220 go ahead")
				c = tls.Server(c, tlsCfg)
				r = bufio.NewReader(c)
				upgraded = true
			case strings.HasPrefix(u, "MAIL"):
				w("250 ok")
			case strings.HasPrefix(u, "RCPT"):
				w(rcptReply)
				if !strings.HasPrefix(rcptReply, "250") {
					return
				}
			case u == "DATA":
				w("354 go")
				for {
					l, err := r.ReadString('\n')
					if err != nil {
						return
					}
					if l == ".\r\n" {
						break
					}
					data.WriteString(l)
				}
				got <- data.String()
				w("250 2.0.0 queued as ABC")
			case u == "QUIT":
				w("221 bye")
				return
			}
		}
	}()
	_, port, _ := net.SplitHostPort(ln.Addr().String())
	return port, got
}

func newTestProber(port string) *Prober {
	return &Prober{
		Resolver: &fakeResolver{
			mx:  []MX{{Host: "mx.corp.example", Pref: 10}},
			ips: map[string][]net.IP{"mx.corp.example": {net.ParseIP("127.0.0.1")}},
		},
		From:          "probe@x.example",
		Helo:          "helo.x.example",
		Port:          port,
		AllowLoopback: true,
	}
}

func TestRunAccepted(t *testing.T) {
	port, got := fakeSMTP(t, "250 ok")
	res, err := newTestProber(port).Run(context.Background(), "user@corp.example", KindGTUBE)
	if err != nil {
		t.Fatal(err)
	}
	if res.Status != StatusAccepted || res.SMTPCode != 250 || res.MX != "mx.corp.example" || res.MXIP != "127.0.0.1" {
		t.Fatalf("unexpected result %+v", res)
	}
	select {
	case d := <-got:
		if !strings.Contains(d, GTUBE) {
			t.Errorf("data lacks GTUBE: %q", d)
		}
	case <-time.After(time.Second):
		t.Fatal("no data received")
	}
	if res.StartTLS {
		t.Error("starttls must be false without server support")
	}
	if res.MailFrom != "probe@x.example" || res.Helo != "helo.x.example" || res.EgressIP != "127.0.0.1" {
		t.Errorf("session fields: %+v", res)
	}
	if len(res.MXList) != 1 || res.MXList[0].Host != "mx.corp.example" || res.MXList[0].Pref != 10 {
		t.Errorf("mx list: %+v", res.MXList)
	}
	assertLog(t, res)
}

func assertLog(t *testing.T, res *Result) {
	t.Helper()
	var c, s, ehlo bool
	for _, l := range res.SMTPLog {
		switch l.Dir {
		case "C":
			c = true
			if strings.HasPrefix(l.Text, "EHLO ") {
				ehlo = true
			}
		case "S":
			s = true
		default:
			t.Errorf("bad dir %q", l.Dir)
		}
	}
	if !c || !s || !ehlo {
		t.Errorf("smtp log incomplete: %+v", res.SMTPLog)
	}
	if len(res.SMTPLog) > maxLogLines {
		t.Errorf("log too long: %d", len(res.SMTPLog))
	}
}

func TestRunStartTLS(t *testing.T) {
	port, got := fakeSMTPTLS(t, "250 ok", testTLSConfig(t))
	res, err := newTestProber(port).Run(context.Background(), "user@corp.example", KindGTUBE)
	if err != nil {
		t.Fatal(err)
	}
	if res.Status != StatusAccepted || !res.StartTLS {
		t.Fatalf("unexpected result %+v", res)
	}
	if res.TLSVersion == "" || res.TLSCert == nil || res.TLSCert.Subject == "" {
		t.Fatalf("missing TLS details: version=%q cert=%+v", res.TLSVersion, res.TLSCert)
	}
	assertLog(t, res)
	var ehlos, starttls int
	for _, l := range res.SMTPLog {
		if l.Dir == "C" && strings.HasPrefix(l.Text, "EHLO ") {
			ehlos++
		}
		if l.Dir == "C" && l.Text == "STARTTLS" {
			starttls++
		}
	}
	if ehlos != 2 || starttls != 1 {
		t.Errorf("ehlo=%d starttls=%d log=%+v", ehlos, starttls, res.SMTPLog)
	}
	select {
	case d := <-got:
		if !strings.Contains(d, GTUBE) {
			t.Errorf("data lacks GTUBE: %q", d)
		}
	case <-time.After(time.Second):
		t.Fatal("no data received")
	}
}

func TestRunRejected(t *testing.T) {
	port, _ := fakeSMTP(t, "550 5.1.1 no such user")
	res, err := newTestProber(port).Run(context.Background(), "user@corp.example", KindEICAR)
	if err != nil {
		t.Fatal(err)
	}
	if res.Status != StatusRejected || res.SMTPCode != 550 || res.Error != "" {
		t.Fatalf("unexpected result %+v", res)
	}
	assertLog(t, res)
}

func TestRunSendFailed(t *testing.T) {
	ln, _ := net.Listen("tcp", "127.0.0.1:0")
	_, port, _ := net.SplitHostPort(ln.Addr().String())
	ln.Close()
	res, err := newTestProber(port).Run(context.Background(), "user@corp.example", KindGTUBE)
	if err != nil {
		t.Fatal(err)
	}
	if res.Status != StatusRejected || res.Error != "send_failed" {
		t.Fatalf("unexpected result %+v", res)
	}
}

func TestRunBlockedAndErrors(t *testing.T) {
	p := newTestProber("25")

	res, err := p.Run(context.Background(), "x@gmail.com", KindGTUBE)
	if err != nil || res.Status != StatusBlocked || res.Error != "freemail_domain" {
		t.Fatalf("freemail domain: %+v %v", res, err)
	}

	p.Resolver = &fakeResolver{mx: []MX{{Host: "aspmx.l.google.com", Pref: 1}}}
	res, err = p.Run(context.Background(), "x@corp.example", KindGTUBE)
	if err != nil || res.Status != StatusBlocked || res.Error != "freemail_mx" {
		t.Fatalf("freemail mx: %+v %v", res, err)
	}

	p.AllowLoopback = false
	p.Resolver = &fakeResolver{
		mx:  []MX{{Host: "mx.corp.example", Pref: 1}},
		ips: map[string][]net.IP{"mx.corp.example": {net.ParseIP("10.0.0.1")}},
	}
	_, err = p.Run(context.Background(), "x@corp.example", KindGTUBE)
	assertCode(t, err, "mx_blocked_ssrf")

	p.Resolver = &fakeResolver{}
	_, err = p.Run(context.Background(), "x@corp.example", KindGTUBE)
	assertCode(t, err, "no_mx")

	p.Resolver = &fakeResolver{err: errors.New("boom")}
	_, err = p.Run(context.Background(), "x@corp.example", KindGTUBE)
	assertCode(t, err, "mx_unresolvable")

	_, err = p.Run(context.Background(), "bad", KindGTUBE)
	assertCode(t, err, "invalid_email")
}

func assertCode(t *testing.T, err error, code string) {
	t.Helper()
	var pe *Error
	if !errors.As(err, &pe) || pe.Code != code {
		t.Fatalf("want error %s, got %v", code, err)
	}
}
