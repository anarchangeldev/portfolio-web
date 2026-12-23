'use client';
import Link from 'next/link';
import { ui } from '@/config/site';
import { Band, Facts, H2, Steps, T } from './blocks';
import { RuleBook } from './RuleBook';
import { SiteHead } from './SiteHead';
import { useText } from './useText';

export function StylePage() {
  const tx = useText();

  return (
    <>
      <SiteHead tone="cyan" />
      <main id="obsah">
        <section className="band t-cyan" style={{ paddingTop: 12 }}>
          <div className="in">
            <Link className="link" href="/">{tx(ui.home)}</Link>
            <h1 style={{ marginTop: 14 }}>{tx(ui.style.title)}</h1>
            <p className="lead">{tx(ui.style.lead)}</p>
          </div>
        </section>
        <Band tone="calm">
          <H2 cs="Osm pravidel" en="Eight rules" />
          <RuleBook />
          <p className="note"><T cs="Pravidla jsou z průvodce, ukázky jsou vymyšlené pro tenhle web." en="The rules come from the guide, the samples were made up for this site." /></p>
        </Band>
        <Band tone="dark">
          <H2 cs="Jak průvodce vznikl" en="How the guide came to be" />
          <Steps items={[
            [{ cs: 'Podklad', en: 'Source' }, { cs: 'Asi tisíc ručně psaných commitů, jen moje řádky', en: 'Around a thousand handwritten commits, only my own lines' }],
            [{ cs: 'Zvyky', en: 'Habits' }, { cs: 'Co dělám skoro vždycky, je pravidlo', en: 'What I nearly always do is a rule' }],
            [{ cs: 'Vývoj', en: 'Change' }, { cs: 'Když se zvyk měnil, platí ten novější', en: 'Where a habit changed, the newer one wins' }],
            [{ cs: 'Rozhodnutí', en: 'Decisions' }, { cs: 'Sporné body jsem rozhodl sám', en: 'I settled the disputed points myself' }],
          ]} />
        </Band>
        <Facts
          title={{ cs: 'Jak se podle něj kontroluje', en: 'How code is checked against it' }}
          items={[
            [{ cs: 'Jen to, co se změnilo', en: 'Only what changed' }, { cs: 'Claude projde nové řádky a jejich okolí. Starý kód nechá být.', en: 'Claude goes through the new lines and what is around them. Old code is left alone.' }],
            [{ cs: 'Ke každé výtce oprava', en: 'A fix for every finding' }, { cs: 'Místo obecné rady ukáže, jak by ten řádek vypadal ode mě.', en: 'Instead of general advice it shows how I would write that line.' }],
            [{ cs: 'Ví, co neřešit', en: 'It knows what to skip' }, { cs: 'Průvodce má i seznam věcí, které se nehlásí. Třeba délku řádku.', en: 'The guide also lists things not worth reporting. Line length, for one.' }],
          ]}
        />
        <nav className="band next t-sun">
          <div className="in">
            <Link className="link" href="/">{tx(ui.home)}</Link>
            <Link className="link" href="/#contact">{tx(ui.contact.title)}</Link>
          </div>
        </nav>
      </main>
    </>
  );
}
