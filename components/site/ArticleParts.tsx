'use client';
import Link from 'next/link';
import { useLocale } from '@/components/LocaleProvider';
import type { ArticleHead, Block } from '@/config/articles';
import { projects, type Tone } from '@/config/site';
import { Art } from './Art';
import { Lines } from './CodeDeck';

export const toneOf = ({ about }: ArticleHead): Tone => projects.find((p) => p.slug === about)?.tone ?? 'cyan';

/** The picture of the project; the Java style has none, so it gets its two cards of code. */
export function ArticleArt({ about }: Pick<ArticleHead, 'about'>) {
  if (about !== 'style') return <Art slug={about} />;

  return (
    <svg viewBox="0 0 220 150" aria-hidden="true">
      <rect x="76" y="26" width="98" height="84" rx="12" fill="var(--night-rule)" transform="rotate(5 125 68)" />
      <rect x="50" y="38" width="104" height="84" rx="12" fill="var(--ink)" />
      {[['var(--sun)', 62, 34], ['var(--on-ink)', 72, 60], ['var(--on-ink)', 72, 44], ['var(--mint)', 62, 22]].map(([fill, x, width], i) => (
        <rect key={i} x={x} y={54 + i * 15} width={width} height="6" rx="3" fill={fill as string} />
      ))}
    </svg>
  );
}

export function When({ date }: Pick<ArticleHead, 'date'>) {
  const { locale } = useLocale();
  const text = new Date(date).toLocaleDateString(locale === 'cs' ? 'cs-CZ' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return <time dateTime={date}>{text}</time>;
}

/** `code` and [links](/somewhere) inside a paragraph. */
function Inline({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;

    return link[2].startsWith('/') ? <Link key={i} href={link[2]}>{link[1]}</Link> : <a key={i} href={link[2]}>{link[1]}</a>;
  });
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => typeof block === 'string'
        ? <p key={i}><Inline text={block} /></p>
        : <pre key={i} className="code"><Lines code={block.code} /></pre>)}
    </div>
  );
}
