// Prints /cv into public/media/lukas-petracek-cv-{cs,en}.pdf with headless Chrome.
// Usage: node scripts/cv.mjs [http://localhost:3000]   (the server must be running)
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const origin = process.argv[2] ?? 'http://localhost:3000';
const binary = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = mkdtempSync(join(tmpdir(), 'cv-'));
const chrome = spawn(binary, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });

const address = await new Promise((resolve) => {
  let output = '';
  chrome.stderr.on('data', (data) => {
    output += data;
    const found = output.match(/ws:\/\/\S+/);
    if (found) resolve(found[0]);
  });
});
const socket = new WebSocket(address);
await new Promise((resolve) => { socket.onopen = resolve; });

let lastId = 0;
const waiting = new Map();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  waiting.get(message.id)?.(message);
  waiting.delete(message.id);
};
const send = (method, params, sessionId) => new Promise((resolve, reject) => {
  waiting.set(++lastId, ({ result, error }) => (error ? reject(new Error(`${method}: ${error.message}`)) : resolve(result)));
  socket.send(JSON.stringify({ id: lastId, method, params, sessionId }));
});

try {
  for (const locale of ['cs', 'en']) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('locale', '${locale}')` }, sessionId);
    await send('Page.navigate', { url: `${origin}/cv` }, sessionId);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const ready = await send('Runtime.evaluate', { expression: `document.fonts.ready.then(() => document.documentElement.lang === '${locale}' && !!document.querySelector('.cv'))`, awaitPromise: true, returnByValue: true }, sessionId);
    if (!ready.result.value) throw new Error(`${origin}/cv did not load in ${locale}`);
    const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true }, sessionId);
    writeFileSync(new URL(`../public/media/lukas-petracek-cv-${locale}.pdf`, import.meta.url), Buffer.from(data, 'base64'));
    console.log(`CV ${locale} done`);
  }
} finally {
  socket.close();
  chrome.kill();
  await new Promise((resolve) => chrome.once('exit', resolve));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
