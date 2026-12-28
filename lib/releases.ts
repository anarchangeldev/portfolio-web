// Releases from GitHub, turned into plain data for „Co je nového“. Runs on the server only, tests in tests/releases.test.mjs.
import type { Slug } from '@/config/site';

interface Source {
  /** repository under the GitHub account */
  repo: string;
  /** Nobody else can open it: it needs its own token and the page never links to it. */
  isPrivate?: true;
}

const sources: Partial<Record<Slug, Source>> = {
  avitus: { repo: 'avitus' },
  tokward: { repo: 'tokward' },
  sidequest: { repo: 'sidequest', isPrivate: true },
  hashheater: { repo: 'hashheater' },
  portfolio: { repo: 'portfolio-web' },
};

/** The page shows a few of them and the rest on request. */
const MOST = 20;
const HOUR = 3600;
const TIMEOUT = 3000;
const MAX_BODY = 20_000;

/** The only things a description may contain. Everything else stays plain text. */
export type Inline = string | { bold: Inline[] } | { code: string } | { href: string; text: Inline[] };
export type Block = { text: Inline[] } | { items: Inline[][]; isOrdered: boolean } | { code: string };

export interface Release {
  version: string;
  name: string;
  /** When the released commit was made (ISO). The date of publishing would be wrong for a release written later. */
  date: string;
  body: Record<'cs' | 'en', Block[]>;
  /** how many blocks at the beginning stay visible when the release is folded */
  intro: Record<'cs' | 'en', number>;
}
export interface Releases {
  list: Release[];
  /** address of all of them; missing for a private repository */
  all?: string;
}

/** An empty list when there is nothing to show. Throws when GitHub can't be read, so that the caller decides what then. */
export async function fetchReleases(slug: Slug, account: string, env: Record<string, string | undefined> = process.env): Promise<Releases> {
  const source = sources[slug];
  const token = source?.isPrivate ? env.SIDEQUEST_RELEASES_TOKEN : env.GITHUB_TOKEN;
  if (!source || (source.isPrivate && !token)) return { list: [] };

  const home = `${account}/${source.repo}`;
  const owner = account.split('/').at(-1);
  const answer = await inTime(async () => {
    const res = await fetch(`https://api.github.com/repos/${owner}/${source.repo}/releases?per_page=${MOST}`, {
      headers: { Accept: 'application/vnd.github+json', ...(token && { Authorization: `Bearer ${token}` }) },
      next: { revalidate: HOUR },
    } as RequestInit);
    if (!res.ok) throw new Error(`GitHub answered ${res.status} for releases of ${slug}`);
    return res.json();
  });

  const list = pickReleases(answer, source.isPrivate && home);
  return source.isPrivate ? { list } : { list, all: `${home}/releases` };
}

/** Next.js drops `signal` when it renews data in the background, so the limit has to be our own. */
async function inTime<T>(work: () => Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('GitHub took too long')), TIMEOUT); });
  try {
    return await Promise.race([work(), limit]);
  } finally {
    clearTimeout(timer);
  }
}

/** The latest published releases with a description. Links under `closed` become plain text. */
export function pickReleases(answer: unknown, closed?: string): Release[] {
  if (!Array.isArray(answer)) throw new Error('GitHub sent something else than a list of releases');

  return answer
    .filter((r) => r && !r.draft && !r.prerelease && typeof r.body === 'string' && typeof r.tag_name === 'string' && !Number.isNaN(Date.parse(r.created_at)))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .map((r) => {
      const body = bodyOf(r.body, closed);
      return {
        version: r.tag_name.replace(/^v(?=\d)/, ''),
        name: (typeof r.name === 'string' && r.name.trim()) || r.tag_name,
        date: r.created_at,
        body,
        intro: { cs: introOf(body.cs), en: introOf(body.en) },
      };
    })
    .filter(({ body }) => body.en.length > 0)
    .slice(0, MOST);
}

/** English comes first, Czech under `## Česky`. A missing half is replaced by the other one. */
function bodyOf(markdown: string, closed?: string): Release['body'] {
  const text = markdown.slice(0, MAX_BODY).replace(/\r\n?/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  const [english, ...czech] = text.split(/^##[ \t]+Česky[ \t]*$/im);
  const en = blocksOf(withoutFooter(english), closed);
  const cs = blocksOf(withoutFooter(czech.join('\n')), closed);
  return { en: en.length ? en : cs, cs: cs.length ? cs : en };
}

/** The opening paragraph with any headings above it. A release that starts with something else has no short version, so all of it is the intro. */
function introOf(blocks: Block[]) {
  const isHeading = (block: Block) => 'text' in block && block.text.length === 1 && typeof block.text[0] === 'object' && 'bold' in block.text[0];
  const first = blocks.findIndex((block) => !isHeading(block));
  return first >= 0 && 'text' in blocks[first] ? first + 1 : blocks.length;
}

/** Drops closing paragraphs about installing and where to read more; the project page says that itself. The first paragraph always stays. */
function withoutFooter(markdown: string) {
  const parts = markdown.trim().split(/\n{2,}/);
  const isFooter = (part: string) => /`(brew|uv tool|pipx) (install|upgrade) |`tok explain |\/CHANGELOG\.md\)/.test(part) && !/^([-*+]|\d+\.|#|```)/.test(part);
  while (parts.length > 1 && isFooter(parts.at(-1)!)) parts.pop();
  return parts.join('\n\n');
}

/** A small part of Markdown: paragraphs, flat lists and blocks of code. A heading becomes a bold paragraph. */
export function blocksOf(markdown: string, closed?: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list = null as { isOrdered: boolean; items: string[] } | null;
  let fence: string[] | null = null;

  const inline = (text: string) => inlineOf(text, closed);
  const close = () => {
    const text = inline(paragraph.join(' '));
    if (text.length) blocks.push({ text });
    if (list) blocks.push({ isOrdered: list.isOrdered, items: list.items.map(inline) });
    paragraph = [];
    list = null;
  };

  for (const line of markdown.split('\n')) {
    const text = line.trim();
    if (text.startsWith('```')) {
      if (fence) blocks.push({ code: fence.join('\n') });
      else close();
      fence = fence ? null : [];
      continue;
    }
    if (fence) {
      fence.push(line);
      continue;
    }

    const heading = text.match(/^#{1,6} +(.+)$/);
    const item = text.match(/^([-*+]|\d+[.)]) +(.+)$/);
    if (!text) close();
    else if (heading) {
      close();
      blocks.push({ text: [{ bold: inline(heading[1]) }] });
    } else if (item) {
      const isOrdered = /\d/.test(item[1]);
      if (paragraph.length || list?.isOrdered !== isOrdered) close();
      list ??= { isOrdered, items: [] };
      list.items.push(item[2]);
    } else if (list) list.items.push(`${list.items.pop()} ${text}`);
    else paragraph.push(text);
  }
  close();
  if (fence?.length) blocks.push({ code: fence.join('\n') });
  return blocks;
}

const INLINE = /`([^`]+)`|\*\*((?:(?!\*\*).)+)\*\*|(!?)\[([^\[\]]*)\]\(([^()\s]*)\)/g;

function inlineOf(text: string, closed?: string): Inline[] {
  const parts: Inline[] = [];
  let end = 0;
  for (const { 0: whole, 1: code, 2: bold, 3: isImage, 4: label, 5: address, index } of text.matchAll(INLINE)) {
    if (index > end) parts.push(text.slice(end, index));
    end = index + whole.length;
    if (code) parts.push({ code });
    else if (bold) parts.push({ bold: inlineOf(bold, closed) });
    else if (!isImage && label) {
      const href = safeHref(address, closed);
      if (href) parts.push({ href, text: inlineOf(label, closed) });
      else parts.push(...inlineOf(label, closed));
    }
  }
  if (end < text.length) parts.push(text.slice(end));
  return parts;
}

function safeHref(address: string, closed?: string) {
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  if (url.protocol !== 'https:' || url.username || url.password) return null;
  const isClosed = closed && `${url.origin}${url.pathname}/`.toLowerCase().startsWith(`${closed}/`.toLowerCase());
  return isClosed ? null : url.href;
}
