'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

type Find = 'found' | 'unsure' | 'missing';
const mark: Record<Find, string> = { found: '✓', unsure: '?', missing: '×' };
const fill: Record<Find, string> = { found: 'var(--calm)', unsure: 'var(--sun)', missing: 'var(--pink)' };

/** Invented search: node index in a binary tree (0 = me, children of n are 2n+1 and 2n+2). */
const search: { node: number; find: Find; say: Text }[] = [
  { node: 1, find: 'found', say: { cs: 'Zápis je v knize. Ukládám odkaz, výřez, přepis i překlad.', en: 'It’s in the register. Saving the link, the crop, a transcript and a translation.' } },
  { node: 2, find: 'found', say: { cs: 'Druhá strana sedí taky.', en: 'The other side matches too.' } },
  { node: 3, find: 'unsure', say: { cs: 'Rozpité písmo. Zapisuju s otazníkem.', en: 'The ink has run. Writing it down with a question mark.' } },
  { node: 4, find: 'found', say: { cs: 'Kurent, ale čitelný. Doloženo.', en: 'Kurrent script, but legible. Documented.' } },
  { node: 5, find: 'missing', say: { cs: 'V knize nic. Zapisuju i to, kde se hledalo.', en: 'Nothing in the register. Noting where I looked as well.' } },
  { node: 6, find: 'found', say: { cs: 'Archiv řekl dost, chvíli čekám. A pak nález.', en: 'The archive said slow down, so I waited. Then a match.' } },
  { node: 9, find: 'found', say: { cs: 'Další generace.', en: 'One more generation.' } },
  { node: 13, find: 'unsure', say: { cs: 'Dva lidé stejného jména. Zatím otazník.', en: 'Two people with the same name. A question mark for now.' } },
];

const t = {
  start: { cs: 'Kdo byl přede mnou?', en: 'Who came before me?' },
  go: { cs: 'Pátrat dál', en: 'Keep searching' },
  again: { cs: 'Znovu', en: 'Start over' },
  found: { cs: 'doloženo', en: 'documented' },
  unsure: { cs: 'nejisté', en: 'uncertain' },
  missing: { cs: 'hledalo se, nenašlo', en: 'searched, not found' },
  note: { cs: 'Nákres, nikdo z těch lidí neexistuje.', en: 'A sketch, none of these people exist.' },
  me: { cs: 'já', en: 'me' },
  picture: { cs: 'Strom předků, nalezeno', en: 'Ancestor tree, searched' },
} satisfies Record<string, Text>;

const at = (node: number) => {
  const level = Math.floor(Math.log2(node + 1));
  const slot = node - (2 ** level - 1);
  return { x: (560 / 2 ** level) * (slot + 0.5), y: 330 - level * 95 };
};

export function Tree() {
  const tx = useText();
  const [step, setStep] = useState(0);
  const known = new Map(search.slice(0, step).map((s) => [s.node, s.find]));
  const finished = step === search.length;

  return (
    <>
      <div className="tree">
        <svg viewBox="0 0 560 370" role="img" aria-label={`${tx(t.picture)} ${step} / ${search.length}`}>
          {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => {
            const a = at(n);
            const b = at(Math.floor((n - 1) / 2));
            return <path key={n} d={`M${a.x} ${a.y}V${(a.y + b.y) / 2}H${b.x}V${b.y}`} opacity={known.has(n) ? 1 : 0.22} />;
          })}
          {Array.from({ length: 15 }, (_, n) => {
            const { x, y } = at(n);
            const find = known.get(n);
            return (
              <g key={n}>
                <circle cx={x} cy={y} r="25" strokeOpacity={find || !n ? 1 : 0.35} style={{ fill: !n ? 'var(--ink)' : find ? fill[find] : 'var(--mint)' }} />
                <text x={x} y={y + 1} style={!n ? { fill: 'var(--on-ink)', fontSize: 15 } : undefined}>{!n ? tx(t.me) : find && mark[find]}</text>
              </g>
            );
          })}
        </svg>
        <div>
          <p className="status" aria-live="polite" style={{ minHeight: '4.6em' }}>{tx(step ? search[step - 1].say : t.start)}</p>
          <button className="btn" type="button" onClick={() => setStep(finished ? 0 : step + 1)}>{tx(finished ? t.again : t.go)}</button>
          <ul className="key">
            {(['found', 'unsure', 'missing'] as const).map((f) => <li key={f} style={{ '--c': fill[f] } as React.CSSProperties}>{tx(t[f])}</li>)}
          </ul>
        </div>
      </div>
      <p className="note" style={{ color: 'inherit' }}>{tx(t.note)}</p>
    </>
  );
}
