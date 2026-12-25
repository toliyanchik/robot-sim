package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"log"
	"mime"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"
)

const maxRequestBody = 35 << 20 // 35 MiB: POV JSON с base64-кадрами

var allowedProxyHeaders = []string{
	"Authorization",
	"Content-Type",
	"Accept",
	"Accept-Language",
	"User-Agent",
	"X-Api-Key",
	"Http-Referer",
	"X-Title",
}

type proxyError struct {
	Error struct {
		Message string `json:"message"`
		Type    string `json:"type"`
	} `json:"error"`
}

func writeProxyError(w http.ResponseWriter, status int, msg string) {
	var out proxyError
	out.Error.Message = msg
	out.Error.Type = "proxy_error"
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(out)
}

var proxyClient = &http.Client{
	Timeout: 60 * time.Second,
	CheckRedirect: func(req *http.Request, via []*http.Request) error {
		if len(via) >= 5 {
			return errors.New("too many redirects")
		}
		return nil
	},
	Transport: &http.Transport{
		MaxIdleConns:        64,
		MaxIdleConnsPerHost: 16,
		IdleConnTimeout:     90 * time.Second,
		ForceAttemptHTTP2:   true,
	},
}

func handleProxy(w http.ResponseWriter, r *http.Request) {
	// CORS нужен, если статический фронтенд (например, GitHub Pages) обращается
	// к отдельно развёрнутому Go-прокси с другого origin.
	origin := r.Header.Get("Origin")
	if origin != "" {
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Add("Vary", "Origin")
	}
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Authorization, Content-Type, Accept, Accept-Language, X-Api-Key, HTTP-Referer, X-Title")
	w.Header().Set("Access-Control-Expose-Headers", "Retry-After, Content-Type")
	w.Header().Set("Access-Control-Max-Age", "600")
	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	token := strings.TrimPrefix(r.URL.Path, "/proxy/")
	if token == "" {
		writeProxyError(w, http.StatusBadRequest, "Прокси: не указан URL")
		return
	}
	rawURL, err := base64.RawURLEncoding.DecodeString(token)
	if err != nil {
		writeProxyError(w, http.StatusBadRequest, "Прокси: некорректный URL")
		return
	}
	targetURL, err := url.Parse(string(rawURL))
	if err != nil || targetURL.Host == "" || (targetURL.Scheme != "http" && targetURL.Scheme != "https") {
		writeProxyError(w, http.StatusBadRequest, "Прокси: разрешены только http/https URL")
		return
	}

	body, err := io.ReadAll(io.LimitReader(r.Body, maxRequestBody+1))
	if err != nil {
		writeProxyError(w, http.StatusBadRequest, "Прокси: ошибка чтения запроса")
		return
	}
	if len(body) > maxRequestBody {
		writeProxyError(w, http.StatusRequestEntityTooLarge, "Прокси: слишком большой запрос")
		return
	}

	req, err := http.NewRequestWithContext(r.Context(), r.Method, targetURL.String(), bytes.NewReader(body))
	if err != nil {
		writeProxyError(w, http.StatusBadRequest, "Прокси: не удалось создать запрос")
		return
	}
	for _, name := range allowedProxyHeaders {
		if value := r.Header.Get(name); value != "" {
			req.Header.Set(name, value)
		}
	}
	req.Header.Set("Accept-Encoding", "identity")

	client := proxyClient
	resp, err := client.Do(req)
	if err != nil {
		writeProxyError(w, http.StatusBadGateway, "Прокси не смог достучаться до "+targetURL.Host+": "+err.Error())
		return
	}
	defer resp.Body.Close()

	w.Header().Set("Cache-Control", "no-store")
	if ct := resp.Header.Get("Content-Type"); ct != "" {
		w.Header().Set("Content-Type", ct)
	}
	if ra := resp.Header.Get("Retry-After"); ra != "" {
		w.Header().Set("Retry-After", ra)
	}
	w.WriteHeader(resp.StatusCode)
	_, _ = io.Copy(w, resp.Body)
}

func staticHandler(distDir string) http.Handler {
	absDist, err := filepath.Abs(distDir)
	if err != nil {
		absDist = distDir
	}
	indexPath := filepath.Join(absDist, "index.html")
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		clean := filepath.Clean("/" + r.URL.Path)
		rel := strings.TrimPrefix(clean, "/")
		full := filepath.Join(absDist, rel)
		if !strings.HasPrefix(full, absDist) {
			http.NotFound(w, r)
			return
		}
		if info, err := os.Stat(full); err == nil && !info.IsDir() {
			if strings.HasPrefix(rel, "assets/") {
				w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
			} else {
				w.Header().Set("Cache-Control", "no-cache")
			}
			if ct := mime.TypeByExtension(filepath.Ext(full)); ct != "" {
				w.Header().Set("Content-Type", ct)
			}
			http.ServeFile(w, r, full)
			return
		}
		// SPA fallback.
		w.Header().Set("Cache-Control", "no-cache")
		http.ServeFile(w, r, indexPath)
	})
}

func securityHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "no-referrer")
		next.ServeHTTP(w, r)
	})
}

func main() {
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = "127.0.0.1:4173"
	}
	distDir := os.Getenv("DIST_DIR")
	if distDir == "" {
		distDir = "dist"
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/proxy/", handleProxy)
	mux.Handle("/", staticHandler(distDir))

	srv := &http.Server{
		Addr:              addr,
		Handler:           securityHeaders(mux),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       60 * time.Second,
		WriteTimeout:      75 * time.Second,
		IdleTimeout:       120 * time.Second,
	}
	log.Printf("RoboVision server listening on http://%s (dist: %s)", addr, distDir)
	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}
