// Content of the site. Shared facts (name, bio, experience, skills, socials)
// still come from config/content.ts and lib/translations.ts — only new texts live here.
import type { Locale } from '@/lib/locales';
import type { ProjectView } from '@/lib/projectViews';
import { drafts } from './drafts';

export type Text = Record<Locale, string>;
export type Tone = 'sun' | 'pink' | 'cyan' | 'mint' | 'violet' | 'coral' | 'ink' | 'heat';

/** The order of the home page, the terminal and the links to the next project. */
export const slugs = ['tabule', 'avitus', 'tokward', 'sidequest', 'hashheater', 'server', 'portfolio', 'jarvis'] as const;
export type Slug = (typeof slugs)[number];

export interface Project {
  slug: Slug;
  name: string;
  stack: string;
  tone: Tone;
  /** one line on the tile */
  blurb: Text;
  /** lead on the project page */
  lead: Text;
  /** what the project "says" in the hero */
  says: Text;
  /** name of the public repository on GitHub */
  repo?: string;
  /** gets a label, and tapes across its page */
  isUnderConstruction?: true;
}

export const projects: Project[] = [
  {
    slug: 'tabule',
    name: 'Tabule',
    stack: 'Python, SQLite, JavaScript',
    tone: 'sun',
    blurb: {
      cs: 'Přehled rozdělané práce, který se skládá z událostí.',
      en: 'An overview of work in progress, built from events.',
    },
    lead: {
      cs: 'Dělám na víc věcech najednou. Tabule mi řekne, která z nich čeká na mě.',
      en: 'I work on several things at once. The board tells me which one needs me.',
    },
    says: { cs: 'Dvě věci čekají na rozhodnutí.', en: 'Two things need a decision.' },
  },
  {
    slug: 'avitus',
    name: 'Avitus',
    stack: 'Python, Pydantic, SQLite, Astro',
    tone: 'mint',
    blurb: { cs: 'Hledá předky v matrikách. Každý musí mít svůj důkaz.', en: 'Finds ancestors in parish registers. Each one needs evidence.' },
    lead: {
      cs: 'Ty vyprávíš, Claude hledá ve starých matrikách. U každého údaje je vidět, odkud je a jak moc se mu dá věřit.',
      en: 'You tell the story, Claude searches old Czech parish registers. Every fact shows where it came from and how far you can trust it.',
    },
    says: { cs: 'Tohle čtení je nejisté. Dávám otazník.', en: 'Not sure about this reading. Marking it with a “?”.' },
    repo: 'avitus',
  },
  {
    slug: 'tokward',
    name: 'tokward',
    stack: 'Python',
    tone: 'violet',
    blurb: { cs: 'Trezor na tokeny. AI je použije, ale neuvidí.', en: 'A vault for tokens. AI can use them but never sees them.' },
    lead: {
      cs: 'Hesla a tokeny na jednom místě. A ví, kde se který používá.',
      en: 'Passwords and tokens in one place. And it knows where each one is used.',
    },
    says: { cs: 'Nový token neprošel. Starý platí dál.', en: 'The new token failed. The old one stays.' },
    repo: 'tokward',
  },
  {
    slug: 'sidequest',
    name: 'Sidequest',
    stack: 'TypeScript, Bun, SQLite',
    tone: 'cyan',
    blurb: { cs: 'Vlastní úkolníček na osobní projekty.', en: 'My own issue tracker for personal projects.' },
    lead: {
      cs: 'Úkolníček na všechno, co není práce. Claude v něm má účet jako kolega.',
      en: 'A tracker for everything that isn’t work. Claude has an account in it, like a colleague.',
    },
    says: { cs: 'Další na řadě: zalít kytky.', en: 'Next up: water the plants.' },
  },
  {
    slug: 'hashheater',
    name: 'HashHeater',
    stack: 'Rust, Tauri, Svelte',
    tone: 'heat',
    blurb: { cs: 'Počítač stejně topí. Tak ať u toho aspoň maká.', en: 'Your PC heats the room anyway. Might as well make it work for it.' },
    lead: {
      cs: 'Rozbil se nám kotel a přímotop je strašně drahý. Pak mi došlo, že jedno topení už pod stolem mám.',
      en: 'Our boiler broke and running a space heater costs a fortune. Then I realised I already had a heater under my desk.',
    },
    says: { cs: 'Topím. A počítám, kolik.', en: 'Heating. And keeping count.' },
    repo: 'hashheater',
    isUnderConstruction: true,
  },
  {
    slug: 'server',
    name: 'Server',
    stack: 'NixOS, systemd, nginx',
    tone: 'pink',
    blurb: { cs: 'Linuxový server, který se nenastavuje ručně.', en: 'A Linux server nobody configures by hand.' },
    lead: {
      cs: 'Celý server je popsaný v gitu. Podle toho popisu se postaví sám.',
      en: 'The whole server is described in git. It builds itself from that description.',
    },
    says: { cs: 'Zpátky na minulé verzi. Nic se nestalo.', en: 'Back on the previous version. No harm done.' },
  },
  {
    slug: 'portfolio',
    name: 'Portfolio',
    stack: 'TypeScript, Next.js, React',
    tone: 'coral',
    blurb: { cs: 'Tenhle web. Dřív terminál, dnes to, co vidíš.', en: 'This site. It used to be a terminal, now it’s this.' },
    lead: {
      cs: 'Začal jako terminál. Teď ukazuje hlavně to, co stavím.',
      en: 'It started as a terminal. Now it shows what I build.',
    },
    says: { cs: 'Zkus zmáčknout ~', en: 'Try pressing ~' },
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    stack: 'Python, MLX, Kokoro TTS',
    tone: 'ink',
    blurb: { cs: 'Hlas pro Clauda. Lokální AI model s vlastní povahou.', en: 'A voice for Claude. A local AI model with a character.' },
    lead: {
      cs: 'Claude dostal hlas. Lokální AI model, vlastní pravidla a povaha suchého komorníka.',
      en: 'Claude got a voice. A local AI model, house rules and the manners of a dry butler.',
    },
    says: { cs: 'Deployment complete, sir.', en: 'Deployment complete, sir.' },
  },
];

/** Its texts still wait for approval, so search engines must not see the page. */
export const isDraft = ({ slug }: Pick<Project, 'slug'>) => slug in drafts;

/** Who circles the orchestrator at the top of the home page. */
export const orbit: Slug[] = ['tabule', 'hashheater', 'avitus', 'tokward', 'sidequest', 'server', 'portfolio'];

/** An entry in the list of all projects. Without a page of its own it has `href` and leads straight out. */
export type Listed = Pick<Project, 'name' | 'stack' | 'tone' | 'blurb' | 'isUnderConstruction'> & ({ id: Slug; href?: undefined } | { id: 'dl'; href: string });

export const listed: Listed[] = [
  ...projects.map((p) => ({ ...p, id: p.slug, href: undefined })),
  {
    id: 'dl',
    name: 'dl',
    stack: 'Rust',
    tone: 'mint',
    blurb: {
      cs: 'Claude pořád něco stahuje. Teď aspoň vím co. Postup, rychlost a zbývající čas přímo vedle chatu.',
      en: 'Claude is always downloading something. Now I know what. Progress, speed and time left, right next to the chat.',
    },
    href: 'https://github.com/anarchangeldev/cc-progress-widget',
  },
];

/** Groups on the page with all projects; each project belongs to exactly one. */
export const categories: { name: Text; tone: Tone; ids: Listed['id'][] }[] = [
  { name: { cs: 'Aplikace a nástroje', en: 'Apps and tools' }, tone: 'coral', ids: ['avitus', 'tokward', 'sidequest', 'hashheater'] },
  { name: { cs: 'Claude Code', en: 'Claude Code' }, tone: 'violet', ids: ['tabule', 'jarvis', 'dl'] },
  { name: { cs: 'Web a server', en: 'Web and server' }, tone: 'cyan', ids: ['portfolio', 'server'] },
];

/** How this site changed: the portfolio page, and `git log` in the terminal */
export const siteHistory: [when: Text, title: Text, text: Text][] = [
  [{ cs: '4. dubna 2026', en: '4 April 2026' }, { cs: 'První verze', en: 'First version' }, { cs: 'Jedna stránka v Next.js, hned česky i anglicky.', en: 'A single Next.js page, in Czech and English from day one.' }],
  [{ cs: '5. dubna', en: '5 April' }, { cs: 'Terminál naplno', en: 'Full terminal' }, { cs: 'Nabíhání obrazovky, efekt staré televize a příkazy, které se píšou samy.', en: 'A boot sequence, an old-TV effect and commands that type themselves.' }],
  [{ cs: '6. až 8. dubna', en: '6 to 8 April' }, { cs: 'Aby se dal číst', en: 'Making it readable' }, { cs: 'Světlá témata, lepší kontrast a vypnutí animací pro toho, kdo je nechce. Přibyly další stránky.', en: 'Light themes, better contrast and no animations for people who don’t want them. More pages, too.' }],
  [{ cs: 'Prosinec 2026', en: 'December 2026' }, { cs: 'Nový vzhled', en: 'New look' }, { cs: 'Projekty dopředu, terminál pod klávesu.', en: 'Projects first, the terminal behind a key.' }],
  [{ cs: 'O pár dní později', en: 'A few days later' }, { cs: 'Terminál podruhé', en: 'The terminal, take two' }, { cs: 'Tentokrát opravdový, i s trezorem na tři hádanky.', en: 'A real one this time, with a vault behind three puzzles.' }],
];

/** Categories of config/emoji.json, in the same order. */
export const emojiCategories: { id: string; emoji: string; label: Text }[] = [
  { id: 'smileys', emoji: '😀', label: { cs: 'Smajlíci a srdce', en: 'Smileys and hearts' } },
  { id: 'people', emoji: '👋', label: { cs: 'Lidé a ruce', en: 'People and hands' } },
  { id: 'nature', emoji: '🐻', label: { cs: 'Zvířata a příroda', en: 'Animals and nature' } },
  { id: 'food', emoji: '🍔', label: { cs: 'Jídlo a pití', en: 'Food and drink' } },
  { id: 'travel', emoji: '🚀', label: { cs: 'Cesty a místa', en: 'Travel and places' } },
  { id: 'activities', emoji: '⚽', label: { cs: 'Zábava a sport', en: 'Fun and sport' } },
  { id: 'objects', emoji: '💡', label: { cs: 'Věci', en: 'Things' } },
];

/** Texts of the site, grouped by where they appear. */
export const ui = {
  skip: { cs: 'Přeskočit na obsah', en: 'Skip to content' },
  code: { cs: 'Kód na GitHubu', en: 'Code on GitHub' },
  nav: {
    projects: { cs: 'Projekty', en: 'Projects' },
    experience: { cs: 'Zkušenosti', en: 'Experience' },
    about: { cs: 'O mně', en: 'About' },
    articles: { cs: 'Články', en: 'Articles' },
    contact: { cs: 'Napiš mi', en: 'Get in touch' },
    language: { cs: 'Jazyk', en: 'Language' },
  },
  articles: {
    lead: { cs: 'Krátké zápisky z vlastních projektů. Co se rozbilo, proč, a co s tím.', en: 'Short notes from my own projects. What broke, why, and what came of it.' },
    all: { cs: 'Všechny články', en: 'All articles' },
    next: { cs: 'Další článek', en: 'Next article' },
    project: { cs: 'O projektu', en: 'About the project' },
    style: { cs: 'Můj styl v Javě', en: 'How I write Java' },
    reactions: { cs: 'Reakce', en: 'Reactions' },
    react: { cs: 'Přidat reakci', en: 'Add a reaction' },
    notSaved: { cs: 'Neuložilo se to. Zkus to za chvíli.', en: 'That didn’t save. Try again in a bit.' },
    full: { cs: 'Další druh už se sem nevejde. Přidej se k některé z těch, co tu jsou.', en: 'No room for another kind. Join one that’s already here.' },
    enough: { cs: 'Víc reakcí ti sem už nevezmu.', en: 'That’s all the reactions I’ll take from you here.' },
    search: { cs: 'Hledat emoji', en: 'Search emoji' },
    found: { cs: 'Nalezeno', en: 'Found' },
    notFound: { cs: 'Tohle tu není.', en: 'Nothing like that here.' },
    recent: { cs: 'Nedávné', en: 'Recent' },
    categories: { cs: 'Kategorie', en: 'Categories' },
    notLoaded: { cs: 'Emoji se nenačetly. Zkus to znovu.', en: 'The emoji didn’t load. Try again.' },
    close: { cs: 'Zavřít', en: 'Close' },
  },
  hero: {
    title: { cs: 'Ahoj, jsem Lukáš. Stavím si vlastní nástroje.', en: 'Hi, I’m Lukáš. I build my own tools.' },
    lead: {
      cs: 'Jsem backend vývojář, Javě se v práci věnuju od roku 2022. Přes den stavím systém pro vydavatele a média, vedle toho nástroje, které sám používám.',
      en: 'I’m a backend developer, working with Java since 2022. By day I build a system for publishers and media, on the side the tools I use myself.',
    },
    before: { cs: 'dřív', en: 'previously' },
    tryIt: { cs: 'Vyzkoušej si', en: 'Try out' },
    and: { cs: 'a', en: 'and' },
    projects: { cs: 'Prohlédnout projekty', en: 'See the projects' },
    contact: { cs: 'Napiš mi', en: 'Get in touch' },
  },
  projects: { cs: 'Co stavím', en: 'What I build' },
  /** the page with all projects */
  all: {
    lead: { cs: 'Věci, které stavím. Některé používám každý den, jiné se teprve rodí.', en: 'The things I build. Some I use every day, others are only just taking shape.' },
    view: { cs: 'Zobrazení', en: 'View' },
    views: { bands: { cs: 'Barevné pásy', en: 'Colour bands' }, list: { cs: 'Seznam', en: 'List' } } satisfies Record<ProjectView, Text>,
  },
  wip: { cs: 'Ve výstavbě', en: 'Under construction' },
  tapes: {
    note: { cs: 'Tahle stránka je ve výstavbě.', en: 'This page is under construction.' },
    peel: [{ cs: 'Odlepit první pásku', en: 'Peel off the first tape' }, { cs: 'Odlepit druhou pásku', en: 'Peel off the second tape' }] as Text[],
  },
  news: {
    title: { cs: 'Co je nového', en: 'What’s new' },
    more: { cs: 'Zobrazit víc', en: 'Show more' },
    details: { cs: 'Podrobnosti', en: 'Details' },
    all: { cs: 'Všechny verze na GitHubu', en: 'All releases on GitHub' },
  },
  style: {
    title: { cs: 'Claude píše jako já. Ne naopak.', en: 'Claude writes like me. Not the other way round.' },
    lead: {
      cs: 'Průvodce mým stylem Javy je destilát z tisícovky ručně psaných commitů, ještě z doby před Claudem. Claude podle něj píše i kontroluje kód.',
      en: 'The guide to my Java style is distilled from around a thousand handwritten commits, all from before Claude. Claude writes and reviews code by it.',
    },
    more: { cs: 'Projít celý styl', en: 'See the whole style' },
    generic: { cs: 'Obecný kód', en: 'Generic code' },
    mine: { cs: 'Můj styl', en: 'My style' },
    rules: {
      generic: {
        cs: ['Chyba je schovaná až na konci', 'Smyčka s podmínkou uvnitř', 'Když se nic nenajde, vrátí null'],
        en: ['The error hides at the very end', 'A loop with a condition inside', 'Returns null when nothing is found'],
      },
      mine: {
        cs: ['Kontrola vstupu první, na jednom řádku', 'Stream, jeden krok na řádek', 'Optional řekne, že výsledek může chybět'],
        en: ['Input check first, on a single line', 'A stream, one step per line', 'Optional says the result may be missing'],
      },
    },
    note: { cs: 'Ukázka je vymyšlená pro tenhle web.', en: 'The sample was made up for this site.' },
  },
  about: {
    title: { cs: 'O mně', en: 'About' },
    lead: {
      cs: 'Mám rád logické hádanky a problémy všeho druhu. Je mi jedno, jestli je to hlavolam, chyba na produkci nebo faktura, která nesedí o korunu. Baví mě ta chvíle, kdy to do sebe zapadne.',
      en: 'I love logic puzzles, riddles and problems of any kind. A brain teaser, a production bug or an invoice that’s off by a single crown, it’s all the same to me. I enjoy the moment it clicks.',
    },
    more: {
      cs: 'Nejvíc mě baví backend, kde záleží na tom, aby data seděla: fakturace, objednávky, integrace. A když mě něco zdržuje, napíšu si na to nástroj. Proto je na téhle stránce tolik projektů.',
      en: 'I enjoy backends where the data has to add up: billing, orders, integrations. And when something slows me down, I write a tool for it. That’s why there are so many projects on this page.',
    },
    facts: [
      [{ cs: 'Java', en: 'Java' }, { cs: 'v práci od roku 2022, předtím 4 roky na škole', en: 'at work since 2022, 4 years at school before that' }],
      [{ cs: 'Jazyky', en: 'Languages' }, { cs: 'Java, Kotlin, TypeScript, SQL', en: 'Java, Kotlin, TypeScript, SQL' }],
      [{ cs: 'Backend', en: 'Backend' }, { cs: 'Spring Boot, REST API, MongoDB', en: 'Spring Boot, REST APIs, MongoDB' }],
      [{ cs: 'Kolem', en: 'Around it' }, { cs: 'Vaadin, Docker, Kubernetes, Git', en: 'Vaadin, Docker, Kubernetes, Git' }],
      [{ cs: 'Mluvím', en: 'I speak' }, { cs: 'česky a anglicky na úrovni C2 (certifikát Cambridge, známka A)', en: 'Czech, and English at C2 level (Cambridge certificate, grade A)' }],
      [{ cs: 'Bydlím', en: 'Based in' }, { cs: 'v Česku', en: 'Czechia' }],
    ] as [Text, Text][],
  },
  experience: { cs: 'Zkušenosti', en: 'Experience' },
  mine: {
    label: { cs: 'Moje role', en: 'My part' },
    /** by `descriptionKey` of the job; a job without an entry shows no such line */
    jobs: {
      codeyard: {
        cs: 'Nejvíc fakturace a inzerce, od elektronických faktur a záloh po sazbu inzerátů. K tomu objednávky, CRM a nástroj na nasazování služeb.',
        en: 'Mostly billing and advertising, from e-invoices and advance payments to typesetting ads. Also orders, CRM and a tool for deploying services.',
      },
    } as Record<string, Text>,
  },
  /** The short version is on the home page, the whole offer at /services. */
  services: {
    name: { cs: 'Služby', en: 'Services' },
    title: { cs: 'S čím můžu pomoct', en: 'What I can help with' },
    short: {
      cs: 'Děláš něco pořád dokola ručně? Napíšu ti na to nástroj, nebo propojím systémy, které spolu nemluví.',
      en: 'Doing something by hand over and over? I’ll write you a tool for it, or connect systems that don’t talk to each other.',
    },
    more: { cs: 'Co přesně dělám a jak to probíhá', en: 'What exactly I do and how it works' },
    question: { cs: 'Děláš něco pořád dokola ručně?', en: 'Doing something by hand, over and over?' },
    lead: {
      cs: 'Napíšu ti na to nástroj, nebo propojím systémy, které spolu nemluví. Pracuju sám, takže celou dobu mluvíš přímo se mnou.',
      en: 'I’ll write you a tool for it, or connect systems that don’t talk to each other. I work alone, so you talk directly to me the whole time.',
    },
    job: { cs: 'Živím se backendem v\u00a0Javě, tohle dělám vedle toho.', en: 'I make my living as a Java backend developer and do this on the side.' },
    about: { cs: 'Víc o mně', en: 'More about me' },
    ask: { cs: 'Napiš mi, co tě zdržuje', en: 'Tell me what slows you down' },
    examples: {
      title: { cs: 'Třeba tohle', en: 'Things like this' },
      note: { cs: 'Příklady problémů, na které se dá napsat nástroj.', en: 'Examples of problems a tool can solve.' },
      list: [
        { cs: 'Objednávky z e-shopu přepisuješ ručně do účetnictví.', en: 'You retype orders from your online shop into your accounting.' },
        { cs: 'Každý týden lepíš jeden přehled z\u00a0několika tabulek.', en: 'Every week you piece one report together from several spreadsheets.' },
        { cs: 'Pořád se díváš, jestli něco přišlo. Nebo hůř, jestli něco nepřišlo.', en: 'You keep checking whether something has arrived. Or worse, whether something hasn’t.' },
      ] as Text[],
    },
    list: [
      {
        name: { cs: 'Automatizace', en: 'Automation' },
        short: { cs: 'Přepisování, importy, hlídání a upozornění.', en: 'Retyping, imports, checks and alerts.' },
        text: {
          cs: 'Přepisování, importy, hlídání a upozornění. Co se dělá pokaždé stejně, může běžet samo.',
          en: 'Retyping, imports, checks and alerts. Whatever is done the same way every time can run by itself.',
        },
        proof: ['avitus'],
        why: { cs: 'ze zápisů ve starých matrikách skládá rodokmen', en: 'it builds a family tree from entries in old parish registers' },
      },
      {
        name: { cs: 'Nástroje na míru', en: 'Custom tools' },
        short: { cs: 'Malá aplikace nebo přehled místo tabulek.', en: 'A small app or a dashboard instead of spreadsheets.' },
        text: {
          cs: 'Malá interní aplikace nebo přehled místo tabulky, ve které se už nikdo nevyzná.',
          en: 'A small internal app or a dashboard instead of a spreadsheet nobody can find their way around any more.',
        },
        proof: ['tabule', 'sidequest'],
      },
      {
        name: { cs: 'Napojení', en: 'Integrations' },
        short: { cs: 'E-shop, účetnictví, banka nebo cizí API.', en: 'Online shop, accounting, bank or someone else’s API.' },
        text: {
          cs: 'E-shop, účetnictví, banka nebo cizí API. Data si předají systémy mezi sebou a ty je nemusíš přenášet.',
          en: 'Online shop, accounting, bank or someone else’s API. The systems pass the data between them, so you don’t have to.',
        },
        work: { cs: 'Z práce: fakturace, objednávky a napojení na cizí služby', en: 'From my job: invoicing, orders and connecting to other services' },
      },
    ] as { name: Text; short: Text; text: Text; proof?: Slug[]; why?: Text; work?: Text }[],
    developers: {
      name: { cs: 'Pro vývojáře: Claude Code', en: 'For developers: Claude Code' },
      text: {
        cs: 'Nastavím Claude Code, aby znal pravidla projektu, psal kód ve stylu týmu a neviděl hesla ani tokeny.',
        en: 'I set up Claude Code so that it knows the project’s rules, writes in the team’s style and never sees passwords or tokens.',
      },
      proof: ['tokward', 'jarvis'] as Slug[],
    },
    own: { cs: 'Z vlastních projektů', en: 'From my own projects' },
    process: {
      title: { cs: 'Jak to probíhá', en: 'How it works' },
      steps: [
        [{ cs: 'Nejdřív', en: 'First' }, { cs: 'Napíšeš mi, co tě zdržuje', en: 'You write to me about what slows you down' }],
        [{ cs: 'Pak', en: 'Then' }, { cs: 'Krátký hovor', en: 'A short call' }],
        [{ cs: 'Než začnu', en: 'Before I start' }, { cs: 'Domluvíme se na ceně', en: 'We agree on the price' }],
        [{ cs: 'Nakonec', en: 'Finally' }, { cs: 'Předám ti to a ukážu, jak to funguje', en: 'I hand it over and show you how it works' }],
      ] as [Text, Text][],
      terms: {
        cs: 'Cena záleží na tom, co potřebuješ. Dokud ji neodsouhlasíš, nic neplatíš.',
        en: 'The price depends on what you need. You pay nothing until you agree to it.',
      },
      after: {
        cs: 'Když do dvou měsíců po předání najdeš chybu, opravím ji zdarma. Nové věci naceníme zvlášť.',
        en: 'If you find a bug within two months of delivery, I’ll fix it for free. New things get a separate price.',
      },
      capacity: { cs: 'Beru jednu menší zakázku najednou.', en: 'I take one smaller job at a time.' },
    },
    form: {
      title: { cs: 'Co tě zdržuje?', en: 'What slows you down?' },
      lead: { cs: 'Stačí pár vět. Na zbytek se doptám.', en: 'A few sentences will do. I’ll ask about the rest.' },
      manual: { cs: 'Co děláš ručně?', en: 'What do you do by hand?' },
      systems: { cs: 'Jaké systémy používáš? (nepovinné)', en: 'Which systems do you use? (optional)' },
      privacy: {
        cs: 'Jméno, e-mail a zprávu použiju jen k tomu, abych ti odpověděl. Formulář doručuje služba Formspree z\u00a0USA. Když se nedomluvíme, zprávu do půl roku smažu. Kdykoli mi můžeš napsat, ať ji smažu hned.',
        en: 'I’ll use your name, e-mail and message only to reply to you. The form is delivered by Formspree, a service based in the USA. If we don’t end up working together, I’ll delete the message within six months. You can write to me at any time and I’ll delete it right away.',
      },
      business: {
        cs: 'Lukáš Petráček, IČO\u00a021373388, sídlo Milotice\u00a031, 285\u00a022\u00a0Čestín. Zapsaný v\u00a0živnostenském rejstříku.',
        en: 'Lukáš Petráček, company ID (IČO)\u00a021373388, registered at Milotice\u00a031, 285\u00a022\u00a0Čestín, Czechia. Listed in the Czech Trade Register.',
      },
      deadline: { cs: 'Do kdy to potřebuješ? (nepovinné)', en: 'When do you need it by? (optional)' },
    },
  },
  now: { cs: 'dosud', en: 'present' },
  cv: {
    title: { cs: 'Životopis', en: 'CV' },
    open: { cs: 'Zobrazit životopis', en: 'View my CV' },
    download: { cs: 'Stáhnout PDF', en: 'Download PDF' },
    design: { cs: 'Vzhled', en: 'Design' },
    contact: { cs: 'Kontakt', en: 'Contact' },
    role: { cs: 'Backend vývojář, Java', en: 'Backend developer, Java' },
    lead: {
      cs: 'Javě se v práci věnuju od roku 2022. Mám rád logické hádanky a problémy všeho druhu, ať je to hlavolam, chyba na produkci nebo faktura, která nesedí o korunu. A když mě něco zdržuje, napíšu si na to vlastní nástroj.',
      en: 'I have worked with Java since 2022. I love logic puzzles and problems of any kind, be it a brain teaser, a production bug or an invoice that’s off by a single crown. And when something slows me down, I write my own tool for it.',
    },
    own: { cs: 'Vlastní projekty', en: 'Own projects' },
    skills: { cs: 'Technologie', en: 'Technologies' },
    education: { cs: 'Vzdělání', en: 'Education' },
    school: { cs: 'Střední škola, informační technologie', en: 'High school diploma, information technology' },
    languages: { cs: 'Jazyky', en: 'Languages' },
    czech: { cs: 'Čeština', en: 'Czech' },
    native: { cs: 'rodilý mluvčí', en: 'native' },
    english: { cs: 'Angličtina', en: 'English' },
    certificate: { cs: 'úroveň C2, Cambridge Certificate in Advanced English, známka\u00a0A, 204\u00a0bodů\u00a0(2021)', en: 'C2 level, Cambridge Certificate in Advanced English, grade\u00a0A, score\u00a0204\u00a0(2021)' },
  },
  lost: {
    title: { cs: 'Tady nic není', en: 'Nothing here' },
    lead: { cs: 'Stránka se přestěhovala, nebo nikdy neexistovala.', en: 'The page has moved, or it never existed.' },
  },
  graph: {
    title: { cs: 'Na GitHubu', en: 'On GitHub' },
    total: { cs: 'příspěvků za poslední rok', en: 'contributions in the last year' },
    sketch: { cs: 'Nákres. Skutečný graf se načte, až bude mít server token pro GitHub.', en: 'A sketch. The real graph loads once the server has a GitHub token.' },
    open: { cs: 'Otevřít profil', en: 'Open profile' },
  },
  contact: {
    title: { cs: 'Napiš mi, co řešíš', en: 'Tell me what you’re working on' },
    lead: {
      cs: 'Zaujal tě některý projekt, nebo chceš něco probrat? Ozvi se tady nebo na LinkedInu.',
      en: 'Curious about a project, or want to talk something through? Write here or on LinkedIn.',
    },
    name: { cs: 'Jméno', en: 'Name' },
    email: { cs: 'E-mail', en: 'Email' },
    topic: { cs: 'O co jde?', en: 'What is it about?' },
    topics: [
      { cs: 'Práce', en: 'Work' },
      { cs: 'Projekt', en: 'A project' },
      { cs: 'Hádanka', en: 'A puzzle' },
      { cs: 'Něco jiného', en: 'Something else' },
    ] as Text[],
    message: { cs: 'Zpráva', en: 'Message' },
    submit: { cs: 'Odeslat zprávu', en: 'Send message' },
    sending: { cs: 'Odesílám…', en: 'Sending…' },
    sent: { cs: 'Zpráva odeslána. Díky!', en: 'Message sent. Thank you!' },
    failed: { cs: 'Zprávu se nepodařilo odeslat. Zkus to znovu, nebo napiš na LinkedIn.', en: 'The message didn’t go through. Try again, or write on LinkedIn.' },
    noId: { cs: 'Tady formulář ještě není zapojený, nic se neodeslalo.', en: 'The form isn’t connected here yet, nothing was sent.' },
  },
  foot: {
    lead: { cs: 'Backend vývojář v Javě. Stavím si vlastní nástroje.', en: 'Backend developer in Java. I build my own tools.' },
    links: { cs: 'Odkazy', en: 'Links' },
    place: { cs: 'Praha, Česko', en: 'Prague, Czechia' },
    rights: { cs: 'Všechna práva vyhrazena.', en: 'All rights reserved.' },
    key: { cs: 'Zmáčkni', en: 'Press' },
    keyFor: { cs: 'pro terminál', en: 'for the terminal' },
    terminal: { cs: 'Otevřít terminál', en: 'Open the terminal' },
    palette: { cs: 'Zkusit jinou paletu', en: 'Try another palette' },
  },
  home: { cs: 'Zpátky na úvod', en: 'Back to the start' },
  back: { cs: 'Všechny projekty', en: 'All projects' },
  next: { cs: 'Dál', en: 'Next' },
};

/** Looks of the CV; the first one is the default. The content is the same in all of them. */
export const cvDesigns = [
  { id: 'web', name: { cs: 'Jako web', en: 'Like this site' } },
  { id: 'calm', name: { cs: 'Klidný', en: 'Calm' } },
  { id: 'panel', name: { cs: 'S panelem', en: 'Side panel' } },
] as const;
export type CvDesign = (typeof cvDesigns)[number]['id'];

/** The default design keeps the plain file name, so older links stay valid. */
export const cvFile = (locale: keyof Text, design: CvDesign = cvDesigns[0].id) =>
  `/media/lukas-petracek-cv-${design === cvDesigns[0].id ? '' : `${design}-`}${locale}.pdf`;
