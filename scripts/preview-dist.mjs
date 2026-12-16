// Serves dist/ the way Apache will: real files as-is, /bd deep links to the
// portfolio app, everything else to the landing app, plus the legacy 301s.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const port = Number(process.env.PORT || 4173);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
};

const inside = (full) => full === root || full.startsWith(root + sep);

const fileFor = (urlPath) => {
  let rel = '';
  try {
    rel = decodeURIComponent(urlPath.split('?')[0]).replace(/^\/+/, '');
  } catch {
    return null;
  }
  const asFile = rel === '' || rel.endsWith('/') ? join(root, rel, 'index.html') : join(root, rel);
  const full = normalize(asFile);
  if (!inside(full)) return null;
  if (existsSync(full) && statSync(full).isFile()) return full;
  const asDir = normalize(join(root, rel));
  if (inside(asDir) && existsSync(asDir) && statSync(asDir).isDirectory()) {
    const index = join(asDir, 'index.html');
    if (existsSync(index)) return index;
  }
  return null;
};

const send = (res, file) => {
  res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
  createReadStream(file).pipe(res);
};

createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  const path = url.pathname;

  if (req.method === 'GET' || req.method === 'HEAD') {
    const legacy = path.match(/^\/(projects|concepts)(\/.*)?$/);
    if (legacy) {
      res.writeHead(301, { Location: `/bd/${legacy[1]}${legacy[2] || ''}${url.search}` });
      res.end();
      return;
    }
    const asset = path.match(/^\/(sohag\.(?:webp|jpg)|og-image\.jpg|resume\.pdf|projects\.json|skill\.json|portfolio-logo\.png)$/);
    if (asset) {
      res.writeHead(301, { Location: `/bd/${asset[1]}` });
      res.end();
      return;
    }
    const folder = path.match(/^\/(project|brand)\/(.+)$/);
    if (folder) {
      res.writeHead(301, { Location: `/bd/${folder[1]}/${folder[2]}` });
      res.end();
      return;
    }
  }

  const direct = fileFor(path);
  if (direct) {
    if (req.method === 'HEAD') {
      res.writeHead(200, { 'Content-Type': types[extname(direct)] || 'application/octet-stream' });
      res.end();
      return;
    }
    send(res, direct);
    return;
  }

  const spa = path === '/bd' || path.startsWith('/bd/')
    ? join(root, 'bd', 'index.html')
    : join(root, 'index.html');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(spa).pipe(res);
}).listen(port, '127.0.0.1', () => {
  console.log(`Combined site at http://127.0.0.1:${port}`);
});
