// Serves the built app (dist/) and stores practice logs in data/log.jsonl.
// Reachable from other networks, so it is locked with a private key:
// open the printed link once per device, and it remembers you with a cookie.
//
//   npm start            (build + serve on port 8080)
//   PORT=9000 npm start
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync, appendFileSync } from 'node:fs';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { extname, join, normalize, resolve } from 'node:path';
import { networkInterfaces } from 'node:os';

const ROOT = process.env.DIST_DIR ? resolve(process.env.DIST_DIR) : resolve(import.meta.dirname, 'dist');
const DATA = resolve(process.env.DATA_DIR ?? join(import.meta.dirname, 'data'));
const PORT = Number(process.env.PORT ?? 8080);
mkdirSync(DATA, { recursive: true });

const keyFile = join(DATA, 'access-key');
if (!existsSync(keyFile)) writeFileSync(keyFile, randomBytes(18).toString('base64url') + '\n', { mode: 0o600 });
const KEY = readFileSync(keyFile, 'utf8').trim();

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const sameKey = (a) => {
  if (!a) return false;
  const x = Buffer.from(a);
  const y = Buffer.from(KEY);
  return x.length === y.length && timingSafeEqual(x, y);
};

function cookieKey(req) {
  const m = /(?:^|;\s*)cc_key=([^;]+)/.exec(req.headers.cookie ?? '');
  return m ? decodeURIComponent(m[1]) : null;
}

const LOCKED = `<!doctype html><meta name=viewport content="width=device-width,initial-scale=1">
<body style="font:16px system-ui;padding:2rem;max-width:30rem;margin:auto;color:#1f2a24">
<h2>Chess Coach</h2><p>This page is private. Open it with your personal link (the one that ends in <code>?key=…</code>).</p>`;

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://x');

  // Opening the private link once stores the key in a cookie (valid for a year).
  const given = url.searchParams.get('key');
  if (given !== null) {
    if (!sameKey(given)) {
      res.writeHead(401, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(LOCKED);
    }
    res.writeHead(302, {
      'set-cookie': `cc_key=${encodeURIComponent(KEY)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax`,
      location: url.pathname,
    });
    return res.end();
  }
  if (!sameKey(cookieKey(req))) {
    res.writeHead(401, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(LOCKED);
  }

  // A copy of the app's saved progress, so it survives address changes and other devices.
  if (url.pathname === '/api/state') {
    const file = join(DATA, 'state.json');
    if (req.method === 'GET') {
      if (!existsSync(file)) {
        res.writeHead(204);
        return res.end();
      }
      res.writeHead(200, { 'content-type': TYPES['.json'], 'cache-control': 'no-store' });
      return createReadStream(file).pipe(res);
    }
    if (req.method === 'PUT') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 20_000_000) req.destroy();
      });
      req.on('end', () => {
        try {
          const state = JSON.parse(body);
          if (typeof state.savedAt !== 'number' || typeof state.data !== 'object') throw new Error('bad state');
          writeFileSync(file + '.tmp', body);
          renameSync(file + '.tmp', file);
          res.writeHead(204);
          res.end();
        } catch {
          res.writeHead(400);
          res.end();
        }
      });
      return;
    }
    res.writeHead(405);
    return res.end();
  }

  // The coach's files (game reviews, the profile, answers to notes), written by Claude in the
  // chat into data/coach/. Read-only for the app.
  if (url.pathname === '/api/coach') {
    const dir = join(DATA, 'coach');
    const read = (f, fallback) => {
      try {
        return JSON.parse(readFileSync(join(dir, f), 'utf8'));
      } catch {
        return fallback;
      }
    };
    const games = existsSync(join(dir, 'games'))
      ? readdirSync(join(dir, 'games'))
          .filter((f) => f.endsWith('.json'))
          .map((f) => read(join('games', f), null))
          .filter(Boolean)
          .sort((x, y) => (y.date ?? '').localeCompare(x.date ?? '') || String(y.id).localeCompare(String(x.id))) // newest first
      : [];
    res.writeHead(200, { 'content-type': TYPES['.json'], 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ games, profile: read('profile.json', null), noteReviews: read('note-reviews.json', {}) }));
  }

  if (url.pathname === '/api/log') {
    if (req.method !== 'POST') {
      res.writeHead(405);
      return res.end();
    }
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) req.destroy();
    });
    req.on('end', () => {
      try {
        const events = JSON.parse(body);
        const list = Array.isArray(events) ? events : [events];
        const received = new Date().toISOString();
        appendFileSync(join(DATA, 'log.jsonl'), list.map((e) => JSON.stringify({ ...e, received })).join('\n') + '\n');
        res.writeHead(204);
        res.end();
      } catch {
        res.writeHead(400);
        res.end();
      }
    });
    return;
  }

  // chess.com doesn't allow browsers to read its API directly, so fetch it from here.
  // Only the two public game endpoints are allowed.
  if (url.pathname.startsWith('/api/chesscom/')) {
    const path = url.pathname.slice('/api/chesscom'.length);
    if (!/^\/player\/[A-Za-z0-9_-]{1,40}\/games\/(archives|\d{4}\/\d{2})$/.test(path)) {
      res.writeHead(400);
      return res.end();
    }
    fetch('https://api.chess.com/pub' + path, { headers: { 'user-agent': 'chess-coach (personal training app)' } })
      .then(async (r) => {
        res.writeHead(r.status, { 'content-type': TYPES['.json'], 'cache-control': 'no-cache' });
        res.end(Buffer.from(await r.arrayBuffer()));
      })
      .catch(() => {
        res.writeHead(502);
        res.end();
      });
    return;
  }

  // The position set keeps growing while the generator runs: serve the latest copy.
  if (url.pathname === '/positions.json') {
    const live = resolve(import.meta.dirname, 'public', 'positions.json');
    if (existsSync(live)) {
      res.writeHead(200, { 'content-type': TYPES['.json'], 'cache-control': 'no-cache' });
      return createReadStream(live).pipe(res);
    }
  }

  // Static files from dist/, falling back to index.html.
  let file = normalize(join(ROOT, decodeURIComponent(url.pathname)));
  if (!file.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end();
  }
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(ROOT, 'index.html');
  const type = TYPES[extname(file)] ?? 'application/octet-stream';
  const immutable = url.pathname.startsWith('/assets/') || url.pathname.startsWith('/stockfish/');
  res.writeHead(200, {
    'content-type': type,
    'cache-control': immutable ? 'public, max-age=604800' : 'no-cache',
    'x-content-type-options': 'nosniff',
  });
  createReadStream(file).pipe(res);
}).listen(PORT, '0.0.0.0', () => {
  const ips = Object.values(networkInterfaces())
    .flat()
    .filter((i) => i && i.family === 'IPv4' && !i.internal)
    .map((i) => i.address);
  console.log(`Chess Coach is running on port ${PORT}.`);
  console.log('Open this private link on your phone (replace the address with this machine\'s public IP if needed):');
  for (const ip of ips.length ? ips : ['localhost']) console.log(`  http://${ip}:${PORT}/?key=${KEY}`);
});
