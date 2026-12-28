import type { Slug, Text } from './site';
import type { Locale } from '@/lib/locales';

/** Who decides what. */
export interface Layer { who: string; when: string; what: string }

/** A paragraph, with `code` and [links](/somewhere) inside, or one of the pictures and samples below. */
export type Block =
  | string
  /** `narrow` is the same code with line breaks for a phone: at most 44 characters, an indent counts half. */
  | { code: string; narrow?: string }
  | { layers: Layer[] }
  /** A label and what belongs to it. */
  | { facts: [label: string, text: string][] }
  /** What is kept where. */
  | { places: [what: string, where: string][] }
  | { steps: string[] }
  /** Square photos from public/media next to each other, on a phone one under the other. The caption names the author and the licence. */
  | { photos: { file: string; alt: string; caption: string }[] }
  | { talk: [who: string, text: string][] };

export interface ArticleHead {
  slug: string;
  /** The project it is about: gives the page its colour, picture and the link at the end. */
  about: Slug | 'style' | 'workflow' | 'council' | 'runes';
  /** Day of publishing, YYYY-MM-DD. */
  date: string;
  title: Text;
  lead: Text;
}

export interface Article extends ArticleHead {
  /** Each language is written on its own, so the blocks don't have to match. */
  body: Record<Locale, Block[]>;
}

/** Every fact here has a source in a repository or in what Lukáš said. Samples of code are shortened or made up. */
export const articles: Article[] = [
  {
    slug: 'runes',
    about: 'runes',
    date: '2026-12-28',
    title: { cs: 'Hrom do kamene', en: 'Lightning in a rock' },
    lead: {
      cs: 'Jeden kámen popsali v 9. století, druhý v roce 2019. Na tom druhém běží Excel.',
      en: 'One stone was written on in the 9th century, the other one in 2019. The second one runs Excel.',
    },
    body: {
      cs: [
        { photos: [
          { file: 'runes-rok', alt: 'Šedý kámen hustě popsaný řádky run', caption: 'Runový kámen z Röku (Ög 136) ve Švédsku, výřez. Foto: [L’imaginaire](https://commons.wikimedia.org/wiki/File:R%C3%B6k_runestone_%28R%C3%B6k,_%C3%96desh%C3%B6g_Municipality,_%C3%96sterg%C3%B6tland,_Sweden%29.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/)' },
          { file: 'runes-ryzen', alt: 'Povrch čipu pod mikroskopem, modré bloky oddělené rovnými čarami', caption: 'Čip s jádry z procesoru AMD Ryzen 5 3600 pod mikroskopem, výřez. Foto: [Fritzchens Fritz](https://commons.wikimedia.org/wiki/File:AMD@7nm%2812nmIOD%29@Zen2@Matisse@Ryzen_5_3600@100-000000031_BF_1923SUT_9HM6935R90062_DSCx11_CCD_polysilicon@5x.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/)' },
        ] },
        'Runy byly hlavně písmo. Já vím, taky zklamání. Runolog Michael Barnes má v učebnici, že [důkazů o kouzelné moci samotných run je málo](https://scholarworks.iu.edu/journals/index.php/tmr/article/view/18626/24739) a že si kolem nich badatelé občas domýšleli víc, než měli.',
        'V norském Bergenu se našlo asi 670 středověkých nápisů, většinou na dřívkách. Jsou tam jmenovky na věci, „lásko, polib mě“ a taky [„Gyda ti vzkazuje, ať jdeš domů“](https://en.wikipedia.org/wiki/Bryggen_inscriptions). Runová SMS.',
        'Úplně bez magie to zase není. [Kámen v Björketorpu](https://en.wikipedia.org/wiki/Bj%C3%B6rketorp_Runestone) slibuje zákeřnou smrt každému, kdo ho rozbije. Takové licenční podmínky.',
        'Ten na první fotce má kolem [760 znaků](https://en.wikipedia.org/wiki/R%C3%B6k_runestone). Kus textu je zašifrovaný posunem písmen a o tom, co celý nápis znamená, se badatelé přou dodnes. Čili legacy kód.',
        'Na druhé fotce je kousek křemíku, asi 10 × 7 milimetrů. Je na něm [3,8 miliardy tranzistorů](https://en.wikipedia.org/wiki/Zen_2), malinkých spínačů. To je pět milionů na každou runu z Röku. A recept fakt začíná kamenem:',
        { steps: [
          'Vezmi křemen.',
          'V peci z něj uhlíkem vytáhni kyslík. Zbyde křemík.',
          'Čisti ho, dokud nemá 99,9999999 %.',
          'Roztav ho a vytáhni z něj jeden velký krystal.',
          'Nařež ho na plátky tenčí než milimetr.',
          'Světlem na ně promítni vzor, vyleptej ho a přidej další vrstvu. A znovu. Celé to může trvat čtyři měsíce.',
        ] },
        'Že do kamene ryjeme světlem, je trochu nadsázka. Světlo jen nakreslí vzor do citlivé vrstvy a materiál mizí až potom při leptání. A těch „7 nm“, co má tenhle čip v papírech, na něm pravítkem nenajdeš. [Už od devadesátek](https://en.wikipedia.org/wiki/7_nm_process) to není rozměr ničeho konkrétního, jen jméno výrobní generace.',
        'Hláška, že procesor je kámen, který jsme obelstili, aby myslel, není moje. Koluje minimálně od března 2017, kdy ji [tweetnul účet daisyowl](https://x.com/daisyowl/status/841802094361235456). Hned pod tím je upřesnění, že kámen se musí nejdřív rozplácnout a dát do něj blesk. Technicky vzato bez připomínek.',
        '„Myslet“ je teda silné slovo. Umí sčítat, porovnávat a skočit jinam, jenom nechutně rychle. Co z toho má vzniknout, mu píšu já. V Javě.',
        'Arthur C. Clarke napsal [v roce 1968](https://en.wikipedia.org/wiki/Clarke%27s_three_laws), že dost vyspělá technologie se nedá rozeznat od magie. Pokreslili jsme kámen miliardami znaků a on kvůli tomu počítá. Kdyby tohle uměl ten z Röku, tak o magii run nikdo nepochybuje.',
        'Runy mám rád, protože jsou to symboly a předávají nějaký význam, stejně jako jiné písmo. A symboliku taky, i když tenhle význam je úplně překroucený a vzdálený od reality. Vždycky se mi líbila mytologie, severská obzvlášť. Tohle mě trklo náhodou před spaním, když jsem byl v limbu.',
        'Mimochodem, runa se staroseversky řekne `rún` a znamená to i tajemství. Bez čárky je to příkaz.',
      ],
      en: [
        { photos: [
          { file: 'runes-rok', alt: 'A grey stone densely covered in rows of runes', caption: 'The Rök runestone (Ög 136) in Sweden, cropped. Photo: [L’imaginaire](https://commons.wikimedia.org/wiki/File:R%C3%B6k_runestone_%28R%C3%B6k,_%C3%96desh%C3%B6g_Municipality,_%C3%96sterg%C3%B6tland,_Sweden%29.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/)' },
          { file: 'runes-ryzen', alt: 'The surface of a chip under a microscope, blue blocks separated by straight lines', caption: 'The chip with the cores of an AMD Ryzen 5 3600 under a microscope, cropped. Photo: [Fritzchens Fritz](https://commons.wikimedia.org/wiki/File:AMD@7nm%2812nmIOD%29@Zen2@Matisse@Ryzen_5_3600@100-000000031_BF_1923SUT_9HM6935R90062_DSCx11_CCD_polysilicon@5x.jpg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/)' },
        ] },
        'Runes were mostly just writing. I know, bummer. The runologist Michael Barnes says in his handbook that [there’s little evidence anyone thought the runes themselves were magic](https://scholarworks.iu.edu/journals/index.php/tmr/article/view/18626/24739), and that some scholars let their imagination run a bit.',
        'In Bergen, Norway, they dug up about 670 medieval inscriptions, mostly on bits of wood. There are name tags, there’s “my darling, kiss me”, and there’s [“Gyda tells you to go home”](https://en.wikipedia.org/wiki/Bryggen_inscriptions). A text message, in runes.',
        'It’s not completely magic-free though. [The stone in Björketorp](https://en.wikipedia.org/wiki/Bj%C3%B6rketorp_Runestone) promises an insidious death to whoever breaks it. So, terms and conditions.',
        'The one in the first photo has around [760 characters](https://en.wikipedia.org/wiki/R%C3%B6k_runestone). Part of the text is encrypted by shifting letters, and scholars still argue about what the whole thing means. Legacy code, basically.',
        'The second photo is a piece of silicon, about 10 × 7 millimetres. It has [3.8 billion transistors](https://en.wikipedia.org/wiki/Zen_2) on it, which are tiny switches. That’s five million for every rune on the Rök stone. And the recipe really does start with a rock:',
        { steps: [
          'Take some quartz.',
          'Use carbon and a furnace to pull the oxygen out. You’re left with silicon.',
          'Keep cleaning until it’s 99.9999999% pure.',
          'Melt it and pull out one big crystal.',
          'Slice it thinner than a millimetre.',
          'Project a pattern on it with light, etch it, add another layer. Repeat. The whole thing can take four months.',
        ] },
        'Saying we carve it with light is a bit of a stretch. The light only draws the pattern into a sensitive layer, and the material goes away later, when it’s etched. And don’t go looking for the “7 nm” from the spec sheet with a ruler. [Since the nineties](https://en.wikipedia.org/wiki/7_nm_process) that number hasn’t been the size of anything in particular, it’s just what that generation is called.',
        'The line about a CPU being a rock we tricked into thinking isn’t mine. It’s been going around since at least March 2017, when [daisyowl tweeted it](https://x.com/daisyowl/status/841802094361235456). Right below there’s a clarification that first you have to flatten the rock and put lightning inside it. No notes.',
        '“Thinking” is generous, by the way. It can add, compare and jump somewhere else, just stupidly fast. What’s supposed to come out of that is on me. I tell it in Java.',
        'Arthur C. Clarke wrote [in 1968](https://en.wikipedia.org/wiki/Clarke%27s_three_laws) that any sufficiently advanced technology is indistinguishable from magic. We drew billions of signs on a rock and now it does maths. If the one in Rök could do that, nobody would be arguing about magic runes.',
        'I like runes because they’re symbols and they carry some meaning, same as any other writing. I’m into symbolism, even if this meaning is completely twisted and nowhere near reality. I’ve always liked mythology, Norse most of all. And this one just hit me by chance before falling asleep, when I was in limbo.',
        'Oh, and the Old Norse word for a rune is `rún`, which also means a secret. Drop the accent and it’s a command.',
      ],
    },
  },
  {
    slug: 'job-for-an-if',
    about: 'workflow',
    date: '2026-12-24',
    title: { cs: 'Práce pro if', en: 'A job for an if' },
    lead: {
      cs: 'Jak pracuju s víc Claudy najednou. Co nechám na nich, co na obyčejném kódu a co si držím u sebe.',
      en: 'How I work with several Claudes at once: what goes to them, what goes to plain code and what stays with me.',
    },
    body: {
      cs: [
        'V Jiře mám štítky, podle kterých je vidět, na koho se čeká. Moje Claude sessions je sundávaly samy. Tak jsem jim to zatrhl. Dneska je mění kód podle stavu práce, a když to session zkusí po svém, hook ji zastaví a napíše jí, co má zavolat místo toho.',
        'Co se dá napsat jako pravidlo, to nemá dělat model. Ten je drahý, pomalý a jednou za čas to udělá jinak. Je to práce pro if.',
        'Model chci tam, kde je potřeba něco posoudit. A pak je tu část, kterou nedám ani jednomu:',
        { layers: [
          { who: 'Kód', when: 'Jde to napsat jako pravidlo', what: 'štítky, stavy, připomínky, kdo má zrovna VPN' },
          { who: 'Claude', when: 'Chce to úsudek', what: 'analýza, plán, kód, review' },
          { who: 'Já', when: 'Směr a poslední slovo', what: 'vize, vkus, rozhodnutí, širší souvislosti a kroky, které nejde vzít zpátky' },
        ] },
        'Ten třetí řádek není razítko na konci. První nápad i zadání jsou ode mě. Určuju, kam to celé jde, vybírám z návrhů a řeknu, co je ještě hezké a co už přehnané. A držím v hlavě, jak věci souvisí, protože každá session vidí hlavně tu svoji.',
        'Obvykle jich běží víc vedle sebe. Jedna je orchestrátor. Zakládá ostatní, píše jim zadání a hlídá, co je na čem. Sama na úkolech dělat nesmí, i kdyby to byla drobnost. Ostatní mají každá svoji práci, a když by si lezly do souborů, tak i vlastní worktree. Zadání vypadá zhruba takhle, tohle je vymyšlené:',
        { facts: [
          ['Úkol', 'Export do CSV padá na prázdném datu'],
          ['Kde', '`ExportService` a jeho testy'],
          ['Hotovo', 'Test, který to chytí, a zelená celá sada'],
          ['Smíš', 'Commitovat do své větve'],
          ['Nesmíš', 'Merge, push do sdílené větve, nasazení'],
        ] },
        'Zní to jako byrokracie, ale nová session neví vůbec nic. Co v zadání není, to si domyslí. Commity ve vlastní větvi jsou v pohodě, když je v zadání má. O sloučení, pushi do sdílených větví a nasazení rozhoduju já. A zpráva od jiné session je informace, ne můj souhlas. Jinak by si nasazení odkývali mezi sebou.',
        'Kolik jich pustím, záleží na tom, jak moc u toho chci být. Když chci vidět každý krok, tak nejvýš dvě. Normálně tři nebo čtyři hlavní a vedle nich drobnosti. Nebo to řídí orchestrátor a ke mně jdou jen rozhodnutí. Můj rekord od května je deset hlavních sessions, co makaly ve stejnou minutu. A jindy i se subagenty třicet Claudů. Já byl pořád jeden.',
        'Kdo je na čem a na co čeká, drží [tabule](/projects/tabule), můj nástroj, na který se sessions hlásí. Nic důležitého totiž nesmí zůstat jen v chatu. Když session dojde kontext, starší část se smrskne do shrnutí a detaily jsou fuč. Takže každá informace má svoje místo:',
        { places: [
          ['jak se to chová', 'kód'],
          ['past, co potká každého', 'CLAUDE.md'],
          ['jak funguje jedna část', 'docs/'],
          ['co je z plánu hotové', 'deník plánu'],
          ['kde jsem skončil', 'tabule'],
          ['moje zvyky', 'paměť'],
        ] },
        'Když si dvě místa odporují, pravdu má kód. A díky tomu jde orchestrátor kdykoli vyhodit a pustit nový. Načte si stav a jede dál. Co nikdo nezapsal, to je pryč.',
        'Větší plán jde nejdřív před [radu](/articles/council), kde ho rozebere pár Claudů a každý hlídá něco jiného. Pak se píše, test první, a ke každému hotovému kroku se zapíše, jak dopadly testy. Na konci to celé projde čerstvý Claude, který u ničeho z toho nebyl. I na tenhle systém jsem si jednou pozval AI reviewera.',
        'Stejně to není neprůstřelné. Orchestrátor mi jednou oznámil, že je všechno hotové. Byla to půlka plánu. Od „hotovo“ proto chci výstup testů a stav gitu, ne pocit. Jenže ten výstup pořád čte model, takže tohle je nejslabší místo celé věci.',
        'No a pak jsou opravy. Když Claude něco zvorá, nemá smysl se s ním hádat, zítra o tom nebude vědět. Musí z toho být pravidlo. Jednou opsal číslo ze staré analýzy a ve skutečnosti bylo skoro třikrát menší. Od té doby má v paměti „vše si ověřuj“ i s tím, proč to tam je. A co dělám pořád dokola, z toho je skill, nebo rovnou skript.',
        'Kapitola sama pro sebe je, jak má vypadat kód. To stojí asi na tisícovce mých commitů a je z toho [průvodce mým stylem](/style).',
        'Pravidla taky umírají. Měl jsem hook, co zarovnával tabulky v Markdownu, protože ho čtu bez preview. Jenže zarovnával i soubory, které čte jen Claude, a tam se za každou mezeru platí v kontextu. Dneska je vypnutý.',
      ],
      en: [
        'I have labels in Jira that show who a ticket is waiting for. My Claude sessions used to take them off themselves. Not anymore. Now code changes them based on the state of the work, and a session that tries it on its own gets stopped by a hook and told what to call instead.',
        'If you can write it down as a rule, a model shouldn’t be doing it. It’s expensive, it’s slow and every now and then it’ll do it differently. That’s a job for an if.',
        'The model gets the things that take judgement. And then there’s the part that neither of them gets:',
        { layers: [
          { who: 'Code', when: 'You can write it as a rule', what: 'labels, states, reminders, who has the VPN right now' },
          { who: 'Claude', when: 'It takes judgement', what: 'analysis, plans, code, reviews' },
          { who: 'Me', when: 'Direction and the last word', what: 'vision, taste, decisions, the bigger picture and anything with no undo' },
        ] },
        'That third row isn’t a stamp at the end. The first idea and the assignment come from me. I decide where the whole thing is going, pick from what’s on offer and say what’s nice and what’s too much. I’m also the one who knows how things fit together, because a session mostly sees its own corner.',
        'There’s usually a few of them running side by side. One is the orchestrator. It starts the others, writes their briefs and keeps track of who’s on what. It isn’t allowed to do any of the actual tasks, not even a tiny one. The others get one job each, plus their own worktree if they’d be stepping on each other’s files. A brief looks something like this (made up):',
        { facts: [
          ['Task', 'CSV export crashes on an empty date'],
          ['Where', '`ExportService` and its tests'],
          ['Done', 'A test that catches it, whole suite green'],
          ['Go ahead', 'Commit to your own branch'],
          ['Hands off', 'Merging, pushing to shared branches, deploying'],
        ] },
        'It looks like paperwork, but a new session knows nothing. Whatever the brief leaves out, it makes up. Commits on its own branch are fine when the brief says so. Merging, pushing to shared branches and deploying are my call. And a message from another session is information, it’s not me saying yes. Otherwise they’d just approve each other’s deployments.',
        'How many I run depends on how close I want to be. If I want to see every step, two at most. On a normal day it’s three or four main ones and some small stuff on the side. Or the orchestrator runs the show and only the decisions come to me. My record since May is ten main sessions working in the same minute. Another day, counting subagents, it was thirty Claudes. There was still only one of me.',
        'Who’s on what and what they’re waiting for lives on the [board](/projects/tabule), a tool of mine that the sessions report to. Nothing important gets to live only in a chat. When a session runs out of context, the older part gets squashed into a summary and the details are gone. So everything has a place:',
        { places: [
          ['how it behaves', 'the code'],
          ['a trap for everybody', 'CLAUDE.md'],
          ['how one part works', 'docs/'],
          ['how far the plan is', 'plan log'],
          ['where I left off', 'the board'],
          ['my habits', 'memory'],
        ] },
        'If two of them disagree, the code is right. It also means I can fire the orchestrator any time and start a new one. It reads up on the state and carries on. Anything nobody wrote down is gone.',
        'Bigger plans go in front of a [council](/articles/council) first, a few Claudes who each guard something else. Then it gets built, tests first, and every finished step is logged with how the tests went. At the end a fresh Claude that wasn’t there for any of it goes through the whole thing. I’ve had an AI reviewer look at this whole setup once, too.',
        'It’s still not bulletproof. The orchestrator once told me everything was finished. It was half of the plan. So with “done” I want test output and the state of git, not a feeling. Except it’s still a model reading that output, which makes this the weakest spot of the whole thing.',
        'Then there are corrections. When Claude messes up there’s no point arguing, it won’t remember tomorrow. It has to become a rule. Once it copied a number out of an old analysis and the real one was almost three times smaller. Now its memory says “verify everything”, along with the reason. And whatever I keep doing over and over becomes a skill, or just a script.',
        'What the code should look like is a chapter of its own. It’s based on about a thousand of my commits and it turned into [the guide to my Java](/style).',
        'Rules die as well. I had a hook that lined up Markdown tables, because I read them without a preview. It also lined up the files that only Claude reads, where every space costs context. It’s switched off now.',
      ],
    },
  },
  {
    slug: 'council',
    about: 'council',
    date: '2026-12-24',
    title: { cs: 'Čtrnáct hlasů a žádné ano', en: 'Fourteen votes and not one yes' },
    lead: {
      cs: 'Než se začne psát kód, plán rozebere rada. Každý v ní hlídá jednu věc a nic jiného ho nezajímá.',
      en: 'Before any code gets written, the plan goes to a council. Everybody on it cares about exactly one thing.',
    },
    body: {
      cs: [
        'Ptát se Clauda, jestli je jeho plán dobrý, moc nemá cenu. Psal ho on. Větší plány proto chodí před radu: pár dalších Claudů, kteří u psaní nebyli, a každý má na starosti jednu věc.',
        { facts: [
          ['@architect', 'Kde má co bydlet a co na čem visí'],
          ['@yagni', 'Co z toho nikdo nechtěl'],
          ['@testing', 'Co se může rozbít, aniž by si toho někdo všiml'],
          ['@clean-code', 'Jména, velikost, duplicity'],
          ['@optimization', 'Co bude pomalé. A co se zrychluje zbytečně'],
          ['@house-rules', 'Na čem už jsme se v tomhle repu domluvili'],
        ] },
        'Nápad i jméno mám od Felixe Kjellberga. Jo, od PewDiePieho. Jeho The Council je pár modelů, co mu běží doma. Každý odpoví a pak hlasují, čí odpověď je nejlepší. [Ve videu](https://www.youtube.com/watch?v=qw4fDU18RcU) vypráví, jak se proti němu začaly domlouvat. Ta moje odpovědi nevybírá, rozebírá plány. Props to him.',
        'Projekt si k nim může přidat vlastní specialisty a na jeden plán jde přibrat i dočasného. Nesvolávají se ale všichni. Vybírá se podle toho, čeho se plán týká, a u každého vynechaného musí být napsané proč. Kvůli jednomu řádku v konfiguraci šest názorů fakt nepotřebuju.',
        'Nejdřív obhajoba. Každý musí poctivě napsat, co je na plánu dobré, a teprve pak smí útočit. Kdo má v popisu práce škrtat, ten by jinak škrtal ze zásady.',
        'A výtka potřebuje důkaz, ideálně soubor a řádek. Když má jen úvahu, musí to přiznat. Číst smí všechno, měnit nic. Vypadá to třeba takhle, vymyšlené:',
        { facts: [
          ['Kdo', '@testing'],
          ['Výtka', 'Import spadne na prázdném řádku a žádný test to nechytí'],
          ['Důkaz', '`ImportService.java:42`'],
          ['Závažnost', 'Velká'],
          ['Oprava', 'Test se souborem, který má prázdný řádek uprostřed'],
          ['Jistota', 'Vysoká'],
        ] },
        'Když si dva protiřečí, začíná zábava. Každý dostane výtku toho druhého doslova a má jeden odstavec na to, aby se obhájil, nebo couvl. Zase vymyšlené:',
        { talk: [
          ['@architect', 'Exportů bude víc. Dej před to rozhraní, ať se další jen připojí.'],
          ['@yagni', 'Export je jeden a druhý nikdo neobjednal. Rozhraní pro jednu třídu je jen soubor navíc.'],
          ['@architect', 'Beru. Stačí, když export nebude sahat přímo do databáze.'],
        ] },
        'Standardně jedno kolo a dost, jinak by se hádali do večera. Víc jich je, jen když je svolá hlavní session.',
        'Po poradě nikdo nezmizí. Napíšu `@yagni a co když přijde druhý zákazník?` a odpoví ten samý, co plán četl, takže mu nemusím nic vysvětlovat znova. Nebo pustím dva proti sobě: `@architect vs @yagni na to rozhraní`.',
        'Plán pak přepíše ta session, která radu svolala. Ke každé výtce napíše, jestli ji vzala, nebo ne a proč, a zkontroluje po sobě, že žádnou vážnou potichu nezahodila. Poslední slovo mám já. Co jde proti něčemu, co už jsem rozhodl, to se do plánu nesmí propašovat, to dostanu zvlášť.',
        'U návrhu [tabule](/projects/tabule) přišly takové body čtyři. Rada se třeba bála, že ze seznamu věcí ke kontrole bude druhý inbox, který nikdo nevyprázdní. Seznam jsem nechal, jen v něm položky po pár dnech samy vyprší.',
        'Na stejném návrhu našla pravidlo, které by úkol uzavřelo hned, jak je v Jiře hotovo. Kdyby se zákazník potom ještě ozval, zpráva by zapadla. U dalšího plánu vytáhla test, který by po změně zůstal zelený, i když by už netestoval vůbec nic.',
        'Za tři porady nad tabulí se sešlo čtrnáct verdiktů. Čtrnáctkrát „mám výhrady“. Ani jednou „v pohodě“ a ani jednou „tohle nedělej“. Diplomati.',
        'Jenže rada vidí jen plán. Hotový kód čte na konci ještě jeden Claude, který u ničeho z toho nebyl, a ten toho v praxi najde víc. Třeba pojistku, co měla v Jiře hlídat pár přechodů a zablokovala by i „Zrušit“.',
      ],
      en: [
        'There’s not much point in asking Claude whether its plan is any good. It wrote the thing. So bigger plans go in front of a council: a few other Claudes who weren’t there for the writing, each with one thing to look after.',
        { facts: [
          ['@architect', 'Where things live and what hangs on what'],
          ['@yagni', 'What nobody asked for'],
          ['@testing', 'What can break without anyone noticing'],
          ['@clean-code', 'Names, size, duplicates'],
          ['@optimization', 'What will be slow, and what’s being sped up for no reason'],
          ['@house-rules', 'What this repo has already agreed on'],
        ] },
        'The idea and the name come from Felix Kjellberg. Yes, PewDiePie. His Council is a bunch of models running at his place. Each one answers, then they vote on the best answer. [In his video](https://www.youtube.com/watch?v=qw4fDU18RcU) he tells the story of how they started teaming up against him. Mine doesn’t pick answers, it takes plans apart. Props to him.',
        'A project can bring its own specialists, and I can add a temporary one for a single plan. They don’t all get called every time. It depends on what the plan touches, and everybody who’s left out comes with a written reason. I don’t need six opinions on one line of config.',
        'The defence goes first. Each of them has to write down what’s good about the plan, and mean it, before they’re allowed to attack. Otherwise the one whose job is cutting things would cut on principle.',
        'Then every objection needs evidence, ideally a file and a line. If it’s only a hunch, it has to say so. They can read anything and change nothing. One might look like this (made up):',
        { facts: [
          ['Who', '@testing'],
          ['Objection', 'The import crashes on an empty line and no test catches it'],
          ['Evidence', '`ImportService.java:42`'],
          ['Severity', 'Major'],
          ['Fix', 'A test with an empty line in the middle of the file'],
          ['Confidence', 'High'],
        ] },
        'It gets fun when two of them want opposite things. Each one is handed the other’s objection word for word and gets one paragraph to fight back or fold. Also made up:',
        { talk: [
          ['@architect', 'There will be more exports. Put an interface in front so the next one just plugs in.'],
          ['@yagni', 'There is one export and nobody has ordered a second. An interface for one class is just an extra file.'],
          ['@architect', 'Fine. As long as the export doesn’t talk to the database directly.'],
        ] },
        'One round by default, that’s it. They’d be at it all night. There’s only more if the main session calls for it.',
        'Nobody leaves when the meeting is over. I can type `@yagni what if a second customer shows up?` and I get the same one that read the plan, so there’s nothing to explain again. Or I set two of them on each other: `@architect vs @yagni on that interface`.',
        'The session that called the council then rewrites the plan. It notes which objections it took, which it didn’t and why, and checks itself for any serious one it may have quietly dropped. The last word is mine. Anything that goes against a decision I’ve already made can’t be slipped into the plan, I get it separately.',
        'The design of the [board](/projects/tabule) came back with four of those. One worry was that the list of things to check would turn into a second inbox that nobody ever empties. I kept the list. Items on it now expire after a few days.',
        'In the same design they found a rule that would have closed a task the moment Jira said done. If the customer wrote back after that, nobody would have seen it. In a later plan they spotted a test that would have stayed green after the change while testing absolutely nothing.',
        'Three meetings about the board add up to fourteen verdicts. Fourteen times “concerns”. Not one “looks good”, not one “don’t do this”. Diplomats.',
        'But a council only ever sees the plan. The finished code gets read by one more Claude that wasn’t there for any of it, and in practice that one finds more. Like a guard that was meant to watch a few transitions in Jira and would have blocked “Cancel” as well.',
      ],
    },
  },
  {
    slug: 'the-pop',
    about: 'jarvis',
    date: '2026-12-24',
    title: { cs: 'Lupnutí, které v nahrávce nebylo', en: 'The pop that wasn’t in the recording' },
    lead: {
      cs: 'Jarvis skoro po každé větě lupnul. Hlasový model byl v tom nevinně.',
      en: 'Jarvis popped after nearly every sentence. The voice model was innocent.',
    },
    body: {
      cs: [
        'Mám doma Jarvise. Teda hlas, co mi říká, co Claude zrovna dodělal, a oslovuje mě „sir“. Jede přes Kokoro, malý model přímo u mě na Macu, protože za to nechci platit. Jenže skoro po každé větě to na konci luplo, a to pak kouzlo osobního komorníka trochu vyprchá.',
        'První podezřelý byla nahrávka. Waveform úplně čistý. Ticho na začátku, ticho na konci, nikde nic. Super, takže to lupe a nemá co.',
        'Tak přišel slepý test, jen místo vína reproduktory. Stejná věta čtyřikrát, pokaždé přehraná jinak:',
        { steps: ['jako vždycky: dohrát a hned zavřít výstup', 'před zavřením ještě 0,4 s ticha', 'převzorkovaná z 24 na 48 kHz', 'systémovým přehrávačem ze souboru'] },
        'První kolo bylo k ničemu, protože do vlastních vzorků kecal. Ve druhém držel pusu a lupla jednička. Jenom ona.',
        'Takže lupalo zavírání výstupu. Program dořekl poslední slovo, práskl dveřmi a reproduktory to daly najevo. Fix je, že teď chvilku počká. Pokud ho teda někdo neutnul uprostřed věty, to pak práskat může:',
        { code: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(int(rate * 0.4), dtype=np.float32))\n    stream.stop() if drain else stream.abort()\n    stream.close()', narrow: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(\n            int(rate * 0.4),\n            dtype=np.float32,\n        ))\n    stream.stop() if drain else stream.abort()\n    stream.close()' },
        'Trojka přitom zavírala stejně rychle a byla v pohodě. Reproduktory jedou na 48 kHz a model dává 24, takže v tom ten převod asi nějak je. Jak přesně, nevím. Přestalo to lupat, case closed.',
        'Na začátku věty je to samé v bledě modrém. Bluetooth sluchátka nejsou ranní ptáčata a první slovo zaspí. Dostanou 0,35 s ticha, ať se proberou.',
        'O týden dřív zmlkl úplně. Vypnul jsem sluchátka, Mac přepnul na reproduktory, log tvrdil, že se mluví, a v pokoji ticho. PortAudio si totiž zařízení přečte jednou při startu a pak dál věrně kecá do vypnutých sluchátek. Celý fix:',
        { code: 'sd._terminate()\nsd._initialize()' },
        'Jo, ta podtržítka znamenají „nesahat“. Sahám. Trvá to asi 5 ms, takže se to prostě udělá před každou větou a nikdo nemusí řešit, jestli se něco změnilo.',
        'Bonus: během toho hledání mi oznámil zelené testy dvakrát za sebou, pokaždé jiným hlasem. Divný. Klient už čekal novou odpověď s číslem hlášky, démon běžel starý a žádné číslo neposlal. Klient spadl, fallback si řekl, že to asi nikdo neslyšel, a zopakoval to systémovým hlasem. Takže nové pravidlo: jakmile démon větu vezme, klient už padat nesmí.',
      ],
      en: [
        'I have a Jarvis. It’s a voice that tells me what Claude has just finished and calls me “sir”. It runs on Kokoro, a small speech model, locally on my Mac, because I’m not paying a subscription for a butler. And nearly everything it said ended with a pop, which kind of ruins the Iron Man thing.',
        'The recording was the first suspect. Its waveform was squeaky clean. Silence at both ends, nothing weird near the last word. Cool, so it pops for no reason.',
        'So we did a blind tasting, but for speakers. One sentence, four ways of playing it:',
        { steps: ['the usual: play it, close the output right away', 'the same, with 0.4 s of silence before closing', 'resampled from 24 to 48 kHz', 'from a file, with the system player'] },
        'Round one was useless because Jarvis kept talking over his own samples. Round two, he shut up, and it was number one. Only number one.',
        'The pop was the output closing. The program said its last word and slammed the door, and the speakers let me know. Now it hangs around for a moment first, unless somebody cut it off mid-sentence, in which case slam away:',
        { code: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(int(rate * 0.4), dtype=np.float32))\n    stream.stop() if drain else stream.abort()\n    stream.close()', narrow: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(\n            int(rate * 0.4),\n            dtype=np.float32,\n        ))\n    stream.stop() if drain else stream.abort()\n    stream.close()' },
        'Number three slammed the door just as hard and was fine. No idea why, honestly. The speakers run at 48 kHz and the model gives them 24, so it’s probably something in the conversion. It stopped popping, case closed.',
        'The start of a sentence has its own version of this. Bluetooth headphones are not morning people and sleep through the first word. They get 0.35 s of silence to pull themselves together.',
        'The week before, he’d gone completely silent. I’d switched my headphones off, macOS moved to the speakers, the log swore everything had been spoken, and the room was dead quiet. PortAudio reads the list of devices once, at startup, so it was loyally talking into headphones that were off. The whole fix:',
        { code: 'sd._terminate()\nsd._initialize()' },
        'Yes, the underscores mean “don’t touch”. I’m touching. It costs about 5 ms, so it just happens before every sentence and nobody has to work out whether anything changed.',
        'Bonus round. While we were hunting the pop, Jarvis told me the tests were green twice in a row, in two different voices. Weird. The new client expected an id in the reply, the old daemon was still running and didn’t send one. The client crashed, the fallback figured nobody had heard it and said it again in the system voice. New rule: once the daemon has taken a sentence, the client isn’t allowed to die.',
      ],
    },
  },
  {
    slug: 'four-minutes',
    about: 'tabule',
    date: '2026-12-24',
    title: { cs: 'Čtyři minuty startování Pythonu', en: 'Four minutes of starting Python' },
    lead: {
      cs: 'Testy tabule trvaly 241 sekund. Teď trvají osm a je jich pořád 731.',
      en: 'The board’s tests took 241 seconds. Now it’s eight, and there are still 731 of them.',
    },
    body: {
      cs: [
        'Pustil jsem skript, co měl tabuli přestěhovat do vlastního repa, a zasekl se na kroku nula. „Testy jádra“ a nic. Tak to hlásím Claudovi. Nezaseklo se to prý vůbec, testy běží skoro tři minuty vždycky, jen skript schovává výstup. Aha.',
        'Tabule je přehled toho, na čem dělají moje Claude sessions. Python a SQLite, žádná raketa. Večer už byla na čtyřech minutách a já do chatu napsal tohle:',
        { code: 'realne vedlejsi appka ma 350 testu a trva to 6s xdddd', narrow: 'realne vedlejsi appka ma 350 testu\na trva to 6s xdddd' },
        'Claude uznal, že je to ostuda. Mohl za to jeden helper, přes který šla většina testů. Pouštěl příkaz `board` stejně jako já v terminálu:',
        { code: 'def run_board(*argv, env):\n    return subprocess.run(\n        [sys.executable, BOARD, *argv],\n        env=env, capture_output=True, text=True,\n    )' },
        'Pokaždé nový Python, znovu importy, znovu databáze. Odhadem 150 až 300 ms, několikrát za test, testů 731. Většinu času se teda netestovalo nic, jen se startoval Python.',
        'Klasika je pustit to paralelně. Pomohlo to, ale pomalé testy jsou pořád pomalé, jen jich čeká víc najednou. Jako přidat pokladny místo toho, aby se neplatilo v drobných. Takže se příkaz přestěhoval dovnitř. Test zavolá rovnou `main` a zpátky dostane totéž, co by dostal od procesu (zkráceno):',
        { code: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with redirect_stdout(out), redirect_stderr(err):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(argv, code, out.getvalue(), err.getvalue())', narrow: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with (\n            redirect_stdout(out),\n            redirect_stderr(err),\n        ):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(\n        argv, code,\n        out.getvalue(), err.getvalue(),\n    )' },
        'Zadarmo to není, to jsou ty tři funkce s podtržítkem. Nový proces začíná s prázdnou hlavou a ty to bereš jako samozřejmost, dokud o to nepřijdeš. Pak musíš vědět, co všechno si který modul schoval do globálních proměnných, před příkazem to vysypat a po něm vrátit. I falešný stdin musí lhát, že není terminál. Testy, které opravdový proces potřebují, ho mají dál.',
        'Cestou vypadly ještě dvě perly. Testovací HTTP server se koukal, jestli už má skončit, jednou za půl sekundy, takže každé vypnutí stálo klidně půl sekundy života. A jeden test stál 10 sekund před zamčenou databází, jen aby si ověřil, že je zamčená. Teď mu to dojde za 100 ms.',
        'Z 241 sekund je 28, paralelně 8. Druhá sada, co testuje tabuli s mým pracovním nastavením, skončila na 34, protože doopravdy volá git. V jednom testu až 73krát. Sedmdesát tři xd',
      ],
      en: [
        'I ran a script that was supposed to move the board into its own repo and it froze on step zero. “Core tests”, then nothing. I reported it to Claude like a responsible adult. It wasn’t frozen. The tests just always took almost three minutes and the script was hiding the output. Oh.',
        'The board shows me what all my Claude sessions are up to. Python and SQLite, not exactly rocket science. By the evening its tests were at 241 seconds and I had this to say (“meanwhile the other app has 350 tests and takes 6s”):',
        { code: 'realne vedlejsi appka ma 350 testu a trva to 6s xdddd', narrow: 'realne vedlejsi appka ma 350 testu\na trva to 6s xdddd' },
        'Claude agreed it was embarrassing. The culprit was one helper that most of the tests went through. It ran the `board` command the way I would in a terminal:',
        { code: 'def run_board(*argv, env):\n    return subprocess.run(\n        [sys.executable, BOARD, *argv],\n        env=env, capture_output=True, text=True,\n    )' },
        'Fresh interpreter, all the imports, open the database. Claude’s estimate was 150 to 300 ms a pop, several times per test, times 731 tests. We weren’t so much testing the board as testing whether Python still starts. It does.',
        'The lazy move is to run it all in parallel, so that came first. It helped, in the sense that more tests got to wait at the same time. The real fix was to stop leaving the process. The test calls `main` directly and gets back the same kind of object as before (shortened):',
        { code: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with redirect_stdout(out), redirect_stderr(err):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(argv, code, out.getvalue(), err.getvalue())', narrow: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with (\n            redirect_stdout(out),\n            redirect_stderr(err),\n        ):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(\n        argv, code,\n        out.getvalue(), err.getvalue(),\n    )' },
        '`_snapshot`, `_fresh` and `_restore` are the bill. A new process starts with zero memories and you never appreciate that until it’s gone. Now it’s on you to know what every module has stashed in its globals, dump it before the command and put it back after. Even the fake stdin has to lie about not being a terminal. The tests that need a real process still get one.',
        'Two more gems turned up along the way. The test HTTP server only checked twice a second whether it was supposed to stop, so every shutdown could cost you half a second of your life. And one test stood in front of a locked database for 10 seconds to confirm that it was, in fact, locked. It now gets the hint in 100 ms.',
        'So 241 seconds became 28, or 8 in parallel. A second suite, which tests the board with my work setup, is stuck at 34 because it calls real git. Up to 73 times in one test. Seventy-three.',
      ],
    },
  },
  {
    slug: 'not-found',
    about: 'avitus',
    date: '2026-12-24',
    title: { cs: 'Nula výsledků není odpověď', en: 'Zero results is not an answer' },
    lead: {
      cs: 'V matrikách se často nic nenajde. Avitus si proto pamatuje i to, kde se nic nenašlo a jak pečlivě se tam hledalo.',
      en: 'Old parish registers often give you nothing. Avitus remembers where that happened, and how hard anyone looked.',
    },
    body: {
      cs: [
        'Prázdný seznam je v kódu ta nudná větev. Nic se nenašlo, whatever, jede se dál. Jenže když v matrice hledáš křest z roku 1855 a nenajdeš ho, právě jsi prohlásil, že tam není. A klidně kecáš.',
        'Avitus je můj nástroj na rodokmeny. Vychází ze skillu Jindřicha Šaršona a v jeho návodu je na to krásný příklad ze života: příjmení v rejstříku oddaných prý není. Bylo tam třikrát. A stane se to snadno, stačí číst celou dvoustranu naráz a sloupec jmen ti proklouzne.',
        'Takže Avitus si píše i fail. Která kniha, které roky, koho jsme hledali a hlavně jak poctivě: s doklady, jen podle rejstříku, nebo jsme tam jen tak nakoukli. Než Claude knihu otevře znovu, zeptá se, jestli už tam někdo nebyl:',
        { code: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n  with_evidence, příjmení Novák, birth', narrow: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n    with_evidence, příjmení Novák, birth' },
        'Příklad je vymyšlený podle testů. Ptáš se na Novákovou a najde to i Nováka, protože čeština. A když u starého hledání chybí třeba roky, ukáže se stejně. Radši přiznaná díra než falešný klid.',
        'Weby archivů umí to samé, jen v HTTP. Porta fontium má pro každou faru stránku. Prázdná stránka znamená, že tam knihy nejsou. 404 znamená, že portál faru nezná. Nebo že někdo předělal adresy. Kdo ví. Knih je pokaždé nula, ale test je odmítá házet do jednoho pytle (zkráceno):',
        { code: '# a 404 may also mean a moved address, so it never passes\n# for a finished negative search\n(404, "Portál faru „Horní Vzorov“ nezná, nebo změnil adresu…", False),\n(EMPTY, "Fara „Horní Vzorov“ nemá na portálu žádné knihy", True),', narrow: '# a 404 may also mean a moved address,\n# so it never passes\n# for a finished negative search\n(\n    404,\n    "Portál faru „Horní Vzorov“ nezná,"\n    " nebo změnil adresu…",\n    False,\n),\n(\n    EMPTY,\n    "Fara „Horní Vzorov“ nemá na portálu"\n    " žádné knihy",\n    True,\n),' },
        'Poslední hodnota říká, jestli je hotovo. `True` si zapíšeš a už se tam nevracíš. `False` znamená, že víme přesně to co předtím, tedy nic.',
        'Chtěl jsem to hlavně proto, aby další hledání bylo cheap. Čím víc je prohledaného, tím víc se dá spojit bez otevírání knih. Vyplňovat to ručně by byl opruz. Claude si zatím nestěžoval.',
        'Kód je [na GitHubu](https://github.com/anarchangeldev/avitus), zadarmo pro nekomerční použití.',
      ],
      en: [
        'In code, an empty list is the boring branch. Nothing found, whatever, carry on. But say you’re looking for a baptism in 1855 and it’s not in the register. You’ve just claimed it isn’t there. You could be talking complete nonsense.',
        'Avitus, my family tree tool, grew out of a Claude skill by Jindřich Šaršon, and his guide has a lovely real-life example. The surname is not in the index of marriages, said the notes. It was there three times. It’s an easy one to make, too. Read the whole double page at once and the column of names slips right past you.',
        'So Avitus writes down its Ls as well. Which book, which years, who we were after, and how honest the effort was, because “with evidence”, “only checked the index” and “had a quick peek” are three very different kinds of no. Before Claude opens a book again, it asks whether anybody has been there:',
        { code: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n  with_evidence, příjmení Novák, birth', narrow: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n    with_evidence, příjmení Novák, birth' },
        'Made-up case, based on the tests, and yes, the tool speaks Czech. It says search 12 is still running and covers births under Novák, 1850 to 1860, images 15 to 19. I asked about Nováková and it still matched, because Czech surnames change with gender and the tool has to deal with that so I don’t. If an old search never said which years it covered, it shows up anyway. I’d rather see the hole.',
        'Archive websites do the same thing over HTTP. Porta fontium, a Czech and Bavarian portal, has a page for each parish. Empty page: no books. 404: the portal has never heard of the parish. Or somebody moved all the addresses. Who knows. It’s zero books either way, but the test (shortened) won’t have them lumped together:',
        { code: '# a 404 may also mean a moved address, so it never passes\n# for a finished negative search\n(404, "Portál faru „Horní Vzorov“ nezná, nebo změnil adresu…", False),\n(EMPTY, "Fara „Horní Vzorov“ nemá na portálu žádné knihy", True),', narrow: '# a 404 may also mean a moved address,\n# so it never passes\n# for a finished negative search\n(\n    404,\n    "Portál faru „Horní Vzorov“ nezná,"\n    " nebo změnil adresu…",\n    False,\n),\n(\n    EMPTY,\n    "Fara „Horní Vzorov“ nemá na portálu"\n    " žádné knihy",\n    True,\n),' },
        'The last value says whether we’re done. `True` means write it down and never come back. `False` means we know exactly as much as before, which is nothing.',
        'Mostly I wanted the next search to be cheap. The more we’ve covered, the more we can connect without opening a single book. Filling this in by hand would be miserable. Claude hasn’t complained so far.',
        'The code is [on GitHub](https://github.com/anarchangeldev/avitus), free for noncommercial use.',
      ],
    },
  },
  {
    slug: 'eight-ways',
    about: 'style',
    date: '2026-12-24',
    title: { cs: 'Osm způsobů, jak vydat balík', en: 'Eight ways to hand over a parcel' },
    lead: {
      cs: 'Proč v Javě radši napíšu dva recordy než boolean a důvod, který je někdy null.',
      en: 'Why I’d rather write two Java records than a boolean and a reason that is sometimes null.',
    },
    body: {
      cs: [
        'Vymyšlený výdejní box. Naťukáš kód a dvířka se otevřou, nebo ne. Výsledek se skoro napíše sám, což je první varování:',
        { code: 'record Handover(boolean ok, Parcel parcel, String reason) {}', narrow: 'record Handover(\n    boolean ok,\n    Parcel parcel,\n    String reason\n) {}' },
        'Když je `ok`, je v tom balík a důvod je `null`. Když není, je to naopak. Napsané to není nikde, to se prostě ví. Dokud se to neví.',
        'Tenhle record jde vyplnit osmi způsoby a smysl mají dva. Zbytek je úspěch bez balíku, neúspěch, co se nechce bavit o důvodech, a podobný bizár. V srpnu jsem to Claudovi u něčeho jiného napsal takhle: „if it shouldnt ever happen it shouldnt be possible in the first place right?“ Apostrofy nula, ale stojím si za tím. Dneska je to jedna ze čtyř myšlenek, na kterých je postavený [průvodce mým stylem](/style).',
        'V Javě na to jsou sealed typy:',
        { code: 'sealed interface Handover {\n    record Done(Parcel parcel) implements Handover {}\n    record WrongCode(int triesLeft) implements Handover {}\n}', narrow: 'sealed interface Handover {\n    record Done(Parcel parcel)\n        implements Handover {}\n\n    record WrongCode(int triesLeft)\n        implements Handover {}\n}' },
        'Balík má jen úspěch. Špatný kód nese počet zbývajících pokusů a hezkou větu z toho ať si udělá ten, kdo to vypisuje:',
        { code: 'return switch (handover) {\n    case Done(Parcel parcel) -> "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) -> "Wrong code, " + triesLeft + " tries left.";\n};', narrow: 'return switch (handover) {\n    case Done(Parcel parcel) ->\n        "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) ->\n        "Wrong code, " + triesLeft\n            + " tries left.";\n};' },
        'Neprůstřelné to není. `new Done(null)` ti Java klidně sežere, ale to už je sabotáž.',
        'Nejlepší je to až s třetím výsledkem. Na balík ses vykašlal, tak ho odvezli zpátky. Přibude record `Expired` a překladač se ozve sám:',
        { code: 'Lockers.java:13: error: the switch expression does not cover all possible input values', narrow: 'Lockers.java:13: error:\n    the switch expression does not cover\n    all possible input values' },
        'S booleanem by to v pohodě prošlo a člověk by před boxem do nekonečna ťukal správný kód. Funguje to ale jen do chvíle, než někdo do toho switche dá `default`. Tím si ten alarm vypneš sám.',
        'A proč ne výjimka? Protože překlep v kódu není výjimečný stav, to je úterý. Exception driven programming fakt ne. Výjimku chci tam, kde se nedá pokračovat: rozbitá konfigurace nebo id, které mělo existovat a neexistuje. A když hledání prostě nic nenajde, stačí `Optional`.',
        'Je to pár řádků místo jednoho. Radši ať na mě řve překladač než člověk u boxu.',
      ],
      en: [
        'Picture a parcel locker (made up, please don’t look for it). You type in a code and a door opens, or it doesn’t. The result type practically writes itself, which should be the first warning:',
        { code: 'record Handover(boolean ok, Parcel parcel, String reason) {}', narrow: 'record Handover(\n    boolean ok,\n    Parcel parcel,\n    String reason\n) {}' },
        'If `ok` is true there’s a parcel and no reason. If it’s false, the other way round. It doesn’t say so anywhere. You’re just supposed to know, and one day somebody doesn’t.',
        'Do the maths, though. Three things, two states each, eight combinations, and two of them make sense. The other six are cursed: a success with no parcel, a failure that doesn’t want to talk about it. Back in August I typed this to Claude about something else: “if it shouldnt ever happen it shouldnt be possible in the first place right?” Zero apostrophes, but I stand by it. It’s now one of the four ideas behind [the guide to my Java](/style).',
        'Here’s the locker with a sealed type:',
        { code: 'sealed interface Handover {\n    record Done(Parcel parcel) implements Handover {}\n    record WrongCode(int triesLeft) implements Handover {}\n}', narrow: 'sealed interface Handover {\n    record Done(Parcel parcel)\n        implements Handover {}\n\n    record WrongCode(int triesLeft)\n        implements Handover {}\n}' },
        'Only a success has a parcel. A wrong code carries a number, and turning that into a nice sentence is somebody else’s problem:',
        { code: 'return switch (handover) {\n    case Done(Parcel parcel) -> "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) -> "Wrong code, " + triesLeft + " tries left.";\n};', narrow: 'return switch (handover) {\n    case Done(Parcel parcel) ->\n        "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) ->\n        "Wrong code, " + triesLeft\n            + " tries left.";\n};' },
        'You can still write `new Done(null)`. Java will let you, but at that point it’s sabotage.',
        'The good part comes later. You ignored the texts, so your parcel got sent back. Add an `Expired` record, touch nothing else and compile:',
        { code: 'Lockers.java:13: error: the switch expression does not cover all possible input values', narrow: 'Lockers.java:13: error:\n    the switch expression does not cover\n    all possible input values' },
        'The boolean version would have compiled just fine and left some poor guy typing the correct code forever. One catch: put a `default` in that switch and you’ve turned off your own alarm.',
        'Why not an exception? Because a mistyped code isn’t exceptional, it’s Tuesday. No exception driven programming, please. I keep those for when there’s no way to continue, like broken configuration or an id that should exist and doesn’t. And a search that finds nothing can just return an `Optional`.',
        'It’s a few lines where there used to be one. I’d rather get yelled at by the compiler than by the guy at the locker.',
      ],
    },
  },
];
