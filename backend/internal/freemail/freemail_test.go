package freemail

import "testing"

func TestIsDomain(t *testing.T) {
	cases := map[string]bool{
		"gmail.com":        true,
		"GMAIL.COM":        true,
		"mail.ru":          true,
		"sub.mail.ru":      true,
		"yahoo.co.uk":      true,
		"corp.example":     false,
		"notgmail.com":     false,
		"gmail.com.corp.x": false,
		"":                 false,
	}
	for in, want := range cases {
		if got := IsDomain(in); got != want {
			t.Errorf("IsDomain(%q) = %v, want %v", in, got, want)
		}
	}
}

func TestIsMX(t *testing.T) {
	cases := map[string]bool{
		"aspmx.l.google.com":                       true,
		"aspmx.l.google.com.":                      true,
		"corp-example.mail.protection.outlook.com": true,
		"mx.yandex.net":                            true,
		"mxs.mail.ru":                              true,
		"google.com":                               true,
		"mx.corp.example":                          false,
		"notgoogle.com":                            false,
		"":                                         false,
	}
	for in, want := range cases {
		if got := IsMX(in); got != want {
			t.Errorf("IsMX(%q) = %v, want %v", in, got, want)
		}
	}
}
