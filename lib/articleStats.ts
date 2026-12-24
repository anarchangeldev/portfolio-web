import { createHmac } from 'node:crypto';

/** What is under an article. Reactions nobody uses are left out. */
export interface Stats { views: number; reactions: Reaction[] }
export interface Reaction extends Emoji { count: number }
export interface Emoji { id: string; emoji: string; name: { cs: string; en: string } }

/** One category of config/emoji.json, made by scripts/emoji.mjs. */
export interface Category { id: string; items: [emoji: string, cs: string, en: string, csWords: string, enWords: string][] }

/** The code points in hex; this is the name of the counter, so it must not change. */
export const emojiId = (emoji: string) => [...emoji].map((char) => char.codePointAt(0)!.toString(16)).filter((code) => code !== 'fe0f').join('-');

/** `full` = no room for another kind under the article, `enough` = this visitor has added enough of them. */
export type Refusal = 'full' | 'enough';

export interface Store {
  views(): Promise<Record<string, number>>;
  view(slug: string): Promise<unknown>;
  /** Counts by the id of the emoji. */
  reactions(slug: string): Promise<Record<string, number>>;
  /** Checks both limits and adds in one step, so two people at once can't get over them. */
  react(slug: string, id: string, visitor: string): Promise<Refusal | null>;
  /** Never goes below zero; a reaction at zero is forgotten. */
  unreact(slug: string, id: string, visitor: string): Promise<unknown>;
  /** Counts a write under a key that disappears after the given time. */
  hit(key: string, seconds: number): Promise<number>;
}

export const KINDS = 20;
export const MINE = 10;
const DAY = 86_400;

/** For development and tests; forgets everything when the process ends. */
export function memoryStore(): Store {
  const views: Record<string, number> = {};
  const reactions = new Map<string, Map<string, number>>();
  const temporary = new Map<string, { count: number; until: number }>();
  const of = (slug: string) => reactions.get(slug) ?? reactions.set(slug, new Map()).get(slug)!;
  const read = (key: string) => {
    const found = temporary.get(key);
    return found && found.until > Date.now() ? found : null;
  };

  return {
    views: async () => ({ ...views }),
    view: async (slug) => { views[slug] = (views[slug] ?? 0) + 1; },
    reactions: async (slug) => Object.fromEntries(of(slug)),
    react: async (slug, id, visitor) => {
      const key = `mine:${slug}:${visitor}`;
      const mine = read(key)?.count ?? 0;
      const counts = of(slug);
      if (mine >= MINE) return 'enough';
      if (!counts.has(id) && counts.size >= KINDS) return 'full';
      temporary.set(key, { count: mine + 1, until: Date.now() + DAY * 1000 });
      counts.set(id, (counts.get(id) ?? 0) + 1);
      return null;
    },
    unreact: async (slug, id, visitor) => {
      const counts = of(slug);
      const count = counts.get(id);
      if (!count) return;
      const mine = read(`mine:${slug}:${visitor}`);
      if (mine && mine.count > 0) mine.count--;
      if (count > 1) counts.set(id, count - 1);
      else counts.delete(id);
    },
    hit: async (key, seconds) => {
      const old = read(key);
      temporary.set(key, { count: (old?.count ?? 0) + 1, until: old?.until ?? Date.now() + seconds * 1000 });
      return (old?.count ?? 0) + 1;
    },
  };
}

// Redis runs a script as one step. KEYS: reactions of the article, how many this visitor added. ARGV: id, KINDS, MINE, seconds.
const REACT = `
if tonumber(redis.call('GET', KEYS[2]) or '0') >= tonumber(ARGV[3]) then return 'enough' end
if redis.call('HEXISTS', KEYS[1], ARGV[1]) == 0 and redis.call('HLEN', KEYS[1]) >= tonumber(ARGV[2]) then return 'full' end
redis.call('INCR', KEYS[2])
redis.call('EXPIRE', KEYS[2], ARGV[4])
redis.call('HINCRBY', KEYS[1], ARGV[1], 1)
return 'ok'`;

const UNREACT = `
local count = tonumber(redis.call('HGET', KEYS[1], ARGV[1]) or '0')
if count < 1 then return 'ok' end
if tonumber(redis.call('GET', KEYS[2]) or '0') > 0 then redis.call('DECR', KEYS[2]) end
if count == 1 then redis.call('HDEL', KEYS[1], ARGV[1]) else redis.call('HINCRBY', KEYS[1], ARGV[1], -1) end
return 'ok'`;

/** Redis behind the REST interface that Upstash uses (`/pipeline`), hosted there or on a server of our own. Everything lives under `space`, so a preview can share the database with production. */
export function redisStore(url: string, token: string, space: string, timeout = 1500): Store {
  async function run(...commands: (string | number)[][]) {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
      cache: 'no-store',
      signal: AbortSignal.timeout(timeout),
    });
    if (!response.ok) throw new Error(`Redis answered ${response.status}`);

    const results: { result?: unknown; error?: string }[] = await response.json();
    const failed = results.find(({ error }) => error);
    if (failed) throw new Error(failed.error);
    return results.map(({ result }) => result);
  }

  async function hash(key: string) {
    const [flat] = await run(['HGETALL', `${space}:${key}`]) as [string[] | null];
    const pairs = flat ?? [];
    return Object.fromEntries(pairs.flatMap((field, i) => (i % 2 ? [] : [[field, Number(pairs[i + 1])]])));
  }

  const script = async (code: string, slug: string, id: string, visitor: string) => (
    await run(['EVAL', code, 2, `${space}:reactions:${slug}`, `${space}:mine:${slug}:${visitor}`, id, KINDS, MINE, DAY]))[0];

  return {
    views: () => hash('views'),
    view: (slug) => run(['HINCRBY', `${space}:views`, slug, 1]),
    reactions: (slug) => hash(`reactions:${slug}`),
    react: async (slug, id, visitor) => {
      const result = await script(REACT, slug, id, visitor);
      return result === 'full' || result === 'enough' ? result : null;
    },
    unreact: (slug, id, visitor) => script(UNREACT, slug, id, visitor),
    hit: async (key, seconds) => Number((await run(['INCR', `${space}:${key}`], ['EXPIRE', `${space}:${key}`, seconds]))[0]),
  };
}

type Env = Record<string, string | undefined>;

/** The address and the token of any Redis with that interface. Without them the deployed site has no counters. */
export function storeFrom(env: Env): Store | null {
  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token, VERCEL_ENV: place } = env;
  // development never touches the real database, not even with the variables pulled from Vercel
  if (env.NODE_ENV !== 'production' || env.ARTICLE_STATS === 'memory') return memoryStore();
  // not knowing production from a preview would mix their numbers
  if (!url || !token || (place !== 'production' && place !== 'preview')) return null;

  return redisStore(url, token, `articles:${place}`);
}

const WINDOW = 600;
const LIMIT = 40;
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embed|curl|wget|python|scrapy|axios|node|^$/i;

interface Options { store: Store | null; slugs: string[]; catalogue: Category[]; secret: string }

/** Both methods of /api/articles. Only known articles and emoji from the catalogue get through. */
export function createApi({ store, slugs, catalogue, secret }: Options) {
  const known = new Map(catalogue.flatMap(({ items }) => items.map(([emoji, cs, en]) => [emojiId(emoji), { emoji, name: { cs, en } }] as const)));
  const off = () => answer({ error: 'unavailable' }, 503);

  async function statsOf(slug: string): Promise<Stats> {
    const [views, counts] = await Promise.all([store!.views(), store!.reactions(slug)]);
    // always in the order of the catalogue, so the order can't say anything either
    const reactions = [...known].flatMap(([id, emoji]) => (counts[id] > 0 ? [{ id, ...emoji, count: counts[id] }] : []));
    return { views: views[slug] ?? 0, reactions };
  }

  /** A fingerprint of who is writing. Its salt changes every `seconds`, and the fingerprint with it. */
  function visitor(request: Request, seconds: number, headers: string[]) {
    const salt = createHmac('sha256', secret).update(`salt ${seconds} ${Math.floor(Date.now() / 1000 / seconds)}`).digest();
    const text = headers.map((name) => request.headers.get(name) ?? '').join('\n');
    return createHmac('sha256', salt).update(text).digest('base64url').slice(0, 16);
  }

  /** Without an article the views of all of them, for the list. */
  async function GET(request: Request) {
    const slug = new URL(request.url).searchParams.get('article');
    if (slug !== null && !slugs.includes(slug)) return answer({ error: 'unknown article' }, 400);
    if (!store) return off();
    try {
      if (slug !== null) return answer(await statsOf(slug));
      const views = await store.views();
      return answer(Object.fromEntries(slugs.map((name) => [name, views[name] ?? 0])), 200, 'public, max-age=0, s-maxage=30');
    } catch {
      return off();
    }
  }

  async function POST(request: Request) {
    const from = request.headers.get('sec-fetch-site');
    if (from && from !== 'same-origin') return answer({ error: 'foreign' }, 403);

    const event = parse(await request.text());
    if (!event || !slugs.includes(event.slug)) return answer({ error: 'unknown article' }, 400);
    const { slug, type, reaction } = event;
    if (type !== 'view' && type !== 'react' && type !== 'unreact') return answer({ error: 'unknown event' }, 400);
    if (type !== 'view' && !known.has(reaction)) return answer({ error: 'unknown reaction' }, 400);
    if (!store) return off();

    try {
      const isBot = BOTS.test(request.headers.get('user-agent') ?? '');
      if (isBot) return answer(await statsOf(slug));

      // the address alone, because a browser can call itself anything
      const writes = await store.hit(`limit:${visitor(request, WINDOW, ['x-forwarded-for'])}`, WINDOW);
      const isOver = writes > LIMIT;
      if (type === 'view') {
        // over the limit a visit is still served the numbers, it just doesn't count
        if (!isOver) await store.view(slug);
        return answer(await statsOf(slug));
      }
      if (isOver) return answer({ error: 'too many' }, 429);

      // the browser too, so that people behind one address don't share ten reactions
      const who = visitor(request, DAY, ['x-forwarded-for', 'user-agent']);
      const refusal = type === 'react' ? await store.react(slug, reaction, who) : void await store.unreact(slug, reaction, who);
      return refusal ? answer({ error: refusal }, 409) : answer(await statsOf(slug));
    } catch {
      return off();
    }
  }

  return { GET, POST };
}

function answer(body: unknown, status = 200, cache = 'no-store') {
  return Response.json(body, { status, headers: { 'Cache-Control': cache } });
}

function parse(text: string): { slug: string; type: string; reaction: string } | null {
  if (text.length > 300) return null;
  try {
    const { slug, type, reaction } = JSON.parse(text);
    return { slug, type, reaction };
  } catch {
    return null;
  }
}
