'use client';
import { ui } from '@/config/site';
import { useText } from './useText';

export function About() {
  const tx = useText();
  return (
    <section className="band t-mint" id="about">
      <div className="in about">
        <h2>{tx(ui.about.title)}</h2>
        <div>
          <p className="lead">{tx(ui.about.lead)}</p>
          <p className="more">{tx(ui.about.more)}</p>
        </div>
        <dl className="facts">
          {ui.about.facts.map(([term, value]) => <div key={term.en}><dt>{tx(term)}</dt><dd>{tx(value)}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
