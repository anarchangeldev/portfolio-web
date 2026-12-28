// Draws the share images from the home page: its font, colours, texts and illustrations.
// The site gets app/(site)/opengraph-image.png, every project public/share/<slug>.png,
// every article public/share/article-<slug>.png, the terminal app/(terminal)/terminal/opengraph-image.png.
// Usage: node scripts/og.mjs [http://localhost:3000]   (the server must be running)
import { mkdirSync, writeFileSync } from 'node:fs';
import { withChrome } from './chrome.mjs';

const origin = process.argv[2] ?? 'http://localhost:3000';

/** Runs in the page: replaces it with the 1200 × 630 card of the site. */
async function drawSite() {
  // eight places, one for each project; Jarvis and the tree are the strongest pictures, so they get the middle of the card
  const order = ['server', 'tabule', 'jarvis', 'avitus', 'tokward', 'sidequest', 'portfolio', 'hashheater'];
  const tile = (slug) => {
    const source = document.querySelector(`.moon[href$="/${slug}"] .tile`) ?? document.querySelector(`.tiles a[href$="/${slug}"] .pic`);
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

/** The same for one project: its colour, name, blurb and illustration. */
async function drawProject(slug) {
  const tile = document.querySelector(`.tiles a[href$="/${slug}"]`);
  const { backgroundColor, color } = getComputedStyle(tile.querySelector('.pic'));
  // the trunk of the tree has to reach the bottom edge
  const top = slug === 'avitus' ? 165 : 125;
  document.body.innerHTML = `
    <style>
      .card { position: fixed; inset: 0; width: 1200px; height: 630px; overflow: hidden; }
      .card > * { position: absolute; left: 64px; margin: 0; }
      .card-site { top: 58px; font: 700 32px var(--font-display); }
      .card > .card-art { left: auto; right: -10px; width: 640px; height: 400px; overflow: visible; rotate: -6deg; }
      .card-text { bottom: 60px; width: 510px; }
      .card-name { margin: 0 0 22px -2px; font: 700 72px/1 var(--font-display); letter-spacing: -.03em; }
      .card-blurb { margin: 0; font: 600 34px/1.3 var(--font-text); }
    </style>
    <div class="card" style="background:${backgroundColor};color:${color}">
      <p class="card-site">anarchangel.cz</p>
      <svg class="card-art" style="top:${top}px" viewBox="0 0 320 200">${tile.querySelector('svg').innerHTML}</svg>
      <div class="card-text">
        <p class="card-name">${tile.querySelector('h3').textContent}</p>
        <p class="card-blurb">${tile.querySelector('p').textContent}</p>
      </div>
    </div>`;
  await document.fonts.ready;
  return slug;
}

/** One article: the colour and picture from the list, with its title. */
async function drawArticle(slug) {
  const post = document.querySelector(`.posts a[href$="/${slug}"]`);
  const { backgroundColor, color } = getComputedStyle(post.querySelector('.pic'));
  const svg = post.querySelector('svg');
  document.body.innerHTML = `
    <style>
      .card { position: fixed; inset: 0; width: 1200px; height: 630px; overflow: hidden; }
      .card > * { position: absolute; left: 64px; margin: 0; }
      .card-site { top: 58px; font: 700 32px var(--font-display); }
      .card > .card-art { left: auto; right: 0; top: 150px; width: 520px; height: 325px; overflow: visible; rotate: -6deg; }
      .card-title { bottom: 60px; width: 590px; font: 700 60px/1.12 var(--font-display); letter-spacing: -.03em; }
    </style>
    <div class="card" style="background:${backgroundColor};color:${color}">
      <p class="card-site">anarchangel.cz</p>
      <svg class="card-art" viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>
      <p class="card-title">${post.querySelector('h2').textContent}</p>
    </div>`;
  await document.fonts.ready;
  return slug;
}

/** The terminal as it is, only larger and with a command waiting. */
async function drawTerminal() {
  const style = document.createElement('style');
  style.textContent = `
    html { font-size: 25px; overflow: hidden; scrollbar-width: none; }
    .term header, .term main { max-width: none; padding-inline: 64px; }
    .term header { padding-block: 40px 10px; }
    .term header button, .back, .term nav, .term form, .art small { display: none; }
    .brand { font-size: 32px; }
    .out .arts { max-width: none; gap: 20px; }
    .share { margin-top: 24px; }
    .share i { display: inline-block; width: 1ch; height: 1.2em; vertical-align: -.2em; background: var(--t-main); }`;
  document.head.append(style);
  document.querySelector('.log').insertAdjacentHTML('beforeend', '<p class="share"><b class="good">~</b> cat ~/vault/letter<i></i></p>');
  await document.fonts.ready;
  return 'terminal';
}

await withChrome(async (openPage) => {
  const shoot = async (expression, file, path = '') => {
    const page = await openPage(origin + path, 'en');
    await page('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    const { result, exceptionDetails } = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception.description);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { data } = await page('Page.captureScreenshot', { format: 'png' });
    writeFileSync(new URL(`../${file}`, import.meta.url), Buffer.from(data, 'base64'));
    console.log(`${file}: ${result.value}`);
  };

  const slugsOf = async (links, path = '') => {
    const page = await openPage(origin + path, 'en');
    const { result } = await page('Runtime.evaluate', { expression: `[...document.querySelectorAll('${links}')].map((a) => a.pathname.split('/').pop())`, returnByValue: true });
    return result.value;
  };
  // a project whose texts still wait for approval has no share image yet
  const [projects, articles] = await Promise.all([slugsOf('.tiles a:not([data-draft])'), slugsOf('.posts a', '/articles')]);
  mkdirSync(new URL('../public/share/', import.meta.url), { recursive: true });
  await Promise.all([
    shoot(`(${drawSite})()`, 'app/(site)/opengraph-image.png'),
    shoot(`(${drawTerminal})()`, 'app/(terminal)/terminal/opengraph-image.png', '/terminal'),
    ...projects.map((slug) => shoot(`(${drawProject})('${slug}')`, `public/share/${slug}.png`)),
    ...articles.map((slug) => shoot(`(${drawArticle})('${slug}')`, `public/share/article-${slug}.png`, '/articles')),
  ]);
});
