'use client';
import { Fragment, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ui, type Tone } from '@/config/site';
import type { Block, Inline, Releases } from '@/lib/releases';
import { useLocale } from '@/components/LocaleProvider';
import { When } from './ArticleParts';
import { Band } from './blocks';
import { useText } from './useText';

const SHOWN = 3;

/**
 * Releases from GitHub: the latest one whole, a few older ones folded and the rest after a click.
 * With `showAll` all of them at once and whole. A project without any has no such section.
 */
export function News({ tone, releases: { list, all }, showAll = false }: { tone: Tone | 'paper' | 'calm'; releases: Releases; showAll?: boolean }) {
  const tx = useText();
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(showAll);
  const firstOlder = useRef<HTMLHeadingElement>(null);
  if (!list.length) return null;

  // the button goes away, so whoever uses a keyboard continues at the first release it uncovered
  const open = () => {
    flushSync(() => setIsOpen(true));
    firstOlder.current?.focus();
  };

  return (
    <Band tone={tone}>
      <h2>{tx(ui.news.title)}</h2>
      <ol className="time news">
        {(isOpen ? list : list.slice(0, SHOWN)).map(({ version, name, date, body, intro }, i) => (
          <li key={version}>
            <span>{!name.includes(version) && <b>{version}</b>}<When date={date} /></span>
            <div>
              <h3 {...(i === SHOWN && { ref: firstOlder, tabIndex: -1 })}>{name}</h3>
              <Body blocks={body[locale]} intro={showAll || i === 0 ? Infinity : intro[locale]} name={name} />
            </div>
          </li>
        ))}
      </ol>
      <div className="row">
        {!isOpen && list.length > SHOWN && <button className="btn line-btn" type="button" onClick={open}>{tx(ui.news.more)}</button>}
        {all && <a className="link" href={all}>{tx(ui.news.all)}</a>}
      </div>
    </Band>
  );
}

/** Everything after the first `intro` blocks waits behind a click. */
function Body({ blocks, intro, name }: { blocks: Block[]; intro: number; name: string }) {
  const tx = useText();
  const parts = blocks.map((block, i) => <Part key={i} block={block} />);
  return (
    <>
      {parts.slice(0, intro)}
      {parts.length > intro && (
        <details>
          <summary>{tx(ui.news.details)}<span className="sr">: {name}</span></summary>
          {parts.slice(intro)}
        </details>
      )}
    </>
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
