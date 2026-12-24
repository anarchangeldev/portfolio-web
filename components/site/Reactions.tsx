'use client';
import { useRef, useState, type ComponentType } from 'react';
import { useLocale } from '@/components/LocaleProvider';
import { ui } from '@/config/site';
import type { Counters, useArticleStats } from './articleStats';
import type { PickerProps } from './EmojiPicker';
import { useText } from './useText';

/** Goes right after the date. */
export function Views({ count }: { count?: number }) {
  const { locale } = useLocale();
  if (!count) return null;

  // the Czech word is the same for every number
  const word = locale === 'cs' ? 'zhlédnutí' : count === 1 ? 'view' : 'views';
  return <span className="views">{count.toLocaleString(locale)} {word}</span>;
}

/** Only what somebody used, and + at the end. Keeps its place while the numbers are on the way. */
export function Reactions({ counters, problem, toggle }: ReturnType<typeof useArticleStats>) {
  const tx = useText();
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [picker, setPicker] = useState<{ EmojiPicker: ComponentType<PickerProps> } | 'failed' | null>(null);
  const add = useRef<HTMLButtonElement>(null);
  const { reactions, mine }: Pick<Counters, 'reactions' | 'mine'> = counters ?? { reactions: [], mine: [] };
  const message = picker === 'failed' ? 'notLoaded' : problem;

  /** More than a thousand emoji with their names, so they come only when somebody wants them. */
  function open() {
    setIsOpen(true);
    if (picker && picker !== 'failed') return;
    setPicker(null);
    import('./EmojiPicker').then(setPicker, () => {
      setPicker('failed');
      setIsOpen(false);
    });
  }

  function toggleChip(reaction: (typeof reactions)[number]) {
    // my only one disappears with the click, so the keyboard needs somewhere to go
    if (reaction.count === 1 && mine.includes(reaction.id)) add.current?.focus({ preventScroll: true });
    toggle(reaction);
  }

  return (
    <section className={`reactions${counters ? '' : ' waiting'}`} aria-label={tx(ui.articles.reactions)}>
      <ul>
        {reactions.map((reaction) => (
          <li key={reaction.id}>
            <button type="button" aria-pressed={mine.includes(reaction.id)} title={tx(reaction.name)} onClick={() => toggleChip(reaction)}>
              <span aria-hidden="true">{reaction.emoji}</span>
              <span className="sr">{tx(reaction.name)}</span>
              <b>{reaction.count.toLocaleString(locale, { notation: 'compact' })}</b>
            </button>
          </li>
        ))}
        <li>
          <button ref={add} type="button" className="add" aria-label={tx(ui.articles.react)} title={tx(ui.articles.react)} aria-haspopup="dialog" aria-expanded={isOpen} aria-busy={isOpen && !picker} onClick={open}>
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
        </li>
      </ul>
      <p role="status">{message && tx(ui.articles[message])}</p>
      {isOpen && picker && picker !== 'failed' && <picker.EmojiPicker anchor={add} mine={mine} onPick={toggle} onClose={() => setIsOpen(false)} />}
    </section>
  );
}
