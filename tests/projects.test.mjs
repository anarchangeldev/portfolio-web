// A new project has to be added in several places. TypeScript asks for its picture and page, these tests for the rest.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const exists = (path) => existsSync(new URL(path, root));

// The code imports like the bundler allows: `@/` is the root and `.ts` is left out
registerHooks({
  resolve(specifier, context, next) {
    if (!/^(@\/|\.)/.test(specifier) || context.parentURL?.includes('/node_modules/')) return next(specifier, context);
    const url = specifier.startsWith('@/') ? new URL(specifier.slice(2), root) : new URL(specifier, context.parentURL);
    return next(!existsSync(url) && existsSync(new URL(`${url}.ts`)) ? `${url}.ts` : url.href, context);
  },
});
const { categories, isDraft, listed, orbit, projects, slugs } = await import('../config/site.ts');
const { articles } = await import('../config/articles.ts');
const { default: sitemap } = await import('../app/sitemap.ts');
const { execute } = await import('../components/terminal/shell.ts');

test('every slug has its project, in the same order', () => {
  assert.deepEqual(projects.map(({ slug }) => slug), [...slugs]);
});

const drafts = projects.filter(isDraft).map(({ slug }) => slug);
const finished = slugs.filter((slug) => !drafts.includes(slug));
const inSitemap = sitemap().map(({ url }) => new URL(url).pathname);

test('every finished project and article has a share image (node scripts/og.mjs)', () => {
  const files = [...finished, ...articles.map(({ slug }) => `article-${slug}`)].map((name) => `public/share/${name}.png`);
  assert.deepEqual(files.filter((file) => !exists(file)), []);
});

test('the list of all projects has every project exactly once', () => {
  assert.deepEqual(categories.flatMap(({ ids }) => ids).sort(), [...slugs, 'dl'].sort());
  assert.deepEqual(listed.map(({ id }) => id).sort(), [...slugs, 'dl'].sort());
});

test('the button on the home page counts all of them', () => {
  assert.match(read('components/site/ProjectTiles.tsx'), /href="\/projects">\{tx\(ui\.back\)\} \(\{listed\.length\}\)/);
});

test('only dl leads out, to its repository', () => {
  const outside = listed.filter(({ href }) => href !== undefined);
  assert.deepEqual(outside.map(({ id, href }) => [id, href]), [['dl', 'https://github.com/anarchangeldev/cc-progress-widget']]);
});

test('seven different projects circle in the hero, without Jarvis', () => {
  assert.equal(new Set(orbit).size, 7);
  assert.ok(orbit.includes('hashheater') && !orbit.includes('jarvis'));
});

test('the sitemap has every page of a project, except the drafts', () => {
  assert.ok(inSitemap.includes('/projects'));
  assert.deepEqual(inSitemap.filter((path) => path.startsWith('/projects/')).sort(), finished.map((slug) => `/projects/${slug}`).sort());
});

test('HashHeater stays a draft until its texts are approved, and no filler text is left', () => {
  assert.deepEqual(drafts, ['hashheater']);
  assert.doesNotMatch(['config/site.ts', 'config/drafts.ts', 'components/site/ProjectPage.tsx'].map(read).join(), /lorem ipsum/i);
  assert.match(read('app/(site)/projects/[slug]/page.tsx'), /isDraft\(project\)\) return .*robots: \{ index: false \}/);
});

test('no redirect hides the page with all projects', () => {
  assert.doesNotMatch(read('next.config.ts'), /source: '\/projects'/);
});

test('the share image of the site shows every project', () => {
  const order = read('scripts/og.mjs').match(/const order = \[(.*)\]/)[1];
  assert.deepEqual(slugs.filter((slug) => !order.includes(`'${slug}'`)), []);
});

test('the terminal knows every project by name', () => {
  const state = { locale: 'en', theme: 'web', path: [], solved: [], isWiped: false, isInVim: false, history: [] };
  assert.deepEqual(slugs.filter((slug) => execute(slug, state).failed), []);
});

test('pictures on the project pages exist', () => {
  const files = [...read('components/site/ProjectPage.tsx').matchAll(/<Shot\b[^>]*? file="([^"]+)"/g)].map(([, file]) => `public/media/${file}.webp`);
  assert.ok(files.length > 0);
  assert.deepEqual(files.filter((file) => !exists(file)), []);
});

test('every project with a public repository shows its releases', () => {
  const withReleases = [...read('lib/releases.ts').matchAll(/^  (\w+): \{ repo:/gm)].map(([, slug]) => slug);
  assert.deepEqual(projects.filter(({ slug, repo }) => repo && !withReleases.includes(slug)).map(({ slug }) => slug), []);
  assert.equal(read('components/site/ProjectPage.tsx').match(/<News /g).length, withReleases.length);
});

test('the handbook describes every project', () => {
  const handbook = read('docs/prirucka.md');
  assert.deepEqual(projects.filter(({ name }) => !handbook.includes(`\n### ${name}\n`)).map(({ name }) => name), []);
});

test('the template of a project page stays out of the site', () => {
  const code = ['app', 'components', 'config', 'lib'].flatMap((dir) => readdirSync(new URL(dir, root), { recursive: true }).filter((file) => /\.tsx?$/.test(file)).map((file) => `${dir}/${file}`));
  assert.deepEqual(code.filter((file) => read(file).includes('sablona-projektu')), []);
});
