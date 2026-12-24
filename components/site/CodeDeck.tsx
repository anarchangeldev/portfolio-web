'use client';
import { useState } from 'react';
import { ui } from '@/config/site';
import { useText } from './useText';

export interface Versions { mine: string; generic: string }
export type Version = keyof Versions;
const versions = ['mine', 'generic'] as const;

/** Long lines wrap with a hanging indent, so nothing is cut off on a phone. */
export function Lines({ code }: { code: string }) {
  return code.split('\n').map((line, i) => (
    <span key={i} className="ln" style={{ '--i': line.length - line.trimStart().length } as React.CSSProperties}>{line.trimStart() || ' '}</span>
  ));
}

/** Two cards of code, Lukáš's style on top. Picking the other one shuffles them. */
export function CodeDeck({ code, onPick }: { code: Versions; onPick?: (v: Version) => void }) {
  const tx = useText();
  const [version, setVersion] = useState<Version>('mine');
  // no shuffle until the visitor picks something
  const [moved, setMoved] = useState(false);

  const pick = (v: Version) => {
    if (v === version) return;
    setVersion(v);
    setMoved(true);
    onPick?.(v);
  };

  return (
    <>
      <div className="pick">
        {versions.map((v) => (
          <button key={v} type="button" aria-pressed={v === version} onClick={() => pick(v)}>{tx(ui.style[v])}</button>
        ))}
      </div>
      <div className={`deck${moved ? ' moved' : ''}`}>
        {versions.map((v) => (
          <pre key={v} className={`code${v === version ? ' front' : ''}`} aria-hidden={v !== version}><Lines code={code[v]} /></pre>
        ))}
      </div>
    </>
  );
}
