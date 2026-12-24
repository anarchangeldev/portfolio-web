'use client';
import Link from 'next/link';
import { useLocale } from '@/components/LocaleProvider';
import type { ArticleHead, Block, Layer } from '@/config/articles';
import { projects, type Tone } from '@/config/site';
import { Art } from './Art';
import { Lines } from './CodeDeck';

export const toneOf = ({ about }: ArticleHead): Tone => about === 'workflow' ? 'pink' : projects.find((p) => p.slug === about)?.tone ?? 'cyan';

/** One session in the middle, the others around it. */
const sessions = [[42, 34, 'mint'], [178, 30, 'cyan'], [190, 104, 'sun'], [36, 112, 'on-ink'], [112, 134, 'mint']] as const;

/** The picture of the project; the Java style and the workflow have none, so they get their own. */
export function ArticleArt({ about }: Pick<ArticleHead, 'about'>) {
  if (about === 'workflow') {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        {sessions.map(([x, y]) => <line key={x} x1="110" y1="72" x2={x} y2={y} stroke="var(--ink)" strokeWidth="5" />)}
        {sessions.map(([x, y, fill]) => <circle key={x} cx={x} cy={y} r="14" fill={`var(--${fill})`} stroke="var(--ink)" strokeWidth="5" />)}
        <circle cx="110" cy="72" r="28" fill="var(--ink)" />
        <circle cx="110" cy="72" r="10" fill="var(--sun)" />
      </svg>
    );
  }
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

const layerTones: Tone[] = ['mint', 'cyan', 'sun'];

/** Who decides what: each layer gets only what the one above could not take. */
function Layers({ layers }: { layers: Layer[] }) {
  return (
    <ol className="layers">
      {layers.map(({ who, when, what }, i) => (
        <li key={who} className={`t-${layerTones[i]}`}>
          <strong>{who}</strong>
          <span><b>{when}</b>{what}</span>
        </li>
      ))}
    </ol>
  );
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === 'string') return <p><Inline text={block} /></p>;
  if ('layers' in block) return <Layers layers={block.layers} />;

  return <pre className="code"><Lines code={block.code} /></pre>;
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => <BlockView key={i} block={block} />)}
    </div>
  );
}
