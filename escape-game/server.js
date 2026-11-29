// Keyhole party server: serves the page and keeps every party in sync.
// No dependencies. Run: node server.js   (PORT env optional)
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000, DIR = __dirname;
const docs = new Map(), watchers = new Map(); // path -> doc, code -> Set<res>
const PATH = /^games\/[A-Z0-9]{4,6}(\/players\/[a-z0-9]{6,16})?$/;
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const merge = (a, b) => { const o = { ...(a || {}) }; for (const k in b) { const v = b[k]; o[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(a && typeof a[k] === 'object' && !Array.isArray(a[k]) ? a[k] : {}, v) : v; } return o; };
const json = (res, code, body) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };
const push = (p, data) => { const set = watchers.get(p.split('/')[1]); if (set) for (const r of set) r.write(`data: ${JSON.stringify({ path: p, data })}\n\n`); };
// The published page is a fragment; wrap it in a full document here.
const page = () => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="manifest" href="manifest.webmanifest"><meta name="apple-mobile-web-app-capable" content="yes"><style>:root{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>${fs.readFileSync(path.join(DIR, 'index.html'), 'utf8')}</body></html>`;

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/api/ping') return json(res, 200, { ok: true });
  if (u.pathname === '/api/doc') { const p = u.searchParams.get('path') || ''; return PATH.test(p) ? json(res, 200, { data: docs.get(p) || null }) : json(res, 400, { error: 'bad path' }); }
  if (u.pathname === '/api/watch') {
    const code = u.searchParams.get('code') || ''; if (!/^[A-Z0-9]{4,6}$/.test(code)) return json(res, 400, { error: 'bad code' });
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no' });
    const players = {}; for (const [k, v] of docs) if (k.startsWith(`games/${code}/players/`)) players[k.split('/').pop()] = v;
    res.write(`data: ${JSON.stringify({ init: { game: docs.get('games/' + code) || null, players } })}\n\n`);
    if (!watchers.has(code)) watchers.set(code, new Set()); watchers.get(code).add(res);
    const beat = setInterval(() => res.write(': ping\n\n'), 20000);
    req.on('close', () => { clearInterval(beat); watchers.get(code)?.delete(res); });
    return;
  }
  if (req.method === 'POST' && (u.pathname === '/api/set' || u.pathname === '/api/update')) {
    let body = ''; req.on('data', c => { body += c; if (body.length > 200000) req.destroy(); });
    req.on('end', () => {
      let m; try { m = JSON.parse(body); } catch { return json(res, 400, { error: 'bad json' }); }
      if (!m || !PATH.test(m.path) || !m.data || typeof m.data !== 'object' || Array.isArray(m.data)) return json(res, 400, { error: 'bad request' });
      if (u.pathname === '/api/update' && !docs.has(m.path)) return json(res, 404, { error: 'no such document' });
      const next = u.pathname === '/api/set' ? m.data : merge(docs.get(m.path), m.data);
      next._at = Date.now(); docs.set(m.path, next); push(m.path, next); json(res, 200, { ok: true });
    });
    return;
  }
  if (u.pathname === '/' || u.pathname === '/index.html') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); return res.end(page()); }
  const file = path.join(DIR, path.normalize(u.pathname).replace(/^([/\\]|\.\.)+/, ''));
  if (file.startsWith(DIR) && TYPES[path.extname(file)] && fs.existsSync(file)) { res.writeHead(200, { 'content-type': TYPES[path.extname(file)] }); return fs.createReadStream(file).pipe(res); }
  json(res, 404, { error: 'not found' });
}).listen(PORT, () => console.log(`Keyhole is running on http://localhost:${PORT}`));

// Forget parties after 8 hours.
setInterval(() => { const old = Date.now() - 8 * 3600e3; for (const [k, v] of docs) if ((v._at || 0) < old) docs.delete(k); }, 600000).unref();
