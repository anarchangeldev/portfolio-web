'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, type ReactNode } from 'react';
import { siteConfig } from '@/config/content';
import { projects, ui, type Slug, type Text, siteHistory } from '@/config/site';
import { Art } from './Art';
import { land } from './dive';
import { Band, Deep, Facts, H2, Steps, T } from './blocks';
import { SiteHead } from './SiteHead';
import { Flow, type FlowCase } from './demos/Flow';
import { Generations } from './demos/Generations';
import { Kanban } from './demos/Kanban';
import { Orchestrator } from './demos/Orchestrator';
import { Personas } from './demos/Personas';
import { Themes } from './demos/Themes';
import { Tree } from './demos/Tree';
import { Voice } from './demos/Voice';
import { useText } from './useText';

export function ProjectPage({ slug }: { slug: Slug }) {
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
            <Link className="link" href="/#projects">{tx(ui.back)}</Link>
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
        <Body />
        <nav className={`band next t-${next.tone}`}>
          <div className="in">
            <Link className="link" href="/#projects">{tx(ui.back)}</Link>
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

function Tokward() {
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
      <Facts items={[
        [{ cs: 'Zašifrováno', en: 'Encrypted' }, { cs: 'Klíč leží v Klíčence macOS.', en: 'The key lives in the macOS Keychain.' }],
        [{ cs: 'Nic se neztratí', en: 'Nothing gets lost' }, { cs: 'Staré hodnoty jdou do archivu a dají se vrátit.', en: 'Old values go to an archive and can be restored.' }],
        [{ cs: 'Záznam nejde potichu přepsat', en: 'The log can’t be quietly edited' }, { cs: 'Každý řádek drží otisk toho předchozího.', en: 'Every line carries the fingerprint of the one before.' }],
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
          [{ cs: 'Co se chystá', en: 'What’s next' }, { cs: 'Třídy přístupu: citlivější tokeny až po Touch ID', en: 'Access classes: sensitive tokens only after Touch ID' }],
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

const matrikar = projects.find((p) => p.slug === 'matrikar')!;

function Matrikar() {
  return (
    <>
      <Band tone="mint" tight>
        <H2 cs="Zkus pátrat" en="Try the search" />
        <Tree />
      </Band>
      <Facts
        title={{ cs: 'Zajímavosti', en: 'Fun facts' }}
        items={[
          [{ cs: 'Matrikář býval člověk', en: 'A matrikář used to be a person' }, { cs: 'Matrikář vedl matriky. Zapisoval narození, svatby a úmrtí.', en: 'The registrar who wrote down births, weddings and deaths.' }],
          [{ cs: 'Umí přiznat, že neví', en: 'It can say “I don’t know”' }, { cs: 'Nejisté čtení má otazník. Dva různé roky narození nechá vedle sebe.', en: 'An uncertain reading gets a question mark. Two different birth years stay side by side.' }],
          [{ cs: 'Pamatuje si i neúspěchy', en: 'It remembers the misses' }, { cs: 'Zapíše i to, kde nic nenašel. Stejnou knihu tak nečte dvakrát.', en: 'It notes where it found nothing, so it never reads the same book twice.' }],
          [{ cs: 'Má vestavěnou brzdu', en: 'It has a built-in brake' }, { cs: 'Mezi dotazy na archiv čeká. Když ho archiv odmítne, sám se zastaví.', en: 'It waits between requests to an archive. When the archive refuses, it stops on its own.' }],
          [{ cs: 'Návod zhubnul', en: 'The guide lost weight' }, { cs: 'Claude dřív dostával 26 kB pokynů, dnes 7. Zbytek převzaly příkazy.', en: 'Claude used to get 26 kB of instructions, now it gets 7. Commands took over the rest.' }],
          [{ cs: 'Přes 6 tisíc testů', en: 'Over 6,000 tests' }, { cs: 'Chyba v rodokmenu se dědí. Lepší ji chytit hned.', en: 'A mistake in a family tree gets inherited. Better to catch it early.' }],
        ]}
      />
      <Band tone="dark">
        <H2 cs="Co říká kniha a co si myslíme my" en="What the book says and what we conclude" />
        <p className="lead"><T cs="Pramen a závěr jsou v modelu zvlášť. Když se úsudek ukáže jako špatný, zruší se jen on a přepis zůstane." en="The model keeps sources and conclusions apart. If a judgement turns out wrong, only the judgement goes and the transcript stays." /></p>
        <Steps items={[
          [{ cs: 'Zápis', en: 'Record' }, { cs: 'Co stojí v matrice, doslova', en: 'What the register says, word for word' }],
          [{ cs: 'Persona', en: 'Persona' }, { cs: 'Člověk tak, jak ho píše ten zápis', en: 'A person as that one record describes them' }],
          [{ cs: 'Ztotožnění', en: 'Identification' }, { cs: 'Kdo to je, s jistotou a důvodem', en: 'Who it is, with a certainty and a reason' }],
          [{ cs: 'Osoba', en: 'Person' }, { cs: 'Závěr složený z důkazů', en: 'A conclusion built from evidence' }],
        ]} />
      </Band>
      <Band tone="mint">
        <H2 cs="Co z toho vznikne" en="What comes out" />
        <p className="lead"><T cs="Rodinný web jen pro příbuzné. Tihle Novákovi jsou vymyšlení." en="A family website, just for the relatives. These Nováks are made up." /></p>
        <div className="shots">
          <Shot className="b" file="matrikar-uvod" width={1360} height={850}
            alt={{ cs: 'Úvod rodinného webu s řadou předků od roku 1850', en: 'Home page of a family website with a line of ancestors since 1850' }}
            caption={{ cs: 'Kam až se došlo', en: 'How far back the search got' }} />
          <Shot className="c" file="matrikar-reka" width={1360} height={850}
            alt={{ cs: 'Rody jako barevné proudy na časové ose, svatby je spojují', en: 'Families as coloured streams on a timeline, joined by weddings' }}
            caption={{ cs: 'Řeka času: rody tečou a svatby je spojují', en: 'River of time: families flow and weddings join them' }} />
        </div>
      </Band>
      <Facts
        title={{ cs: 'Pod kapotou', en: 'Under the hood' }}
        items={[
          [{ cs: 'Soubory jsou pravda', en: 'Files are the truth' }, { cs: 'Každá entita je jeden JSON v gitu. SQLite je jen index, dá se kdykoli smazat a postavit znovu.', en: 'Each entity is one JSON file in git. SQLite is only an index that can be deleted and rebuilt at any time.' }],
          [{ cs: 'Zápis celý, nebo vůbec', en: 'All or nothing writes' }, { cs: 'Zápis jde přes žurnál. Přerušený se dokončí při dalším spuštění, nebo po něm nezbude stopa.', en: 'Writes go through a journal. An interrupted one is finished on the next run, or leaves no trace.' }],
          [{ cs: 'Chyba se chytí hned', en: 'Errors are caught early' }, { cs: 'Přísné typy a pravidla nad celou databází odmítnou zápis, který by něco rozbil.', en: 'Strict types and rules over the whole database reject a write that would break something.' }],
          [{ cs: 'Nic není zamčené', en: 'No lock-in' }, { cs: 'Čte i zapisuje GEDCOM, takže strom jde přenést do jiných programů.', en: 'It reads and writes GEDCOM, so the tree can move to other programs.' }],
          [{ cs: 'Datum není jen datum', en: 'A date is not just a date' }, { cs: '„Asi 1754“ i „před rokem 1781“ mají svůj typ a dají se řadit.', en: '“About 1754” and “before 1781” have a type of their own and can be sorted.' }],
          [{ cs: 'Soukromí hlídá sestavení', en: 'The build guards privacy' }, { cs: 'Když by se na web dostalo něco o žijícím, vydání nevznikne.', en: 'If something about a living person would get out, there is no release.' }],
        ]}
      />
      <Deep
        code={{
          cs: `# instalace na macOS
uv tool install \\
  git+${siteConfig.socials.github}/${matrikar.repo}
rodokmen init ~/Rodokmen --name "Novákovi"

# kdo by člověk z tohohle zápisu mohl být?
rodokmen persona candidates vy-0042

# rozhodnutí má vždycky důvod
rodokmen identify vy-0042 os-0007 \\
  --propose --reason "sedí věk i dům"`,
          en: `# install on macOS
uv tool install \\
  git+${siteConfig.socials.github}/${matrikar.repo}
rodokmen init ~/Rodokmen --name "Novákovi"

# who could the person in this record be?
rodokmen persona candidates vy-0042

# a decision always has a reason
rodokmen identify vy-0042 os-0007 \\
  --propose --reason "age and house match"`,
        }}
        note={{ cs: 'Příkaz se dál jmenuje rodokmen. Čísla jsou vymyšlená.', en: 'The command is still called rodokmen, Czech for family tree. The numbers are made up.' }}
        specs={[
          [{ cs: 'Rozhraní', en: 'Interface' }, { cs: 'Každý příkaz vrátí jeden řádek JSON. Uživatel je Claude, ne já.', en: 'Every command returns one line of JSON. The user is Claude, not me.' }],
          [{ cs: 'Návratové kódy', en: 'Exit codes' }, { cs: '2 je očekávaná chyba i s nápovědou, 3 porušená integrita', en: '2 is an expected error with a hint, 3 is broken integrity' }],
          [{ cs: 'Souběh', en: 'Concurrency' }, { cs: 'Víc sessions v různých worktree nikdy nedostane stejné ID', en: 'Several sessions in different worktrees never get the same ID' }],
          [{ cs: 'Cizí úprava', en: 'Edit conflicts' }, { cs: 'Změna řekne, co čeká. Když to mezitím někdo přepsal, nezapíše se nic.', en: 'An edit states what it expects. If someone changed it meanwhile, nothing is written.' }],
          [{ cs: 'Brzda', en: 'Brake' }, { cs: 'Každý archiv má svůj limit, společný pro všechny procesy', en: 'Each archive has its own limit, shared by all processes' }],
          [{ cs: 'Předci', en: 'Ancestors' }, { cs: 'Kekulého číslování: otec je dvojnásobek, matka o jednu víc', en: 'Kekulé numbering: the father is double, the mother one more' }],
          [{ cs: 'Licence', en: 'Licence' }, { cs: 'PolyForm Noncommercial: zdarma, pokud na tom nevyděláváš', en: 'PolyForm Noncommercial: free as long as you don’t make money with it' }],
        ]}
      />
      <Band tone="calm">
        <p>
          <T cs={`${matrikar.name} vychází ze skillu „rodokmen“ od Jindřicha Šaršona (licence MIT). Díky za nápad i za velkou část návodů.`} en={`${matrikar.name} builds on the “rodokmen” skill by Jindřich Šaršon (MIT licence). Thanks for the idea and for much of the guides.`} />{' '}
          <a href="https://github.com/sarsonj/rodokmen-skill"><T cs="Původní projekt" en="Original project" /></a>
        </p>
      </Band>
    </>
  );
}

function Sidequest() {
  return (
    <>
      <Band tone="dark">
        <H2 cs="Projdi si frontu" en="Work through the queue" />
        <Kanban />
        <p className="note"><T cs="Nákres. Web se teprve chystá, dnes se jede z příkazové řádky." en="A sketch. The web UI is still to come, today it runs from the command line." /></p>
      </Band>
      <Facts items={[
        [{ cs: 'Ví, na co se čeká', en: 'Knows what’s blocking' }, { cs: 'Úkol může blokovat jiný úkol, nebo čekat na člověka. Ve frontě je jen to, na čem se dá dělat hned.', en: 'A task can block another one, or wait for a person. The queue holds only what can be done right now.' }],
        [{ cs: 'Claude jako kolega', en: 'Claude as a colleague' }, { cs: 'Má vlastní účet, roli a token. Bere si úkoly přes stejné API jako já.', en: 'It has its own account, role and token, and takes tasks through the same API as I do.' }],
        [{ cs: 'Bez AI uvnitř', en: 'No AI inside' }, { cs: 'Aplikace sama žádný model nevolá. Funguje, i když Claude ne.', en: 'The app itself never calls a model. It works even when Claude doesn’t.' }],
      ]} />
      <Band tone="sun">
        <H2 cs="Kam to jde" en="Where it’s heading" />
        <Steps items={[
          [{ cs: 'Hotovo', en: 'Done' }, { cs: 'API a příkazová řádka, používám je denně', en: 'The API and the command line, in daily use' }],
          [{ cs: 'Teď', en: 'Now' }, { cs: 'Návrh webu: nejdřív jak se bude ovládat, pak vzhled', en: 'Designing the web: first how it works, then how it looks' }],
          [{ cs: 'Dál', en: 'Next' }, { cs: 'Z mého Macu na vlastní VPS, s denní zálohou', en: 'From my Mac to my own VPS, with a daily backup' }],
          [{ cs: 'Později', en: 'Later' }, { cs: 'Pustit k tomu i rodinu, pak zveřejnit kód', en: 'Let the family in, then publish the code' }],
        ]} />
      </Band>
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
          [{ cs: 'Bláznivý nápad', en: 'Wild idea' }, { cs: 'Demo, kde celý server poběží v prohlížeči nad SQLite ve WebAssembly', en: 'A demo with the whole server running in the browser, on SQLite in WebAssembly' }],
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

function Portfolio() {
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

const bodies: Record<Slug, () => ReactNode> = {
  tabule: Tabule,
  jarvis: Jarvis,
  matrikar: Matrikar,
  tokward: Tokward,
  sidequest: Sidequest,
  server: Server,
  portfolio: Portfolio,
};
