'use client';
import type { ReactNode } from 'react';
import { categories, listed, ui, type Listed } from '@/config/site';
import { projectViews } from '@/lib/projectViews';
import { Art } from './Art';
import { ProjectLink } from './ProjectLink';
import { SiteHead } from './SiteHead';
import { useProjectView } from './useProjectView';
import { useText } from './useText';

/** Every project in one place. The looks share this markup and differ only in CSS (lib/projectViews.ts). */
export function ProjectsPage() {
  const tx = useText();
  const [view, choose] = useProjectView();

  return (
    <>
      <SiteHead tone="paper" />
      <main id="obsah" className="all">
        <section className="band t-paper">
          <div className="in">
            <div>
              <h1>{tx(ui.back)}</h1>
              <p className="lead">{tx(ui.all.lead)}</p>
            </div>
            <div className="switch" role="group" aria-label={tx(ui.all.view)}>
              {projectViews.map((id) => (
                <button key={id} type="button" value={id} aria-pressed={view === id} onClick={() => choose(id)}>{tx(ui.all.views[id])}</button>
              ))}
            </div>
          </div>
        </section>
        {categories.map(({ name, tone, ids }) => (
          <section key={name.en} className={`band group t-${tone}`}>
            <div className="in">
              <h2>{tx(name)}</h2>
              <ul>
                {ids.map((id) => <li key={id}><Card project={listed.find((p) => p.id === id)!} /></li>)}
              </ul>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

function Card({ project }: { project: Listed }) {
  const tx = useText();
  const { id, name, stack, tone, blurb, isUnderConstruction } = project;
  return (
    <Target project={project}>
      <span data-tile className={`pic t-${tone}`}><Art slug={id} /></span>
      <div className="txt">
        <h3>{name}</h3>
        {project.href && <span className="go">GitHub <span aria-hidden="true">↗</span></span>}
        {isUnderConstruction && <span className="wip">{tx(ui.wip)}</span>}
        <p>{tx(blurb)}</p>
        <p className="stack">{stack}</p>
      </div>
    </Target>
  );
}

function Target({ project, children }: { project: Listed; children: ReactNode }) {
  return project.href !== undefined ? <a href={project.href}>{children}</a> : <ProjectLink slug={project.id}>{children}</ProjectLink>;
}
