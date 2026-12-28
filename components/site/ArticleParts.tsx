'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/components/LocaleProvider';
import type { ArticleHead, Block, Layer } from '@/config/articles';
import { projects, type Tone } from '@/config/site';
import { Art } from './Art';
import { Lines } from './CodeDeck';

export const toneOf = ({ about }: ArticleHead): Tone => about === 'workflow' ? 'pink' : about === 'council' ? 'violet' : about === 'runes' ? 'coral' : projects.find((p) => p.slug === about)?.tone ?? 'cyan';

/** One session in the middle, the others around it. */
const sessions = [[42, 34, 'mint'], [178, 30, 'cyan'], [190, 104, 'sun'], [36, 112, 'on-ink'], [112, 134, 'mint']] as const;

/** Six chairs around the plan. */
const seats = [[62, 32, 'sun'], [110, 20, 'mint'], [158, 32, 'cyan'], [62, 120, 'coral'], [110, 132, 'on-ink'], [158, 120, 'pink']] as const;

/** The picture of the project; the other topics have none, so they get their own. */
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
  if (about === 'council') {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        {seats.map(([x, y, fill]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="15" fill={`var(--${fill})`} stroke="var(--ink)" strokeWidth="5" />)}
        <ellipse cx="110" cy="76" rx="58" ry="32" fill="var(--ink)" />
        <rect x="94" y="62" width="32" height="28" rx="4" fill="var(--on-ink)" />
        {[69, 76, 83].map((y) => <rect key={y} x="100" y={y - 1.5} width={y === 83 ? 12 : 20} height="3" rx="1.5" fill="var(--ink)" />)}
      </svg>
    );
  }
  if (about === 'runes') {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        {[52, 74, 96].map((y) => <path key={y} d={`M44 ${y}H176`} stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />)}
        <path d="M62 128 58 58 76 24 128 18 162 44 158 128Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" />
        {/* ᚱᚢᚾ, the word for a rune */}
        <path d="M76 106V50L92 62 76 76 92 106M106 106V50L122 66V106M142 106V50M133 70 151 84" fill="none" stroke="var(--sun)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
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

/** Who decides what. */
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

  if ('facts' in block) {
    return (
      <dl className="brief">
        {block.facts.map(([label, text]) => <div key={label}><dt>{label}</dt><dd><Inline text={text} /></dd></div>)}
      </dl>
    );
  }
  if ('places' in block) {
    return (
      <dl className="places">
        {block.places.map(([what, where]) => <div key={what}><dt>{what}</dt><dd>{where}</dd></div>)}
      </dl>
    );
  }
  if ('steps' in block) return <ol className="steps">{block.steps.map((text) => <li key={text}>{text}</li>)}</ol>;
  if ('photos' in block) {
    return (
      <div className="photos">
        {block.photos.map(({ file, alt, caption }) => (
          <figure key={file}>
            <Image src={`/media/${file}.webp`} width={980} height={980} alt={alt} loading="eager" sizes="(max-width: 560px) 92vw, 480px" />
            <figcaption><Inline text={caption} /></figcaption>
          </figure>
        ))}
      </div>
    );
  }
  if ('talk' in block) {
    return (
      <ol className="talk">
        {block.talk.map(([who, text]) => <li key={text} className={who === block.talk[0][0] ? undefined : 'other'}><b>{who}</b>{text}</li>)}
      </ol>
    );
  }

  // both versions are in the page, the width of the screen picks one
  return (
    <>
      <pre className={`code${block.narrow ? ' wide' : ''}`}><Lines code={block.code} /></pre>
      {block.narrow && <pre className="code narrow"><Lines code={block.narrow} /></pre>}
    </>
  );
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => <BlockView key={i} block={block} />)}
    </div>
  );
}
