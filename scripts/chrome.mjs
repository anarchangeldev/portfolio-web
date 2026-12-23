// Headless Chrome for the scripts that turn a page into a file.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** Runs `work(openPage)` and closes the browser afterwards. */
export async function withChrome(work) {
  const binary = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const profile = mkdtempSync(join(tmpdir(), 'portfolio-'));
  const chrome = spawn(binary, ['--headless=new', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });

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

  /** Opens `url` in the given language and returns a `send` bound to that page. */
  const openPage = async (url, locale) => {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const page = (method, params = {}) => send(method, params, sessionId);
    await page('Page.enable');
    await page('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('locale', '${locale}')` });
    await page('Page.navigate', { url });
    await new Promise((resolve) => setTimeout(resolve, 3000));
    return page;
  };

  try {
    await work(openPage);
  } finally {
    socket.close();
    chrome.kill();
    await new Promise((resolve) => chrome.once('exit', resolve));
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  }
}
