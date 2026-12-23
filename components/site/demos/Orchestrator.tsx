'use client';
import { useEffect, useReducer } from 'react';
import type { Text } from '@/config/site';
import { Hub } from '../HeroOrbit';
import { useCalm, useText } from '../useText';

const TICK_MS = 1200;
const names: Text[] = [
  { cs: 'Oprava', en: 'Bugfix' }, { cs: 'Testy', en: 'Tests' }, { cs: 'Nasazení', en: 'Deploy' }, { cs: 'Report', en: 'Report' },
  { cs: 'E-mail', en: 'Email' }, { cs: 'Úklid', en: 'Cleanup' }, { cs: 'Nápad', en: 'Idea' },
];
const asks: Text[] = [
  { cs: 'Můžu?', en: 'May I?' }, { cs: 'Poslat?', en: 'Send it?' }, { cs: 'Jedeme?', en: 'Go?' }, { cs: 'Smazat?', en: 'Delete?' }, { cs: 'Sloučit?', en: 'Merge?' },
];
const done: Text = { cs: 'Hotovo', en: 'Done' };
const t = {
  title: { cs: 'Kdy se má ozvat člověku', en: 'When to ask a person' },
  lead: {
    cs: 'Každá růžová kostka je jedna rozdělaná věc. Co jde rozhodnout pravidlem, běží samo. Co ne, zastaví se a počká.',
    en: 'Each pink block is one thing in progress. Whatever a rule can decide keeps running. The rest stops and waits.',
  },
  start: { cs: 'Klikni na bílou.', en: 'Click the white one.' },
  few: { cs: 'Rozhodnuto. Další čeká.', en: 'Decided. The next one is waiting.' },
  many: { cs: 'rozhodnutí. Bez nich by se nic neodeslalo ani nesmazalo.', en: 'decisions. Nothing gets sent or deleted without them.' },
} satisfies Record<string, Text>;

type Phase = 'work' | 'ask' | 'done';
interface State { nodes: { phase: Phase; age: number; ask: number }[]; clicks: number; asked: number }
type Action = { type: 'tick'; pick: number } | { type: 'answer'; index: number };

const initial: State = {
  nodes: names.map((_, i) => ({ phase: i === 1 ? 'ask' : 'work', age: 0, ask: 0 })),
  clicks: 0,
  asked: 1,
};

function reduce(state: State, action: Action): State {
  if (action.type === 'answer') {
    const nodes = state.nodes.map((n, i) => (i === action.index ? { ...n, phase: 'done' as const, age: 0 } : n));
    return { ...state, nodes, clicks: state.clicks + 1 };
  }

  // done → work after three ticks; questions wait for the visitor
  const nodes = state.nodes.map((n) =>
    n.phase === 'done' && n.age >= 2 ? { ...n, phase: 'work' as const, age: 0 } : { ...n, age: n.age + 1 },
  );
  const free = nodes.flatMap((n, i) => (n.phase === 'work' ? [i] : []));
  if (nodes.filter((n) => n.phase === 'ask').length >= 2 || !free.length) return { ...state, nodes };

  const next = free[Math.floor(action.pick * free.length)];
  nodes[next] = { phase: 'ask', age: 0, ask: state.asked % asks.length };
  return { ...state, nodes, asked: state.asked + 1 };
}

const spots = names.map((_, i) => {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / names.length;
  const at = (v: number) => Math.round(v * 100) / 100;
  return { x: at(50 + 39 * Math.cos(angle)), y: at(50 + 39 * Math.sin(angle)) };
});

export function Orchestrator() {
  const tx = useText();
  const calm = useCalm();
  const [state, dispatch] = useReducer(reduce, initial);

  useEffect(() => {
    if (calm) return;
    const timer = setInterval(() => {
      if (!document.hidden) dispatch({ type: 'tick', pick: Math.random() });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [calm]);

  const answer = (index: number) => {
    dispatch({ type: 'answer', index });
    // without the timer the game moves only when the visitor does
    if (calm) dispatch({ type: 'tick', pick: (state.clicks * 0.37) % 1 });
  };
  const score = !state.clicks ? tx(t.start) : state.clicks < 3 ? tx(t.few) : `${state.clicks} ${tx(t.many)}`;

  return (
    <div className="top" style={{ marginTop: 0 }}>
      <div>
        <h2>{tx(t.title)}</h2>
        <p className="lead">{tx(t.lead)}</p>
        <p className="status" style={{ marginTop: 22 }} aria-live="polite">{score}</p>
      </div>
      <div className="net">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {spots.map((s, i) => <line key={i} x1="50" y1="50" x2={s.x} y2={s.y} />)}
        </svg>
        <Hub turn={state.clicks} />
        {state.nodes.map((n, i) => (
          <button
            key={i}
            type="button"
            className={`node ${n.phase}`}
            style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%` }}
            // stays focusable so keyboard users don't lose their place after answering
            aria-disabled={n.phase !== 'ask'}
            aria-label={n.phase === 'ask' ? `${tx(names[i])}: ${tx(asks[n.ask])}` : undefined}
            onClick={() => n.phase === 'ask' && answer(i)}
          >
            {n.phase === 'ask' ? tx(asks[n.ask]) : n.phase === 'done' ? tx(done) : tx(names[i])}
          </button>
        ))}
      </div>
    </div>
  );
}
