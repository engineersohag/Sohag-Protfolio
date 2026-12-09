// Renders brand PNG/ICO assets and the Open Graph image from the SVG sources
// using headless Chrome (DevTools protocol). Run: node scripts/brand/render-brand.mjs
// Set CHROME_PATH if Chrome is not at the default Windows location.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const pub = join(root, 'public');
const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9444;
const chrome = spawn(chromePath, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'brand-'))}`, '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let targets;
for (let i = 0; i < 40 && !targets; i++) { await sleep(250); try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { /* not ready */ } }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');

const render = async (url, width, height, out, { transparent = true, format = 'png', wait = 400 } = {}) => {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setDefaultBackgroundColorOverride', transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
  await send('Page.navigate', { url }); await sleep(wait);
  const { data } = await send('Page.captureScreenshot', { format, quality: format === 'jpeg' ? 88 : undefined, clip: { x: 0, y: 0, width, height, scale: 1 } });
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log('wrote', out.replace(root, ''));
};
const tmp = mkdtempSync(join(tmpdir(), 'brand-pages-'));
let pageNo = 0;
// Inline the SVG in an HTML page so its text can use the brand web font.
const svgPage = (file, w, h) => {
  const svg = readFileSync(join(pub, 'brand', file), 'utf8').replace('<svg ', `<svg width="${w}" height="${h}" `);
  const html = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;800&display=block" rel="stylesheet"></head><body style="margin:0">${svg}</body></html>`;
  const out = join(tmp, `page-${++pageNo}.html`);
  writeFileSync(out, html);
  return pathToFileURL(out).href;
};

for (const size of [16, 32, 48, 180, 192, 512]) {
  const name = size === 180 ? 'apple-touch-icon.png' : `icon-${size}.png`;
  await render(svgPage('logo-mark.svg', size, size), size, size, join(pub, 'brand', name), { wait: 300 });
}
for (const v of ['light', 'dark']) await render(svgPage(`logo-horizontal-${v}.svg`, 720, 128), 720, 128, join(pub, 'brand', `logo-horizontal-${v}.png`), { wait: 2000 });
await render(pathToFileURL(join(root, 'scripts', 'brand', 'og.html')).href, 1200, 630, join(pub, 'og-image.jpg'), { transparent: false, format: 'jpeg', wait: 2500 });

ws.close(); chrome.kill();
