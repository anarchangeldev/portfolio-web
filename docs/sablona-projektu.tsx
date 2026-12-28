// Šablona stránky projektu. Není součástí webu, nic ji neimportuje; TypeScript ji ale kontroluje, takže nezastará.
//
// Jak na to: zkopíruj funkci NovyProjekt do components/site/ProjectPage.tsx, přejmenuj ji a přidej do `bodies`.
// `plan` a `Shot` tam už jsou. Sekce, kterou nemáš čím naplnit, celou smaž, prázdná je horší než žádná.
// Hlavičku (název, úvodní větu, technologie, obrázek, odkaz na kód) a spodní navigaci přidá ProjectPage samo.
// Celý postup je v docs/prirucka.md, kapitola „Nový projekt“.
import type { ReactElement } from 'react';
import type { Text } from '@/config/site';
import type { Releases } from '@/lib/releases';
import { Band, Deep, Facts, H2, Plans, Steps, T } from '@/components/site/blocks';
import { Flow, type FlowCase } from '@/components/site/demos/Flow';
import { News } from '@/components/site/News';

declare const plan: Record<'next' | 'then' | 'maybe', Text>;
declare function Shot(props: { file: string; width: number; height: number; alt: Text; caption: Text; className: string }): ReactElement;

// Jen pro ukázku ve Flow: každý případ má přesně čtyři kroky, `stop` označí ten, kde se to zastaví.
const cases: FlowCase[] = [
  {
    label: { cs: 'Když to vyjde', en: 'When it works' },
    steps: [
      { head: { cs: 'První', en: 'First' }, text: { cs: 'Co se stane', en: 'What happens' } },
      { head: { cs: 'Druhý', en: 'Second' }, text: { cs: 'Co pak', en: 'What then' } },
      { head: { cs: 'Třetí', en: 'Third' }, text: { cs: 'Co ještě', en: 'What else' } },
      { head: { cs: 'Hotovo', en: 'Done' }, text: { cs: 'Jak to dopadlo', en: 'How it ended' } },
    ],
  },
];

export function NovyProjekt({ releases }: { releases: Releases }) {
  return (
    <>
      {/* 1. POVINNÉ: ukázka. Návštěvník na něco klikne dřív, než začne číst. Nadpis je výzva („Vyměň token“).
          Barva projektu a `tight`, aby navázala na hlavičku. Vlastní ukázka patří do components/site/demos/.
          Kartičky jsou bílá, růžová, tyrkysová a zelená: na růžové, tyrkysové a zelené stránce dej tone="dark" bez `tight`. */}
      <Band tone="violet" tight>
        <H2 cs="Zkus to" en="Try it" />
        <Flow cases={cases} />
        {/* Vymyšlená data vždycky přiznej. */}
        <p className="note"><T cs="Ukázka, data jsou vymyšlená." en="A sample with made-up data." /></p>
      </Band>

      {/* 2. VOLITELNÉ: jak to funguje, čtyři pevné kroky. Když to neukázala už ukázka. */}
      <Band tone="dark">
        <H2 cs="Od začátku do konce" en="From start to finish" />
        <Steps items={[
          [{ cs: 'Vstup', en: 'Input' }, { cs: 'Co přijde', en: 'What comes in' }],
          [{ cs: 'Pravidla', en: 'Rules' }, { cs: 'Co se s tím stane', en: 'What happens to it' }],
          [{ cs: 'Kontrola', en: 'Check' }, { cs: 'Co se ověří', en: 'What gets checked' }],
          [{ cs: 'Výstup', en: 'Output' }, { cs: 'Co z toho je', en: 'What comes out' }],
        ]} />
      </Band>

      {/* 3. VOLITELNÉ: snímky skutečné aplikace, public/media/<file>.webp. Třída a = celá šířka, b a c = vedle sebe.
          Když ještě žádné nemáš, celý pás smaž. */}
      <Band tone="violet">
        <H2 cs="Jak to vypadá" en="What it looks like" />
        <div className="shots">
          <Shot className="a" file="novy-uvod" width={1360} height={850}
            alt={{ cs: 'Co je na snímku', en: 'What the picture shows' }}
            caption={{ cs: 'Proč se na to dívám', en: 'Why it is worth a look' }} />
        </div>
        <p className="note"><T cs="Skutečná aplikace, vymyšlená data." en="The real app, with made-up data." /></p>
      </Band>

      {/* 4. POVINNÉ: proč je to udělané takhle. Tři nebo šest bodů, každý má krátký nadpis a jednu až dvě věty. */}
      <Facts
        title={{ cs: 'Proč je to takhle', en: 'Why it is built this way' }}
        items={[
          [{ cs: 'Rozhodnutí', en: 'A decision' }, { cs: 'Co to přineslo.', en: 'What it brought.' }],
          [{ cs: 'Druhé rozhodnutí', en: 'Another decision' }, { cs: 'Čemu to brání.', en: 'What it prevents.' }],
          [{ cs: 'Třetí rozhodnutí', en: 'A third decision' }, { cs: 'Co to stálo.', en: 'What it cost.' }],
        ]}
      />

      {/* 5. VOLITELNÉ: co neumí. Hlavně když si to může někdo nainstalovat. Žádné bezpečnostní slabiny. */}
      <Band tone="paper">
        <H2 cs="Co neumí" en="What it can’t do" />
        <p className="lead"><T cs="Jedna až tři poctivé věty." en="One to three honest sentences." /></p>
      </Band>

      {/* 6. JEN S REPOZITÁŘEM NA GITHUBU: poslední releasy. Přidej ho do `sources` v lib/releases.ts,
          bez releasu se sekce neukáže. Jinak smaž i parametr `releases`. */}
      <News tone="calm" releases={releases} />

      {/* 7. VOLITELNÉ: plány, jen schválené. Od nejbližšího po nejdivočejší, bez termínů a slibů.
          Barva projektu; jestli je růžová, tyrkysová nebo zelená, dej místo ní "sun". */}
      <Plans tone="violet" items={[
        [plan.next, { cs: 'Jedna věc', en: 'One thing' }],
        [plan.then, { cs: 'Další věc', en: 'Another thing' }, { cs: 'A ještě jedna', en: 'And one more' }],
        [plan.maybe, { cs: 'Bláznivý nápad', en: 'A wild idea' }],
      ]} />

      {/* 8. POVINNÉ: „Až na dno“. Krátká ukázka kódu a parametry pro nerdy. Na mobilu se vejde asi 40 znaků na řádek. */}
      <Deep
        code={{
          cs: `prikaz --volba   # co to udělá`,
          en: `command --flag   # what it does`,
        }}
        note={{ cs: 'Co je na ukázce zajímavé.', en: 'What is interesting about the sample.' }}
        specs={[
          [{ cs: 'Základ', en: 'Base' }, { cs: 'Na čem to stojí', en: 'What it is built on' }],
          [{ cs: 'Licence', en: 'Licence' }, { cs: 'Jen když je kód veřejný', en: 'Only when the code is public' }],
        ]}
      />
    </>
  );
}
