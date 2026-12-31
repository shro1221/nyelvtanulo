// Nyelvtanuló – kis szerver: kiszolgálja az appot és tárolja a haladást.
// Nincs külső függőség, csak Node.js 18+.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT || '8080', 10);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const PASSWORD = process.env.APP_PASSWORD || '';   // ha megadod, jelszót kér a böngésző
const MAX_BODY = 2 * 1024 * 1024;

fs.mkdirSync(DATA_DIR, { recursive: true });

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml; charset=utf-8', '.ico': 'image/x-icon',
};

function send(res, code, body, type = 'application/json; charset=utf-8', extra = {}) {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', ...extra });
  res.end(body);
}

function authorized(req) {
  if (!PASSWORD) return true;
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const pass = Buffer.from(h.slice(6), 'base64').toString().split(':').slice(1).join(':');
  return pass === PASSWORD;
}

function stateFile(key) { return path.join(DATA_DIR, key + '.json'); }

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (!authorized(req)) return send(res, 401, 'Jelszó szükséges', 'text/plain; charset=utf-8', { 'WWW-Authenticate': 'Basic realm="Nyelvtanulo", charset="UTF-8"' });
    const url = new URL(req.url, 'http://x');
    let p = decodeURIComponent(url.pathname);

    if (p === '/api/health') return send(res, 200, JSON.stringify({ ok: true }));

    const m = p.match(/^\/api\/state\/([a-z0-9-]{1,40})$/);
    if (m) {
      const file = stateFile(m[1]);
      if (req.method === 'GET') {
        if (!fs.existsSync(file)) return send(res, 404, JSON.stringify({ error: 'nincs mentés' }));
        return send(res, 200, fs.readFileSync(file, 'utf8'));
      }
      if (req.method === 'PUT') {
        const body = await readBody(req);
        const data = JSON.parse(body);
        if (typeof data !== 'object' || data === null) return send(res, 400, JSON.stringify({ error: 'hibás adat' }));
        const out = JSON.stringify({ updatedAt: Date.now(), data });
        if (fs.existsSync(file)) fs.copyFileSync(file, file.replace(/\.json$/, '.prev.json'));
        fs.writeFileSync(file + '.tmp', out);
        fs.renameSync(file + '.tmp', file);
        return send(res, 200, JSON.stringify({ ok: true, updatedAt: Date.now() }));
      }
      return send(res, 405, JSON.stringify({ error: 'nem támogatott' }));
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Nem támogatott', 'text/plain; charset=utf-8');
    if (p === '/') p = '/index.html';
    const file = path.normalize(path.join(PUBLIC_DIR, p));
    if (!file.startsWith(PUBLIC_DIR + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(res, 404, 'Nincs ilyen oldal', 'text/plain; charset=utf-8');
    const type = TYPES[path.extname(file)] || 'application/octet-stream';
    const st = fs.statSync(file), mtime = st.mtime.toUTCString();
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {   // részletes letöltés (az iPhone így kéri a hangfájlokat)
      let start = range[1] ? +range[1] : Math.max(0, st.size - +range[2]);
      let end = range[1] && range[2] ? Math.min(+range[2], st.size - 1) : st.size - 1;
      if (start > end || start >= st.size) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', 'Last-Modified': mtime });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    if (req.headers['if-modified-since'] === mtime) { res.writeHead(304); return res.end(); }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', 'Last-Modified': mtime });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    send(res, 500, JSON.stringify({ error: String(e.message || e) }));
  }
});

server.listen(PORT, () => console.log(`Nyelvtanuló fut: http://0.0.0.0:${PORT}  (adatok: ${DATA_DIR}${PASSWORD ? ', jelszóval védve' : ''})`));
