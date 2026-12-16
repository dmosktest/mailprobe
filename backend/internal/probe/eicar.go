package probe

import (
	"archive/zip"
	"bytes"
	"encoding/base64"
	"strings"
	"time"

	yzip "github.com/yeka/zip"
)

const ZipPassword = "mailprobe"

func IsEICARKind(kind string) bool {
	return kind == KindEICAR || kind == KindEICARZip || kind == KindEICARZipPwd
}

func packEICARZip() []byte {
	var buf bytes.Buffer
	w := zip.NewWriter(&buf)
	f, err := w.Create("eicar.com")
	if err != nil {
		_ = w.Close()
		return nil
	}
	_, _ = f.Write([]byte(EICAR))
	_ = w.Close()
	return buf.Bytes()
}

func packEICARZipPassword(password string) []byte {
	var buf bytes.Buffer
	w := yzip.NewWriter(&buf)
	f, err := w.Encrypt("eicar.com", password, yzip.StandardEncryption)
	if err != nil {
		_ = w.Close()
		return nil
	}
	_, _ = f.Write([]byte(EICAR))
	_ = w.Close()
	return buf.Bytes()
}

func buildEICARMessage(from, to, helo, subject, bodyNote, filename string, payload []byte, now time.Time) []byte {
	boundary := "mailprobe-" + strings.TrimSuffix(strings.TrimPrefix(messageID(helo), "<"), ">")
	boundary = strings.ReplaceAll(boundary, "@", "-")
	var b bytes.Buffer
	b.WriteString(header(from, to, subject, helo, `multipart/mixed; boundary="`+boundary+`"`, now))
	b.WriteString("\r\n")
	b.WriteString("--" + boundary + "\r\n")
	b.WriteString("Content-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: 7bit\r\n\r\n")
	b.WriteString("This is a harmless mailprobe self-test of your mail gateway antivirus.\r\n")
	b.WriteString(bodyNote + "\r\n\r\n")
	b.WriteString("--" + boundary + "\r\n")
	b.WriteString("Content-Type: application/octet-stream; name=\"" + filename + "\"\r\n")
	b.WriteString("Content-Transfer-Encoding: base64\r\n")
	b.WriteString("Content-Disposition: attachment; filename=\"" + filename + "\"\r\n\r\n")
	b.WriteString(wrap76(base64.StdEncoding.EncodeToString(payload)))
	b.WriteString("\r\n--" + boundary + "--\r\n")
	return b.Bytes()
}

func BuildEICAR(from, to, helo string, now time.Time) []byte {
	return buildEICARMessage(
		from, to, helo,
		"[mailprobe] EICAR antivirus self-test",
		"The attachment eicar.com contains the standard EICAR test string.",
		"eicar.com",
		[]byte(EICAR),
		now,
	)
}

func BuildEICARZip(from, to, helo string, now time.Time) []byte {
	return buildEICARMessage(
		from, to, helo,
		"[mailprobe] EICAR antivirus self-test (ZIP)",
		"The attachment eicar.zip contains eicar.com (plain ZIP, no password).",
		"eicar.zip",
		packEICARZip(),
		now,
	)
}

func BuildEICARZipPwd(from, to, helo string, now time.Time) []byte {
	return buildEICARMessage(
		from, to, helo,
		"[mailprobe] EICAR antivirus self-test (ZIP password)",
		"The attachment eicar.zip is password-protected (password: "+ZipPassword+").",
		"eicar.zip",
		packEICARZipPassword(ZipPassword),
		now,
	)
}
