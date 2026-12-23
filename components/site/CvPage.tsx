'use client';
import { siteConfig } from '@/config/content';
import { projects, ui, type Slug } from '@/config/site';
import { useLocale } from '@/components/LocaleProvider';
import { SiteHead } from './SiteHead';
import { span } from './span';
import { useText } from './useText';

const shown: Slug[] = ['sidequest', 'tabule', 'jarvis', 'tokward'];
const own = shown.map((slug) => projects.find((p) => p.slug === slug)!);
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '');
const links = ['https://www.anarchangel.cz', siteConfig.socials.linkedin, siteConfig.socials.github];

/** The CV as a page. scripts/cv.mjs prints it into the PDFs, so there is one source for both. */
export function CvPage() {
  const tx = useText();
  const { t } = useLocale();
  const jobs = [...siteConfig.experience].sort((a, b) => b.from.localeCompare(a.from));

  return (
    <>
      <SiteHead tone="mint" />
      <main id="obsah" className="band t-mint cv-band">
        <p className="cv-bar"><a className="btn" href={tx(ui.cv.file)} download>{tx(ui.cv.download)}</a></p>
        <article className="cv">
          <header>
            <h1>{siteConfig.name}</h1>
            <p className="cv-role">{tx(ui.cv.role)}</p>
            <p className="cv-links"><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{links.map((url) => <a key={url} href={url}>{bare(url)}</a>)}</p>
            <p className="cv-lead">{tx(ui.cv.lead)}</p>
          </header>

          <section>
            <h2>{tx(ui.experience)}</h2>
            {jobs.map((job) => (
              <div key={job.name} className="cv-item">
                <p className="cv-when">{span(job, tx(ui.now))}</p>
                <div>
                  <h3>{job.role}, {job.name}</h3>
                  <p>{(job.descriptionKey && t.experience.descriptions[job.descriptionKey]) || job.description}</p>
                  <p className="cv-meta">{job.stack.join(', ')}</p>
                </div>
              </div>
            ))}
          </section>

          <section>
            <h2>{tx(ui.cv.own)}</h2>
            {own.map((p) => (
              <div key={p.slug} className="cv-item">
                <h3><a href={`https://www.anarchangel.cz/projects/${p.slug}`}>{p.name}</a></h3>
                <p>{tx(p.blurb)} <span className="cv-meta">{p.stack}</span></p>
              </div>
            ))}
          </section>

          <section>
            <h2>{tx(ui.cv.skills)}</h2>
            <p>{siteConfig.skills.flatMap((group) => group.items.map((item) => item.name)).join(', ')}</p>
          </section>

          <section>
            <h2>{tx(ui.cv.education)}</h2>
            <div className="cv-item">
              <p className="cv-when">2018 – 2022</p>
              <div><h3>EDUCAnet Praha</h3><p>{tx(ui.cv.school)}</p></div>
            </div>
          </section>

          <section>
            <h2>{tx(ui.cv.languages)}</h2>
            <div className="cv-item"><h3>{tx(ui.cv.czech)}</h3><p>{tx(ui.cv.native)}</p></div>
            <div className="cv-item"><h3>{tx(ui.cv.english)}</h3><p>{tx(ui.cv.certificate)}</p></div>
          </section>
        </article>
      </main>
    </>
  );
}
