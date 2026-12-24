'use client';
import { useLocale } from '@/components/LocaleProvider';
import { reactions, ui } from '@/config/site';
import type { useArticleStats } from './articleStats';
import { useText } from './useText';

/** Goes right after the date. */
export function Views({ count }: { count?: number }) {
  const { locale } = useLocale();
  if (!count) return null;

  // the Czech word is the same for every number
  const word = locale === 'cs' ? 'zhlédnutí' : count === 1 ? 'view' : 'views';
  return <span className="views">{count.toLocaleString(locale)} {word}</span>;
}

/** Keeps its place while the numbers are on the way, so nothing moves when they come. */
export function Reactions({ stats, mine, hasFailed, toggle }: ReturnType<typeof useArticleStats>) {
  const tx = useText();
  const { locale } = useLocale();

  return (
    <section className={`reactions${stats ? '' : ' waiting'}`} aria-labelledby="reactions">
      <h2 id="reactions">{tx(ui.articles.reactions)}</h2>
      <ul>
        {reactions.map(({ id, emoji, label }) => {
          const isMine = mine.includes(id);
          // a cached number may not know about the visitor's own click yet
          const count = Math.max(stats?.reactions[id] ?? 0, isMine ? 1 : 0);
          return (
            <li key={id}>
              <button type="button" aria-pressed={isMine} title={tx(label)} onClick={() => toggle(id)}>
                <span aria-hidden="true">{emoji}</span>
                <span className="sr">{tx(label)}</span>
                {count > 0 && <b>{count.toLocaleString(locale, { notation: 'compact' })}</b>}
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status">{hasFailed && tx(ui.articles.notSaved)}</p>
    </section>
  );
}
