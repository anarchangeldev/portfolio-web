// Draws the share image app/(site)/opengraph-image.png from the home page: its font, colours, title and illustrations.
// Usage: node scripts/og.mjs [http://localhost:3000]   (the server must be running)
import { writeFileSync } from 'node:fs';
import { withChrome } from './chrome.mjs';

const origin = process.argv[2] ?? 'http://localhost:3000';

/** Runs in the page: replaces it with the 1200 × 630 card. */
async function draw() {
  // Jarvis and the tree are the strongest pictures, so they get the middle of the card
  const order = ['server', 'tabule', 'jarvis', 'rodokmen', 'tokward', 'sidequest', 'portfolio', 'server'];
  const tile = (slug) => {
    const source = document.querySelector(`.moon[href$="/${slug}"] .tile`);
    const color = getComputedStyle(source).backgroundColor;
    return `<div class="card-tile" style="background:${color}">${source.innerHTML}</div>`;
  };
  const title = document.querySelector('h1').textContent.split('. ')[1];
  document.body.innerHTML = `
    <style>
      .card { position: fixed; inset: 0; width: 1200px; height: 630px; overflow: hidden; background: var(--sun); color: var(--ink); }
      .card > * { position: absolute; left: 64px; margin: 0; }
      .card-site { top: 58px; font: 700 32px var(--font-display); }
      .card-title { left: 60px; top: 206px; width: 540px; font: 700 82px/1.1 var(--font-display); letter-spacing: -.03em; }
      .card-who { bottom: 56px; font: 600 32px/1.25 var(--font-text); }
      .card > .card-tiles { left: 650px; top: -70px; display: grid; grid-template-columns: repeat(2, 300px); gap: 24px; rotate: -8deg; }
      .card-tile { height: 188px; border: 5px solid var(--ink); border-radius: 26px; overflow: hidden; }
      .card-tile svg { display: block; width: 100%; height: 100%; }
    </style>
    <div class="card">
      <p class="card-site">anarchangel.cz</p>
      <p class="card-title">${title}</p>
      <p class="card-who">Lukáš Petráček<br>Java backend developer</p>
      <div class="card-tiles">${order.map(tile).join('')}</div>
    </div>`;
  await document.fonts.ready;
  return title;
}

await withChrome(async (openPage) => {
  const page = await openPage(origin, 'en');
  await page('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const { result, exceptionDetails } = await page('Runtime.evaluate', { expression: `(${draw})()`, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception.description);
  await new Promise((resolve) => setTimeout(resolve, 500));
  const { data } = await page('Page.captureScreenshot', { format: 'png' });
  writeFileSync(new URL('../app/(site)/opengraph-image.png', import.meta.url), Buffer.from(data, 'base64'));
  console.log(`Share image done: ${result.value}`);
});
