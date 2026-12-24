import type { Slug, Text } from './site';
import type { Locale } from '@/lib/locales';

/** Who decides, from the widest layer to the narrowest. */
export interface Layer { who: string; when: string; what: string }

/** A paragraph (with `code` and [links](/somewhere) inside), a block of code, or the picture of who decides what. */
export type Block = string | { code: string } | { layers: Layer[] };

export interface ArticleHead {
  slug: string;
  /** The project it is about: gives the page its colour, picture and the link at the end. */
  about: Slug | 'style' | 'workflow';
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
    slug: 'never-commit',
    about: 'workflow',
    date: '2026-12-24',
    title: { cs: 'Nikdy necommituj, broski', en: 'Never commit, broski' },
    lead: {
      cs: 'Jak pracuju s víc Claudy najednou: co smí, co ne a proč jim nevěřím slovo hotovo.',
      en: 'How I work with a bunch of Claudes at once: what they can do, what they can’t, and why I don’t trust the word “done”.',
    },
    body: {
      cs: [
        'Claude si o mně vede paměť a jedno pravidlo v ní je doslovná citace:',
        { code: 'never commit broski, like NEVER EVER unless i specifically say so' },
        'Co půjde do gitu, rozhoduju já. A stejně je postavený celý zbytek: dokud to jde vzít zpátky, má Claude volnou ruku. Jakmile ne, čeká na mě.',
        'Obvykle jich běží víc vedle sebe. Jedna session je orchestrátor. Zakládá ostatní, píše jim zadání a hlídá, co je na čem. Sama na úkolech dělat nesmí, i kdyby to byla drobnost. Ostatní mají každá svoji práci, a když by si lezly do souborů, tak i vlastní worktree. Zadání vypadá zhruba takhle, tohle je vymyšlené:',
        { code: 'Úkol     export do CSV padá na prázdném datu\nKde      ExportService a jeho testy\nHotovo   test, který to chytí, a zelená celá sada\nNesmíš   commit, push, zápis na produkci' },
        'Zní to jako byrokracie, ale nová session neví vůbec nic. Co v zadání není, to si domyslí. A ještě jedna věc platí pro všechny: zpráva od jiné session je informace, ne můj souhlas. Jinak by si nasazení odkývali mezi sebou.',
        'Kolik jich pustím, záleží na tom, jak moc u toho chci být. Když chci vidět každý krok, tak nejvýš dvě. Normálně tři nebo čtyři hlavní a vedle nich drobnosti. Nebo to řídí orchestrátor a ke mně jdou jen rozhodnutí.',
        'Kdo co rozhoduje, jde docela jednoduše seřadit. Co se dá napsat jako pravidlo, to nemá dělat model. Ten je drahý, pomalý a jednou za čas to udělá jinak. Je to práce pro if.',
        { layers: [
          { who: 'Kód', when: 'Jde to napsat jako pravidlo', what: 'štítky, stavy, připomínky, kdo má zrovna VPN' },
          { who: 'Claude', when: 'Chce to úsudek', what: 'analýza, plán, kód, review' },
          { who: 'Já', when: 'Nejde to vzít zpátky', what: 'commit a push, zprávy zákazníkům, produkce' },
        ] },
        'Tu horní vrstvu dělá hlavně [tabule](/projects/tabule), můj nástroj, na který sessions píšou, na čem jsou a na co čekají.',
        'Druhá věc, na které to stojí: nic důležitého nesmí zůstat jen v chatu. Když session dojde kontext, starší část se smrskne do shrnutí a detaily jsou fuč. Takže každá informace má svoje místo:',
        { code: 'jak se to chová         kód\npast, co potká každého  CLAUDE.md\njak funguje jedna část  docs/\nco je z plánu hotové    deník plánu\nkde jsem skončil        tabule\nmoje zvyky              paměť' },
        'Když si dvě místa odporují, pravdu má kód. A díky tomu jde orchestrátor kdykoli vyhodit a pustit nový. Načte si stav a jede dál. Co nikdo nezapsal, to je pryč.',
        'Větší plán jde nejdřív před radu. Pár Claudů, každý kouká na něco jiného: architektura, testy, jeden jen vyhazuje zbytečnosti. Každý musí nejdřív říct, co je na plánu dobré, a k výtkám dodat důkaz z kódu. Pak se píše, test první, a ke každému hotovému kroku se zapíše, jak dopadly testy. Na konci to celé projde čerstvý Claude, který u ničeho z toho nebyl. A ten toho v praxi najde víc než rada. I na tenhle systém jsem si jednou pozval AI reviewera.',
        'Stejně to není neprůstřelné. Orchestrátor mi jednou oznámil, že je všechno hotové. Byla to půlka plánu. Od „hotovo“ proto chci výstup testů a stav gitu, ne pocit. Jenže ten výstup pořád čte model, takže tohle je nejslabší místo celé věci.',
        'No a pak jsou opravy. Když Claude něco zvorá, nemá smysl se s ním hádat, zítra o tom nebude vědět. Musí z toho být pravidlo. Jednou opsal číslo ze staré analýzy a ve skutečnosti bylo skoro třikrát menší. Od té doby má v paměti „vše si ověřuj“ i s tím, proč to tam je. Z postupu, který se opakuje, je skill. A co se fakt nesmí stát, to hlídá hook: když chce session sama přepsat štítek v Jiře, nepustí ji a napíše jí, co má zavolat místo toho.',
        'Kapitola sama pro sebe je, jak má vypadat kód. To stojí asi na tisícovce mých commitů a je z toho [průvodce mým stylem](/style).',
        'Pravidla taky umírají. Měl jsem hook, co zarovnával tabulky v Markdownu, protože ho čtu bez preview. Jenže zarovnával i soubory, které čte jen Claude, a tam se za každou mezeru platí v kontextu. Dneska je vypnutý.',
      ],
      en: [
        'Claude keeps a memory about me, and one of the rules in there is a direct quote:',
        { code: 'never commit broski, like NEVER EVER unless i specifically say so' },
        'What goes into git is my call. The rest is built the same way: as long as it can be undone, Claude has a free hand. Once it can’t, it waits for me.',
        'There’s usually a few of them running side by side. One session is the orchestrator. It starts the others, writes their briefs and keeps track of who’s on what. It isn’t allowed to do any of the actual tasks, not even a tiny one. The others get one job each, plus their own worktree if they’d be stepping on each other’s files. A brief looks something like this (made up):',
        { code: 'Task      CSV export crashes on an empty date\nWhere     ExportService and its tests\nDone      a test that catches it, whole suite green\nHands off commit, push, writing to production' },
        'It looks like paperwork, but a new session knows nothing. Whatever the brief leaves out, it makes up. And one thing goes for all of them: a message from another session is information, it’s not me saying yes. Otherwise they’d just approve each other’s deployments.',
        'How many I run depends on how close I want to be. If I want to see every step, two at most. On a normal day it’s three or four main ones and some small stuff on the side. Or the orchestrator runs the show and only the decisions come to me.',
        'Who decides what is easy enough to sort out. If you can write it down as a rule, a model shouldn’t be doing it. It’s expensive, it’s slow and every now and then it’ll do it differently. That’s a job for an if.',
        { layers: [
          { who: 'Code', when: 'You can write it as a rule', what: 'labels, states, reminders, who has the VPN right now' },
          { who: 'Claude', when: 'It takes judgement', what: 'analysis, plans, code, reviews' },
          { who: 'Me', when: 'There’s no undo', what: 'commit and push, messages to customers, production' },
        ] },
        'Most of that top layer is the [board](/projects/tabule), a tool of mine where sessions write down what they’re on and what they’re waiting for.',
        'The other thing holding this together: nothing important gets to live only in a chat. When a session runs out of context, the older part gets squashed into a summary and the details are gone. So everything has a place:',
        { code: 'how it behaves        the code\na trap for everybody  CLAUDE.md\nhow one part works    docs/\nhow far the plan is   the plan’s log\nwhere I left off      the board\nmy habits             memory' },
        'If two of them disagree, the code is right. It also means I can fire the orchestrator any time and start a new one. It reads up on the state and carries on. Anything nobody wrote down is gone.',
        'Bigger plans go in front of a council first. A few Claudes, each looking at something else: architecture, tests, and one whose whole job is throwing things out. Each has to start with what’s good about the plan and back up every complaint with evidence from the code. Then it gets built, tests first, and every finished step is logged with how the tests went. At the end a fresh Claude that wasn’t there for any of it goes through the whole thing. In practice that one finds more than the council does. I’ve had an AI reviewer look at this whole setup once, too.',
        'It’s still not bulletproof. The orchestrator once told me everything was finished. It was half of the plan. So with “done” I want test output and the state of git, not a feeling. Except it’s still a model reading that output, which makes this the weakest spot of the whole thing.',
        'Then there are corrections. When Claude messes up there’s no point arguing, it won’t remember tomorrow. It has to become a rule. Once it copied a number out of an old analysis and the real one was almost three times smaller. Now its memory says “verify everything”, along with the reason. A procedure that keeps coming back becomes a skill. And if something really must not happen, a hook watches for it: a session that tries to change a label in Jira by itself gets stopped and told what to call instead.',
        'What the code should look like is a chapter of its own. It’s based on about a thousand of my commits and it turned into [the guide to my Java](/style).',
        'Rules die as well. I had a hook that lined up Markdown tables, because I read them without a preview. It also lined up the files that only Claude reads, where every space costs context. It’s switched off now.',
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
        { code: '1  jako vždycky: dohrát a hned zavřít výstup\n2  před zavřením ještě 0,4 s ticha\n3  převzorkovaná z 24 na 48 kHz\n4  systémovým přehrávačem ze souboru' },
        'První kolo bylo k ničemu, protože do vlastních vzorků kecal. Ve druhém držel pusu a lupla jednička. Jenom ona.',
        'Takže lupalo zavírání výstupu. Program dořekl poslední slovo, práskl dveřmi a reproduktory to daly najevo. Fix je, že teď chvilku počká. Pokud ho teda někdo neutnul uprostřed věty, to pak práskat může:',
        { code: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(int(rate * 0.4), dtype=np.float32))\n    stream.stop() if drain else stream.abort()\n    stream.close()' },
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
        { code: '1  the usual: play it, close the output right away\n2  the same, with 0.4 s of silence before closing\n3  resampled from 24 to 48 kHz\n4  from a file, with the system player' },
        'Round one was useless because Jarvis kept talking over his own samples. Round two, he shut up, and it was number one. Only number one.',
        'The pop was the output closing. The program said its last word and slammed the door, and the speakers let me know. Now it hangs around for a moment first, unless somebody cut it off mid-sentence, in which case slam away:',
        { code: 'def close(drain):\n    if drain:\n        stream.write(np.zeros(int(rate * 0.4), dtype=np.float32))\n    stream.stop() if drain else stream.abort()\n    stream.close()' },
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
        { code: 'realne vedlejsi appka ma 350 testu a trva to 6s xdddd' },
        'Claude uznal, že je to ostuda. Mohl za to jeden helper, přes který šla většina testů. Pouštěl příkaz `board` stejně jako já v terminálu:',
        { code: 'def run_board(*argv, env):\n    return subprocess.run(\n        [sys.executable, BOARD, *argv],\n        env=env, capture_output=True, text=True,\n    )' },
        'Pokaždé nový Python, znovu importy, znovu databáze. Odhadem 150 až 300 ms, několikrát za test, testů 731. Většinu času se teda netestovalo nic, jen se startoval Python.',
        'Klasika je pustit to paralelně. Pomohlo to, ale pomalé testy jsou pořád pomalé, jen jich čeká víc najednou. Jako přidat pokladny místo toho, aby se neplatilo v drobných. Takže se příkaz přestěhoval dovnitř. Test zavolá rovnou `main` a zpátky dostane totéž, co by dostal od procesu (zkráceno):',
        { code: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with redirect_stdout(out), redirect_stderr(err):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(argv, code, out.getvalue(), err.getvalue())' },
        'Zadarmo to není, to jsou ty tři funkce s podtržítkem. Nový proces začíná s prázdnou hlavou a ty to bereš jako samozřejmost, dokud o to nepřijdeš. Pak musíš vědět, co všechno si který modul schoval do globálních proměnných, před příkazem to vysypat a po něm vrátit. I falešný stdin musí lhát, že není terminál. Testy, které opravdový proces potřebují, ho mají dál.',
        'Cestou vypadly ještě dvě perly. Testovací HTTP server se koukal, jestli už má skončit, jednou za půl sekundy, takže každé vypnutí stálo klidně půl sekundy života. A jeden test stál 10 sekund před zamčenou databází, jen aby si ověřil, že je zamčená. Teď mu to dojde za 100 ms.',
        'Z 241 sekund je 28, paralelně 8. Druhá sada, co testuje tabuli s mým pracovním nastavením, skončila na 34, protože doopravdy volá git. V jednom testu až 73krát. Sedmdesát tři xd',
      ],
      en: [
        'I ran a script that was supposed to move the board into its own repo and it froze on step zero. “Core tests”, then nothing. I reported it to Claude like a responsible adult. It wasn’t frozen. The tests just always took almost three minutes and the script was hiding the output. Oh.',
        'The board shows me what all my Claude sessions are up to. Python and SQLite, not exactly rocket science. By the evening its tests were at 241 seconds and I had this to say (“meanwhile the other app has 350 tests and takes 6s”):',
        { code: 'realne vedlejsi appka ma 350 testu a trva to 6s xdddd' },
        'Claude agreed it was embarrassing. The culprit was one helper that most of the tests went through. It ran the `board` command the way I would in a terminal:',
        { code: 'def run_board(*argv, env):\n    return subprocess.run(\n        [sys.executable, BOARD, *argv],\n        env=env, capture_output=True, text=True,\n    )' },
        'Fresh interpreter, all the imports, open the database. Claude’s estimate was 150 to 300 ms a pop, several times per test, times 731 tests. We weren’t so much testing the board as testing whether Python still starts. It does.',
        'The lazy move is to run it all in parallel, so that came first. It helped, in the sense that more tests got to wait at the same time. The real fix was to stop leaving the process. The test calls `main` directly and gets back the same kind of object as before (shortened):',
        { code: 'def run(argv, *, env, stdin=None):\n    out, err = io.StringIO(), io.StringIO()\n    state = _snapshot()\n    ...\n    try:\n        _fresh()\n        with redirect_stdout(out), redirect_stderr(err):\n            code = board.main(argv)\n    finally:\n        _restore(state)\n    return CompletedProcess(argv, code, out.getvalue(), err.getvalue())' },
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
        { code: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n  with_evidence, příjmení Novák, birth' },
        'Příklad je vymyšlený podle testů. Ptáš se na Novákovou a najde to i Nováka, protože čeština. A když u starého hledání chybí třeba roky, ukáže se stejně. Radši přiznaná díra než falešný klid.',
        'Weby archivů umí to samé, jen v HTTP. Porta fontium má pro každou faru stránku. Prázdná stránka znamená, že tam knihy nejsou. 404 znamená, že portál faru nezná. Nebo že někdo předělal adresy. Kdo ví. Knih je pokaždé nula, ale test je odmítá házet do jednoho pytle (zkráceno):',
        { code: '# a 404 may also mean a moved address, so it never passes\n# for a finished negative search\n(404, "Portál faru „Horní Vzorov“ nezná, nebo změnil adresu…", False),\n(EMPTY, "Fara „Horní Vzorov“ nemá na portálu žádné knihy", True),' },
        'Poslední hodnota říká, jestli je hotovo. `True` si zapíšeš a už se tam nevracíš. `False` znamená, že víme přesně to co předtím, tedy nic.',
        'Chtěl jsem to hlavně proto, aby další hledání bylo cheap. Čím víc je prohledaného, tím víc se dá spojit bez otevírání knih. Vyplňovat to ručně by byl opruz. Claude si zatím nestěžoval.',
        'Kód je [na GitHubu](https://github.com/anarchangeldev/avitus), zadarmo pro nekomerční použití.',
      ],
      en: [
        'In code, an empty list is the boring branch. Nothing found, whatever, carry on. But say you’re looking for a baptism in 1855 and it’s not in the register. You’ve just claimed it isn’t there. You could be talking complete nonsense.',
        'Avitus, my family tree tool, grew out of a Claude skill by Jindřich Šaršon, and his guide has a lovely real-life example. The surname is not in the index of marriages, said the notes. It was there three times. It’s an easy one to make, too. Read the whole double page at once and the column of names slips right past you.',
        'So Avitus writes down its Ls as well. Which book, which years, who we were after, and how honest the effort was, because “with evidence”, “only checked the index” and “had a quick peek” are three very different kinds of no. Before Claude opens a book again, it asks whether anybody has been there:',
        { code: '$ rodokmen search covered --source zd-0001 \\\n    --years 1855 1855 --surname Nováková\n\nhl-0012 běží: 1850–1860, snímky 15-19,\n  with_evidence, příjmení Novák, birth' },
        'Made-up case, based on the tests, and yes, the tool speaks Czech. It says search 12 is still running and covers births under Novák, 1850 to 1860, images 15 to 19. I asked about Nováková and it still matched, because Czech surnames change with gender and the tool has to deal with that so I don’t. If an old search never said which years it covered, it shows up anyway. I’d rather see the hole.',
        'Archive websites do the same thing over HTTP. Porta fontium, a Czech and Bavarian portal, has a page for each parish. Empty page: no books. 404: the portal has never heard of the parish. Or somebody moved all the addresses. Who knows. It’s zero books either way, but the test (shortened) won’t have them lumped together:',
        { code: '# a 404 may also mean a moved address, so it never passes\n# for a finished negative search\n(404, "Portál faru „Horní Vzorov“ nezná, nebo změnil adresu…", False),\n(EMPTY, "Fara „Horní Vzorov“ nemá na portálu žádné knihy", True),' },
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
        { code: 'record Handover(boolean ok, Parcel parcel, String reason) {}' },
        'Když je `ok`, je v tom balík a důvod je `null`. Když není, je to naopak. Napsané to není nikde, to se prostě ví. Dokud se to neví.',
        'Tenhle record jde vyplnit osmi způsoby a smysl mají dva. Zbytek je úspěch bez balíku, neúspěch, co se nechce bavit o důvodech, a podobný bizár. V srpnu jsem to Claudovi u něčeho jiného napsal takhle: „if it shouldnt ever happen it shouldnt be possible in the first place right?“ Apostrofy nula, ale stojím si za tím. Dneska je to jedna ze čtyř myšlenek, na kterých je postavený [průvodce mým stylem](/style).',
        'V Javě na to jsou sealed typy:',
        { code: 'sealed interface Handover {\n    record Done(Parcel parcel) implements Handover {}\n    record WrongCode(int triesLeft) implements Handover {}\n}' },
        'Balík má jen úspěch. Špatný kód nese počet zbývajících pokusů a hezkou větu z toho ať si udělá ten, kdo to vypisuje:',
        { code: 'return switch (handover) {\n    case Done(Parcel parcel) -> "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) -> "Wrong code, " + triesLeft + " tries left.";\n};' },
        'Neprůstřelné to není. `new Done(null)` ti Java klidně sežere, ale to už je sabotáž.',
        'Nejlepší je to až s třetím výsledkem. Na balík ses vykašlal, tak ho odvezli zpátky. Přibude record `Expired` a překladač se ozve sám:',
        { code: 'Lockers.java:13: error: the switch expression does not cover all possible input values' },
        'S booleanem by to v pohodě prošlo a člověk by před boxem do nekonečna ťukal správný kód. Funguje to ale jen do chvíle, než někdo do toho switche dá `default`. Tím si ten alarm vypneš sám.',
        'A proč ne výjimka? Protože překlep v kódu není výjimečný stav, to je úterý. Exception driven programming fakt ne. Výjimku chci tam, kde se nedá pokračovat: rozbitá konfigurace nebo id, které mělo existovat a neexistuje. A když hledání prostě nic nenajde, stačí `Optional`.',
        'Je to pár řádků místo jednoho. Radši ať na mě řve překladač než člověk u boxu.',
      ],
      en: [
        'Picture a parcel locker (made up, please don’t look for it). You type in a code and a door opens, or it doesn’t. The result type practically writes itself, which should be the first warning:',
        { code: 'record Handover(boolean ok, Parcel parcel, String reason) {}' },
        'If `ok` is true there’s a parcel and no reason. If it’s false, the other way round. It doesn’t say so anywhere. You’re just supposed to know, and one day somebody doesn’t.',
        'Do the maths, though. Three things, two states each, eight combinations, and two of them make sense. The other six are cursed: a success with no parcel, a failure that doesn’t want to talk about it. Back in August I typed this to Claude about something else: “if it shouldnt ever happen it shouldnt be possible in the first place right?” Zero apostrophes, but I stand by it. It’s now one of the four ideas behind [the guide to my Java](/style).',
        'Here’s the locker with a sealed type:',
        { code: 'sealed interface Handover {\n    record Done(Parcel parcel) implements Handover {}\n    record WrongCode(int triesLeft) implements Handover {}\n}' },
        'Only a success has a parcel. A wrong code carries a number, and turning that into a nice sentence is somebody else’s problem:',
        { code: 'return switch (handover) {\n    case Done(Parcel parcel) -> "Box " + parcel.box() + " is open.";\n    case WrongCode(int triesLeft) -> "Wrong code, " + triesLeft + " tries left.";\n};' },
        'You can still write `new Done(null)`. Java will let you, but at that point it’s sabotage.',
        'The good part comes later. You ignored the texts, so your parcel got sent back. Add an `Expired` record, touch nothing else and compile:',
        { code: 'Lockers.java:13: error: the switch expression does not cover all possible input values' },
        'The boolean version would have compiled just fine and left some poor guy typing the correct code forever. One catch: put a `default` in that switch and you’ve turned off your own alarm.',
        'Why not an exception? Because a mistyped code isn’t exceptional, it’s Tuesday. No exception driven programming, please. I keep those for when there’s no way to continue, like broken configuration or an id that should exist and doesn’t. And a search that finds nothing can just return an `Optional`.',
        'It’s a few lines where there used to be one. I’d rather get yelled at by the compiler than by the guy at the locker.',
      ],
    },
  },
];
