package probe

import (
	"context"
	"errors"
	"net"
	"sort"
	"strings"
	"time"

	"github.com/miekg/dns"
)

type MX struct {
	Host string
	Pref uint16
}

type Resolver interface {
	LookupMX(ctx context.Context, domain string) ([]MX, error)
	LookupIP(ctx context.Context, host string) ([]net.IP, error)
}

type DNSResolver struct {
	Server string
}

func NewDNSResolver() *DNSResolver {
	return &DNSResolver{Server: "1.1.1.1:53"}
}

func (r *DNSResolver) query(ctx context.Context, name string, qtype uint16) (*dns.Msg, error) {
	m := new(dns.Msg)
	m.SetQuestion(dns.Fqdn(name), qtype)
	m.RecursionDesired = true

	udp := &dns.Client{Net: "udp", Timeout: 4 * time.Second}
	in, _, err := udp.ExchangeContext(ctx, m, r.Server)
	if err != nil || in.Truncated {
		tcp := &dns.Client{Net: "tcp", Timeout: 5 * time.Second}
		in, _, err = tcp.ExchangeContext(ctx, m, r.Server)
		if err != nil {
			return nil, err
		}
	}
	switch in.Rcode {
	case dns.RcodeSuccess:
		return in, nil
	case dns.RcodeNameError:
		return nil, nil
	default:
		return nil, errors.New("dns rcode " + dns.RcodeToString[in.Rcode])
	}
}

func (r *DNSResolver) LookupMX(ctx context.Context, domain string) ([]MX, error) {
	in, err := r.query(ctx, domain, dns.TypeMX)
	if err != nil || in == nil {
		return nil, err
	}
	var out []MX
	for _, rr := range in.Answer {
		if mx, ok := rr.(*dns.MX); ok {
			out = append(out, MX{Host: strings.TrimSuffix(strings.ToLower(mx.Mx), "."), Pref: mx.Preference})
		}
	}
	return out, nil
}

func (r *DNSResolver) LookupIP(ctx context.Context, host string) ([]net.IP, error) {
	var ips []net.IP
	var firstErr error
	failed := 0
	for _, qt := range []uint16{dns.TypeA, dns.TypeAAAA} {
		in, err := r.query(ctx, host, qt)
		if err != nil {
			failed++
			if firstErr == nil {
				firstErr = err
			}
			continue
		}
		if in == nil {
			continue
		}
		for _, rr := range in.Answer {
			switch v := rr.(type) {
			case *dns.A:
				ips = append(ips, v.A)
			case *dns.AAAA:
				ips = append(ips, v.AAAA)
			}
		}
	}
	if len(ips) == 0 && failed == 2 {
		return nil, firstErr
	}
	return ips, nil
}

func sortMX(in []MX) []MX {
	out := make([]MX, 0, len(in))
	for _, m := range in {
		if m.Host == "" || m.Host == "." {
			continue
		}
		out = append(out, m)
	}
	sort.SliceStable(out, func(i, j int) bool { return out[i].Pref < out[j].Pref })
	return out
}
