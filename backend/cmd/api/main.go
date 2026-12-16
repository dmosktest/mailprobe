package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"mailprobe/internal/api"
	"mailprobe/internal/probe"
)

func main() {
	port := env("PORT", "8080")
	from := env("MAIL_FROM", "mailprobe@dmosk.net")
	helo := env("MAIL_HELO", "mailprobe.dmosk.net")
	loopback := env("ALLOW_TEST_LOOPBACK", "false") == "true"

	prober := probe.New(from, helo, loopback)
	dkimDomain := env("DKIM_DOMAIN", probe.DomainFromEmail(from))
	dkimCfg, err := probe.LoadDKIM(
		dkimDomain,
		env("DKIM_SELECTOR", "mailprobe"),
		os.Getenv("DKIM_PRIVATE_KEY"),
		os.Getenv("DKIM_PRIVATE_KEY_FILE"),
	)
	if err != nil {
		log.Fatalf("dkim: %v", err)
	}
	prober.DKIM = dkimCfg
	if dkimCfg != nil {
		log.Printf("dkim enabled selector=%s domain=%s", dkimCfg.Selector, dkimCfg.Domain)
	}

	srv := api.New(prober, os.Getenv("EGRESS_IP"))
	httpSrv := &http.Server{
		Addr:              ":" + port,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
		WriteTimeout:      60 * time.Second,
	}

	go func() {
		log.Printf("mailprobe-api listening on %s", httpSrv.Addr)
		if err := httpSrv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("listen: %v", err)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	_ = httpSrv.Shutdown(shutdownCtx)
}

func env(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return def
}
