'use client';
import Link from 'next/link';
import type { Text } from '@/config/site';
import { T } from '../blocks';
import { useText } from '../useText';

/** Invented search for one baptism: how well each year of the register was read. */
const reads = {
  read: { color: 'var(--mint)', label: { cs: 'přečteno zápis po zápisu', en: 'read entry by entry' } },
  index: { color: 'var(--sun)', label: { cs: 'jen podle rejstříku', en: 'index only' } },
  none: { color: 'transparent', label: { cs: 'nikdo tam nebyl', en: 'nobody has been there' } },
} satisfies Record<string, { color: string; label: Text }>;
const how = (year: number) => reads[year <= 1855 ? 'read' : year <= 1858 ? 'index' : 'none'];
const years = Array.from({ length: 11 }, (_, i) => 1850 + i);

export function Years() {
  const tx = useText();
  return (
    <div className="years">
      <ol>
        {years.map((year) => (
          <li key={year} style={{ '--c': how(year).color } as React.CSSProperties}>
            <span aria-hidden="true"><i>18</i>{year - 1800}</span><span className="sr">{year}: {tx(how(year).label)}</span>
          </li>
        ))}
      </ol>
      <ul className="key" aria-hidden="true">
        {Object.values(reads).map(({ color, label }) => <li key={label.en} style={{ '--c': color } as React.CSSProperties}>{tx(label)}</li>)}
      </ul>
      <p className="status"><T cs="Verdikt: nerozhodnuto, prošla se jen část let." en="Verdict: undecided, only some of the years were searched." /></p>
      <Link className="link" href="/articles/not-found"><T cs="Článek: Nula výsledků není odpověď" en="Article: Zero results is not an answer" /></Link>
    </div>
  );
}
