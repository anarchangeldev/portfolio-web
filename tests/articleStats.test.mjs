// Needs Node 22.18+, which runs TypeScript directly.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { reactions } from '../config/site.ts';
import { createApi, memoryStore, redisStore, storeFrom } from '../lib/articleStats.ts';

const BROWSER = 'Mozilla/5.0 (Macintosh) Safari/605.1.15';
const api = (store = memoryStore()) => createApi({ store, slugs: ['one', 'two'], reactions: ['fire', 'laugh'], secret: 's' });
const post = (target, event, headers = {}) => target.POST(new Request('http://localhost/api/articles', {
  method: 'POST',
  headers: { 'user-agent': BROWSER, 'x-forwarded-for': '192.0.2.1', ...headers },
  body: typeof event === 'string' ? event : JSON.stringify(event),
}));
const stats = async (target) => (await target.GET()).json();

test('counts views of each article separately', async () => {
  const target = api();
  await post(target, { slug: 'one', type: 'view' });
  const response = await post(target, { slug: 'one', type: 'view' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    one: { views: 2, reactions: { fire: 0, laugh: 0 } },
    two: { views: 0, reactions: { fire: 0, laugh: 0 } },
  });
});

test('adds a reaction, takes it back and never goes below zero', async () => {
  const target = api();
  await post(target, { slug: 'one', type: 'react', reaction: 'fire' });
  assert.equal((await stats(target)).one.reactions.fire, 1);
  for (let i = 0; i < 3; i++) await post(target, { slug: 'one', type: 'unreact', reaction: 'fire' });
  assert.equal((await stats(target)).one.reactions.fire, 0);
  await post(target, { slug: 'one', type: 'react', reaction: 'fire' });
  assert.equal((await stats(target)).one.reactions.fire, 1);
});

for (const [name, event] of [
  ['an unknown article', { slug: 'three', type: 'view' }],
  ['a built-in name as an article', { slug: '__proto__', type: 'view' }],
  ['an unknown reaction', { slug: 'one', type: 'react', reaction: 'views' }],
  ['a missing reaction', { slug: 'one', type: 'react' }],
  ['an unknown event', { slug: 'one', type: 'reset' }],
  ['something that is not JSON', 'hello'],
  ['an empty body', ''],
  ['null', 'null'],
  ['a long body', JSON.stringify({ slug: 'one', type: 'view', rest: 'x'.repeat(400) })],
]) {
  test(`refuses ${name} and writes nothing`, async () => {
    const target = api({ counts: () => assert.fail(), add: () => assert.fail(), hit: () => assert.fail() });
    assert.equal((await post(target, event)).status, 400);
  });
}

test('offers only pictures that cannot spell anything', () => {
  assert.equal(reactions.map(({ emoji }) => emoji).join(''), '🔥😂🧠🤝🍆🍑');
});

test('takes the name of a reaction, never an emoji', async () => {
  const target = createApi({ store: memoryStore(), slugs: ['one'], reactions: reactions.map(({ id }) => id), secret: 's' });
  for (const reaction of ['🍆', '🅰️', '🇨🇿', 'A']) assert.equal((await post(target, { slug: 'one', type: 'react', reaction })).status, 400);
  for (const { id } of reactions) assert.equal((await post(target, { slug: 'one', type: 'react', reaction: id })).status, 200);
});

test('refuses requests from other sites', async () => {
  const response = await post(api(), { slug: 'one', type: 'view' }, { 'sec-fetch-site': 'cross-site' });
  assert.equal(response.status, 403);
});

test('serves bots without counting them', async () => {
  const target = api();
  for (const agent of ['Googlebot/2.1', 'HeadlessChrome/140', '']) {
    assert.equal((await post(target, { slug: 'one', type: 'view' }, { 'user-agent': agent })).status, 200);
  }
  assert.equal((await stats(target)).one.views, 0);
});

test('stops counting one visitor after 40 writes, not the others', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  const target = api();
  for (let i = 0; i < 45; i++) assert.equal((await post(target, { slug: 'one', type: 'view' })).status, 200);
  assert.equal((await stats(target)).one.views, 40);
  assert.equal((await post(target, { slug: 'one', type: 'react', reaction: 'fire' })).status, 429);

  await post(target, { slug: 'one', type: 'view' }, { 'x-forwarded-for': '192.0.2.2' });
  assert.equal((await stats(target)).one.views, 41);
  t.mock.timers.tick(600_000);
  await post(target, { slug: 'one', type: 'view' });
  assert.equal((await stats(target)).one.views, 42);
});

test('never passes the address to the store and changes the fingerprint with time', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  const keys = [];
  const target = api({ ...memoryStore(), hit: async (key) => keys.push(key) });
  await post(target, { slug: 'one', type: 'view' });
  t.mock.timers.tick(600_000);
  await post(target, { slug: 'one', type: 'view' });
  assert.notEqual(keys[0], keys[1]);
  assert.ok(keys.every((key) => /^limit:[\w-]{16}$/.test(key)));
});

test('answers 503 when the store is missing or fails', async () => {
  const fail = async () => { throw new Error('down'); };
  for (const store of [null, { counts: fail, add: fail, hit: fail }]) {
    const target = createApi({ store, slugs: ['one'], reactions: ['fire'], secret: 's' });
    assert.equal((await target.GET()).status, 503);
    assert.equal((await post(target, { slug: 'one', type: 'view' })).status, 503);
  }
});

test('picks the store by where it runs', async () => {
  const keys = { KV_REST_API_URL: 'http://localhost:1', KV_REST_API_TOKEN: 't' };
  const built = { NODE_ENV: 'production' };
  assert.deepEqual(await storeFrom({ NODE_ENV: 'development', VERCEL_ENV: 'production', ...keys }).counts(), {});
  assert.deepEqual(await storeFrom({ ...built, ARTICLE_STATS: 'memory' }).counts(), {});
  assert.equal(storeFrom({ ...built, VERCEL_ENV: 'production' }), null);
  assert.equal(storeFrom({ ...built, ...keys }), null);
  await assert.rejects(storeFrom({ ...built, VERCEL_ENV: 'preview', ...keys }).counts());
});

/** A small Redis that speaks the REST interface of Upstash. */
async function fakeRedis(t, { delay = 0 } = {}) {
  const hashes = {}, numbers = {}, seen = [];
  const run = ([name, key, ...rest]) => {
    switch (name) {
      case 'HGETALL': return { result: Object.entries(hashes[key] ?? {}).flatMap(([field, n]) => [field, String(n)]) };
      case 'HINCRBY': return { result: (hashes[key] ??= {})[rest[0]] = (hashes[key][rest[0]] ?? 0) + rest[1] };
      case 'INCR': return { result: numbers[key] = (numbers[key] ?? 0) + 1 };
      case 'EXPIRE': return { result: 1 };
      default: return { error: 'ERR unknown command' };
    }
  };
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    const commands = JSON.parse(body);
    seen.push(...commands);
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    const isAllowed = request.headers.authorization === 'Bearer secret' && request.url === '/pipeline';
    response.writeHead(isAllowed ? 200 : 401).end(JSON.stringify(isAllowed ? commands.map(run) : { error: 'Unauthorized' }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return { url: `http://127.0.0.1:${server.address().port}`, seen };
}

test('Redis: production and a preview share the database but not the numbers', async (t) => {
  const { url, seen } = await fakeRedis(t);
  const [live, preview] = ['articles:production', 'articles:preview'].map((space) => api(redisStore(url, 'secret', space)));
  await post(live, { slug: 'one', type: 'view' });
  await post(live, { slug: 'one', type: 'react', reaction: 'fire' });
  assert.deepEqual((await stats(live)).one, { views: 1, reactions: { fire: 1, laugh: 0 } });
  assert.deepEqual((await stats(preview)).one, { views: 0, reactions: { fire: 0, laugh: 0 } });
  assert.ok(seen.some(([name, key, seconds]) => name === 'EXPIRE' && key.startsWith('articles:production:limit:') && seconds === 600));
});

test('Redis: a wrong token or a slow answer ends as 503 in time', async (t) => {
  const wrong = await fakeRedis(t);
  assert.equal((await api(redisStore(wrong.url, 'nope', 'x')).GET()).status, 503);

  const slow = await fakeRedis(t, { delay: 5000 });
  const start = Date.now();
  assert.equal((await api(redisStore(slow.url, 'secret', 'x')).GET()).status, 503);
  assert.ok(Date.now() - start < 2500);
});
