package probe

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"encoding/pem"
	"strings"
	"testing"
	"time"
)

func testDKIMPEM(t *testing.T) string {
	t.Helper()
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	b := pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(key)})
	return string(b)
}

func TestLoadAndSignDKIM(t *testing.T) {
	pemKey := testDKIMPEM(t)
	cfg, err := LoadDKIM("dmosk.net", "mailprobe", pemKey, "")
	if err != nil || !cfg.Enabled() {
		t.Fatalf("LoadDKIM: %+v %v", cfg, err)
	}
	if !strings.HasPrefix(cfg.DNSName(), "mailprobe._domainkey.dmosk.net") {
		t.Fatalf("dns name: %s", cfg.DNSName())
	}
	if !strings.Contains(cfg.DNSValue, "v=DKIM1; k=rsa; p=") {
		t.Fatalf("dns value: %s", cfg.DNSValue)
	}
	msg := BuildGTUBE("mailprobe@dmosk.net", "user@corp.example", "mailprobe.dmosk.net", time.Now())
	signed, err := SignDKIM(msg, cfg)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(signed), "DKIM-Signature:") {
		t.Fatalf("missing DKIM-Signature: %s", signed[:min(200, len(signed))])
	}
	if !strings.Contains(string(signed), "d=dmosk.net") || !strings.Contains(string(signed), "s=mailprobe") {
		t.Fatalf("signature fields missing: %s", signed[:min(400, len(signed))])
	}
}

func TestLoadDKIMDisabledWithoutKey(t *testing.T) {
	cfg, err := LoadDKIM("dmosk.net", "mailprobe", "", "")
	if err != nil || cfg != nil {
		t.Fatalf("want nil cfg, got %+v %v", cfg, err)
	}
}

func TestDomainFromEmail(t *testing.T) {
	if got := DomainFromEmail("mailprobe@dmosk.net"); got != "dmosk.net" {
		t.Fatalf("got %q", got)
	}
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
