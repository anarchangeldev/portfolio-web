// Needs Node 22.18+, which runs TypeScript directly. The scripts for Redis are run by `lua`, where it is installed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { test } from 'node:test';
import catalogue from '../config/emoji.json' with { type: 'json' };
import { createApi, emojiId, KINDS, memoryStore, MINE, redisStore, storeFrom } from '../lib/articleStats.ts';

const BROWSER = 'Mozilla/5.0 (Macintosh) Safari/605.1.15';
const ids = catalogue.flatMap(({ items }) => items.map(([emoji]) => emojiId(emoji)));
const FIRE = emojiId('🔥');
const PEACH = emojiId('🍑');

const api = (store = memoryStore()) => createApi({ store, slugs: ['one', 'two'], catalogue, secret: 's' });
const post = (target, event, headers = {}) => target.POST(new Request('http://localhost/api/articles', {
  method: 'POST',
  headers: { 'user-agent': BROWSER, 'x-forwarded-for': '192.0.2.1', ...headers },
  body: typeof event === 'string' ? event : JSON.stringify(event),
}));
const react = (target, reaction, visitor = 1, type = 'react') => post(target, { slug: 'one', type, reaction }, { 'x-forwarded-for': `192.0.2.${visitor}` });
const get = (target, query = '') => target.GET(new Request(`http://localhost/api/articles${query}`));
const one = async (target) => (await get(target, '?article=one')).json();
const counts = async (target) => Object.fromEntries((await one(target)).reactions.map(({ emoji, count }) => [emoji, count]));

/** The same behaviour is expected from the memory and from the scripts in Redis. */
const hasLua = spawnSync('lua', ['-v']).status === 0;
const stores = {
  memory: async () => memoryStore(),
  redis: async (t) => redisStore((await fakeRedis(t)).url, 'secret', 'articles:production', 30_000), // starting lua for every step takes its time
};
for (const [name, open] of Object.entries(stores)) {
  const options = { skip: name === 'redis' && !hasLua && 'lua is not installed' };

  test(`${name}: counts views of each article separately`, options, async (t) => {
    const target = api(await open(t));
    await post(target, { slug: 'one', type: 'view' });
    assert.deepEqual(await (await post(target, { slug: 'one', type: 'view' })).json(), { views: 2, reactions: [] });
    assert.deepEqual(await (await get(target)).json(), { one: 2, two: 0 });
  });

  test(`${name}: adds a reaction, takes it back and never goes below zero`, options, async (t) => {
    const target = api(await open(t));
    await react(target, FIRE, 1);
    await react(target, FIRE, 2);
    await react(target, PEACH, 2);
    assert.deepEqual((await one(target)).reactions, [
      { id: PEACH, emoji: '🍑', name: { cs: 'broskev', en: 'peach' }, count: 1 },
      { id: FIRE, emoji: '🔥', name: { cs: 'oheň', en: 'fire' }, count: 2 },
    ]);
    for (let i = 0; i < 4; i++) await react(target, FIRE, 1, 'unreact');
    assert.deepEqual(await counts(target), { '🍑': 1 });
    await react(target, FIRE, 1);
    assert.deepEqual(await counts(target), { '🍑': 1, '🔥': 1 });
  });

  test(`${name}: keeps at most ${KINDS} kinds even when they come at once`, options, async (t) => {
    const target = api(await open(t));
    const answers = await Promise.all(ids.slice(0, KINDS + 10).map((id, i) => react(target, id, i)));
    assert.equal(answers.filter(({ status }) => status === 200).length, KINDS);
    assert.deepEqual(await answers.find(({ status }) => status === 409).json(), { error: 'full' });

    const { reactions } = await one(target);
    assert.equal(reactions.length, KINDS);
    // joining one that is there still works, and so does a new one in a freed place
    assert.equal((await react(target, reactions[0].id, 200)).status, 200);
    await react(target, reactions[1].id, 201, 'unreact');
    assert.equal((await react(target, ids.at(-1), 202)).status, 200);
    assert.equal((await one(target)).reactions.length, KINDS);
  });

  test(`${name}: lets one visitor add ${MINE} to an article, even at once`, options, async (t) => {
    const target = api(await open(t));
    const answers = await Promise.all(ids.slice(0, MINE + 3).map((id) => react(target, id)));
    assert.equal(answers.filter(({ status }) => status === 200).length, MINE);
    assert.deepEqual(await answers.find(({ status }) => status === 409).json(), { error: 'enough' });

    await react(target, (await one(target)).reactions[0].id, 1, 'unreact');
    assert.equal((await react(target, ids.at(-1))).status, 200);
    assert.equal((await post(target, { slug: 'two', type: 'react', reaction: FIRE })).status, 200);
  });
}

for (const [name, event] of [
  ['an unknown article', { slug: 'three', type: 'view' }],
  ['a built-in name as an article', { slug: '__proto__', type: 'view' }],
  ['an emoji instead of its id', { slug: 'one', type: 'react', reaction: '🍆' }],
  ['a letter', { slug: 'one', type: 'react', reaction: emojiId('🅰️') }],
  ['a flag', { slug: 'one', type: 'react', reaction: emojiId('🇨🇿') }],
  ['a skin tone', { slug: 'one', type: 'react', reaction: emojiId('👍🏽') }],
  ['a missing reaction', { slug: 'one', type: 'react' }],
  ['an unknown event', { slug: 'one', type: 'reset' }],
  ['something that is not JSON', 'hello'],
  ['an empty body', ''],
  ['null', 'null'],
  ['a long body', JSON.stringify({ slug: 'one', type: 'view', rest: 'x'.repeat(400) })],
]) {
  test(`refuses ${name} and writes nothing`, async () => {
    const target = api(new Proxy({}, { get: () => () => assert.fail() }));
    assert.equal((await post(target, event)).status, 400);
  });
}

test('refuses to read an unknown article', async () => {
  assert.equal((await get(api(), '?article=three')).status, 400);
});

test('refuses requests from other sites', async () => {
  assert.equal((await post(api(), { slug: 'one', type: 'view' }, { 'sec-fetch-site': 'cross-site' })).status, 403);
});

test('serves bots without counting them', async () => {
  const target = api();
  for (const agent of ['Googlebot/2.1', 'HeadlessChrome/140', '']) {
    assert.equal((await post(target, { slug: 'one', type: 'view' }, { 'user-agent': agent })).status, 200);
  }
  assert.equal((await one(target)).views, 0);
});

test('stops counting one visitor after 40 writes, not the others', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  const target = api();
  for (let i = 0; i < 45; i++) assert.equal((await post(target, { slug: 'one', type: 'view' })).status, 200);
  assert.equal((await one(target)).views, 40);
  assert.equal((await react(target, FIRE)).status, 429);

  await post(target, { slug: 'one', type: 'view' }, { 'x-forwarded-for': '192.0.2.2' });
  assert.equal((await one(target)).views, 41);
  t.mock.timers.tick(600_000);
  await post(target, { slug: 'one', type: 'view' });
  assert.equal((await one(target)).views, 42);
});

test('never passes the address to the store and changes the fingerprints with time', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 1_800_000_000_000 });
  const limits = [];
  const visitors = [];
  const target = api({ ...memoryStore(), hit: async (key) => limits.push(key), react: async (slug, id, visitor) => { visitors.push(visitor); return null; } });
  await react(target, FIRE);
  t.mock.timers.tick(600_000);
  await react(target, FIRE);
  assert.notEqual(limits[0], limits[1]);
  assert.equal(visitors[0], visitors[1]);
  t.mock.timers.tick(86_400_000);
  await react(target, FIRE);
  assert.notEqual(visitors[1], visitors[2]);
  assert.ok(limits.every((key) => /^limit:[\w-]{16}$/.test(key)) && visitors.every((key) => /^[\w-]{16}$/.test(key)));
});

test('answers 503 when the store is missing or fails', async () => {
  for (const store of [null, new Proxy({}, { get: () => async () => { throw new Error('down'); } })]) {
    const target = createApi({ store, slugs: ['one'], catalogue, secret: 's' });
    assert.equal((await get(target)).status, 503);
    assert.equal((await get(target, '?article=one')).status, 503);
    assert.equal((await post(target, { slug: 'one', type: 'view' })).status, 503);
    assert.equal((await react(target, FIRE)).status, 503);
  }
});

test('picks the store by where it runs', async () => {
  const keys = { KV_REST_API_URL: 'http://localhost:1', KV_REST_API_TOKEN: 't' };
  const built = { NODE_ENV: 'production' };
  assert.deepEqual(await storeFrom({ NODE_ENV: 'development', VERCEL_ENV: 'production', ...keys }).views(), {});
  assert.deepEqual(await storeFrom({ ...built, ARTICLE_STATS: 'memory' }).views(), {});
  assert.equal(storeFrom({ ...built, VERCEL_ENV: 'production' }), null);
  assert.equal(storeFrom({ ...built, ...keys }), null);
  await assert.rejects(storeFrom({ ...built, VERCEL_ENV: 'preview', ...keys }).views());
});

test('Redis: production and a preview share the database but not the numbers', async (t) => {
  const { url, seen } = await fakeRedis(t);
  const [live, preview] = ['articles:production', 'articles:preview'].map((space) => api(redisStore(url, 'secret', space)));
  await post(live, { slug: 'one', type: 'view' });
  assert.equal((await one(live)).views, 1);
  assert.equal((await one(preview)).views, 0);
  assert.ok(seen.some(([name, key, seconds]) => name === 'EXPIRE' && key.startsWith('articles:production:limit:') && seconds === 600));
});

test('Redis: a wrong token or a slow answer ends as 503 in time', async (t) => {
  assert.equal((await get(api(redisStore((await fakeRedis(t)).url, 'nope', 'x')))).status, 503);

  const slow = await fakeRedis(t, { delay: 5000 });
  const start = Date.now();
  assert.equal((await get(api(redisStore(slow.url, 'secret', 'x')))).status, 503);
  assert.ok(Date.now() - start < 2500);
});

/** A small Redis that speaks the REST interface of Upstash, one command at a time like the real one. */
async function fakeRedis(t, { delay = 0 } = {}) {
  const hashes = {};
  const texts = {};
  const seen = [];
  const commands = {
    HGETALL: (key) => Object.entries(hashes[key] ?? {}).flat(),
    HGET: (key, field) => hashes[key]?.[field] ?? null,
    HEXISTS: (key, field) => (hashes[key]?.[field] ? 1 : 0),
    HLEN: (key) => Object.keys(hashes[key] ?? {}).length,
    HDEL: (key, field) => Number(delete hashes[key][field]),
    HINCRBY: (key, field, by) => Number((hashes[key] ??= {})[field] = String(Number(hashes[key][field] ?? 0) + Number(by))),
    GET: (key) => texts[key] ?? null,
    INCR: (key) => Number(texts[key] = String(Number(texts[key] ?? 0) + 1)),
    DECR: (key) => Number(texts[key] = String(Number(texts[key]) - 1)),
    EXPIRE: () => 1,
    EVAL: evaluate,
  };

  /** Runs the script in real Lua. It asks for one more answer each time, so it is run again with all the answers so far. */
  function evaluate(script, keyCount, ...rest) {
    const quote = (value) => (value === null ? 'false' : typeof value === 'number' ? value : JSON.stringify(value));
    const answers = [];
    for (;;) {
      const program = `
        KEYS = {${rest.slice(0, keyCount).map(quote)}}
        ARGV = {${rest.slice(keyCount).map((value) => quote(String(value)))}}
        local answers, last = {${answers.map(quote)}}, 0
        redis = { call = function(...)
          last = last + 1
          if last > ${answers.length} then io.write('call\\n', table.concat({...}, '\\n')) os.exit(0) end
          return answers[last]
        end }
        local result = (function() ${script}
        end)()
        io.write('done\\n', result)`;
      const { stdout, stderr } = spawnSync('lua', ['-'], { input: program, encoding: 'utf8' });
      const [state, ...lines] = stdout.split('\n');
      if (state === 'done') return lines[0];
      if (state !== 'call') throw new Error(stderr);
      answers.push(commands[lines[0]](...lines.slice(1)));
    }
  }

  const server = createServer(async (request, response) => {
    let body = '';
    for await (const part of request) body += part;
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    if (request.headers.authorization !== 'Bearer secret' || request.url !== '/pipeline') return response.writeHead(401).end('{"error":"Unauthorized"}');

    const results = JSON.parse(body).map(([name, ...args]) => {
      seen.push([name, ...args]);
      try {
        return { result: commands[name](...args) };
      } catch (error) {
        return { error: `ERR ${error.message}` };
      }
    });
    response.end(JSON.stringify(results));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return { url: `http://127.0.0.1:${server.address().port}`, seen };
}
