import { defineConfig } from 'vite';

// Vite используется только для разработки и сборки фронтенда.
// Production-бэкенд (статика dist + CORS-прокси) — Go-сервер в backend/main.go.
export default defineConfig({
  base: './',
  server: { host: '127.0.0.1' },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
  },
});
