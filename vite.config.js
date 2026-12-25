import { defineConfig } from 'vite';

// Только для локальной разработки: HMR и dev-прокси /proxy.
// Production-бэкенд (статика dist + CORS-прокси с CORS-заголовками) — Go в backend/main.go.
function devCorsProxy() {
  const PUBLIC_HEADERS = ['authorization', 'content-type', 'accept', 'accept-language', 'user-agent', 'x-api-key', 'http-referer', 'x-title'];
  async function middleware(req, res, next) {
    const rawUrl = String(req.url || '');
    if (!rawUrl.startsWith('/proxy/')) return next();
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }
    const token = rawUrl.split('?')[0].slice('/proxy/'.length);
    let target = '';
    try {
      target = Buffer.from(token, 'base64url').toString('utf8');
    } catch {
      target = '';
    }
    let parsed;
    try {
      parsed = new URL(target);
    } catch {
      parsed = null;
    }
    if (!parsed || (parsed.protocol !== 'http:' && parsed.protocol !== 'https:')) {
      res.statusCode = 400;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ error: { message: 'Прокси: некорректный URL', type: 'proxy_error' } }));
      return;
    }
    const headers = {};
    for (const name of PUBLIC_HEADERS) if (req.headers[name]) headers[name] = req.headers[name];
    let body;
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      if (chunks.length) body = Buffer.concat(chunks);
    }
    try {
      const upstream = await fetch(target, { method: req.method, headers, body, redirect: 'follow' });
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.statusCode = upstream.status;
      const ct = upstream.headers.get('content-type');
      if (ct) res.setHeader('content-type', ct);
      const ra = upstream.headers.get('retry-after');
      if (ra) res.setHeader('retry-after', ra);
      res.setHeader('cache-control', 'no-store');
      res.end(buf);
    } catch (err) {
      res.statusCode = 502;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ error: { message: `Прокси не смог достучаться до ${parsed.host}: ${err?.message || err}`, type: 'proxy_error' } }));
    }
  }
  return {
    name: 'dev-cors-proxy',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1' },
  plugins: [devCorsProxy()],
  build: {
    // Android 8.1 WebView — это Chromium 61: нужна сборка под Chrome 61 без
    // optional chaining / nullish coalescing и без modulepreload.
    target: 'chrome61',
    cssTarget: 'chrome61',
    modulePreload: false,
    chunkSizeWarningLimit: 900,
  },
});
