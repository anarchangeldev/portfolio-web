'use client';
import { Fragment } from 'react';
import { ui, type Tone } from '@/config/site';
import type { Block, Inline, Releases } from '@/lib/releases';
import { useLocale } from '@/components/LocaleProvider';
import { When } from './ArticleParts';
import { Band } from './blocks';
import { useText } from './useText';

/** The latest releases from GitHub. A project without any has no such section. */
export function News({ tone, releases: { list, all } }: { tone: Tone | 'paper' | 'calm'; releases: Releases }) {
  const tx = useText();
  const { locale } = useLocale();
  if (!list.length) return null;

  return (
    <Band tone={tone}>
      <h2>{tx(ui.news.title)}</h2>
      <ol className="time news">
        {list.map(({ version, name, date, body }) => (
          <li key={version}>
            <span>{!name.includes(version) && <b>{version}</b>}<When date={date} /></span>
            <div>
              <h3>{name}</h3>
              {body[locale].map((block, i) => <Part key={i} block={block} />)}
            </div>
          </li>
        ))}
      </ol>
      {all && <p className="gap"><a className="link" href={all}>{tx(ui.news.all)}</a></p>}
    </Band>
  );
}

function Part({ block }: { block: Block }) {
  if ('code' in block) return <pre className="code" tabIndex={0}>{block.code}</pre>;
  if ('text' in block) return <p><Line parts={block.text} /></p>;
  const List = block.isOrdered ? 'ol' : 'ul';
  return <List className="checks">{block.items.map((item, i) => <li key={i}><Line parts={item} /></li>)}</List>;
}

/** The text comes from outside, so it is only ever rendered as text, never as HTML. */
function Line({ parts }: { parts: Inline[] }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return <Fragment key={i}>{part}</Fragment>;
    if ('code' in part) return <code key={i}>{part.code}</code>;
    if ('bold' in part) return <strong key={i}><Line parts={part.bold} /></strong>;
    return <a key={i} href={part.href}><Line parts={part.text} /></a>;
  });
}
