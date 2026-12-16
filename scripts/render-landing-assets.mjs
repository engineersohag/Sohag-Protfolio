// Renders SohagOps favicon PNGs and the Open Graph image with headless Chrome.
// Outputs are committed under landing/public so deploys do not need Chrome.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outDir = join(root, 'landing', 'public');
const chromePath = process.env.CHROME_PATH || 'google-chrome';
const port = 9445;

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="100%" height="100%">
  <rect width="32" height="32" rx="8" fill="#142B4A"/>
  <path d="M21.2 11.1c-.5-2.1-2.7-3.3-5.6-3.3-3.5 0-5.8 1.7-5.8 4 0 2.2 1.8 3.3 5.6 4 4.2.8 6.8 2.1 6.8 4.8 0 2.8-2.8 4.6-6.6 4.6-3.5 0-6-1.5-6.4-3.8" fill="none" stroke="#F8FAFC" stroke-width="2.15" stroke-linecap="round"/>
  <circle cx="23.4" cy="23.6" r="2.15" fill="#16A36A"/>
</svg>`;

const iconPage = (size) => `<!doctype html><html><head><style>html,body{margin:0;width:${size}px;height:${size}px;background:#142B4A}</style></head><body>${MARK}</body></html>`;

const ogPage = `<!doctype html><html><head><style>
  html,body{margin:0;width:1200px;height:630px;background:#142B4A;color:#F8FAFC;font-family:Inter,sans-serif}
  .wrap{box-sizing:border-box;height:630px;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:16px;font-weight:600;font-size:28px;letter-spacing:-0.02em}
  .brand svg{width:48px;height:48px}
  h1{font-size:72px;line-height:1.02;font-weight:600;margin:0;letter-spacing:-0.035em}
  .foot{display:flex;justify-content:space-between;align-items:flex-end;font-size:22px;font-weight:500;color:rgba(248,250,252,.78)}
  .dot{display:inline-block;width:12px;height:12px;border-radius:99px;background:#16A36A;margin-right:10px}
</style></head><body><div class="wrap">
  <div class="brand">${MARK}SohagOps</div>
  <h1>Better Systems.<br>Smarter Operations.</h1>
  <div class="foot"><span>Business Systems &amp; Automation Partner</span><span><i class="dot"></i>sohagops.com</span></div>
</div></body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'sohagops-assets-'));
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'sohagops-chrome-'))}`,
  '--allow-file-access-from-files',
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let targets;
for (let i = 0; i < 40 && !targets; i += 1) {
  await sleep(250);
  try {
    targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  } catch { /* chrome still starting */ }
}
const page = targets.find((target) => target.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener('open', resolve));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  if (pending.has(message.id)) {
    pending.get(message.id)(message.result);
    pending.delete(message.id);
  }
});
const send = (method, params = {}) => new Promise((resolve) => {
  const id = ++seq;
  pending.set(id, resolve);
  ws.send(JSON.stringify({ id, method, params }));
});

await send('Page.enable');

const render = async (html, width, height, file, format) => {
  const url = `file://${join(dir, file.replace(/\W/g, '') + '.html')}`;
  writeFileSync(url.slice('file://'.length), html);
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  await sleep(300);
  const { data } = await send('Page.captureScreenshot', {
    format,
    quality: format === 'jpeg' ? 90 : undefined,
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  writeFileSync(join(outDir, file), Buffer.from(data, 'base64'));
  console.log('wrote', file);
};

await render(iconPage(192), 192, 192, 'icon-192.png', 'png');
await render(iconPage(512), 512, 512, 'icon-512.png', 'png');
await render(iconPage(180), 180, 180, 'apple-touch-icon.png', 'png');
await render(ogPage, 1200, 630, 'og.jpg', 'jpeg');

ws.close();
chrome.kill();
