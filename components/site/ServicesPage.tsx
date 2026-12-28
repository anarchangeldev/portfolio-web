'use client';
import Link from 'next/link';
import { projects, ui, type Slug, type Text } from '@/config/site';
import { Band, Steps } from './blocks';
import { SendForm } from './SendForm';
import { SiteHead } from './SiteHead';
import { useText } from './useText';

const { services } = ui;

/** Own projects that really show the service. */
function Proof({ slugs, why }: { slugs: Slug[]; why?: Text }) {
  const tx = useText();
  return (
    <p className="proof">
      {tx(services.own)}:{' '}
      {slugs.map((slug, i) => (
        <span key={slug}>{i ? ', ' : ''}<Link href={`/projects/${slug}`}>{projects.find((p) => p.slug === slug)!.name}</Link></span>
      ))}
      {why && ` (${tx(why)})`}
    </p>
  );
}

export function ServicesPage() {
  const tx = useText();
  const { examples, developers, process, form } = services;

  return (
    <>
      <SiteHead tone="cyan" />
      <main id="obsah">
        <section className="band t-cyan" style={{ paddingTop: 12 }}>
          <div className="in">
            <Link className="link" href="/">{tx(ui.home)}</Link>
            <h1 style={{ marginTop: 14 }}>{tx(services.question)}</h1>
            <p className="lead">{tx(services.lead)}</p>
            <p className="job">{tx(services.job)} <Link href="/#about">{tx(services.about)}</Link></p>
            <p className="gap"><a className="btn" href="#contact">{tx(services.ask)}</a></p>
          </div>
        </section>

        <Band tone="paper">
          <h2>{tx(examples.title)}</h2>
          <ul className="cols gap problems">{examples.list.map((item) => <li key={item.en}>{tx(item)}</li>)}</ul>
          <p className="note">{tx(examples.note)}</p>
        </Band>

        <Band tone="calm">
          <h2>{tx(services.title)}</h2>
          <div className="cols gap">
            {services.list.map(({ name, text, proof, why, work }) => (
              <div key={name.en}>
                <h3>{tx(name)}</h3>
                <p>{tx(text)}</p>
                {proof && <Proof slugs={proof} why={why} />}
                {work && <p className="proof">{tx(work)}</p>}
              </div>
            ))}
          </div>
          <div className="developers">
            <h3>{tx(developers.name)}</h3>
            <p>{tx(developers.text)}</p>
            <Proof slugs={developers.proof} />
          </div>
        </Band>

        <Band tone="violet">
          <h2>{tx(process.title)}</h2>
          <Steps items={process.steps} />
          <p className="gap measure">{tx(process.terms)}</p>
          <p className="measure">{tx(process.after)}</p>
          <p className="measure"><strong>{tx(process.capacity)}</strong></p>
        </Band>

        <section className="band t-sun" id="contact">
          <div className="in calm contact offer">
            <div>
              <h2>{tx(form.title)}</h2>
              <p className="lead">{tx(form.lead)}</p>
            </div>
            <SendForm subject={() => 'Poptávka z webu'}>
              <label>{tx(form.manual)}<textarea name="manual" rows={3} required /></label>
              <label>{tx(form.systems)}<input name="systems" /></label>
              <label>{tx(form.deadline)}<input name="deadline" /></label>
            </SendForm>
            <div className="small">
              <p>{tx(form.privacy)}</p>
              <p>{tx(form.business)}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
