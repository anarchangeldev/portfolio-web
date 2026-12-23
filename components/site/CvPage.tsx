'use client';
import { Source_Serif_4 } from 'next/font/google';
import { useSearchParams } from 'next/navigation';
import { siteConfig } from '@/config/content';
import { cvDesigns, cvFile, projects, ui, type CvDesign, type Slug } from '@/config/site';
import { useLocale } from '@/components/LocaleProvider';
import { Art } from './Art';
import { SiteHead } from './SiteHead';
import { span } from './span';
import { useText } from './useText';

const serif = Source_Serif_4({ subsets: ['latin', 'latin-ext'], variable: '--font-serif', display: 'swap', preload: false });

const shown: Slug[] = ['sidequest', 'tabule', 'jarvis', 'tokward', 'matrikar'];
const own = shown.map((slug) => projects.find((p) => p.slug === slug)!);
const skills = siteConfig.skills.flatMap((group) => group.items.map((item) => item.name));
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '');
const links = ['https://www.anarchangel.cz', siteConfig.socials.linkedin, siteConfig.socials.github];

/** Czech one-letter words must not stay at the end of a line. */
const bindShortWords = (text: string) => text.replace(/(?<!\p{L})([ksvzouai]) /giu, '$1\u00a0');

/** Reads the design from the address, so a link can point to any of them. */
export function CvPage() {
  const wanted = useSearchParams().get('design');
  return <CvView design={cvDesigns.find((d) => d.id === wanted)?.id ?? cvDesigns[0].id} />;
}

/** The CV as a page. scripts/cv.mjs prints it into the PDFs, so there is one source for both. */
export function CvView({ design }: { design: CvDesign }) {
  const pick = useText();
  const { locale, t } = useLocale();
  const tidy = (text: string) => (locale === 'cs' ? bindShortWords(text) : text);
  const tx = (text: Parameters<typeof pick>[0]) => tidy(pick(text));
  const jobs = [...siteConfig.experience].sort((a, b) => b.from.localeCompare(a.from));

  const show = (id: CvDesign) => window.history.replaceState(null, '', id === cvDesigns[0].id ? '/cv' : `/cv?design=${id}`);
  const contact = (
    <p className="cv-links">
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{' '}
      {links.map((url) => {
        const [place, name] = bare(url).split(/(?<=\/)(?=[^/]+$)/);
        return <a key={url} href={url}>{place}{name && <><wbr /><span>{name}</span></>} </a>;
      })}
    </p>
  );

  return (
    <>
      <SiteHead tone="mint" />
      <main id="obsah" className="band t-mint cv-band">
        <div className="cv-bar">
          <fieldset className="topics">
            <legend>{tx(ui.cv.design)}</legend>
            {cvDesigns.map(({ id, name }) => (
              <label key={id}><input className="sr" type="radio" name="design" value={id} checked={id === design} onChange={() => show(id)} /><span>{tx(name)}</span></label>
            ))}
          </fieldset>
          <a className="btn" href={cvFile(locale, design)} download>{tx(ui.cv.download)}</a>
        </div>
        <article className={`cv look-${design} ${serif.variable}`}>
          <div className="cv-main">
            <header>
              <h1>{siteConfig.name}</h1>
              <p className="cv-role">{tx(ui.cv.role)}</p>
              <p className="cv-lead">{tx(ui.cv.lead)}</p>
              {design !== 'panel' && contact}
            </header>

            <section>
              <h2>{tx(ui.experience)}</h2>
              <div>
                {jobs.map((job) => (
                  <div key={job.name} className="cv-job">
                    <h3>{job.role}, {job.name}</h3>
                    <p className="cv-when">{span(job, tx(ui.now))}</p>
                    <p>{tidy((job.descriptionKey && t.experience.descriptions[job.descriptionKey]) || job.description)}</p>
                    <p className="cv-meta">{job.stack.join(', ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2>{tx(ui.cv.own)}</h2>
              <div className="cv-own">
                {own.map((p) => (
                  <div key={p.slug} className="cv-item">
                    <div className={`cv-pic t-${p.tone}`}><Art slug={p.slug} /></div>
                    <h3><a href={`https://www.anarchangel.cz/projects/${p.slug}`}>{p.name}</a></h3>
                    <p>{tx(p.blurb)}</p>
                    <p className="cv-meta">{p.stack}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="cv-side">
            {design === 'panel' && <section><h2>{tx(ui.cv.contact)}</h2>{contact}</section>}

            <section>
              <h2>{tx(ui.cv.skills)}</h2>
              <ul className="cv-skills">
                {skills.map((name, i) => <li key={name}>{name.replace(' ', '\u00a0')}{i < skills.length - 1 && <span className="comma">, </span>}</li>)}
              </ul>
            </section>

            <section className="cv-education">
              <h2>{tx(ui.cv.education)}</h2>
              <div className="cv-job">
                <h3>EDUCAnet Praha</h3>
                <p className="cv-when">2018 – 2022</p>
                <p>{tx(ui.cv.school)}</p>
              </div>
            </section>

            <section>
              <h2>{tx(ui.cv.languages)}</h2>
              <div>
                <div className="cv-item cv-line"><h3>{tx(ui.cv.czech)}</h3><p>{tx(ui.cv.native)}</p></div>
                <div className="cv-item cv-line"><h3>{tx(ui.cv.english)}</h3><p>{tx(ui.cv.certificate)}</p></div>
              </div>
            </section>
          </div>
        </article>
      </main>
    </>
  );
}
