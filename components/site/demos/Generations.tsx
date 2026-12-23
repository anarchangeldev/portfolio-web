'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

interface Gen { n: number; bad?: boolean }
interface State { list: Gen[]; current: number; last: number; say: Text }

const t = {
  deploy: { cs: 'Nasadit', en: 'Deploy' },
  broken: { cs: 'Nasadit rozbité', en: 'Deploy something broken' },
  back: { cs: 'Vrátit zpátky', en: 'Roll back' },
} satisfies Record<string, Text>;

const runs = (n: number): Text => ({ cs: `Jede verze ${n}.`, en: `Version ${n} is running.` });
const initial: State = { list: [{ n: 41 }, { n: 42 }], current: 1, last: 42, say: runs(42) };
const KEEP = 6;

function deploy(s: State, bad: boolean): State {
  const n = s.last + 1;
  const list = [...s.list.slice(0, s.current + 1), { n, bad }].slice(-KEEP);
  return { list, current: list.length - 1, last: n, say: bad ? { cs: `Au. Verze ${n} nejede.`, en: `Ouch. Version ${n} is down.` } : runs(n) };
}

function rollback(s: State): State {
  const current = s.current - 1;
  const { n, bad } = s.list[current];
  const say = bad
    ? { cs: 'Tahle taky nejela. Ještě o jednu.', en: 'That one was broken too. One more.' }
    : { cs: `Zpátky na verzi ${n}. Nic se nestalo.`, en: `Back on version ${n}. No harm done.` };
  return { ...s, current, say };
}

export function Generations() {
  const tx = useText();
  const [state, setState] = useState(initial);

  return (
    <>
      <div className="row" style={{ marginTop: 20 }}>
        <button className="btn sun" type="button" onClick={() => setState((s) => deploy(s, false))}>{tx(t.deploy)}</button>
        <button className="btn" type="button" onClick={() => setState((s) => deploy(s, true))}>{tx(t.broken)}</button>
        <button className="btn light" type="button" disabled={!state.current} onClick={() => setState(rollback)}>{tx(t.back)}</button>
      </div>
      <ul className="gens" aria-hidden="true">
        {state.list.map((g, i) => (
          <li key={g.n} className={[i === state.current && 'on', g.bad && 'bad'].filter(Boolean).join(' ') || undefined}>{g.n}</li>
        ))}
      </ul>
      <p className="status" aria-live="polite">{tx(state.say)}</p>
    </>
  );
}
