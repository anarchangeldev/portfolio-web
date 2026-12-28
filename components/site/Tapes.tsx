'use client';
import { useEffect, useRef, useState } from 'react';
import { ui } from '@/config/site';
import { useCalm, useText } from './useText';

const WORDS = 'UNDER CONSTRUCTION \u00a0✦\u00a0 ZDE SE TOPÍ \u00a0✦\u00a0 '.repeat(8);
/** A finger or a mouse that moved further than this was scrolling or selecting text. */
const TAP = 10;
const CONTROLS = 'a, button, input, textarea, select, label, summary';

type Tape = 'stuck' | 'falling' | 'gone';

/**
 * Two warning tapes across the screen. They never catch the pointer, so everything under them keeps working:
 * a click is read from the document and peels a tape only when there is no link or button at that spot.
 * With reduced motion site.css switches the flying off and a peeled tape is gone at once.
 */
export function Tapes() {
  const tx = useText();
  const calm = useCalm();
  const layer = useRef<HTMLDivElement>(null);
  const [tapes, setTapes] = useState<Tape[]>(['stuck', 'stuck']);
  const isDone = tapes.every((tape) => tape === 'gone');
  const change = (i: number, to: Tape) => setTapes((all) => all.map((tape, j) => (j === i ? to : tape)));

  useEffect(() => {
    if (isDone) return;
    const root = document.documentElement;
    /** The tape under the point; the tapes are solid only for the moment of asking. */
    const tapeAt = (x: number, y: number) => {
      layer.current!.classList.add('solid');
      const tape = document.elementFromPoint(x, y)?.closest<HTMLButtonElement>('.tape');
      layer.current!.classList.remove('solid');
      return tape;
    };
    const isFree = (e: PointerEvent) => e.isPrimary && !(e.target as Element).closest?.(CONTROLS);
    let start: PointerEvent | null = null;

    const onDown = (e: PointerEvent) => { start = e.button === 0 && isFree(e) ? e : null; };
    const onUp = (e: PointerEvent) => {
      const isTap = start && isFree(e) && Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) < TAP;
      start = null;
      if (isTap) tapeAt(e.clientX, e.clientY)?.click();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') root.classList.toggle('on-tape', isFree(e) && !!tapeAt(e.clientX, e.clientY));
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointermove', onMove);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointermove', onMove);
      root.classList.remove('on-tape');
    };
  }, [isDone]);

  return (
    <>
      <p className="sr">{tx(ui.tapes.note)}</p>
      <div className="tapes" ref={layer}>
        {tapes.map((tape, i) => tape !== 'gone' && !(calm && tape === 'falling') && (
          <button
            key={i}
            type="button"
            className={`tape ${tape}`}
            disabled={tape === 'falling'}
            onClick={() => change(i, calm ? 'gone' : 'falling')}
            onAnimationEnd={() => { if (tape === 'falling') change(i, 'gone'); }}
          >
            <span className="sr">{tx(ui.tapes.peel[i])}</span>
            <span aria-hidden="true">{WORDS}</span>
          </button>
        ))}
      </div>
    </>
  );
}
