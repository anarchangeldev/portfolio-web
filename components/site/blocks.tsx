'use client';
import type { ReactNode } from 'react';
import type { Text, Tone } from '@/config/site';
import { useText } from './useText';

/* Pieces shared by the subpages. */

export function Band({ tone, tight, children }: { tone: Tone | 'paper' | 'calm' | 'dark'; tight?: boolean; children: ReactNode }) {
  const surface = tone === 'dark' ? 'dark' : `t-${tone}`;
  return <section className={`band ${surface}${tight ? ' tight' : ''}`}><div className="in">{children}</div></section>;
}

export function H2({ cs, en }: Text) {
  return <h2>{useText()({ cs, en })}</h2>;
}

export function T({ cs, en }: Text) {
  return <>{useText()({ cs, en })}</>;
}

export function Facts({ title, items }: { title?: Text; items: [title: Text, text: Text][] }) {
  const tx = useText();
  return (
    <Band tone="calm">
      {title && <H2 {...title} />}
      <div className={`cols${title ? ' gap' : ''}`}>
        {items.map(([head, text]) => <div key={head.en}><h3>{tx(head)}</h3><p>{tx(text)}</p></div>)}
      </div>
    </Band>
  );
}

/** Four fixed steps in a row, same look as Flow. */
export function Steps({ items }: { items: [head: Text, text: Text][] }) {
  const tx = useText();
  return (
    <ol className="flow" style={{ padding: 0, listStyle: 'none', marginBottom: 0 }}>
      {items.map(([head, text]) => <li key={head.en}><span>{tx(head)}</span><b>{tx(text)}</b></li>)}
    </ol>
  );
}

/** What comes next for a project, from the nearest to the wildest. No dates and no promises. */
export function Plans({ tone, items }: { tone: Tone; items: [when: Text, ...what: Text[]][] }) {
  const tx = useText();
  return (
    <Band tone={tone}>
      <H2 cs="Kam to míří" en="Where it’s heading" />
      <ol className="flow plans">
        {items.map(([when, ...what]) => (
          <li key={when.en}>
            <span>{tx(when)}</span>
            {what.length > 1
              ? <ul className="checks">{what.map((item) => <li key={item.en}><b>{tx(item)}</b></li>)}</ul>
              : <b>{tx(what[0])}</b>}
          </li>
        ))}
      </ol>
    </Band>
  );
}

/** The bottom of every project page: the nerdiest details, as a sample of code and a spec sheet. */
export function Deep({ code, note, specs }: { code: string | Text; note: Text; specs: [label: Text, value: Text][] }) {
  const tx = useText();
  return (
    <Band tone="dark">
      <H2 cs="Až na dno" en="All the way down" />
      <div className="deep">
        <div>
          <pre className="code" tabIndex={0}>{typeof code === 'string' ? code : tx(code)}</pre>
          <p className="note">{tx(note)}</p>
        </div>
        <dl>
          {specs.map(([label, value]) => <div key={label.en}><dt>{tx(label)}</dt><dd>{tx(value)}</dd></div>)}
        </dl>
      </div>
    </Band>
  );
}
