import { createHmac } from 'node:crypto';

/** Views and reactions of one article. */
export interface Stats { views: number; reactions: Record<string, number> }
export type AllStats = Record<string, Stats>;

export interface Store {
  /** Every counter, by its field. */
  counts(): Promise<Record<string, number>>;
  /** Changes a counter and returns its new value. */
  add(field: string, by: number): Promise<number>;
  /** Counts a write under a key that disappears after the given time. */
  hit(key: string, seconds: number): Promise<number>;
}

/** For development and tests; forgets everything when the process ends. */
export function memoryStore(): Store {
  const counts = new Map<string, number>();
  const hits = new Map<string, { count: number; until: number }>();
  return {
    counts: async () => Object.fromEntries(counts),
    add: async (field, by) => {
      const count = (counts.get(field) ?? 0) + by;
      counts.set(field, count);
      return count;
    },
    hit: async (key, seconds) => {
      const old = hits.get(key);
      const hit = old && old.until > Date.now() ? old : { count: 0, until: Date.now() + seconds * 1000 };
      hits.set(key, { ...hit, count: hit.count + 1 });
      return hit.count + 1;
    },
  };
}

/** Redis behind the REST interface that Upstash uses (`/pipeline`), hosted there or on a server of our own. Everything lives under `space`, so a preview can share the database with production. */
export function redisStore(url: string, token: string, space: string): Store {
  async function run(...commands: (string | number)[][]) {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
      cache: 'no-store',
      signal: AbortSignal.timeout(1500),
    });
    if (!response.ok) throw new Error(`Redis answered ${response.status}`);

    const results: { result?: unknown; error?: string }[] = await response.json();
    const failed = results.find(({ error }) => error);
    if (failed) throw new Error(failed.error);
    return results.map(({ result }) => result);
  }

  return {
    counts: async () => {
      const [flat] = await run(['HGETALL', `${space}:counts`]) as [string[] | null];
      const pairs = flat ?? [];
      return Object.fromEntries(pairs.flatMap((field, i) => (i % 2 ? [] : [[field, Number(pairs[i + 1])]])));
    },
    add: async (field, by) => Number((await run(['HINCRBY', `${space}:counts`, field, by]))[0]),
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

interface Options { store: Store | null; slugs: string[]; reactions: string[]; secret: string }

/** Both methods of /api/articles. Only known articles and reactions get through. */
export function createApi({ store, slugs, reactions, secret }: Options) {
  const off = () => answer({ error: 'unavailable' }, 503);

  async function all(): Promise<AllStats> {
    const counts = await store!.counts();
    const read = (field: string) => Math.max(0, counts[field] ?? 0);
    return Object.fromEntries(slugs.map((slug) => [slug, {
      views: read(`${slug}:views`),
      reactions: Object.fromEntries(reactions.map((id) => [id, read(`${slug}:${id}`)])),
    }]));
  }

  /** Who is writing, only as a fingerprint: its salt changes every window and so does the fingerprint. */
  function visitor(request: Request) {
    const window = Math.floor(Date.now() / 1000 / WINDOW);
    const salt = createHmac('sha256', secret).update(`salt ${window}`).digest();
    const address = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '';
    return createHmac('sha256', salt).update(address).digest('base64url').slice(0, 16);
  }

  async function change(slug: string, name: string, by: number) {
    const count = await store!.add(`${slug}:${name}`, by);
    if (count < 0) await store!.add(`${slug}:${name}`, -by);
  }

  async function GET() {
    if (!store) return off();
    try {
      return answer(await all(), 200, 'public, max-age=0, s-maxage=30');
    } catch {
      return off();
    }
  }

  async function POST(request: Request) {
    const from = request.headers.get('sec-fetch-site');
    if (from && from !== 'same-origin') return answer({ error: 'foreign' }, 403);

    const event = parse(await request.text());
    if (!event || !slugs.includes(event.slug)) return answer({ error: 'unknown article' }, 400);
    const isView = event.type === 'view';
    if (!isView && event.type !== 'react' && event.type !== 'unreact') return answer({ error: 'unknown event' }, 400);
    if (!isView && !reactions.includes(event.reaction)) return answer({ error: 'unknown reaction' }, 400);
    if (!store) return off();

    try {
      const isBot = BOTS.test(request.headers.get('user-agent') ?? '');
      if (!isBot) {
        const writes = await store.hit(`limit:${visitor(request)}`, WINDOW);
        // over the limit a visit is still served the numbers, it just doesn't count
        if (writes > LIMIT && !isView) return answer({ error: 'too many' }, 429);
        if (writes <= LIMIT) await change(event.slug, isView ? 'views' : event.reaction, event.type === 'unreact' ? -1 : 1);
      }
      return answer(await all());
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
