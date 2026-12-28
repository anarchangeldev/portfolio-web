# Příručka k webu

Pro Lukáše i pro Clauda. Co na webu je, proč to tak je a jak něco přidat, aby web držel pohromadě.

Technická pravidla a příkazy jsou v [CLAUDE.md](../CLAUDE.md), spuštění a proměnné v [README.md](../README.md).
Kde je napsáno „důvod neznáme“, nikdo ho nezapsal. Nedomýšlej ho, zeptej se.

Obsah:

1. Nový projekt
2. Mapa webu
3. Úvod
4. Stránky projektů
5. Ostatní stránky
6. Jak co funguje
7. Chci…
8. Pravidla obsahu a cesta na ostrý web


## 1. Nový projekt

### Nejdřív odpovědi

Než se sáhne na kód, Lukáš si odpoví. Claude si odpovědi nevymýšlí.

- Co to dělá, jednou větou?
- Pro koho to je? Pro mě, nebo si to může někdo nainstalovat?
- Proč to vzniklo, co mě zdržovalo?
- Na co si návštěvník může kliknout, aby to pochopil bez čtení?
- Co to neumí?
- Co je veřejné? Kód, licence, snímky. A co ven nesmí?
- Je něco, na co jsem pyšný a ocení to jen nerd?

### Pak postup

1. **Základ** v `config/site.ts`. Přidej `slug` do `slugs` a na stejné místo záznam do `projects`. Pořadí určuje pořadí
   na úvodu, v terminálu i odkaz „Dál“ na konci stránky. Texty jsou čtyři, všechny česky i anglicky:
   - `blurb`: jedna věta na dlaždici, do deseti slov
   - `lead`: jedna až dvě věty v hlavičce stránky
   - `says`: co projekt „řekne“ na úvodu a v terminálu, klidně vtip
   - `stack`: technologie oddělené čárkou a mezerou, terminál z nich skládá příkaz `skills`

   Zařaď ho i do jedné skupiny v `categories`, jinak nebude na `/projects`. Rozdělaný projekt dostane
   `isUnderConstruction`: štítek „Ve výstavbě“ a pásky přes stránku.
   Texty, které Lukáš ještě neschválil, patří do `config/drafts.ts`. Dokud tam projekt je, jeho stránka je `noindex`,
   chybí v mapě webu a nemá sdílecí obrázek. Na ostrý web s nimi nechoď. Po schválení je přesuň do `config/site.ts`.

   Slug je adresa stránky. Když se později změní, patří do `next.config.ts` přesměrování.
2. **Odkaz na kód.** `repo` vyplň, jen když je repozitář veřejný. Tím se projekt objeví i na úvodu ve „Vyzkoušej si“.
3. **Barva** `tone` tamtéž. Základních barev je sedm a všechny už někdo má, HashHeater má osmou vlastní (`heat`).
   Další projekt si buď jednu půjčí, nebo přibude nová
   v `app/(site)/tokens.css`, v obou paletách a s čitelným tmavým textem.
   Kartičky ve `Flow`, `Steps` a `Plans` jsou bílá, růžová, tyrkysová a zelená. Na stejně barevném pásu kartička
   zmizí, takže u projektu v těchhle barvách dej pod kartičky pás `dark`.
4. **Obrázek** v `components/site/Art.tsx`, SVG 320 × 200, jen barvy z proměnných. Kreslí se na barvu projektu.
5. **Stránka.** Zkopíruj kostru ze [sablona-projektu.tsx](sablona-projektu.tsx) do `components/site/ProjectPage.tsx`,
   přejmenuj ji a zapiš do `bodies`. Co patří do které sekce, je v komentářích šablony.
6. **Ukázka.** Často stačí hotový `Flow` (čtyři kroky, víc případů). Vlastní patří do `components/site/demos/`.
   Musí fungovat na klik i z klávesnice a dávat smysl bez animací.
7. **Dlaždice na úvodu.** Mřížka má na počítači tři sloupce a na mobilu dva. Dvojitá je jen Tabule (`wide` v `Art.tsx`),
   na mobilu je i ona jednoduchá. Osm projektů tak vyjde bez díry v obou. Po přidání dalšího se podívej, jestli nějaká
   nezůstala. V kroužku nahoře na úvodu je sedm projektů, seznam je `orbit` v `config/site.ts`.
8. **Terminál.** Složka s projektem vznikne sama. Příkaz se jménem projektu přidej do seznamu na konci `commands`
   v `components/terminal/shell.ts`.
9. **Sdílecí obrázky.** V `scripts/og.mjs` přidej slug do `order` (karta celého webu). Míst je osm a všechna
   jsou obsazená, devátý projekt tedy potřebuje větší mřížku. Pak se spuštěným webem pusť `node scripts/og.mjs`.
   Překreslí všechny, takže ty, kterých se změna netýká, vrať přes `git checkout`.
   Nový obrázek si vždycky otevři: skript občas vyfotí úvod místo projektu a neohlásí to. Pak ho pusť znovu.
10. **Životopis.** Jestli tam projekt patří, rozhoduje Lukáš. Seznam je `shown` v `components/site/CvPage.tsx`, pak
    `node scripts/cv.mjs`. Skript sám ohlásí, když se životopis nevejde na jednu stránku.
11. **Plány a novinky.** Plány jen ty, které Lukáš schválil, bez termínů a slibů. Jestli má projekt repozitář na GitHubu,
    přidej ho do `sources` v `lib/releases.ts` a nech na stránce `News`. Soukromý potřebuje vlastní token.
12. **Příručka.** Přidej projekt do kapitoly 4: co dělá jeho ukázka a čím se liší.
13. **Kontrola:** `npm test`, `npm run lint`, `npm run build`. Potom očima úvod, stránku projektu, `/terminal` a `/cv`
    na 375 px a na počítači, česky i anglicky. Když něco chybí v bodech 1, 8, 9, 11 nebo 12, řeknou to testy;
    na body 4 a 5 upozorní TypeScript.
    Barvu, mřížku na úvodu a životopis (3, 7 a 10) musíš zkontrolovat očima.
14. **Schválení.** Lukáš uvidí snímky, nebo preview, a teprve potom jde projekt na ostrý web (kapitola 8).


## 2. Mapa webu

- **`/`** je pro každého, kdo přijde poprvé: náboráře, kolegu i zvědavce. Má poznat, co Lukáš staví, a otevřít projekt,
  nebo napsat.
- **`/projects`** je pro toho, kdo chce vidět všechno, i věci bez vlastní stránky. Vybrat si a otevřít.
- **`/projects/<slug>`** je pro toho, koho projekt zaujal. Má si něco vyzkoušet, dočíst se podrobnosti a jít na další
  projekt, případně na kód.
- **`/services`** je pro toho, kdo dělá něco pořád dokola ručně a chce na to nástroj. Má poznat, jestli mu Lukáš může
  pomoct, a napsat.
- **`/articles`** a **`/articles/<slug>`** jsou pro vývojáře. Přečíst, zareagovat, pokračovat dalším článkem.
- **`/style`** je pro vývojáře, které zajímá, jak se Claude naučil psát jako Lukáš. Proklikat osm pravidel.
- **`/cv`** je pro náboráře. Přečíst, nebo stáhnout PDF.
- **`/terminal`** je pro hravé. Prozkoumat, otevřít trezor, napsat.
- **`/about`** jen přesměruje na sekci úvodu, aby fungoval starý odkaz.


## 3. Úvod

Skládá ho `app/(site)/page.tsx`. Sekce shora:

1. **Představení**: kdo to je, co dělá, sedm projektů kolem dokola (Jarvis tu není). Každý projekt chvíli „mluví“.
2. **Co stavím**: dlaždice projektů a tlačítko na `/projects`. Číslo v něm se počítá z dat.
3. **O mně**, na vlastním barevném pásu.
4. **Zkušenosti** a odkaz na životopis.
5. **S čím můžu pomoct**: krátká verze nabídky, tři oblasti po jednom řádku a odkaz na `/services`.
6. **Claude píše jako já**: ukázka stylu Javy a odkaz na `/style`.
7. **Na GitHubu**: graf příspěvků.
8. **Napiš mi**: formulář.

Proč takhle:

- Projekty jsou první, protože v původním terminálovém webu nebyly vidět. Obsah má přednost před efektem.
- „O mně“ je hned pod projekty a má vlastní barvu, aby dole nezapadlo.
- Zbytek stránky je schválně klidný, bez barevných pásů. Barvu vrátí až kontakt na konci.
- Proč jdou klidné sekce za sebou právě takhle, důvod neznáme.
- Pořadí projektů schválil Lukáš 28. 12. 2026 podle náčrtu. Proč je právě takové, důvod neznáme.
- Menu jde ve stejném pořadí jako stránka: Projekty, O mně, Zkušenosti, Články, Napiš mi. Projekty vedou na `/projects`,
  na dlaždice na úvodu vede tlačítko „Prohlédnout projekty“. Na mobilu v něm „O mně“ chybí,
  protože se pět položek vedle sebe nevejde. Sekce na stránce je.


## 4. Stránky projektů

### Společná kostra

Od hry k podrobnostem: nahoře si každý na něco klikne, dole je to pro nerdy.

1. **Hlavička**, vždycky a sama: název, úvodní věta, technologie, obrázek a u veřejného kódu tlačítko.
2. **Ukázka**, vždycky první. Nadpis je výzva, třeba „Vyměň token“.
3. **Jak to funguje**, volitelně: čtyři kroky (`Steps`), nebo případy (`Flow`).
4. **Jak to vypadá**, volitelně: snímky skutečné aplikace s vymyšlenými daty.
5. **Proč je to takhle**, vždycky: tři nebo šest krátkých bodů (`Facts`).
6. **Co neumí**, volitelně. Hodí se tam, kde si projekt může někdo nainstalovat.
7. **Co je nového**, u projektů s repozitářem na GitHubu: poslední tři releasy (`News`). Nejnovější je
   celý, starší mají úvodní větu a „Podrobnosti“ na rozkliknutí. Další ukáže „Zobrazit víc“, taky sbalené.
   Bez releasu se sekce neukáže.
8. **Kam to míří**, volitelně: schválené plány (`Plans`).
9. **Až na dno**, vždycky poslední: ukázka kódu a parametry (`Deep`).
10. **Spodní navigace**, vždycky a sama.

Dnešní stránky kostru drží volně. Níž je u každé, co má v jakém pořadí a co je na ní jiné.

### Tabule

- Pořadí: Pusť práci dál, Co se stane, když…, Všechno na jedné tabuli (snímky), Proč je postavená takhle, Pravidlo si důvěru musí
  zasloužit, Až na dno.
- Ukázka: rozdělaná práce jsou růžové kostky. Bílá čeká na rozhodnutí a návštěvník ji pustí dál.
- Jiné: má navíc sekci o důvěře v pravidla, protože ta mohou jednat sama.

### Jarvis

- Pořadí: Pusť si ho, Od události ke slovu, Stejná zpráva, jiná povaha, Domácí řád, Pod kapotou, Až na dno.
- Ukázka: tři nahrávky skutečného hlasu.
- Jiné: druhá ukázka přepíná povahy. Na úvodu mluví anglicky i v češtině, protože anglicky opravdu mluví.
  V terminálu příkaz `jarvis` nahrávku přehraje.

### Avitus

- Pořadí: Zkus pátrat, Co říká kniha a co si myslíme my, Kdo hlídá, aby si nevymýšlel, „Nenašel jsem“ se taky počítá,
  Co z toho vznikne (snímky), Co ještě umí, Co neumí, Co je nového, Kam to míří, Až na dno, poděkování.
- Ukázka: krok za krokem se hledají předci ve stromu, něco se najde, něco je nejisté a něco chybí.
- Jiné: nejdelší stránka, protože vysvětluje i genealogický model. Končí poděkováním autorovi původního skillu,
  to musí zůstat. O kódu se píše „veřejný“, ne „open source“, kvůli nekomerční licenci. Všichni lidé jsou vymyšlení.

### tokward

- Pořadí: Vyměň token, Proč se při vadném tokenu zastaví, Stejný příkaz, jiná práva, Kde všude token je, tři čísla,
  Na co se dá spolehnout, Co je nového, Kam to míří, Až na dno.
- Ukázka: výměna tokenu, který funguje, a tokenu, který je vadný.
- Jiné: má tabulku, co smí člověk a co Claude, a pás s čísly. Počet testů je napsaný ručně, občas ho obnov.

### Sidequest

- Pořadí: Projdi si frontu, Proč to není jen seznam úkolů, Pod kapotou, Co je nového, Kam to míří, Až na dno.
- Ukázka: nákres nástěnky, příkazy berou úkoly z fronty. U ní je napsáno, že web se teprve chystá.
- Jiné: plány mají navíc Hotovo a Teď, protože projekt je rozdělaný. Repozitář je soukromý,
  tak na něj nic neodkazuje. Texty releasů jsou na webu veřejné i tak.

### HashHeater

- Pořadí: Přímotop, který umí počítat, Co už umí, Co přijde (vedle sebe), Co je nového. Texty čekají na schválení
  (`config/drafts.ts`). „Co přijde“ je plán, musí zůstat v budoucím čase.
- Ukázka: žádná, místo ní je vtip s páskami. Dvě pásky přiletí a přelepí obrazovku do X, kliknutím se odlepí.
- Jiné: má vlastní tmavé barvy podle své ikony. Pásky nikdy nesmí překážet: odkazy pod nimi fungují, z klávesnice jdou
  odlepit taky a bez animací tam prostě jsou. Z Lukášovy skutečné aplikace sem nepatří nic: hodnoty, názvy počítačů ani snímky.

### Server

- Pořadí: Rozbij ho. Klidně., Jedno nasazení, Služba dostane jen to, co potřebuje, Proč NixOS, Až na dno.
- Ukázka: návštěvník nasadí rozbitou verzi a vrátí se na minulou.
- Jiné: místo snímků má ukázku konfigurace, protože server žádnou obrazovku nemá. Nepíše se, kde běží ani co na něm je.

### Portfolio

- Pořadí: Jak se měnil, Co je nového, Takhle vypadal předtím, Rozhodnutí, Až na dno.
- Ukázka: až druhá, přepíná snímky starého terminálu v různých barvách.
- Jiné: „Co je nového“ ukáže rovnou všechny releasy celé, bez sbalování a bez „Zobrazit víc“. Novinky jsou tu hlavní atrakce.
- Jiné: začíná historií, kterou bere ze `siteHistory` i terminál (`git log`). Odkaz na kód je u ukázky, ne v hlavičce.


## 5. Ostatní stránky

- **Všechny projekty** (`/projects`) skládá `components/site/ProjectsPage.tsx` ze skupin `categories` v `config/site.ts`.
  - Má dvě zobrazení, barevné pásy (výchozí) a seznam. HTML je stejné, liší se jen CSS. Volba zůstane v prohlížeči.
  - Projekt bez vlastní stránky (dnes jen dl) je v `listed` a vede rovnou na GitHub. V terminálu ani v životopisu není.
  - Další zobrazení: položka v `lib/projectViews.ts`, popisek v `ui.all.views` a pravidla v `site.css`.
  - Z GitHubu se tu nic nenačítá, seznam je psaný ručně.
- **Služby** (`/services`) skládá `components/site/ServicesPage.tsx`, texty jsou v `ui.services` v `config/site.ts`.
  Vede na ně krátká verze na úvodu a patička, v horním menu nejsou.
  - Pořadí: Děláš něco pořád dokola ručně?, Třeba tohle, S čím můžu pomoct (dole část pro vývojáře), Jak to probíhá,
    Co tě zdržuje? (formulář).
  - Doklady jsou vlastní projekty. Práce ve firmě je tu jen obecně, bez názvů a bez zákazníků.
  - Co web slibuje: dokud Lukáš a zákazník nemají domluvenou cenu, nic se neplatí. Chyby nalezené do dvou měsíců po
    předání opraví zdarma, nové věci se naceňují zvlášť. Bere jednu menší zakázku najednou. Částka na webu není.
  - Co slibuje u formuláře: údaje použije jen k odpovědi, zprávu bez domluvy smaže do půl roku a na požádání hned.
    Formspree na bezplatném tarifu archivuje zprávy jen 30 dní. Když někdo požádá dřív, smaže ji tam Lukáš.
- **Články** jsou data v `config/articles.ts`. Čeština a angličtina se píšou zvlášť, nepřekládají se. Každý článek patří
  k projektu nebo tématu (`about`) a od něj má barvu, obrázek i odkaz na konci.
- **Reakce a zobrazení** jsou pod článkem. Emoji se vybírá z katalogu, ze kterého jsou vyřazené věci, ze kterých by šlo
  složit slovo.
- **Terminál** je skutečný malý shell nad stejnými texty jako web. Trezor má tři hádanky a odměnou je zlaté téma.
  Otevře ho klávesa `~` nebo odkaz v patičce.
- **Životopis** má tři vzhledy nad jedním obsahem. PDF se tisknou z téže stránky, takže se nemůžou rozejít.
  E-mail je jen tady, zbytek webu má formulář. Dovednosti nemají procenta, Lukáš je považuje za nesmysl.
- **Styl Javy** ukazuje osm pravidel, ke každému důvod a vymyšlenou ukázku.
- **Sdílecí obrázky** se kreslí z webu samotného, z jeho písma a kreseb, aby k němu seděly. Jsou jen anglicky,
  tak to Lukáš rozhodl 28. 12. 2026.


## 6. Jak co funguje

- **Dva jazyky.** Text je dvojice `{ cs, en }`, takže chybějící překlad neprojde přes TypeScript. Jazyk se vybere
  v prohlížeči: poslední volba, pak česká IP adresa, pak jazyk prohlížeče. Hotové HTML je anglicky.
- **Barvy a písma** jsou jen v `app/(site)/tokens.css`. Druhá paleta (tlačítko v patičce) přepíše stejné proměnné.
- **Skládačka stránek** je v `components/site/blocks.tsx`: `Band` je barevný pás, `Facts` body ve sloupcích, `Steps` čtyři
  kroky, `Plans` plány, `Deep` spodek stránky. Než vymyslíš novou, zkus tyhle.
- **Průlet do projektu** z dlaždice je v `components/site/dive.ts`. Kdo má vypnuté animace nebo starší prohlížeč,
  dostane obyčejný odkaz.
- **Graf z GitHubu** se načítá na serveru jednou za den. Když GitHub neodpoví, ostrý web sekci vynechá.
- **Novinky u projektů** jsou GitHub Releases. Server je obnovuje jednou za hodinu (`lib/releases.ts`), nejvýš
  dvacet. Při výpadku zůstanou poslední načtené. Když GitHub neodpoví už při buildu, sekce se objeví až s další
  obnovou. Sidequest potřebuje vlastní token, bez něj sekci nemá.
- **Zobrazení a reakce** jsou v Redisu. Když neodpovídá, čísla se neukážou a článek funguje dál.
- **Formulář** posílá Formspree. Když se zpráva neodešle, návštěvník to uvidí a web mu poradí LinkedIn.


## 7. Chci…

**…přidat projekt.** Kapitola 1.

**…přidat článek.**
1. Záznam na začátek `articles` v `config/articles.ts`: `slug`, `about`, `date`, název, úvod a text v obou jazycích.
   Slug už neměň, jmenuje se podle něj i počítadlo.
2. Každý fakt musí mít zdroj: repozitář, historii, nebo Lukáše. Co je vymyšlené, to přiznej.
3. Nové téma potřebuje barvu a obrázek v `components/site/ArticleParts.tsx`.
4. `node scripts/og.mjs` kvůli sdílecímu obrázku.
5. Zkontroluj 375 px, hlavně bloky kódu a obrázky. Dlouhý kód má vlastní verzi pro mobil (`narrow`).

**…změnit nebo přidat plán.**
1. `Plans` u projektu v `components/site/ProjectPage.tsx`. Pořadí: Další na řadě, Pak, Možná jednou.
2. Přečti si zbytek stránky, hlavně „Co neumí“, ať si neodporují.
3. Co je hotové, z plánů zmizí.

**…vydat release.**
1. Vydává se po větším hotovém kusu, ne po drobné opravě. U portfolia větší novinka zvedne prostřední číslo, oprava
   poslední.
2. Text: jedna věta a jeden až čtyři body, lidsky. Nejdřív anglicky, pod nadpisem `## Česky` totéž česky.
   Bez českého textu web ukáže anglický, úplně bez popisu release neukáže.
   Začni větou: jen ta zůstane vidět, až release zestárne. Když text začíná rovnou seznamem, nesbalí se a zůstane celý.
3. Claude ho může navrhnout sám, vydá se až po Lukášově souhlasu s textem.
4. Na webu je do hodiny. Koncepty a prerelease se neukazují. Datum je podle commitu, ne podle vydání.
5. Projdi stránku projektu, hlavně plány: co release splnil, to z nich vyndej.

**…přidat novinku do historie portfolia.**
1. `siteHistory` v `config/site.ts`: kdy, název a jedna věta, nejnovější dole.
2. Zkontroluj `/projects/portfolio` a v terminálu `git log`.

**…změnit Služby nebo údaje podnikatele.**
1. Jméno, IČO a sídlo jsou v `ui.services.form.business` v `config/site.ts`, zvlášť česky a anglicky. Jinde na webu
   nejsou. Musí sedět s živnostenským rejstříkem.
2. Text o osobních údajích je hned vedle, `privacy`. Když se změní, komu formulář data posílá, změň i ten.
3. Podmínky a kroky jsou v `ui.services.process`. Jsou to sliby zákazníkům, mění je jen Lukáš.
4. Krátké texty na úvodu (`short`) jsou ve stejném `ui.services`, ať si s celou stránkou neodporují.

**…upravit životopis.**
1. Zaměstnání a dovednosti jsou v `config/content.ts`, popisy práce v `lib/translations.ts`, ostatní texty v `ui.cv`.
2. `node scripts/cv.mjs` a otevřít všech šest PDF.


## 8. Pravidla obsahu a cesta na ostrý web

- Mluví Lukáš, v první osobě, k návštěvníkovi tyká. Krátké věty, obyčejná slova, občas suchý vtip.
- Nic vymyšleného: žádné zkušenosti, názory ani čísla, které nemají zdroj. Vymyšlená data se vždycky přiznají.
- Web i repozitář jsou veřejné. Nepatří sem interní věci z práce, zákazníci, tokeny, adresy serverů ani údaje rodiny.
  Slabiny vlastních nástrojů se nepopisují.
- Plány nemají termíny a nejsou to sliby.
- Kdo změní stránku nebo sekci, upraví i tuhle příručku.

Cesta ven:

1. Změna vznikne ve vlastní větvi a projde testy, lintem, buildem a kontrolou na 375 px v obou jazycích.
2. Větev `devel` se na Vercelu sama nasadí jako preview.
3. Lukáš si ji prohlédne a schválí.
4. Sloučení do `main` web zveřejní. To je Lukášovo rozhodnutí.
