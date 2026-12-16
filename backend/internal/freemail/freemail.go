package freemail

import "strings"

var domains = map[string]struct{}{}

var mxSuffixes = []string{
	"google.com", "googlemail.com", "gmail.com",
	"outlook.com", "hotmail.com", "protection.outlook.com", "mail.protection.outlook.com",
	"yahoo.com", "yahoo.net", "aol.com",
	"mail.ru", "yandex.net", "yandex.ru", "yandex.com",
	"protonmail.ch", "proton.me",
	"icloud.com", "mail.me.com",
	"gmx.net", "gmx.com",
	"zoho.com", "qq.com",
}

func init() {
	for _, d := range []string{
		"mail.ru", "inbox.ru", "bk.ru", "list.ru", "internet.ru",
		"gmail.com", "googlemail.com",
		"yandex.ru", "yandex.com", "ya.ru",
		"yahoo.com", "yahoo.co.uk",
		"hotmail.com", "outlook.com", "live.com", "msn.com",
		"rambler.ru", "ro.ru", "autorambler.ru",
		"proton.me", "protonmail.com",
		"icloud.com", "me.com", "mac.com",
		"aol.com", "gmx.com", "gmx.de", "gmx.net",
		"mail.com", "zoho.com", "tutanota.com", "tutamail.com",
		"qq.com", "163.com", "126.com",
	} {
		domains[d] = struct{}{}
	}
}

func normalize(s string) string {
	return strings.TrimSuffix(strings.ToLower(strings.TrimSpace(s)), ".")
}

func IsDomain(domain string) bool {
	d := normalize(domain)
	for d != "" {
		if _, ok := domains[d]; ok {
			return true
		}
		i := strings.IndexByte(d, '.')
		if i < 0 {
			return false
		}
		d = d[i+1:]
	}
	return false
}

func IsMX(host string) bool {
	h := normalize(host)
	if h == "" {
		return false
	}
	for _, s := range mxSuffixes {
		if h == s || strings.HasSuffix(h, "."+s) {
			return true
		}
	}
	return false
}
