'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ui } from '@/config/site';
import { useLocale } from '@/components/LocaleProvider';
import { CodeDeck, type Version } from './CodeDeck';
import { useText } from './useText';

// Made up for this page. Both versions do the same thing, except that a missing result is null / Optional.
const code = {
  generic: `public Tea findQuickTea(List<Tea> teas, int max) {
    if (max > 0) {
        for (Tea tea : teas) {
            if (tea.isInStock() && tea.getMinutes() <= max) {
                return tea;
            }
        }
        return null;
    } else {
        throw new IllegalArgumentException("Too short.");
    }
}`,
  mine: `public Optional<Tea> findQuickTea(List<Tea> teas, int max) {
    if (max <= 0) throw new IllegalArgumentException("Too short.");

    return teas.stream()
            .filter(Tea::isInStock)
            .filter(t -> t.getMinutes() <= max)
            .findFirst();
}`,
};

/** Short version on the home page, the rest lives on /styl. */
export function StyleSample() {
  const tx = useText();
  const { locale } = useLocale();
  const [version, setVersion] = useState<Version>('mine');

  return (
    <section className="calm style">
      <div>
        <h2>{tx(ui.style.title)}</h2>
        <p>{tx(ui.style.lead)}</p>
        <Link className="link" href="/style">{tx(ui.style.more)}</Link>
      </div>
      <div>
        <CodeDeck code={code} onPick={setVersion} />
        <ul className="rules" aria-live="polite">
          {ui.style.rules[version][locale].map((rule) => <li key={rule}>{rule}</li>)}
        </ul>
        <p className="note">{tx(ui.style.note)}</p>
      </div>
    </section>
  );
}
