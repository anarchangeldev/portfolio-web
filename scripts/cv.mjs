// Prints /cv into public/media/lukas-petracek-cv-{cs,en}.pdf with headless Chrome.
// Usage: node scripts/cv.mjs [http://localhost:3000]   (the server must be running)
import { writeFileSync } from 'node:fs';
import { withChrome } from './chrome.mjs';

const origin = process.argv[2] ?? 'http://localhost:3000';

await withChrome(async (openPage) => {
  for (const locale of ['cs', 'en']) {
    const page = await openPage(`${origin}/cv`, locale);
    const ready = await page('Runtime.evaluate', { expression: `document.fonts.ready.then(() => document.documentElement.lang === '${locale}' && !!document.querySelector('.cv'))`, awaitPromise: true, returnByValue: true });
    if (!ready.result.value) throw new Error(`${origin}/cv did not load in ${locale}`);
    const { data } = await page('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
    writeFileSync(new URL(`../public/media/lukas-petracek-cv-${locale}.pdf`, import.meta.url), Buffer.from(data, 'base64'));
    console.log(`CV ${locale} done`);
  }
});
