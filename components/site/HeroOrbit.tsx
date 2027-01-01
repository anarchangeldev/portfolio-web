'use client';
import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/content';
import { orbit, projects, ui } from '@/config/site';
import { Art } from './Art';
import { ProjectLink } from './ProjectLink';
import { useCalm, useText } from './useText';

const STEP_MS = 3400;
const current = siteConfig.experience.find((job) => job.main)!;
const before = siteConfig.experience.filter((job) => !job.main).map((job) => job.name).join(', ');
const spots = orbit.map((slug, i) => {
  const p = projects.find((project) => project.slug === slug)!;
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / orbit.length;
  // rounded so the server and the browser print the same numbers
  const at = (v: number) => Math.round(v * 100) / 100;
  return { ...p, x: at(50 + 39 * Math.cos(angle)), y: at(50 + 39 * Math.sin(angle)) };
});

export function HeroOrbit() {
  const tx = useText();
  const calm = useCalm();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (calm || held) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % spots.length);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [calm, held]);

  const hold = (i: number) => { setActive(i); setHeld(true); };
  const speaker = spots[active];

  return (
    <section className="band hero t-sun">
      <div className="in">
        <div>
          <h1>{tx(ui.hero.title)}</h1>
          <p className="lead">{tx(ui.hero.lead)}</p>
          <p className="cred"><a href="#experience">{current.role}, {current.name}</a> <span>{tx(ui.hero.before)} {before}</span></p>
          <p className="cred try">
            <span>{tx(ui.hero.tryIt)}</span> {projects.filter((p) => p.repo).map((p, i, all) => (
              <Fragment key={p.slug}>{i > 0 && <span>{i < all.length - 1 ? <>,&nbsp;</> : <>&nbsp;{tx(ui.hero.and)}&nbsp;</>}</span>}<Link href={`/projects/${p.slug}`}>{p.name}</Link></Fragment>
            ))}
          </p>
          <div className="say">
            <p><b>{speaker.name}</b><span>{tx(speaker.says)}</span></p>
          </div>
          <div className="row">
            <a className="btn" href="#projects">{tx(ui.hero.projects)}</a>
            <a className="btn line-btn" href="#contact">{tx(ui.hero.contact)}</a>
          </div>
        </div>
        <div className="orbit" onMouseLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {spots.map((s) => <line key={s.slug} x1="50" y1="50" x2={s.x} y2={s.y} />)}
          </svg>
          <Hub turn={active} />
          {spots.map((s, i) => (
            <ProjectLink
              key={s.slug}
              slug={s.slug}
              className={`moon${i === active ? ' on' : ''}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onMouseEnter={() => hold(i)}
              onFocus={() => hold(i)}
            >
              <span data-tile className={`tile t-${s.tone}`} style={{ background: 'var(--bg)' }}><Art slug={s.slug} /></span>
              <span className="name">{s.name}</span>
            </ProjectLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const KNOBS = ['pink', 'cyan', 'mint', 'sun'];

/** The orchestrator: four knobs that turn whenever `turn` changes. */
export function Hub({ turn }: { turn: number }) {
  return (
    <div className="hub" aria-hidden="true">
      {KNOBS.map((tone, i) => (
        <i key={tone} style={{ '--c': `var(--${tone})`, '--r': `${((turn * 97 + i * 73) % 270) - 135}deg` } as React.CSSProperties} />
      ))}
    </div>
  );
}
