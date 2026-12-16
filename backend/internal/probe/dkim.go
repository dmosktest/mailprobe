package probe

import (
	"bytes"
	"crypto"
	"crypto/rsa"
	"crypto/x509"
	"encoding/base64"
	"encoding/pem"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/emersion/go-msgauth/dkim"
)

type DKIMConfig struct {
	Domain   string
	Selector string
	Signer   crypto.Signer
	DNSValue string
}

func (c *DKIMConfig) Enabled() bool {
	return c != nil && c.Signer != nil && c.Domain != "" && c.Selector != ""
}

func (c *DKIMConfig) DNSName() string {
	if c == nil {
		return ""
	}
	return c.Selector + "._domainkey." + c.Domain
}

func LoadDKIM(domain, selector, keyPEM, keyFile string) (*DKIMConfig, error) {
	domain = strings.TrimSpace(strings.ToLower(domain))
	selector = strings.TrimSpace(strings.ToLower(selector))
	if selector == "" {
		selector = "mailprobe"
	}
	raw := strings.TrimSpace(keyPEM)
	if raw == "" && strings.TrimSpace(keyFile) != "" {
		b, err := os.ReadFile(keyFile)
		if err != nil {
			return nil, fmt.Errorf("read DKIM key: %w", err)
		}
		raw = string(b)
	}
	if raw == "" {
		return nil, nil
	}
	if domain == "" {
		return nil, errors.New("DKIM_DOMAIN is required when a private key is set")
	}
	raw = strings.ReplaceAll(raw, `\n`, "\n")
	key, err := parseRSAPrivateKey([]byte(raw))
	if err != nil {
		return nil, err
	}
	dns, err := dkimDNSRecord(&key.PublicKey)
	if err != nil {
		return nil, err
	}
	return &DKIMConfig{
		Domain:   domain,
		Selector: selector,
		Signer:   key,
		DNSValue: dns,
	}, nil
}

func DomainFromEmail(addr string) string {
	at := strings.LastIndexByte(addr, '@')
	if at < 0 || at+1 >= len(addr) {
		return ""
	}
	return strings.ToLower(addr[at+1:])
}

func parseRSAPrivateKey(pemBytes []byte) (*rsa.PrivateKey, error) {
	block, _ := pem.Decode(pemBytes)
	if block == nil {
		return nil, errors.New("DKIM private key is not PEM")
	}
	if key, err := x509.ParsePKCS1PrivateKey(block.Bytes); err == nil {
		return key, nil
	}
	parsed, err := x509.ParsePKCS8PrivateKey(block.Bytes)
	if err != nil {
		return nil, fmt.Errorf("parse DKIM private key: %w", err)
	}
	key, ok := parsed.(*rsa.PrivateKey)
	if !ok {
		return nil, errors.New("DKIM private key must be RSA")
	}
	return key, nil
}

func dkimDNSRecord(pub *rsa.PublicKey) (string, error) {
	der, err := x509.MarshalPKIXPublicKey(pub)
	if err != nil {
		return "", err
	}
	return "v=DKIM1; k=rsa; p=" + base64.StdEncoding.EncodeToString(der), nil
}

func SignDKIM(msg []byte, cfg *DKIMConfig) ([]byte, error) {
	if !cfg.Enabled() {
		return msg, nil
	}
	var out bytes.Buffer
	err := dkim.Sign(&out, bytes.NewReader(msg), &dkim.SignOptions{
		Domain:                 cfg.Domain,
		Selector:               cfg.Selector,
		Signer:                 cfg.Signer,
		HeaderCanonicalization: dkim.CanonicalizationRelaxed,
		BodyCanonicalization:   dkim.CanonicalizationRelaxed,
		HeaderKeys: []string{
			"From", "To", "Subject", "Date", "Message-ID", "MIME-Version", "Content-Type",
		},
	})
	if err != nil {
		return nil, err
	}
	return out.Bytes(), nil
}
