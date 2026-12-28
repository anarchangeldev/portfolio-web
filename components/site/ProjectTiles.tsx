'use client';
import Link from 'next/link';
import { isDraft, listed, projects, ui } from '@/config/site';
import { Art, hasWide } from './Art';
import { ProjectLink } from './ProjectLink';
import { useText } from './useText';

export function ProjectTiles() {
  const tx = useText();
  return (
    <section className="band t-paper" id="projects">
      <div className="in">
        <h2>{tx(ui.projects)}</h2>
        <ul className="tiles">
          {projects.map((p) => (
            <li key={p.slug} className={hasWide(p.slug) ? 'wide' : undefined}>
              <ProjectLink slug={p.slug} data-draft={isDraft(p) || undefined}>
                <span data-tile className={`pic t-${p.tone}`}>
                  <Art slug={p.slug} className={hasWide(p.slug) ? 'narrow-art' : undefined} />
                  {hasWide(p.slug) && <Art slug={p.slug} isWide className="wide-art" />}
                </span>
                <div className="title">
                  <h3>{p.name}</h3>
                  {p.isUnderConstruction && <span className="wip">{tx(ui.wip)}</span>}
                </div>
                <p>{tx(p.blurb)}</p>
                <p className="stack">{p.stack}</p>
              </ProjectLink>
            </li>
          ))}
        </ul>
        <Link className="btn gap" href="/projects">{tx(ui.back)} ({listed.length})</Link>
      </div>
    </section>
  );
}
