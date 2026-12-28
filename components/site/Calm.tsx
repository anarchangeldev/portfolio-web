'use client';
import Link from 'next/link';
import { ui } from '@/config/site';
import { siteConfig } from '@/config/content';
import { useLocale } from '@/components/LocaleProvider';
import type { ContributionWeek } from '@/lib/github';
import { ContactForm } from './ContactForm';
import { span } from './span';
import { Heat } from './Heat';
import { StyleSample } from './StyleSample';
import { useText } from './useText';

/** The quiet half of the page: experience, what I can help with, code style, GitHub. Contact closes it in colour. */
export function Calm({ weeks, showGraph }: { weeks: ContributionWeek[] | null; showGraph: boolean }) {
  const tx = useText();
  const { t } = useLocale();
  // current job first
  const jobs = [...siteConfig.experience].sort((a, b) => Number(b.main ?? false) - Number(a.main ?? false));

  return (
    <>
      <div className="band t-calm">
        <div className="in">
          <section className="calm" id="experience">
            <div>
              <h2>{tx(ui.experience)}</h2>
              <Link className="link" href="/cv">{tx(ui.cv.open)}</Link>
            </div>
            <ul className="body jobs">
              {jobs.map((job) => (
                <li key={job.name}>
                  <h3>{job.url ? <a href={job.url}>{job.name}</a> : job.name}</h3>
                  <p className="meta">{job.role}, {span(job, tx(ui.now))}</p>
                  <p>{(job.descriptionKey && t.experience.descriptions[job.descriptionKey]) || job.description}</p>
                  {job.descriptionKey && ui.mine.jobs[job.descriptionKey] && (
                    <p><strong>{tx(ui.mine.label)}:</strong> {tx(ui.mine.jobs[job.descriptionKey])}</p>
                  )}
                  <p className="meta">{job.stack.join(', ')}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="calm" id="services">
            <h2>{tx(ui.services.title)}</h2>
            <div className="body">
              <p>{tx(ui.services.short)}</p>
              <dl className="facts wide">
                {ui.services.list.map(({ name, short }) => <div key={name.en}><dt>{tx(name)}</dt><dd>{tx(short)}</dd></div>)}
              </dl>
              <Link className="link" href="/services">{tx(ui.services.more)}</Link>
            </div>
          </section>

          <StyleSample />

          {showGraph && (
            <section className="calm">
              <h2>{tx(ui.graph.title)}</h2>
              <Heat weeks={weeks} />
            </section>
          )}
        </div>
      </div>

      <section className="band t-sun" id="contact">
        <div className="in calm contact">
          <div>
            <h2>{tx(ui.contact.title)}</h2>
            <p className="lead">{tx(ui.contact.lead)}</p>
            <div className="row">
              <a className="link" href={siteConfig.socials.linkedin}>LinkedIn</a>
              <a className="link" href={siteConfig.socials.github}>GitHub</a>
              <Link className="link" href="/cv">{tx(ui.cv.title)}</Link>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
