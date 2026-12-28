import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { blocksOf, fetchReleases, pickReleases } from '../lib/releases.ts';

const ACCOUNT = 'https://github.com/someone';
const release = (version, more = {}) => ({ tag_name: `v${version}`, name: `app ${version}`, draft: false, prerelease: false, created_at: `2026-12-0${version[0]}T10:00:00Z`, body: `About ${version}.`, ...more });
const versions = (list) => list.map(({ version }) => version);
const body = (text) => pickReleases([release('1.0', { body: text })])[0]?.body;

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });
const answer = (respond) => {
  const calls = [];
  globalThis.fetch = async (url, options) => { calls.push({ url, options }); return respond(); };
  return calls;
};

test('takes all releases, the latest first, whatever the order', () => {
  assert.deepEqual(versions(pickReleases(['2.0', '5.0', '1.0', '4.0', '3.0'].map((v) => release(v)))), ['5.0', '4.0', '3.0', '2.0', '1.0']);
});

test('stops at the twenty latest and counts only those it can show', () => {
  const day = (n) => ({ created_at: new Date(Date.UTC(2026, 0, n)).toISOString() });
  const list = [release('0.0', { ...day(31), draft: true }), ...Array.from({ length: 25 }, (_, i) => release(`1.${i + 1}`, day(i + 1)))];
  const shown = versions(pickReleases(list));
  assert.equal(shown.length, 20);
  assert.deepEqual([shown[0], shown.at(-1)], ['1.25', '1.6']);
});

test('leaves out drafts, prereleases and releases without a description', () => {
  const list = [
    release('9.0', { draft: true }), release('8.0', { prerelease: true }), release('7.0', { body: '' }),
    release('6.0', { body: null }), release('5.0', { body: ' \n<!-- generated -->\n' }), release('4.0'), null,
  ];
  assert.deepEqual(versions(pickReleases(list)), ['4.0']);
});

test('dates a release by its commit, not by the day it was published', () => {
  const [first] = pickReleases([release('1.0', { published_at: '2027-01-01T00:00:00Z' })]);
  assert.equal(first.date, '2026-12-01T10:00:00Z');
});

test('uses the tag when a release has no name', () => {
  assert.equal(pickReleases([release('1.0', { name: '' })])[0].name, 'v1.0');
});

test('splits the languages at the Czech heading', () => {
  assert.deepEqual(body('Hello.\r\n\r\n## Česky\r\n\r\nAhoj.\r\n'), { en: [{ text: ['Hello.'] }], cs: [{ text: ['Ahoj.'] }] });
});

test('shows English when Czech is missing or empty, and the other way round', () => {
  const en = [{ text: ['Hello.'] }];
  assert.deepEqual(body('Hello.'), { en, cs: en });
  assert.deepEqual(body('Hello.\n\n## Česky\n'), { en, cs: en });
  assert.deepEqual(body('## Česky\n\nAhoj.').en, [{ text: ['Ahoj.'] }]);
});

test('drops the closing lines about installing in both languages, never the only paragraph', () => {
  const footer = 'Read `tok explain doctor` for the details.\n\nInstall with `brew install a/tap/tokward`, upgrade with `brew upgrade tokward`.\n\nFull list of changes: [CHANGELOG.md](https://github.com/a/b/CHANGELOG.md).';
  const cleaned = body(`New.\n\n- **\`tok doctor\`** checks.\n\n${footer}\n\n## Česky\n\nNové.\n\n${footer}`);
  assert.deepEqual(cleaned.en, [{ text: ['New.'] }, { isOrdered: false, items: [[{ bold: [{ code: 'tok doctor' }] }, ' checks.']] }]);
  assert.deepEqual(cleaned.cs, [{ text: ['Nové.'] }]);
  assert.equal(body('Now with `brew install a/tap/tokward`.').en.length, 1);
  assert.equal(body('New.\n\n- `brew install x` works.').en.length, 2);
});

test('reads paragraphs, lists and code', () => {
  assert.deepEqual(blocksOf('One\ntwo.\n1. a\n2. b\n   more\n- c\n\n### Head\n```bash\n**x**\n\ny\n```'), [
    { text: ['One two.'] },
    { isOrdered: true, items: [['a'], ['b more']] },
    { isOrdered: false, items: [['c']] },
    { text: [{ bold: ['Head'] }] },
    { code: '**x**\n\ny' },
  ]);
});

test('knows what stays visible in a folded release', () => {
  const intro = (text) => pickReleases([release('1.0', { body: text })])[0].intro.en;
  assert.equal(intro('New.\n\n- one\n- two'), 1);
  assert.equal(intro('New.'), 1);
  assert.equal(intro('## Hello\n\nNew.\n\n- one'), 2);
  assert.equal(intro('**Big** news.\n\nMore.'), 1);
});

test('a release without an opening sentence is never folded into nothing', () => {
  for (const text of ['- one\n- two', '## Fixes\n\n- one\n\nMore.', '```\ncode\n```\n\nMore.', '## Only a heading']) {
    const [{ body, intro }] = pickReleases([release('1.0', { body: text })]);
    assert.equal(intro.en, body.en.length, text);
  }
});

test('each language has its own opening', () => {
  assert.deepEqual(pickReleases([release('1.0', { body: 'New.\n\n- one\n\n## Česky\n\n- jedna\n\nDalší.' })])[0].intro, { cs: 2, en: 1 });
});

test('keeps HTML as text and lets only https addresses become links', () => {
  assert.deepEqual(blocksOf('<img src=x onerror=alert(1)><script>x</script>'), [{ text: ['<img src=x onerror=alert(1)><script>x</script>'] }]);
  for (const address of ['javascript:alert', 'JaVaScRiPt:x', 'data:text/html,x', 'http://example.com', '//example.com', '/cv', 'https://user:secret@example.com', 'https:']) {
    assert.deepEqual(blocksOf(`[here](${address})`), [{ text: ['here'] }], address);
  }
  assert.deepEqual(blocksOf('[here](https://example.com/a)'), [{ text: [{ href: 'https://example.com/a', text: ['here'] }] }]);
  assert.deepEqual(blocksOf('![spy](https://example.com/pixel.png)'), []);
});

test('survives a hostile body quickly', () => {
  const started = Date.now();
  for (const piece of ['**', '`', '[', '[a](', '<!--', '- ', '![', '\n\n', '# ']) body(`Hi ${piece.repeat(200_000)}`);
  assert.ok(Date.now() - started < 2000);
});

test('never links to the private repository', () => {
  const [{ body: { en } }] = pickReleases([release('1.0', { body: '[one](https://github.com/Someone/sidequest/issues/1) [two](https://github.com/someone/sidequest-docs)' })], `${ACCOUNT}/sidequest`);
  assert.deepEqual(en, [{ text: ['one', ' ', { href: 'https://github.com/someone/sidequest-docs', text: ['two'] }] }]);
});

test('Sidequest asks only with its own token and gives no address', async () => {
  const calls = answer(() => Response.json([release('1.0')]));
  assert.deepEqual(await fetchReleases('sidequest', ACCOUNT, { GITHUB_TOKEN: 'other' }), { list: [] });
  assert.equal(calls.length, 0);

  const result = await fetchReleases('sidequest', ACCOUNT, { SIDEQUEST_RELEASES_TOKEN: 'secret' });
  assert.equal(calls[0].options.headers.Authorization, 'Bearer secret');
  assert.deepEqual([versions(result.list), result.all], [['1.0'], undefined]);
  assert.ok(!JSON.stringify(result).includes('secret'));
});

test('a public project works without a token and never uses the one for Sidequest', async () => {
  const calls = answer(() => Response.json([release('1.0')]));
  const result = await fetchReleases('tokward', ACCOUNT, { SIDEQUEST_RELEASES_TOKEN: 'secret' });
  assert.equal(calls[0].options.headers.Authorization, undefined);
  assert.equal(calls[0].url, 'https://api.github.com/repos/someone/tokward/releases?per_page=20');
  assert.equal(result.all, `${ACCOUNT}/tokward/releases`);
});

test('a project without releases of its own never asks', async () => {
  const calls = answer(() => assert.fail());
  assert.deepEqual(await fetchReleases('server', ACCOUNT, {}), { list: [] });
  assert.equal(calls.length, 0);
});

test('throws without the token in the message when GitHub fails', async () => {
  const env = { SIDEQUEST_RELEASES_TOKEN: 'secret' };
  for (const respond of [
    () => new Response('{}', { status: 403 }), () => new Response('', { status: 500 }), () => Response.json({ message: 'odd' }),
    () => new Response('not json'), () => { throw new TypeError('fetch failed'); },
  ]) {
    answer(respond);
    await assert.rejects(fetchReleases('sidequest', ACCOUNT, env), (e) => !`${e.stack}${e.cause}`.includes('secret'));
  }
});

test('gives up when GitHub never answers', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  answer(() => new Promise(() => {}));
  const waiting = assert.rejects(fetchReleases('tokward', ACCOUNT, {}), /too long/);
  t.mock.timers.tick(3000);
  await waiting;
});
