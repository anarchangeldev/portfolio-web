'use client';
import { useState } from 'react';
import type { Text } from '@/config/site';
import { useText } from '../useText';

const tasks: Text[] = [
  { cs: 'Naučit Jarvise zdvořile odmlouvat', en: 'Teach Jarvis to talk back politely' },
  { cs: 'Zalít kytky', en: 'Water the plants' },
  { cs: 'Konfety za hotový úkol', en: 'Confetti for a finished task' },
];
const says: Text[] = [
  { cs: 'Co je na řadě?', en: 'What’s next?' },
  { cs: 'Tohle hoří nejvíc, beru si to.', en: 'This one is the most urgent, taking it.' },
  { cs: 'Hotovo. Co dál?', en: 'Done. What’s next?' },
  { cs: 'Beru si to.', en: 'Taking it.' },
  { cs: 'Hotovo. Co dál?', en: 'Done. What’s next?' },
  { cs: 'Beru si to.', en: 'Taking it.' },
  { cs: 'Hotovo všechno. Kytky žijí.', en: 'All done. The plants live.' },
];
const again: Text = { cs: 'Znovu', en: 'Again' };
const LAST = tasks.length * 2;

/** Each click is half a task: odd steps claim it, even steps finish it. */
export function Kanban() {
  const tx = useText();
  const [step, setStep] = useState(0);
  const column = (task: number) => (step >= task * 2 + 2 ? 2 : step === task * 2 + 1 ? 1 : 0);
  const command = step === LAST ? tx(again) : step % 2 ? 'sq done' : 'sq next';

  return (
    <>
      <div className="row" style={{ marginTop: 20 }}>
        <button className="btn sun" type="button" onClick={() => setStep(step === LAST ? 0 : step + 1)}>{command}</button>
        <p className="status" aria-live="polite">{tx(says[step])}</p>
      </div>
      <div className="kan">
        {['Todo', 'In Progress', 'Done'].map((name, c) => (
          <div key={name}>
            <h3>{name}</h3>
            {tasks.map((task, i) => column(i) === c && (
              <p key={i} className={['', 'act', 'ok'][c] || (i === 0 ? 'hi' : undefined)}>{tx(task)}</p>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
