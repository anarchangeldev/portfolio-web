'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

export interface FlowCase {
  label: Text;
  /** exactly four steps; `stop` marks the one where things go wrong */
  steps: { head: Text; text: Text; stop?: boolean }[];
}

/** Pick a case, watch its four steps appear one after another. */
export function Flow({ cases }: { cases: FlowCase[] }) {
  const tx = useText();
  const [picked, setPicked] = useState(0);

  return (
    <>
      <div className="pick">
        {cases.map((c, i) => (
          <button key={c.label.en} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{tx(c.label)}</button>
        ))}
      </div>
      <ol className="flow" key={picked} aria-live="polite" style={{ padding: 0, listStyle: 'none', marginBottom: 0 }}>
        {cases[picked].steps.map((s, i) => (
          <li key={i} className={s.stop ? 'bad' : undefined} style={{ '--i': i } as React.CSSProperties}>
            <span>{tx(s.head)}</span><b>{tx(s.text)}</b>
          </li>
        ))}
      </ol>
    </>
  );
}
