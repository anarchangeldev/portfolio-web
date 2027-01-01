'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { siteConfig } from '@/config/content';
import { projects, ui, type Slug, type Text, siteHistory } from '@/config/site';
import type { Releases } from '@/lib/releases';
import { Art } from './Art';
import { land } from './dive';
import { Band, Deep, Facts, H2, Plans, Steps, T } from './blocks';
import { SiteHead } from './SiteHead';
import { Flow, type FlowCase } from './demos/Flow';
import { Generations } from './demos/Generations';
import { Kanban } from './demos/Kanban';
import { Orchestrator } from './demos/Orchestrator';
import { Personas } from './demos/Personas';
import { Themes } from './demos/Themes';
import { Tree } from './demos/Tree';
import { Voice } from './demos/Voice';
import { Years } from './demos/Years';
import { News } from './News';
import { useText } from './useText';

export function ProjectPage({ slug, releases }: { slug: Slug; releases: Releases }) {
  const tx = useText();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const Body = bodies[slug];
  useEffect(land, [slug]);

  return (
    <>
      <SiteHead tone={project.tone} />
      <main id="obsah">
        <section className={`band t-${project.tone}`} style={{ paddingTop: 12 }}>
          <div className="in">
            <Link className="link" href="/projects">{tx(ui.back)}</Link>
            <div className="top">
              <div>
                <h1>{project.name}</h1>
                <p className="lead">{tx(project.lead)}</p>
                <p className="stack">{project.stack}</p>
                {project.repo && <a className="btn code-link" href={`${siteConfig.socials.github}/${project.repo}`}><T {...ui.code} /></a>}
              </div>
              <div className="art" data-dive-target><Art slug={slug} /></div>
            </div>
          </div>
        </section>
        <Body releases={releases} />
        <nav className={`band next t-${next.tone}`}>
          <div className="in">
            <Link className="link" href="/projects">{tx(ui.back)}</Link>
            <Link className="link" href="/#contact">{tx(ui.contact.title)}</Link>
            <Link className="link" href={`/projects/${next.slug}`}>{tx(ui.next)}: {next.name}</Link>
          </div>
        </nav>
      </main>
    </>
  );
}

function Shot({ file, width, height, alt, caption, className }: { file: string; width: number; height: number; alt: Text; caption: Text; className: string }) {
  const tx = useText();
  return (
    <figure className={className}>
      <Image src={`/media/${file}.webp`} width={width} height={height} alt={tx(alt)} sizes={className === 'a' ? '(max-width: 800px) 92vw, 1200px' : '(max-width: 800px) 92vw, 680px'} />
      <figcaption>{tx(caption)}</figcaption>
    </figure>
  );
}

/** The usual steps of `Plans`. */
const plan = {
  next: { cs: 'Další na řadě', en: 'Up next' },
  then: { cs: 'Pak', en: 'Then' },
  maybe: { cs: 'Možná jednou', en: 'Maybe one day' },
} satisfies Record<string, Text>;

/* ─── Tabule ─────────────────────────────────────────────────────────────── */

const boardHeads: Text[] = [
  { cs: 'Venku', en: 'Outside' }, { cs: 'Pravidlo', en: 'Rule' }, { cs: 'Placka', en: 'Card' }, { cs: 'Ven', en: 'Out' },
];
const boardCase = (label: Text, ...texts: Text[]): FlowCase => ({ label, steps: texts.map((text, i) => ({ head: boardHeads[i], text })) });

const boardCases: FlowCase[] = [
  boardCase(
    { cs: 'Přijde odpověď', en: 'A reply arrives' },
    { cs: 'Nový komentář', en: 'New comment' }, { cs: 'Někdo odpověděl', en: 'Someone answered' },
    { cs: 'Přeskočí do sloupce Na mně', en: 'Jumps to the “On me” column' }, { cs: 'Upozornění na Macu', en: 'Notification on my Mac' },
  ),
  boardCase(
    { cs: 'Začne práce', en: 'Work starts' },
    { cs: 'Session: pracuju', en: 'Session: working' }, { cs: 'Stav podle placky', en: 'Status follows the card' },
    { cs: 'Leží ve V procesu', en: 'Sits in “In progress”' }, { cs: 'Úkol se přepne na rozpracovaný', en: 'The ticket switches to in progress' },
  ),
  boardCase(
    { cs: 'Spadne build', en: 'A build breaks' },
    { cs: 'Build: červená', en: 'Build: red' }, { cs: 'Spadl build s mou prací', en: 'It contained my work' },
    { cs: 'Dostane značku build', en: 'Gets a “build” tag' }, { cs: 'Notifikace do zvonečku', en: 'A bell notification' },
  ),
  boardCase(
    { cs: 'Session ztichne', en: 'A session goes quiet' },
    { cs: 'Hodinu žádné hlášení', en: 'No report for an hour' }, { cs: 'Hlídání ticha', en: 'Silence watch' },
    { cs: 'Zčervená: nehlásí', en: 'Turns red: not reporting' }, { cs: 'Nic, jen to vidím', en: 'Nothing, I just see it' },
  ),
];

function Tabule() {
  return (
    <>
      <Band tone="dark"><Orchestrator /></Band>
      <Band tone="sun">
        <H2 cs="Co se stane, když…" en="What happens when…" />
        <Flow cases={boardCases} />
      </Band>
      <Band tone="dark">
        <H2 cs="Všechno na jedné tabuli" en="Everything on one board" />
        <div className="shots">
          <Shot className="a" file="tabule-polozky" width={2572} height={1045}
            alt={{ cs: 'Tabule se sloupci Na mně, V procesu, Čeká jinde a Hotovo', en: 'Board with the columns On me, In progress, Waiting elsewhere and Done' }}
            caption={{ cs: 'Co čeká na mě, co běží a co stojí jinde', en: 'What waits for me, what is running and what is stuck elsewhere' }} />
          <Shot className="b" file="tabule-sessions" width={800} height={774}
            alt={{ cs: 'Seznam Claude sessions s časem posledního hlášení', en: 'List of Claude sessions with the time of their last report' }}
            caption={{ cs: 'Co běží a co se odmlčelo', en: 'What is running and what went quiet' }} />
          <Shot className="c" file="tabule-detail" width={1280} height={1180}
            alt={{ cs: 'Detail placky s kartou, otázkou a řešitelem', en: 'Card detail with a note, a question and its owner' }}
            caption={{ cs: 'Žlutá karta: kde práce skončila', en: 'The yellow note: where the work stopped' }} />
        </div>
        <p className="note"><T cs="Skutečná aplikace, vymyšlená data." en="The real app (in Czech), with made-up data." /></p>
      </Band>
      <Facts
        title={{ cs: 'Proč je postavená takhle', en: 'Why it is built this way' }}
        items={[
          [{ cs: 'Události se jen připisují', en: 'Events are only appended' }, { cs: 'Stav se z nich dá kdykoli spočítat znovu a je dohledatelné, proč se něco změnilo.', en: 'The state can be recomputed from them at any time, and you can trace why something changed.' }],
          [{ cs: 'Zákazníkovi nic neodejde bez člověka', en: 'Nothing reaches a customer without a person' }, { cs: 'Štítek nebo stav pravidlo změní samo, to jde vrátit. Odeslaná zpráva ne.', en: 'A rule may change a tag or a status, because that can be undone. A sent message can’t.' }],
          [{ cs: 'Obecné jádro', en: 'Generic core' }, { cs: 'Jádro neví, na čem dělám. Každý projekt si přinese vlastní pravidla, takže se dá použít jinde.', en: 'The core doesn’t know what I work on. Each project brings its own rules, so it can be reused.' }],
        ]}
      />
      <Band tone="sun">
        <H2 cs="Pravidlo si důvěru musí zasloužit" en="A rule has to earn its trust" />
        <Steps items={[
          [{ cs: 'Vypnuto', en: 'Off' }, { cs: 'Nové pravidlo nedělá nic', en: 'A new rule does nothing' }],
          [{ cs: 'Zkouška', en: 'Trial' }, { cs: 'Jen navrhuje, já potvrzuju', en: 'It only proposes, I confirm' }],
          [{ cs: 'Skóre', en: 'Score' }, { cs: 'Počítá se, kolikrát mělo pravdu', en: 'We count how often it was right' }],
          [{ cs: 'Samo', en: 'On its own' }, { cs: 'Zapnu ho já, nikdy ono samo sebe', en: 'I switch it on, it never promotes itself' }],
        ]} />
      </Band>
      <Deep
        code={{
          cs: `def when(signál, položka):
    return signál.druh == "komentář" and not signál.od_bota

def do(signál, položka):
    return [Přesuň(položka, "na mně")]`,
          en: `def when(signal, item):
    return signal.kind == "comment" and not signal.from_bot

def do(signal, item):
    return [Move(item, "on me")]`,
        }}
        note={{ cs: 'Pravidlo jsou dvě čisté funkce: kdy a co. Zjednodušená ukázka.', en: 'A rule is two pure functions: when and what. Simplified.' }}
        specs={[
          [{ cs: 'Stav', en: 'State' }, { cs: 'Čistá funkce logu. Nečte hodiny ani prostředí, přehrání dá vždycky totéž.', en: 'A pure function of the log. It reads no clock and no environment, so a replay always gives the same result.' }],
          [{ cs: 'Zápis', en: 'Writes' }, { cs: 'Událost i stav v jedné transakci SQLite', en: 'The event and the state in one SQLite transaction' }],
          [{ cs: 'Chyba v pravidle', en: 'Faulty rule' }, { cs: 'SAVEPOINT vrátí celé jeho spuštění a nechá mi ho ke kontrole', en: 'A SAVEPOINT rolls the whole firing back and leaves it for me to review' }],
          [{ cs: 'Ven', en: 'Outside world' }, { cs: 'Fronta idempotentních akcí. Nejdřív přečte živý stav, pak zapíše jen rozdíl.', en: 'A queue of idempotent actions. It reads the live state first, then writes only the difference.' }],
          [{ cs: 'Původ', en: 'Origin' }, { cs: 'Každá změna nese pravidlo, příčinu a otisk konfigurace', en: 'Every change carries its rule, its cause and a hash of the config' }],
          [{ cs: 'Zámky', en: 'Locks' }, { cs: 'Sdílené věci se půjčují na čas, zapomenutý zámek vyprší', en: 'Shared things are leased, so a forgotten lock expires' }],
        ]}
      />
    </>
  );
}

/* ─── tokward ────────────────────────────────────────────────────────────── */

const rotation: FlowCase[] = [
  {
    label: { cs: 'Nový token funguje', en: 'The new token works' },
    steps: [
      { head: { cs: 'Ověřit', en: 'Check' }, text: { cs: 'Zkusí, že nový token žije', en: 'Makes sure the new token is alive' } },
      { head: { cs: 'Schovat', en: 'Archive' }, text: { cs: 'Starý jde do archivu', en: 'The old one goes to the archive' } },
      { head: { cs: 'Přepsat', en: 'Rewrite' }, text: { cs: 'Kopie všude, kam dosáhne', en: 'Every copy within reach' } },
      { head: { cs: 'Hotovo', en: 'Done' }, text: { cs: 'Mně zbyde seznam na ruční úpravy', en: 'I get a list of what to fix by hand' } },
    ],
  },
  {
    label: { cs: 'Nový token je vadný', en: 'The new token is broken' },
    steps: [
      { head: { cs: 'Ověřit', en: 'Check' }, text: { cs: 'Nový token neprošel', en: 'The new token failed' }, stop: true },
      { head: { cs: 'Stop', en: 'Stop' }, text: { cs: 'Nic dalšího se nespustí', en: 'Nothing else runs' } },
      { head: { cs: 'Starý platí', en: 'Old one stays' }, text: { cs: 'Všechno jede dál', en: 'Everything keeps working' } },
      { head: { cs: 'Uklidit', en: 'Clean up' }, text: { cs: 'Vadný jde do archivu jako odmítnutý', en: 'The broken one is archived as rejected' } },
    ],
  },
];

const access: { command: string; me: Text; claude: Text; denied?: boolean }[] = [
  { command: 'tok run', me: { cs: 'Použije token', en: 'Uses the token' }, claude: { cs: 'Použije token, na výstupu vidí jen ***', en: 'Uses the token, sees only *** in the output' } },
  { command: 'tok get', me: { cs: 'Ukáže hodnotu', en: 'Shows the value' }, claude: { cs: 'Zamítnuto', en: 'Denied' }, denied: true },
  { command: 'tok login', me: { cs: 'Přihlásí na web', en: 'Signs in to a site' }, claude: { cs: 'Přihlásí na web, heslo nevidí', en: 'Signs in, never sees the password' } },
  { command: 'tok delete', me: { cs: 'Smaže token', en: 'Deletes the token' }, claude: { cs: 'Zamítnuto, řekne o to mně', en: 'Denied, asks me to do it' }, denied: true },
];

function Tokward({ releases }: { releases: Releases }) {
  const tx = useText();
  return (
    <>
      <Band tone="violet" tight>
        <H2 cs="Vyměň token" en="Rotate a token" />
        <Flow cases={rotation} />
      </Band>
      <Facts
        title={{ cs: 'Proč se při vadném tokenu zastaví', en: 'Why it stops at a broken token' }}
        items={[
          [{ cs: 'Ověřit, pak měnit', en: 'Check first, then change' }, { cs: 'Vadný token se nesmí dostat do kopií. Rozbil by všechno, co je používá.', en: 'A broken token must not reach the copies. It would break everything that uses them.' }],
          [{ cs: 'Všechno, nebo nic', en: 'All or nothing' }, { cs: 'Dokud starý token platí, vrátí se při chybě zápisu všechno zpátky.', en: 'As long as the old token works, a failed write rolls everything back.' }],
          [{ cs: 'Když starý už neplatí', en: 'When the old one is dead' }, { cs: 'Couvat není kam. Dokončí, co jde, a vypíše, co zbývá.', en: 'There is no way back. It finishes what it can and lists what is left.' }],
        ]}
      />
      <Band tone="dark">
        <H2 cs="Stejný příkaz, jiná práva" en="Same command, different rights" />
        <table className="who">
          <thead><tr><th scope="col"><span className="sr"><T cs="Příkaz" en="Command" /></span></th><th scope="col"><T cs="Já" en="Me" /></th><th scope="col">Claude</th></tr></thead>
          <tbody>
            {access.map((a) => (
              <tr key={a.command}><th scope="row"><code>{a.command}</code></th><td>{tx(a.me)}</td><td className={a.denied ? 'no' : undefined}>{tx(a.claude)}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="note"><T cs="Pojistka proti nehodě, ne neprůstřelná zeď." en="A guard against accidents, not a bulletproof wall." /></p>
      </Band>
      <Facts
        title={{ cs: 'Kde všude token je', en: 'Where a token lives' }}
        items={[
          [{ cs: 'Čte se rovnou z trezoru', en: 'Read straight from the vault' }, { cs: 'Git a terminál. Po výměně není co řešit.', en: 'Git and the shell. Nothing to do after a rotation.' }],
          [{ cs: 'Kopie v cizím souboru', en: 'A copy in some file' }, { cs: 'Po výměně ji tokward přepíše sám.', en: 'tokward rewrites it on its own.' }],
          [{ cs: 'Někde v nastavení', en: 'Somewhere in a settings dialog' }, { cs: 'Tam nedosáhne. Napíše mi seznam, co mám přeťukat.', en: 'Out of reach. It gives me a list of what to retype.' }],
        ]}
      />
      <Band tone="violet">
        <div className="num">
          <div><b>810</b><span><T cs="testů" en="tests" /></span></div>
          <div><b>1×</b><span><T cs="denně zkontroluje, co platí" en="a day it checks what still works" /></span></div>
          <div><b>0</b><span><T cs="hodnot v záznamu, kdo co dělal" en="values in the audit log" /></span></div>
        </div>
      </Band>
      <Facts
        title={{ cs: 'Na co se dá spolehnout', en: 'What you can count on' }}
        items={[
          [{ cs: 'Zašifrováno', en: 'Encrypted' }, { cs: 'Klíč leží v Klíčence macOS.', en: 'The key lives in the macOS Keychain.' }],
          [{ cs: 'Nic se neztratí', en: 'Nothing gets lost' }, { cs: 'Staré hodnoty jdou do archivu a dají se vrátit.', en: 'Old values go to an archive and can be restored.' }],
          [{ cs: 'Záznam nejde potichu přepsat', en: 'The log can’t be quietly edited' }, { cs: 'Každý řádek drží otisk toho předchozího.', en: 'Every line carries the fingerprint of the one before.' }],
        ]}
      />
      <News tone="paper" releases={releases} />
      <Plans tone="violet" items={[
        [plan.next,
          { cs: 'Tokeny i pro aplikace s oknem, nejen pro terminál', en: 'Tokens for apps with a window too, not just the terminal' },
          { cs: 'Dočasné povolení pro AI, které jde zase vzít zpátky', en: 'Temporary permission for the AI that can be taken back' }],
        [plan.then,
          { cs: 'Linux', en: 'Linux' },
          { cs: 'Automatická výměna tokenů', en: 'Automatic token rotation' },
          { cs: 'Úrovně přístupu a odemykání přes Touch ID', en: 'Access levels and unlocking with Touch ID' }],
        [plan.maybe,
          { cs: 'Windows', en: 'Windows' },
          { cs: 'Schvalování z telefonu', en: 'Approving from a phone' }],
      ]} />
      <Deep
        code={{
          cs: `# instalace na macOS
uv tool install \\
  git+https://github.com/anarchangeldev/tokward.git
tok setup

# token dostane jen tenhle jeden proces
tok run github=GH_TOKEN -- gh pr list

# kontrola odpovídá návratovým kódem
0  platí
1  neplatí      -> ozve se hned
2  nejde ověřit -> ozve se po třech dnech`,
          en: `# install on macOS
uv tool install \\
  git+https://github.com/anarchangeldev/tokward.git
tok setup

# only this one process gets the token
tok run github=GH_TOKEN -- gh pr list

# a check answers with its exit code
0  valid
1  invalid       -> tells me at once
2  can't verify  -> tells me after 3 days`,
        }}
        note={{ cs: 'Vypadlá síť nesmí vypadat jako prošlý token. Proto dva různé kódy.', en: 'A dead network must never look like an expired token. Hence two different codes.' }}
        specs={[
          [{ cs: 'Šifra', en: 'Cipher' }, { cs: 'age. Zapsat jde i bez tajného klíče, přečíst ne.', en: 'age. You can write without the secret key, but not read.' }],
          [{ cs: 'Výměna', en: 'Rotation' }, { cs: 'Transakce s žurnálem. Po přerušení jde dokončit, nebo vrátit.', en: 'A journaled transaction. After an interruption you can resume it or abort it.' }],
          [{ cs: 'Pluginy', en: 'Plugins' }, { cs: 'Cokoli spustitelného. Hodnota přijde na stdin, nikdy v argumentech.', en: 'Any executable. The value arrives on stdin, never in the arguments.' }],
          [{ cs: 'Přihlášení', en: 'Sign-in' }, { cs: 'Jednorázová služba na localhostu, na jeden web a šedesát sekund', en: 'A one-shot service on localhost, for one site and sixty seconds' }],
          [{ cs: 'Audit', en: 'Audit' }, { cs: 'JSON řádky v hashovém řetězu. Ukáže první, který nesedí.', en: 'JSON lines in a hash chain. It points at the first one that doesn’t match.' }],
          [{ cs: 'Licence', en: 'Licence' }, { cs: 'Apache 2.0, zatím jen pro macOS', en: 'Apache 2.0, macOS only for now' }],
        ]}
      />
    </>
  );
}

/* ─── The rest. Every page goes from a demo down to the nerdy details. ───── */

function Jarvis() {
  return (
    <>
      <Band tone="ink" tight>
        <H2 cs="Pusť si ho" en="Have a listen" />
        <Voice />
        <p className="note"><T cs="Texty jsou napsané pro ukázku, hlas je ten, co na mě mluví doopravdy." en="The lines were written for this demo, the voice is the one that really talks to me." /></p>
      </Band>
      <Band tone="violet">
        <H2 cs="Od události ke slovu" en="From an event to a voice" />
        <Steps items={[
          [{ cs: 'Událost', en: 'Event' }, { cs: 'Claude skončil, ptá se, nebo chce povolení', en: 'Claude is done, has a question or needs permission' }],
          [{ cs: 'Pravidla', en: 'Rules' }, { cs: 'Není ztlumený? Neřekl to už?', en: 'Is he muted? Did he say it already?' }],
          [{ cs: 'Věta', en: 'Sentence' }, { cs: 'Claude ji napíše sám, podle osobnosti', en: 'Claude writes it, in character' }],
          [{ cs: 'Hlas', en: 'Voice' }, { cs: 'Lokální AI model ji přečte nahlas', en: 'A local AI model says it out loud' }],
        ]} />
      </Band>
      <Band tone="calm">
        <H2 cs="Stejná zpráva, jiná povaha" en="Same news, different character" />
        <Personas />
        <p className="note"><T cs="Osobnost je jeden textový soubor. Věty jsou napsané pro ukázku." en="A personality is one text file. The lines were written for this demo." /></p>
      </Band>
      <Facts
        title={{ cs: 'Domácí řád', en: 'House rules' }}
        items={[
          [{ cs: 'Nejdřív co, potom vtip', en: 'News first, joke second' }, { cs: 'Ironie smí přijít až po informaci, nikdy místo ní.', en: 'Irony may follow the information, never replace it.' }],
          [{ cs: 'Tajemství nahlas neříká', en: 'No secrets out loud' }, { cs: 'Hesla, tokeny, e-maily ani cizí data nečte. Podrobnosti nechá na obrazovce.', en: 'Passwords, tokens, e-mails and other people’s data are never read out. Details stay on screen.' }],
          [{ cs: 'Ví, kdy mlčet', en: 'Knows when to be quiet' }, { cs: 'Jeden příkaz ztlumí jednu session, nebo všechny.', en: 'One command mutes a single session, or all of them.' }],
        ]}
      />
      <Facts
        title={{ cs: 'Pod kapotou', en: 'Under the hood' }}
        items={[
          [{ cs: 'Malý model, celý doma', en: 'A small model, all at home' }, { cs: 'Kokoro má 82 milionů parametrů a běží přes MLX na čipu Applu. Do cloudu nejde nic.', en: 'Kokoro has 82 million parameters and runs through MLX on Apple silicon. Nothing goes to the cloud.' }],
          [{ cs: 'Pořád připravený', en: 'Always warmed up' }, { cs: 'Model se načítá desítky sekund, tak ho drží v paměti služba na pozadí.', en: 'Loading the model takes tens of seconds, so a background service keeps it in memory.' }],
          [{ cs: 'Mluví, než domyslí', en: 'Talks before he’s done thinking' }, { cs: 'Jedno vlákno přehrává první větu, zatímco druhé počítá další.', en: 'One thread plays the first sentence while another computes the next.' }],
          [{ cs: 'Dá se skočit do řeči', en: 'You can interrupt him' }, { cs: 'Každá hláška nese číslo epochy. Stop ho zvedne a všechno staré se zahodí.', en: 'Every line carries an epoch number. Stop bumps it and everything older is dropped.' }],
          [{ cs: 'Nikdy dva najednou', en: 'Never two at once' }, { cs: 'Sessions běží vedle sebe, ale hlášky čekají v jedné frontě.', en: 'Sessions run side by side, but their lines wait in one queue.' }],
          [{ cs: 'Má zálohu', en: 'There is a fallback' }, { cs: 'Když služba neběží, promluví hlas z macOS.', en: 'If the service is down, the macOS voice steps in.' }],
        ]}
      />
      <Deep
        code={`I'm afraid the build is red, sir.
[[slnc 400]] [[rate 170]]
It was you.`}
        note={{ cs: 'Pauza před pointou je v milisekundách, tempo ve slovech za minutu. Claude si je píše do textu sám.', en: 'The pause before the punchline is in milliseconds, the pace in words per minute. Claude writes them into the text itself.' }}
        specs={[
          [{ cs: 'Model', en: 'Model' }, { cs: 'Kokoro-82M, bf16, 24 kHz', en: 'Kokoro-82M, bf16, 24 kHz' }],
          [{ cs: 'Hlasy', en: 'Voices' }, { cs: '28 anglických, americké i britské', en: '28 in English, American and British' }],
          [{ cs: 'Enginy', en: 'Engines' }, { cs: 'Kokoro, Piper a say z macOS. Přepnutí je jeden řádek v konfiguraci.', en: 'Kokoro, Piper and macOS say. Switching is one line of config.' }],
          [{ cs: 'Napojení', en: 'Integration' }, { cs: 'Hooky Claude Code: začátek a konec práce, otázka, plán, povolení', en: 'Claude Code hooks: start and end of a turn, a question, a plan, a permission' }],
          [{ cs: 'Dvojí hlášení', en: 'Repeats' }, { cs: 'Co řekl před chvílí, už hook neopakuje', en: 'If he said it a moment ago, the hook stays silent' }],
          [{ cs: 'Sluchátka', en: 'Headphones' }, { cs: '350 ms ticha na začátku, jinak Bluetooth spolkne první slovo', en: '350 ms of silence up front, or Bluetooth swallows the first word' }],
        ]}
      />
    </>
  );
}

const avitus = projects.find((p) => p.slug === 'avitus')!;

const evidenceHeads: Text[] = [
  { cs: 'Zápis', en: 'Record' },
  { cs: 'Zmínka', en: 'Mention' },
  { cs: 'Ztotožnění', en: 'Identification' },
  { cs: 'Osoba', en: 'Person' },
];
const evidence = (label: Text, texts: Text[], stop?: number): FlowCase => ({ label, steps: texts.map((text, i) => ({ head: evidenceHeads[i], text, stop: i === stop })) });

const evidenceCases: FlowCase[] = [
  evidence({ cs: 'Jak to funguje', en: 'How it works' }, [
    { cs: 'Co stojí v matrice, doslova', en: 'What the register says, word for word' },
    { cs: 'Člověk tak, jak ho píše ten jeden zápis', en: 'A person as that one record describes them' },
    { cs: 'Kdo to asi je, s jistotou a důvodem', en: 'Who it probably is, with a certainty and a reason' },
    { cs: 'Závěr složený z důkazů', en: 'A conclusion built from evidence' },
  ]),
  evidence({ cs: 'Dva Josefové', en: 'Two Josefs' }, [
    { cs: '1838: žení se Josef Novák, syn Václava, z č. 12', en: '1838: Josef Novák gets married, son of Václav, from house 12' },
    { cs: 'Ženich Josef. Jenže ve vsi se křtili dva, 1812 a 1814.', en: 'Josef the groom. But the village baptised two, in 1812 and 1814.' },
    { cs: 'Ten z 1814, sedí otec i dům. Druhý zamítnut, jeho otec je Matěj.', en: 'The 1814 one, father and house match. The other is ruled out, his father is Matěj.' },
    { cs: 'Josef Novák, pokřtěný 1814, ženatý 1838', en: 'Josef Novák, baptised 1814, married 1838' },
  ]),
  evidence({ cs: 'A pak se najde úmrtí', en: 'And then a burial turns up' }, [
    { cs: 'Josef z roku 1814 zemřel jako dítě. Přepis svatby zůstává beze změny.', en: 'The Josef from 1814 died as a child. The wedding transcript stays as it was.' },
    { cs: 'Ženich Josef pořád existuje. Jen se zase neví, kdo to byl.', en: 'Josef the groom still exists. We just don’t know who he was again.' },
    { cs: 'Vzato zpět. Mrtví se nežení.', en: 'Taken back. Dead people don’t get married.' },
    { cs: 'Zatím nikdo, hledá se dál', en: 'Nobody yet, the search goes on' },
  ], 2),
];

/** Who makes sure of what. Keep the three groups apart: only the first one is enforced by the code. */
const practice: { title: Text; items: Text[] }[] = [
  {
    title: { cs: 'Tohle kód nepustí', en: 'The code refuses' },
    items: [
      { cs: 'Tvrzení nebo rodič bez jediného dokladu', en: 'A claim or a parent without a single piece of evidence' },
      { cs: 'Ztotožnění bez důvodu', en: 'An identification without a reason' },
      { cs: 'Jednu zmínku přijatou u dvou různých lidí', en: 'One mention accepted for two different people' },
      { cs: '„Nestalo se“ opřené o hledání, které nikdo poctivě nedokončil', en: '“It never happened” based on a search nobody properly finished' },
      { cs: 'Člověka, který je svým vlastním předkem', en: 'Anyone who is their own ancestor' },
    ],
  },
  {
    title: { cs: 'Tady jen upozorní', en: 'Here it only warns' },
    items: [
      { cs: '„Doložené“, co stojí jen na informaci z druhé ruky', en: '“Proven” that rests only on second-hand information' },
      { cs: 'Rozpor, který nikdo nerozhodl', en: 'A conflict nobody has settled' },
      { cs: 'Rodiče, co zemřel před narozením dítěte', en: 'A parent who died before the child was born' },
      { cs: 'Závěr z úvahy, která už neplatí', en: 'A conclusion from reasoning that no longer holds' },
    ],
  },
  {
    title: { cs: 'Tohle je na lidech a na Claudovi', en: 'This is up to people and Claude' },
    items: [
      { cs: 'Doložené je jen to, co Claude sám přečetl na snímku', en: 'Only what Claude has read in the image itself counts as proven' },
      { cs: 'Tatáž osoba až podle dvou nezávislých znaků', en: 'Same person only after two independent details match' },
      { cs: 'Příjmení přesně tak, jak ho píše kniha', en: 'Surnames exactly as the book spells them' },
      { cs: 'Originál má přednost před opisem', en: 'The original goes before a copy' },
    ],
  },
];

function Avitus({ releases }: { releases: Releases }) {
  return (
    <>
      <Band tone="mint" tight>
        <H2 cs="Zkus pátrat" en="Try the search" />
        <Tree />
      </Band>
      <Band tone="dark">
        <H2 cs="Co říká kniha a co si myslíme my" en="What the book says and what we conclude" />
        <p className="lead"><T cs="Ve vsi žili dva Josefové Novákové. Který se oženil? Přepis z knihy a náš závěr jsou uložené zvlášť, takže když se spleteme, zahodí se jen závěr." en="A village had two men called Josef Novák. Which one got married? The transcript and our conclusion are stored apart, so if we get it wrong, only the conclusion goes." /></p>
        <Flow cases={evidenceCases} />
        <p className="note"><T cs="Vesnice i Josefové jsou vymyšlení." en="The village and both Josefs are made up." /></p>
      </Band>
      <Band tone="paper">
        <H2 cs="Kdo hlídá, aby si nevymýšlel" en="Who keeps it honest" />
        <p className="lead"><T cs="Vymyslet si předka je snadné. Něco proto hlídá kód, na něco jen upozorní a zbytek je na poctivosti." en="Making up an ancestor is easy. So the code enforces some rules, warns about others, and the rest comes down to honest work." /></p>
        <div className="cols gap">
          {practice.map(({ title, items }) => (
            <div key={title.en}>
              <h3><T {...title} /></h3>
              <ul className="checks">{items.map((item) => <li key={item.en}><T {...item} /></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="gap measure"><T cs="V praxi má důvod každé ztotožnění a skoro každý zápis má přepis i snímek. Pravidla nejsou z mojí hlavy. Oddělení zápisu, zmínky a závěru vychází z modelů GENTECH a GEDCOM X, hodnocení pramenů z knihy Evidence Explained od Elizabeth Shown Mills a postup z Genealogical Proof Standard." en="In practice every identification has a reason, and almost every record has both a transcript and an image. I didn’t come up with the rules. Keeping record, mention and conclusion apart is based on the GENTECH and GEDCOM X models, the rating of sources on Evidence Explained by Elizabeth Shown Mills, and the process on the Genealogical Proof Standard." /></p>
      </Band>
      <Band tone="calm">
        <H2 cs="„Nenašel jsem“ se taky počítá" en="“Not found” counts too" />
        <p className="lead"><T cs="Hledá se křest Anny Novákové, někdy mezi lety 1850 a 1860. Zatím nic. Znamená to, že tam není?" en="We’re looking for the baptism of Anna Nováková, some time between 1850 and 1860. Nothing so far. Does that mean it isn’t there?" /></p>
        <Years />
      </Band>
      <Band tone="mint">
        <H2 cs="Co z toho vznikne" en="What comes out" />
        <p className="lead"><T cs="Rodinný web jen pro příbuzné: strom, vějíř předků, řeka času, 3D mapa a příběhy se zdroji. Tihle Novákovi jsou vymyšlení." en="A family website, just for the relatives: a tree, a fan of ancestors, a river of time, a 3D map and stories with sources. These Nováks are made up." /></p>
        <div className="shots">
          <Shot className="b" file="avitus-uvod" width={1360} height={850}
            alt={{ cs: 'Úvod rodinného webu s řadou předků od roku 1850', en: 'Home page of a family website with a line of ancestors since 1850' }}
            caption={{ cs: 'Kam až se došlo', en: 'How far back the search got' }} />
          <Shot className="c" file="avitus-reka" width={1360} height={850}
            alt={{ cs: 'Rody jako barevné proudy na časové ose, svatby je spojují', en: 'Families as coloured streams on a timeline, joined by weddings' }}
            caption={{ cs: 'Řeka času: rody tečou a svatby je spojují', en: 'River of time: families flow and weddings join them' }} />
        </div>
      </Band>
      <Facts
        title={{ cs: 'Co ještě umí', en: 'What else it can do' }}
        items={[
          [{ cs: 'Postaví rodiče vedle sebe', en: 'It lines up possible parents' }, { cs: 'U každých možných rodičů ukáže, co mluví pro a co proti. Sám nevybírá.', en: 'For each possible couple it shows what speaks for and against. It doesn’t pick.' }],
          [{ cs: 'Všímá si sousedů', en: 'It notices the neighbours' }, { cs: 'Kdo se vrací jako kmotr, svědek nebo pod stejným domem? Vždycky jen stopa, ne důkaz.', en: 'Who keeps coming back as a godparent, a witness or at the same house? Always a lead, never proof.' }],
          [{ cs: 'Ví, co chybí', en: 'It knows what’s missing' }, { cs: 'Ukáže díry a navrhne, kde hledat dál. Ve zprávě s citacemi je i marné hledání.', en: 'It shows the gaps and suggests where to look next. Its report cites sources and lists the failed searches too.' }],
          [{ cs: 'Pomáhá se čtením', en: 'It helps with reading' }, { cs: 'Vyřízne zápis, zesílí vybledlé písmo a pamatuje si, co už je přečtené.', en: 'It crops an entry, boosts faded ink and remembers what has already been read.' }],
          [{ cs: 'Cizí strom je jen vodítko', en: 'Someone else’s tree is just a hint' }, { cs: 'GEDCOM čte i zapisuje. Co přijde z cizího stromu, se ale nepočítá jako doklad.', en: 'It reads and writes GEDCOM. But whatever comes from another tree doesn’t count as evidence.' }],
          [{ cs: 'Hlídá soukromí živých', en: 'It protects the living' }, { cs: 'Hotové vydání projde druhou, nezávislou kontrolou. Když v něm najde údaj o žijícím, který tam nemá být, vydání zastaví.', en: 'A finished release goes through a second, independent check. If that finds something about a living person that shouldn’t be there, it stops the release.' }],
        ]}
      />
      <Band tone="paper">
        <H2 cs="Co neumí" en="What it can’t do" />
        <p className="lead"><T cs="Staré písmo čte Claude s chybami, proto ty otazníky. Vyzkoušené je to na macOS a na jednom skutečném rodokmenu, na Windows zatím jen krátce." en="Claude makes mistakes reading old handwriting, hence the question marks. It’s been tested on macOS and on one real family tree, on Windows only briefly so far." /></p>
      </Band>
      <News tone="calm" releases={releases} />
      <Plans tone="mint" items={[
        [plan.next, { cs: 'Okno místo terminálu', en: 'A window instead of the terminal' }],
        [plan.then,
          { cs: 'Kontrola cizího rodokmenu (GEDCOM) i bez AI. Najde třeba otce, co umřel před narozením syna.', en: 'Checking someone else’s family tree (GEDCOM), even without AI. Say, a father who died before his son was born.' },
          { cs: 'Rodinná kniha v PDF', en: 'A family book as a PDF' }],
        [plan.maybe,
          { cs: 'Režim, kde čtení potvrzuje člověk', en: 'A mode where a person confirms what was read' },
          { cs: 'Víc rodokmenů vedle sebe', en: 'Several family trees side by side' },
          { cs: 'Jiná AI než Claude', en: 'An AI other than Claude' }],
      ]} />
      <Deep
        code={{
          cs: `# instalace
uv tool install \\
  git+${siteConfig.socials.github}/${avitus.repo}
avitus init ~/Rodokmen --name "Novákovi"

# kdo by člověk z tohohle zápisu mohl být?
avitus persona candidates vy-000042

# rozhodnutí má vždycky důvod
avitus identify vy-000042 os-0007 \\
  --propose --reason "sedí věk i dům"`,
          en: `# install
uv tool install \\
  git+${siteConfig.socials.github}/${avitus.repo}
avitus init ~/Rodokmen --name "Novákovi"

# who could the person in this record be?
avitus persona candidates vy-000042

# a decision always has a reason
avitus identify vy-000042 os-0007 \\
  --propose --reason "age and house match"`,
        }}
        note={{ cs: 'Starší příkaz rodokmen funguje dál. Čísla jsou vymyšlená.', en: 'The older command, rodokmen, still works. The numbers are made up.' }}
        specs={[
          [{ cs: 'Jméno', en: 'Name' }, { cs: 'Latinsky „po předcích, zděděný“. Dřív Matrikář.', en: 'Latin for “ancestral, inherited”. It used to be called Matrikář.' }],
          [{ cs: 'Data', en: 'Data' }, { cs: 'Každá entita je jeden JSON v gitu. SQLite je jen index, dá se kdykoli smazat a postavit znovu.', en: 'Each entity is one JSON file in git. SQLite is only an index that can be deleted and rebuilt at any time.' }],
          [{ cs: 'Zápis dat', en: 'Writes' }, { cs: 'Přes žurnál. Přerušený se dokončí při dalším spuštění, nebo po něm nezbude stopa.', en: 'Through a journal. An interrupted one is finished on the next run, or leaves no trace.' }],
          [{ cs: 'Návod pro Clauda', en: 'Claude’s guide' }, { cs: 'Zhubnul z 27 kB na 9. Podrobnosti si Claude otevře, až když je potřebuje.', en: 'Went from 27 kB down to 9. Claude opens the details only when it needs them.' }],
          [{ cs: 'Testy', en: 'Tests' }, { cs: 'Přes 6 tisíc. Chyba v rodokmenu se dědí.', en: 'Over 6,000. A mistake in a family tree gets inherited.' }],
          [{ cs: 'Rozhraní', en: 'Interface' }, { cs: 'Každý příkaz vrátí jeden řádek JSON. Uživatel je Claude, ne já.', en: 'Every command returns one line of JSON. The user is Claude, not me.' }],
          [{ cs: 'Návratové kódy', en: 'Exit codes' }, { cs: '2 je očekávaná chyba i s nápovědou, 3 porušená integrita', en: '2 is an expected error with a hint, 3 is broken integrity' }],
          [{ cs: 'Souběh', en: 'Concurrency' }, { cs: 'Víc sessions ve worktree jednoho klonu nikdy nedostane stejné ID', en: 'Several sessions in worktrees of one clone never get the same ID' }],
          [{ cs: 'Cizí úprava', en: 'Edit conflicts' }, { cs: 'Změna řekne, co čeká. Když to mezitím někdo přepsal, nezapíše se nic.', en: 'An edit states what it expects. If someone changed it meanwhile, nothing is written.' }],
          [{ cs: 'Brzda', en: 'Brake' }, { cs: 'Každý archiv má svůj limit, společný pro všechny procesy', en: 'Each archive has its own limit, shared by all processes' }],
          [{ cs: 'Předci', en: 'Ancestors' }, { cs: 'Kekulého číslování: otec je dvojnásobek, matka o jednu víc', en: 'Kekulé numbering: the father is double, the mother one more' }],
          [{ cs: 'Licence', en: 'Licence' }, { cs: 'PolyForm Noncommercial: zdarma, pokud na tom nevyděláváš', en: 'PolyForm Noncommercial: free as long as you don’t make money with it' }],
        ]}
      />
      <Band tone="calm">
        <p>
          <T cs={`${avitus.name} vychází ze skillu „rodokmen“ od Jindřicha Šaršona (licence MIT). Díky za nápad i za velkou část návodů.`} en={`${avitus.name} builds on the “rodokmen” skill by Jindřich Šaršon (MIT licence). Thanks for the idea and for much of the guides.`} />{' '}
          <a href="https://github.com/sarsonj/rodokmen-skill"><T cs="Původní projekt" en="Original project" /></a>
        </p>
      </Band>
    </>
  );
}

function Sidequest({ releases }: { releases: Releases }) {
  return (
    <>
      <Band tone="dark">
        <H2 cs="Projdi si frontu" en="Work through the queue" />
        <Kanban />
        <p className="note"><T cs="Nákres. Web se teprve chystá, dnes se jede z příkazové řádky." en="A sketch. The web UI is still to come, today it runs from the command line." /></p>
      </Band>
      <Facts
        title={{ cs: 'Proč to není jen seznam úkolů', en: 'Why it’s more than a to-do list' }}
        items={[
          [{ cs: 'Ví, na co se čeká', en: 'Knows what’s blocking' }, { cs: 'Úkol může blokovat jiný úkol, nebo čekat na člověka. Ve frontě je jen to, na čem se dá dělat hned.', en: 'A task can block another one, or wait for a person. The queue holds only what can be done right now.' }],
          [{ cs: 'Claude jako kolega', en: 'Claude as a colleague' }, { cs: 'Má vlastní účet, roli a token. Bere si úkoly přes stejné API jako já.', en: 'It has its own account, role and token, and takes tasks through the same API as I do.' }],
          [{ cs: 'Bez AI uvnitř', en: 'No AI inside' }, { cs: 'Aplikace sama žádný model nevolá. Funguje, i když Claude ne.', en: 'The app itself never calls a model. It works even when Claude doesn’t.' }],
        ]}
      />
      <Facts
        title={{ cs: 'Pod kapotou', en: 'Under the hood' }}
        items={[
          [{ cs: 'Jeden proces, jeden soubor', en: 'One process, one file' }, { cs: 'Server v Bunu a databáze SQLite. Žádný Redis, žádné fronty, cíl je pod 100 MB paměti.', en: 'A Bun server and a SQLite database. No Redis, no queues, and a target of under 100 MB of memory.' }],
          [{ cs: 'Cizí data neprojdou překladem', en: 'Leaks don’t compile' }, { cs: 'Dotaz do databáze chce typ Scope a ten umí vyrobit jen kontrola práv. Kdo ji vynechá, kód nepřeloží.', en: 'A database query needs a Scope, and only the permission check can make one. Skip the check and the code won’t compile.' }],
          [{ cs: 'Architekturu hlídá test', en: 'A test guards the architecture' }, { cs: 'SQL smí jen do repository, HTTP jen do routes. Soubor na špatném místě shodí testy.', en: 'SQL belongs in repositories, HTTP in routes. A file in the wrong place fails the tests.' }],
          [{ cs: 'Dokumentace se nepíše', en: 'Nobody writes the API docs' }, { cs: 'OpenAPI se generuje ze schémat v Zodu a z něj typy pro příkazovou řádku.', en: 'OpenAPI is generated from the Zod schemas, and the types for the command line from that.' }],
          [{ cs: 'Pořadí bez přečíslování', en: 'Reordering without renumbering' }, { cs: 'Pozice je zlomkový index. Přesun karty změní jeden řádek, ne celý sloupec.', en: 'A position is a fractional index. Moving a card changes one row, not the whole column.' }],
          [{ cs: 'Bot nikdy nešéfuje', en: 'A bot is never the boss' }, { cs: 'Každý má svého člověka. Vlastnit prostor ani spravovat uživatele nesmí.', en: 'Each one has a human owner. It can’t own a workspace or manage users.' }],
        ]}
      />
      <News tone="paper" releases={releases} />
      <Plans tone="sun" items={[
        [{ cs: 'Hotovo', en: 'Done' }, { cs: 'API a příkazová řádka, používám je denně', en: 'The API and the command line, in daily use' }],
        [{ cs: 'Teď', en: 'Now' }, { cs: 'Návrh webu: nejdřív jak se bude ovládat, pak vzhled', en: 'Designing the web: first how it works, then how it looks' }],
        [plan.then,
          { cs: 'Samotný web', en: 'The web itself' },
          { cs: 'Stěhování na vlastní server, i se zálohou', en: 'Moving to my own server, with a backup' }],
        [{ cs: 'Později', en: 'Later' },
          { cs: 'Přílohy a obrázky', en: 'Attachments and pictures' },
          { cs: 'Opakované úkoly', en: 'Recurring tasks' },
          { cs: 'Upozornění', en: 'Notifications' }],
        [plan.maybe,
          { cs: 'Ukázka, která celá poběží v prohlížeči', en: 'A demo that runs entirely in the browser' },
          { cs: 'Stroj času: jak nástěnka vypadala třeba před měsícem', en: 'A time machine: what the board looked like a month ago, say' }],
      ]} />
      <Deep
        code={{
          cs: `sq add 'Zalít kytky !high +domov'

sq next                # co je na řadě
sq claim HOME-7        # beru si to
sq wait HOME-8 jakub   # čeká se na Jakuba
sq done HOME-7`,
          en: `sq add 'Water the plants !high +home'

sq next                # what's up next
sq claim HOME-7        # taking it
sq wait HOME-8 jakub   # waiting for Jakub
sq done HOME-7`,
        }}
        note={{ cs: 'Vykřičník je priorita, plus štítek. Úkoly jsou vymyšlené.', en: 'An exclamation mark sets the priority, a plus adds a label. The tasks are made up.' }}
        specs={[
          [{ cs: 'Server', en: 'Server' }, { cs: 'Bun, Hono, Drizzle, Zod, SQLite', en: 'Bun, Hono, Drizzle, Zod, SQLite' }],
          [{ cs: 'sq', en: 'sq' }, { cs: 'Jedna zkompilovaná binárka. Mluví jen s API, každý příkaz umí --json.', en: 'A single compiled binary. It talks only to the API and every command takes --json.' }],
          [{ cs: 'Token', en: 'Token' }, { cs: 'Půjčí si ho z tokwardu na jeden příkaz', en: 'Borrowed from tokward for one command' }],
          [{ cs: 'Historie', en: 'History' }, { cs: 'Každá změna zapíše událost ve stejné transakci', en: 'Every change writes an event in the same transaction' }],
          [{ cs: 'Cizí prostor', en: 'Someone else’s workspace' }, { cs: 'Odpoví 404, ne 403. Neprozradí ani, že existuje.', en: 'Answers 404, not 403. It won’t even admit it exists.' }],
        ]}
      />
    </>
  );
}

const service = `systemd.services.web.serviceConfig = {
  DynamicUser     = true;
  ProtectSystem   = "strict";
  NoNewPrivileges = true;
  MemoryMax       = "256M";
  Restart         = "on-failure";
};`;

function Server() {
  return (
    <>
      <Band tone="pink" tight>
        <H2 cs="Rozbij ho. Klidně." en="Go on, break it." />
        <Generations />
      </Band>
      <Band tone="dark">
        <H2 cs="Jedno nasazení" en="One deployment" />
        <Steps items={[
          [{ cs: 'Poslat', en: 'Send' }, { cs: 'Skript pošle konfiguraci přes SSH', en: 'A script sends the config over SSH' }],
          [{ cs: 'Postavit', en: 'Build' }, { cs: 'Server si systém sestaví sám', en: 'The server builds the system itself' }],
          [{ cs: 'Přepnout', en: 'Switch' }, { cs: 'Naskočí nová generace, stará zůstane', en: 'A new generation starts, the old one stays' }],
          [{ cs: 'Zamknout', en: 'Lock' }, { cs: 'Přesné verze balíčků se vrátí do gitu', en: 'Exact package versions go back to git' }],
        ]} />
      </Band>
      <Band tone="calm">
        <div className="top" style={{ marginTop: 0 }}>
          <div>
            <H2 cs="Služba dostane jen to, co potřebuje" en="A service gets only what it needs" />
            <p className="lead"><T cs="Práva řeší systemd: služba běží pod vlastním uživatelem, systém vidí jen ke čtení a má strop na paměť. Když spadne, sama se zvedne." en="systemd handles the permissions: a service runs as its own user, sees the system read-only and has a memory cap. If it crashes, it gets back up." /></p>
          </div>
          <div style={{ minWidth: 0 }}>
            <pre className="code" tabIndex={0}>{service}</pre>
            <p className="note"><T cs="Zkrácená ukázka." en="A shortened sample." /></p>
          </div>
        </div>
      </Band>
      <Facts
        title={{ cs: 'Proč NixOS', en: 'Why NixOS' }}
        items={[
          [{ cs: 'Nic nezůstane jen v hlavě', en: 'Nothing lives only in my head' }, { cs: 'Každá změna je commit. Za rok je vidět, co se stalo a proč.', en: 'Every change is a commit. A year later you can see what happened and why.' }],
          [{ cs: 'Cesta zpět je jeden příkaz', en: 'The way back is one command' }, { cs: 'Předchozí generace zůstávají na disku a dají se vybrat i při startu.', en: 'Previous generations stay on disk and can be picked at boot, too.' }],
          [{ cs: 'Změna nanečisto', en: 'A dry run first' }, { cs: 'Před nasazením se dá vypsat, co by se změnilo. Staré verze se uklízí samy.', en: 'You can list what would change before deploying. Old versions clean up after themselves.' }],
        ]}
      />
      <Deep
        code={{
          cs: `./deploy.sh dry-activate   # co by se změnilo
./deploy.sh                # nasadit
./deploy.sh rollback       # radši zpátky`,
          en: `./deploy.sh dry-activate   # what would change
./deploy.sh                # deploy
./deploy.sh rollback       # on second thought`,
        }}
        note={{ cs: 'Celé nasazení je jeden krátký skript v Bashi.', en: 'The whole deployment is one short Bash script.' }}
        specs={[
          [{ cs: 'Sestavení', en: 'Build' }, { cs: 'Běží na serveru, na Macu Nix vůbec není', en: 'Runs on the server, there is no Nix on my Mac' }],
          [{ cs: 'Verze', en: 'Versions' }, { cs: 'flake.lock drží přesný commit balíčků', en: 'flake.lock pins the exact commit of the packages' }],
          [{ cs: 'Při startu', en: 'At boot' }, { cs: 'Na výběr posledních 20 generací', en: 'The last 20 generations to pick from' }],
          [{ cs: 'Úklid', en: 'Cleanup' }, { cs: 'Jednou týdně zmizí, co je starší než 30 dní', en: 'Once a week, anything older than 30 days goes' }],
          [{ cs: 'Disk', en: 'Disk' }, { cs: 'Stejné soubory různých verzí se ukládají jen jednou', en: 'Identical files across versions are stored once' }],
        ]}
      />
    </>
  );
}

function Portfolio({ releases }: { releases: Releases }) {
  const tx = useText();
  return (
    <>
      <Band tone="calm">
        <H2 cs="Jak se měnil" en="How it changed" />
        <ol className="time">
          {siteHistory.map(([when, title, text]) => (
            <li key={title.en}><span>{tx(when)}</span><div><h3>{tx(title)}</h3><p>{tx(text)}</p></div></li>
          ))}
        </ol>
      </Band>
      <News tone="paper" releases={releases} showAll />
      <Band tone="dark">
        <H2 cs="Takhle vypadal předtím" en="What it looked like before" />
        <Themes />
        <div className="row gap">
          {/* Different root layout, so a plain full-page link */}
          <a className="btn sun" href="/terminal"><T {...ui.foot.terminal} /></a>
          <a className="link" href={`${siteConfig.socials.github}/portfolio-web`}><T {...ui.code} /></a>
        </div>
      </Band>
      <Facts
        title={{ cs: 'Rozhodnutí', en: 'Decisions' }}
        items={[
          [{ cs: 'Obsah před efektem', en: 'Content over effect' }, { cs: 'Terminál bavil, ale projekty v něm nebyly vidět. Teď jsou hned na začátku.', en: 'The terminal was fun, but it hid the projects. Now they come first.' }],
          [{ cs: 'Terminál je opravdový', en: 'The terminal is real' }, { cs: 'Ten první jen tak vypadal. Tenhle má soubory, roury i doplňování tabulátorem a bere stejná data jako zbytek webu.', en: 'The first one only looked like it. This one has files, pipes and tab completion, and reads the same data as the rest of the site.' }],
          [{ cs: 'Barvy na jednom místě', en: 'Colours in one place' }, { cs: 'Celá paleta je jeden blok proměnných. Zkus tlačítko v patičce.', en: 'The whole palette is one block of variables. Try the button in the footer.' }],
        ]}
      />
      <Deep
        code={`[data-palette='led'] {
  --sun: #a9c8ff;
  --pink: #ffa98f;
  --cyan: #9fe3dc;
}`}
        note={{ cs: 'Druhá paleta jen přepíše proměnné. Komponenty o ní nevědí.', en: 'The second palette only overrides variables. The components don’t know about it.' }}
        specs={[
          [{ cs: 'Základ', en: 'Base' }, { cs: 'Next.js 16 a React 19, stránky se skládají už při sestavení', en: 'Next.js 16 and React 19, pages are rendered at build time' }],
          [{ cs: 'Dva kořeny', en: 'Two roots' }, { cs: 'Nový web a terminál mají každý vlastní layout i styly', en: 'The new site and the terminal each have their own layout and styles' }],
          [{ cs: 'Obrázky', en: 'Pictures' }, { cs: 'Kresby jsou SVG psané přímo v kódu', en: 'The drawings are SVG written right in the code' }],
          [{ cs: 'Pohyb', en: 'Motion' }, { cs: 'Kdo nechce animace, žádné neuvidí', en: 'If you prefer no animations, you get none' }],
          [{ cs: 'Jazyk', en: 'Language' }, { cs: 'Každý text drží češtinu i angličtinu pohromadě, chybějící překlad neprojde typy', en: 'Every text keeps Czech and English together, so a missing translation fails the type check' }],
        ]}
      />
    </>
  );
}

function HashHeater({ releases }: { releases: Releases }) {
  return (
    <>
      <Band tone="heat">
        <H2 cs="Přímotop, který umí počítat" en="A space heater that can do maths" />
        <p className="lead measure"><T
          cs="Co si počítač vezme ze zásuvky, to nakonec skončí jako teplo v pokoji. Z jedné kilowatthodiny ho udělá stejně jako přímotop. Jenže přímotop u toho nic nespočítá."
          en="Whatever a computer takes from the socket ends up as heat in the room. One kilowatt-hour gives you as much of it as a space heater would. The space heater just doesn’t compute anything along the way." /></p>
        <div className="shots">
          <Shot className="a" file="hashheater-topeni" width={1800} height={1111}
            alt={{ cs: 'Hlavní obrazovka: plamen, 43 wattů, odhad teploty v pokoji a přirovnání ke svíčce', en: 'Main screen: a flame, 43 watts, the estimated room temperature and a comparison with a candle' }}
            caption={{ cs: 'Kolik to zrovna topí a kam až se pokoj dostane. Hodnoty na obrázcích jsou simulované.', en: 'How much it heats right now and how warm the room can get. The values in the pictures are simulated.' }} />
          <Shot className="b" file="hashheater-pokoj" width={1000} height={1078}
            alt={{ cs: 'Nákres pokoje, ve kterém se dá kliknout na každou stěnu, okno i dveře', en: 'A drawing of a room where every wall, window and door can be clicked' }}
            caption={{ cs: 'Klikneš na stěnu a řekneš, co je za ní', en: 'Click a wall and say what is behind it' }} />
          <Shot className="c" file="hashheater-pocitace" width={1400} height={1133}
            alt={{ cs: 'Dva počítače v jedné pracovně a jejich teplo dohromady', en: 'Two computers in one office and their heat added up' }}
            caption={{ cs: 'Víc počítačů, jedna místnost, jeden součet', en: 'More computers, one room, one total' }} />
        </div>
      </Band>
      <Facts
        title={{ cs: 'Co už umí', en: 'What it does now' }}
        items={[
          [{ cs: 'Odhadne pokoj', en: 'It estimates the room' }, { cs: 'Řekne, kolik je v pokoji stupňů, jak rychle se ohřeje a na kolik to vůbec jde dotáhnout. Teploměr k tomu nepotřebuje.', en: 'It tells you the temperature, how fast the room warms up and how far it can get. No thermometer needed.' }],
          [{ cs: 'Nechá se opravit', en: 'It takes corrections' }, { cs: 'Napíšeš, kolik je doopravdy, a příští odhad je lepší. Počítá i s větráním, lidmi a kočkou.', en: 'Type in the real temperature and the next estimate gets better. It also counts airing, people and the cat.' }],
          [{ cs: 'Dá teplu práci', en: 'It gives the heat a job' }, { cs: 'Počítač může počítat pro vědu přes Folding@home, těžit, nebo prostě jen topit. Když spustíš hru, těžba počká.', en: 'The computer can crunch numbers for science with Folding@home, mine, or simply heat. Start a game and mining waits.' }],
        ]}
      />
      <Band tone="dark">
        <H2 cs="Když je počítačů doma víc" en="More than one computer at home" />
        <Steps items={[
          [{ cs: 'Najdou se', en: 'They find each other' }, { cs: 'Samy, v domácí síti.', en: 'On their own, on the home network.' }],
          [{ cs: 'Porovnáš čísla', en: 'You compare digits' }, { cs: 'Na obou je stejných šest. Potvrdíš a hotovo.', en: 'Both show the same six. Confirm and done.' }],
          [{ cs: 'Sdílejí pokoj', en: 'They share the room' }, { cs: 'Opravu nebo větrání zadáš na jednom, vědí to všechny.', en: 'Enter a correction or airing on one, and all of them know.' }],
          [{ cs: 'Zastoupí se', en: 'They stand in' }, { cs: 'Hlavní počítač zhasne a jiný to vezme za něj.', en: 'The main computer goes off and another takes over.' }],
        ]} />
        <p className="note"><T cs="Sdílení je vypnuté, dokud ho nezapneš. Kdo v pokoji je, cizí počítač v síti neuvidí." en="Sharing is off until you turn it on. Other computers on the network can’t see who is in the room." /></p>
      </Band>
      <Facts
        title={{ cs: 'Co zatím neumí', en: 'What it can’t do yet' }}
        items={[
          [{ cs: 'Držet teplotu', en: 'Hold a temperature' }, { cs: 'Topení zapínáš a vypínáš sám. Termostat teprve přijde.', en: 'You turn the heating on and off yourself. A thermostat is still to come.' }],
          [{ cs: 'Topit grafikou jen tak', en: 'Heat with the GPU alone' }, { cs: 'Bez těžby a vědy topí jen procesor.', en: 'Without mining or science, only the processor heats.' }],
          [{ cs: 'Hue a Home Assistant', en: 'Hue and Home Assistant' }, { cs: 'Podpora v něm je, ale na skutečných zařízeních ji ještě nikdo nezkusil.', en: 'The support is there, but nobody has tried it on real devices yet.' }],
        ]}
      />
      <News tone="heat" releases={releases} />
      <Plans tone="heat" items={[
        [plan.next,
          { cs: 'Termostat, který pohlídá teplotu sám', en: 'A thermostat that keeps the temperature by itself' },
          { cs: 'Tichý režim na noc', en: 'A quiet mode for the night' }],
        [plan.then,
          { cs: 'Aby bylo ráno v sedm teplo', en: 'A warm room at seven in the morning' },
          { cs: 'Topit, když je elektřina levná', en: 'Heating when electricity is cheap' }],
        [plan.maybe,
          { cs: 'Domluva s hlavicemi na radiátorech', en: 'Working together with radiator valves' }],
      ]} />
      <Deep
        code={{
          cs: `# v terminálu, i s ohněm
hashheater

# přehled v prohlížeči, localhost:7878
hashheater serve

# které senzory našel
hashheater detect

# jak moc se odhad pokoje pletl
hashheater model-report

# cokoli z toho bez skutečného topení
hashheater --sim serve`,
          en: `# in the terminal, fire included
hashheater

# dashboard in the browser, localhost:7878
hashheater serve

# which sensors it found
hashheater detect

# how far off the room estimate was
hashheater model-report

# any of it without real heating
hashheater --sim serve`,
        }}
        note={{ cs: 'Když přestanou chodit teploty, přestane topit. Nehádá.', en: 'When the temperatures stop coming, it stops heating. It doesn’t guess.' }}
        specs={[
          [{ cs: 'Model pokoje', en: 'Room model' }, { cs: 'Stěny, okna, strop a podlaha, u každé plochy vlastní ztráta a teplota za ní. Odhad říká i to, o kolik se může plést.', en: 'Walls, windows, ceiling and floor, each with its own loss and the temperature behind it. The estimate also says how far off it may be.' }],
          [{ cs: 'Pojistka', en: 'Guard' }, { cs: 'Zátěž skončí při 83 °C na grafice, 90 °C na procesoru a 70 °C na disku. Meze jdou změnit.', en: 'The load stops at 83 °C on the GPU, 90 °C on the CPU and 70 °C on a drive. The limits can be changed.' }],
          [{ cs: 'Když program spadne', en: 'If it crashes' }, { cs: 'Topení i těžba skončí s ním. Folding@home je samostatný program a běží dál.', en: 'Heating and mining end with it. Folding@home is a separate program and carries on.' }],
          [{ cs: 'Spojení počítačů', en: 'Links' }, { cs: 'Šifrované protokolem Noise. Heslo si vymyslí sám.', en: 'Encrypted with the Noise protocol. It makes up the password itself.' }],
          [{ cs: 'Kde běží', en: 'Runs on' }, { cs: 'Windows, macOS a Linux. Okno, terminál nebo prohlížeč.', en: 'Windows, macOS and Linux. A window, the terminal or a browser.' }],
          [{ cs: 'Licence', en: 'Licence' }, { cs: 'MIT', en: 'MIT' }],
        ]}
      />
    </>
  );
}

const bodies: Record<Slug, (props: { releases: Releases }) => ReactNode> = {
  tabule: Tabule,
  jarvis: Jarvis,
  avitus: Avitus,
  tokward: Tokward,
  sidequest: Sidequest,
  hashheater: HashHeater,
  server: Server,
  portfolio: Portfolio,
};
