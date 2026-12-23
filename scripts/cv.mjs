// Prints /cv into public/media in every design and language with headless Chrome.
// Usage: node scripts/cv.mjs [http://localhost:3000]   (the server must be running)
import { writeFileSync } from 'node:fs';
import { withChrome } from './chrome.mjs';

const origin = process.argv[2] ?? 'http://localhost:3000';

// The site uses variable fonts, which Chrome puts into a PDF as drawings with uneven spacing.
// For printing we swap them for static ones: Google serves those to clients it does not know.
const families = { figtree: 'Figtree:wght@400;500;600;700', unbounded: 'Unbounded:wght@700;800', serif: 'Source+Serif+4:wght@400;600' };
const styles = await Promise.all(Object.entries(families).map(async ([key, query]) => {
  const response = await fetch(`https://fonts.googleapis.com/css2?family=${query}`, { headers: { 'User-Agent': 'curl' } });
  const css = await response.text();
  if (!css.includes("format('truetype')")) throw new Error(`No static font for ${key}`);
  return `${css.replace(/font-family: '.*?'/g, `font-family: 'print-${key}'`)} html, .cv { --font-${key}: 'print-${key}' !important; }`;
}));

const prepare = (locale) => `(async () => {
  const style = document.createElement('style');
  style.textContent = ${JSON.stringify(styles.join('\n'))};
  document.head.append(style);
  document.body.offsetWidth;
  await document.fonts.ready;
  const isBroken = [...document.fonts].some((font) => font.family.includes('print-') && font.status === 'error');
  return !isBroken && document.documentElement.lang === '${locale}' && document.querySelector('.cv-bar a').getAttribute('href');
})()`;

await withChrome(async (openPage) => {
  const first = await openPage(`${origin}/cv`, 'en');
  const found = await first('Runtime.evaluate', { expression: "[...document.querySelectorAll('.cv-bar input')].map((input) => input.value)", returnByValue: true });
  const designs = found.result.value;
  if (!designs.length) throw new Error(`${origin}/cv has no designs`);

  // One by one: the tabs share localStorage, which holds the language.
  for (const design of designs) for (const locale of ['cs', 'en']) {
    const page = await openPage(`${origin}/cv?design=${design}`, locale);
    await page('Emulation.setEmulatedMedia', { media: 'print' });
    const { result } = await page('Runtime.evaluate', { expression: prepare(locale), awaitPromise: true, returnByValue: true });
    if (!result.value) throw new Error(`CV ${design} ${locale} did not load`);
    const { data } = await page('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
    const pdf = Buffer.from(data, 'base64');
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== 1) throw new Error(`CV ${design} ${locale} has ${pages} pages, it must fit on one`);
    writeFileSync(new URL(`../public${result.value}`, import.meta.url), pdf);
    console.log(`CV ${design} ${locale} done`);
  }
});
