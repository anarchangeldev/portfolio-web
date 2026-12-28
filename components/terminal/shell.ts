import { projects, siteHistory, type Slug, type Text } from '@/config/site';
import { siteConfig } from '@/config/content';
import type { Locale } from '@/lib/locales';
import { themes, type ThemeName } from '@/lib/themes';
import { home, isDir, line, textOf, type Dir, type Entry, type File, type Line, type Span } from './files';
import { fits, puzzles } from './puzzles';

export interface State {
  locale: Locale;
  theme: ThemeName;
  /** path below the home directory */
  path: string[];
  /** numbers of the opened locks */
  solved: number[];
  /** after `rm -rf /`, until `rollback` */
  isWiped: boolean;
  isInVim: boolean;
  history: string[];
}

export type Effect =
  | { type: 'clear' | 'wipe' | 'party' | 'mail' }
  | { type: 'go'; href: string }
  | { type: 'say' };

export interface Result { lines: Line[]; state?: Partial<State>; effect?: Effect; failed?: boolean }

interface Call { args: string[]; input: Line[] | null; state: State; tx: (text: Text) => string }

interface Command {
  about: Text;
  usage?: string;
  /** left out of `help` */
  isHidden?: boolean;
  run: (call: Call) => Result;
}

const ok = (...lines: Line[]): Result => ({ lines });
const fail = (text: string): Result => ({ lines: [line(text, 'main')], failed: true });
const cmd = (run: string, text = run): Span => ({ text, run, color: 'link' });

/* ─── Paths ─────────────────────────────────────────────────────────────── */

function resolve(target: string, state: State): string[] {
  const path = /^[~/]/.test(target) ? [] : [...state.path];
  for (const part of target.replace(/^~/, '').split('/')) {
    if (part === '..') path.pop();
    else if (part && part !== '.') path.push(part);
  }
  return path;
}

function find(target: string, state: State): Entry | undefined {
  let entry: Entry | undefined = home(state.locale, state.solved);
  for (const part of resolve(target, state)) entry = entry && isDir(entry) && Object.hasOwn(entry.children, part) ? entry.children[part] : undefined;
  return entry;
}

const full = (path: string[]) => ['~', ...path].join('/');

const missing = (name: string, target: string, { state, tx }: Call) => find(target, state)
  ? fail(`${name}: ${target}: ${tx({ cs: 'to je složka', en: 'Is a directory' })}`)
  : fail(`${name}: ${target}: ${tx({ cs: 'nic takového tu není', en: 'No such file or directory' })}`);

function locked({ state, tx }: Call): Result {
  return {
    failed: true,
    lines: [
      line(tx({ cs: `Přístup odepřen. Odemčené zámky: ${state.solved.length} ze ${puzzles.length}.`, en: `Permission denied. Locks open: ${state.solved.length} of ${puzzles.length}.` }), 'main'),
      [{ text: tx({ cs: 'Co s tím: ', en: 'What now: ' }), color: 'dim' }, cmd('unlock')],
    ],
  };
}

const isLocked = (target: string, state: State) => resolve(target, state)[0] === 'vault' && state.solved.length < puzzles.length;

/** The entries of a directory as buttons that open them. */
const names = (dir: Dir, path: string[]): Span[] => Object.entries(dir.children).map(([name, child]) => isDir(child)
  ? { text: `${name}/`, color: 'link', run: `ls ${full([...path, name])}` }
  : { text: name, run: `cat ${full([...path, name])}` });

/* ─── Commands ──────────────────────────────────────────────────────────── */

/** Input for the filters: the pipe, or the files named in the arguments. */
function read(name: string, targets: string[], call: Call): Line[] | Result {
  if (!targets.length) return call.input ?? fail(`${name}: ${call.tx({ cs: 'chybí soubor', en: 'missing file' })}`);
  const lines: Line[] = [];
  for (const target of targets) {
    if (isLocked(target, call.state)) return locked(call);
    const entry = find(target, call.state);
    if (!entry || isDir(entry)) return missing(name, target, call);
    lines.push(...entry.lines);
  }
  return lines;
}

const filter = (name: string, about: Text, usage: string, work: (lines: Line[], count: number) => Line[]): Command => ({
  about,
  usage,
  run: (call) => {
    // -n 5, -n5 and -5 all mean five lines
    const joined = call.args.join(' ').replace(/(^|\s)-n?\s*(\d+)/, '');
    const count = Number(call.args.join(' ').match(/(?:^|\s)-n?\s*(\d+)/)?.[1] ?? 10);
    const lines = read(name, joined.split(' ').filter((arg) => arg && !arg.startsWith('-')), call);
    return Array.isArray(lines) ? ok(...work(lines, count)) : lines;
  },
});

function filesBelow(entry: Entry, path: string[], state: State): [path: string[], file: File][] {
  if (!isDir(entry)) return [[path, entry]];
  if (entry.locked) return [];
  return Object.entries(entry.children).flatMap(([name, child]) => filesBelow(child, [...path, name], state));
}

export function welcome(locale: Locale): Line[] {
  const tx = (text: Text) => text[locale];
  return [
    projects.map((p) => ({ text: p.name, art: p.slug, run: `cat ~/projects/${p.slug}` })),
    line(),
    line(siteConfig.name, 'main'),
    line(tx({ cs: 'Backend vývojář. Java v práci, vlastní nástroje vedle.', en: 'Backend developer. Java at work, my own tools on the side.' })),
    line(),
    line(tx({ cs: 'Tenhle terminál je opravdový. Piš, nebo klikej na barevná slova.', en: 'This terminal is real. Type, or click the coloured words.' })),
    [cmd('help'), { text: tx({ cs: ' ukáže, co umí. Ve složce ', en: ' shows what it can do. In ' }) }, cmd('ls ~/vault', 'vault'), { text: tx({ cs: ' je něco zamčeného.', en: ' there is something locked.' }) }],
  ];
}

/** Every technology with the jobs and projects it was used in. Jobs go first, then the most used. */
function usedSkills(): [skill: string, places: Span[]][] {
  const used = new Map<string, Span[]>();
  const add = (skills: string[], place: Span) => skills.forEach((skill) => used.set(skill, [...(used.get(skill) ?? []), place]));

  // the current job is the last one in the config
  siteConfig.experience.toReversed().forEach((job) => add(job.stack, { text: job.name, run: `cat ~/experience/${job.descriptionKey}` }));
  projects.forEach((p) => add(p.stack.split(', '), { text: p.name, run: `cat ~/projects/${p.slug}` }));
  const weight = (places: Span[]) => places.reduce((sum, place) => sum + (place.run?.includes('experience') ? 10 : 1), 0);
  return [...used].sort(([, a], [, b]) => weight(b) - weight(a));
}

const says = (slug: Slug): Command => {
  const project = projects.find((p) => p.slug === slug)!;
  return {
    about: project.blurb,
    isHidden: true,
    run: ({ tx }) => slug === 'jarvis'
      ? { lines: [], effect: { type: 'say' } }
      : ok([{ text: `${project.name}: `, color: 'main' }, { text: tx(project.says) }], [cmd(`cat ~/projects/${slug}`)]),
  };
};

export const commands: Record<string, Command> = {
  help: {
    about: { cs: 'tenhle seznam', en: 'this list' },
    run: ({ tx }) => ok(
      ...Object.entries(commands).filter(([, c]) => !c.isHidden).map(([name, c]): Line => [
        cmd(name),
        { text: `${c.usage ? ` ${c.usage}` : ''}`.padEnd(22 - name.length), color: 'dim' },
        { text: tx(c.about) },
      ]),
      line(),
      line(tx({ cs: 'Příkazy jdou řetězit: grep -i java | wc, nebo cd projects && ls.', en: 'Commands can be chained: grep -i java | wc, or cd projects && ls.' }), 'dim'),
      line(tx({ cs: 'Tab doplňuje, šipky listují historií, Ctrl+L maže obrazovku. A pár příkazů tu chybí schválně.', en: 'Tab completes, arrows browse the history, Ctrl+L clears the screen. A few commands are missing on purpose.' }), 'dim'),
    ),
  },
  ls: {
    about: { cs: 'co je ve složce', en: 'what is in a directory' },
    usage: '[dir]',
    run: (call) => {
      const target = call.args.find((arg) => !arg.startsWith('-')) ?? '.';
      if (isLocked(target, call.state)) return locked(call);
      const entry = find(target, call.state);
      if (!entry) return missing('ls', target, call);
      if (!isDir(entry)) return ok(line(target));
      return ok(...names(entry, resolve(target, call.state)).map((name) => [name]));
    },
  },
  cd: {
    about: { cs: 'přejít do složky', en: 'go to a directory' },
    usage: '[dir]',
    run: (call) => {
      const target = call.args[0] ?? '~';
      if (isLocked(target, call.state)) return locked(call);
      const entry = find(target, call.state);
      if (!entry) return missing('cd', target, call);
      if (!isDir(entry)) return fail(`cd: ${target}: ${call.tx({ cs: 'to je soubor', en: 'Not a directory' })}`);
      return { lines: [], state: { path: resolve(target, call.state) } };
    },
  },
  cat: {
    about: { cs: 'vypsat soubor', en: 'print a file' },
    usage: '<file>',
    run: (call) => {
      const lines = read('cat', call.args, call);
      return Array.isArray(lines) ? ok(...lines) : lines;
    },
  },
  open: {
    about: { cs: 'otevřít na webu', en: 'open on the web' },
    usage: '<file>',
    run: (call) => {
      const target = call.args[0];
      if (!target) return fail(`open: ${call.tx({ cs: 'co mám otevřít?', en: 'open what?' })}`);
      if (isLocked(target, call.state)) return locked(call);
      const social = Object.entries(siteConfig.socials).find(([name]) => name === target)?.[1];
      const entry = find(target, call.state) ?? find(`~/projects/${target}`, call.state) ?? find(`~/${target}`, call.state);
      const href = social ?? (entry && !isDir(entry) ? entry.href : undefined);
      if (!href) return entry ? fail(`open: ${target}: ${call.tx({ cs: 'na webu nic takového není', en: 'nothing like that on the web' })}`) : missing('open', target, call);
      return { lines: [line(call.tx({ cs: 'Otevírám…', en: 'Opening…' }), 'dim')], effect: { type: 'go', href } };
    },
  },
  tree: {
    about: { cs: 'všechno najednou', en: 'everything at once' },
    run: ({ state }) => {
      const walk = (dir: Dir, path: string[], indent: string): Line[] => names(dir, path).flatMap((name, i, all) => {
        const isLast = i === all.length - 1;
        const key = Object.keys(dir.children)[i];
        const child = dir.children[key];
        const row: Line = [{ text: indent + (isLast ? '└── ' : '├── '), color: 'dim' }, name];
        if (!isDir(child)) return [row];
        if (child.locked) return [[...row, { text: state.locale === 'cs' ? '  zamčeno' : '  locked', color: 'main' }]];
        return [row, ...walk(child, [...path, key], indent + (isLast ? '    ' : '│   '))];
      });
      return ok(line(full(state.path)), ...walk(find('.', state) as Dir, state.path, ''));
    },
  },
  grep: {
    about: { cs: 'hledat, bez souboru všude', en: 'search, everywhere without a file' },
    usage: '[-ivc] <text> [file]',
    run: (call) => {
      const flags = call.args.filter((arg) => /^-[a-z]+$/i.test(arg)).join('');
      const [pattern, ...targets] = call.args.filter((arg) => !/^-[a-z]+$/i.test(arg));
      if (!pattern) return fail(`grep: ${call.tx({ cs: 'co mám hledat?', en: 'search for what?' })}`);
      const low = (text: string) => (flags.includes('i') ? text.toLowerCase() : text);
      const matches = (l: Line) => low(textOf(l)).includes(low(pattern)) !== flags.includes('v');

      let found: Line[];
      if (call.input || targets.length) {
        const lines = read('grep', targets, call);
        if (!Array.isArray(lines)) return lines;
        found = lines.filter(matches);
      } else {
        found = filesBelow(find('.', call.state)!, call.state.path, call.state)
          .flatMap(([path, file]) => file.lines.filter((l) => textOf(l) && matches(l)).map((l): Line => [{ text: `${full(path)}: `, color: 'link', run: `cat ${full(path)}` }, ...l]));
      }
      if (flags.includes('c')) return ok(line(String(found.length)));
      return found.length ? ok(...found) : { lines: [], failed: true };
    },
  },
  sort: filter('sort', { cs: 'seřadit řádky', en: 'sort the lines' }, '[file]', (lines) => [...lines].sort((a, b) => textOf(a).localeCompare(textOf(b)))),
  head: filter('head', { cs: 'začátek', en: 'the beginning' }, '[-n 10] [file]', (lines, count) => lines.slice(0, count)),
  tail: filter('tail', { cs: 'konec', en: 'the end' }, '[-n 10] [file]', (lines, count) => (count ? lines.slice(-count) : [])),
  wc: filter('wc', { cs: 'spočítat řádky a slova', en: 'count lines and words' }, '[file]', (lines) => [
    line(`${lines.length} ${lines.map(textOf).join(' ').split(/\s+/).filter(Boolean).length}`),
  ]),
  skills: {
    about: { cs: 'co jsem kde použil', en: 'what I used and where' },
    run: ({ args, tx }) => {
      if (args.join().includes('percent')) return fail(tx({ cs: 'Procenta? 95 % čeho?', en: 'Percentages? 95% of what?' }));
      return ok(...usedSkills().map(([skill, places]): Line => [
        { text: skill.padEnd(14), color: 'main' },
        ...places.flatMap((place, i) => [{ text: i ? ', ' : '' }, place]),
      ]));
    },
  },
  git: {
    about: { cs: 'jak se web měnil', en: 'how this site changed' },
    usage: 'log',
    run: ({ args, tx }) => args[0] !== 'log' && args.length
      ? fail(`git ${args[0]}: ${tx({ cs: 'tady jen git log', en: 'only git log here' })}`)
      : ok(...[...siteHistory].reverse().flatMap(([when, title, text], i, all): Line[] => {
        const rail = i === all.length - 1 ? '  ' : '│ ';
        return [
          [{ text: '● ', color: 'good' }, { text: tx(title), color: 'main' }, { text: `  ${tx(when)}`, color: 'dim' }],
          [{ text: rail, color: 'good' }, { text: tx(text) }],
          line(rail.trim(), 'good'),
        ];
      }).slice(0, -1)),
  },
  unlock: {
    about: { cs: 'otevřít trezor', en: 'open the vault' },
    usage: '<lock> <answer>',
    run: (call) => {
      const { args, state, tx } = call;
      if (state.solved.length === puzzles.length) return ok([{ text: tx({ cs: 'Trezor je otevřený: ', en: 'The vault is open: ' }) }, cmd('cat ~/vault/letter')]);
      if (args.length < 2) {
        return ok(
          line(tx({ cs: 'Trezor má tři zámky. Ke každému patří jeden soubor.', en: 'The vault has three locks. Each one belongs to a file.' })),
          ...puzzles.flatMap((p, i): Line[] => {
            const isSolved = state.solved.includes(i + 1);
            return [
              line(),
              [{ text: `${i + 1}  `, color: 'main' }, isSolved ? { text: tx({ cs: 'otevřeno', en: 'open' }), color: 'good' } : { text: tx(p.task) }],
              ...(isSolved ? [] : [[{ text: '   ' }, cmd(`cat ~/puzzles/${p.file}`), { text: '   ' }, cmd(`hint ${i + 1}`)]]),
            ];
          }),
          line(),
          line(tx({ cs: 'Odpověď zadej třeba takhle: unlock 1 42', en: 'Give the answer like this: unlock 1 42' }), 'dim'),
        );
      }
      const lock = Number(args[0]);
      if (!puzzles[lock - 1]) return fail(`unlock: ${tx({ cs: 'zámky jsou 1, 2 a 3', en: 'the locks are 1, 2 and 3' })}`);
      if (state.solved.includes(lock)) return ok(line(tx({ cs: 'Tenhle už je otevřený.', en: 'This one is already open.' })));
      if (!fits(lock, args.slice(1).join(' '))) return fail(tx({ cs: 'Zámek se ani nehnul.', en: 'The lock didn’t budge.' }));

      const solved = [...state.solved, lock];
      if (solved.length < puzzles.length) {
        return { lines: [line(tx({ cs: `Cvak. Zbývá ${puzzles.length - solved.length}.`, en: `Click. ${puzzles.length - solved.length} to go.` }), 'good')], state: { solved } };
      }
      return {
        state: { solved },
        effect: { type: 'party' },
        lines: [line(tx({ cs: 'Cvak. Trezor je otevřený.', en: 'Click. The vault is open.' }), 'good'), [cmd('cat ~/vault/letter'), { text: '   ' }, cmd('theme gold')]],
      };
    },
  },
  hint: {
    about: { cs: 'nápověda k zámku', en: 'a hint for a lock' },
    usage: '<lock>',
    isHidden: true,
    run: ({ args, tx }) => {
      const puzzle = puzzles[Number(args[0]) - 1];
      return puzzle ? ok(line(tx(puzzle.hint))) : fail(`hint: ${tx({ cs: 'ke kterému zámku, 1, 2 nebo 3?', en: 'which lock, 1, 2 or 3?' })}`);
    },
  },
  jarvis: { ...says('jarvis'), about: { cs: 'promluví, zapni si zvuk', en: 'speaks, turn the sound on' }, isHidden: false },
  mail: {
    about: { cs: 'napsat mi', en: 'write to me' },
    run: () => ({ lines: [], effect: { type: 'mail' } }),
  },
  theme: {
    about: { cs: 'změnit barvy', en: 'change the colours' },
    usage: '[name]',
    run: ({ args, state, tx }) => {
      const isOpen = state.solved.length === puzzles.length;
      const theme = themes.find((t) => t.id === args[0]?.toLowerCase());
      if (theme?.id === 'gold' && !isOpen) return fail(tx({ cs: 'Zlaté téma je v trezoru.', en: 'The gold theme is in the vault.' }));
      if (theme) return { lines: [line(theme.label, 'main')], state: { theme: theme.id } };
      const list = ok(themes.filter((t) => t.id !== 'gold' || isOpen).flatMap((t, i) => [{ text: i ? '  ' : '' }, { ...cmd(`theme ${t.id}`, t.id), ...(t.id === state.theme && { color: 'main' as const }) }]));
      return args[0] ? { ...fail(`theme: ${args[0]}?`), lines: [line(`theme: ${args[0]}?`, 'main'), ...list.lines] } : list;
    },
  },
  lang: {
    about: { cs: 'přepnout jazyk', en: 'switch the language' },
    usage: 'cs|en',
    run: ({ args, state }) => {
      const locale = args[0] === 'cs' || args[0] === 'en' ? args[0] : state.locale === 'cs' ? 'en' : 'cs';
      return { lines: [line(locale === 'cs' ? 'Od teď česky.' : 'English from now on.')], state: { locale } };
    },
  },
  clear: { about: { cs: 'smazat obrazovku', en: 'clear the screen' }, run: () => ({ lines: [], effect: { type: 'clear' } }) },
  exit: { about: { cs: 'zpátky na web', en: 'back to the site' }, run: () => ({ lines: [line('logout', 'dim')], effect: { type: 'go', href: '/' } }) },

  /* Left out of help: the obvious ones and the ones worth finding */
  pwd: { about: { cs: '', en: '' }, isHidden: true, run: ({ state }) => ok(line(full(state.path))) },
  echo: { about: { cs: '', en: '' }, isHidden: true, run: ({ args }) => ok(line(args.join(' '))) },
  date: { about: { cs: '', en: '' }, isHidden: true, run: ({ state }) => ok(line(new Date().toLocaleString(state.locale))) },
  history: { about: { cs: '', en: '' }, isHidden: true, run: ({ state }) => ok(...state.history.map((entry, i): Line => [{ text: `${String(i + 1).padStart(3)}  `, color: 'dim' }, { text: entry, run: entry }])) },
  whoami: {
    about: { cs: '', en: '' },
    isHidden: true,
    run: ({ tx }) => ok(line('visitor'), [{ text: tx({ cs: 'A kdo jsem já: ', en: 'And who am I: ' }), color: 'dim' }, cmd('cat ~/about')]),
  },
  neofetch: { about: { cs: '', en: '' }, isHidden: true, run: ({ state }) => ok(...welcome(state.locale)) },
  sudo: {
    about: { cs: '', en: '' },
    isHidden: true,
    run: ({ tx }) => fail(tx({ cs: 'visitor není v souboru sudoers. Tohle se dozví Jarvis.', en: 'visitor is not in the sudoers file. Jarvis will hear about this.' })),
  },
  vim: {
    about: { cs: '', en: '' },
    isHidden: true,
    run: ({ tx }) => ({ lines: [line(tx({ cs: 'Jsi ve vimu. Hodně štěstí.', en: 'You are in vim. Good luck.' }), 'main')], state: { isInVim: true } }),
  },
  rm: {
    about: { cs: '', en: '' },
    isHidden: true,
    run: ({ args, tx }) => args.some((arg) => /^-[a-z]*r/i.test(arg)) && args.some((arg) => /^([~/*]|\/\*|~\/\*?)$/.test(arg))
      ? { lines: [], state: { isWiped: true, path: [] }, effect: { type: 'wipe' } }
      : fail(`rm: ${tx({ cs: 'jednotlivé soubory jsou jen pro čtení. Buď všechno, nebo nic.', en: 'single files are read-only. It’s all or nothing.' })}`),
  },
  rollback: { about: { cs: '', en: '' }, isHidden: true, run: ({ tx }) => ok(line(tx({ cs: 'Není co vracet. Zatím.', en: 'Nothing to roll back. Yet.' }))) },
  tok: {
    about: { cs: '', en: '' },
    isHidden: true,
    run: ({ args, tx }) => args[0] === 'get' ? fail(tx({ cs: 'Hodnoty neukazuju. Ani tobě.', en: 'I never show values. Not even to you.' })) : says('tokward').run({ args, tx } as Call),
  },
  ...Object.fromEntries((['tabule', 'avitus', 'tokward', 'sidequest', 'hashheater', 'server', 'portfolio'] as const).map((slug) => [slug, says(slug)])),
};

const aliases: Record<string, string> = { '?': 'help', man: 'help', ll: 'ls', dir: 'ls', less: 'cat', more: 'cat', vi: 'vim', nano: 'vim', emacs: 'vim', quit: 'exit', logout: 'exit', contact: 'mail', cls: 'clear', sq: 'sidequest', rodokmen: 'avitus', matrikar: 'avitus', reboot: 'rollback' };

/* ─── Running ───────────────────────────────────────────────────────────── */

const words = (text: string) => [...text.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);

/** Splits on an operator that is not inside quotes. */
const split = (text: string, operator: '|' | '&&') => text
  .split(operator === '|' ? /\|(?=(?:[^"']|"[^"]*"|'[^']*')*$)/ : /&&(?=(?:[^"']|"[^"]*"|'[^']*')*$)/)
  .map((part) => part.trim())
  .filter(Boolean);

function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}

function unknown(name: string, tx: Call['tx']): Result {
  const near = Object.keys(commands).filter((known) => distance(name, known) <= (name.length > 4 ? 2 : 1))[0];
  const result = fail(`${name}: ${tx({ cs: 'takový příkaz neznám', en: 'command not found' })}`);
  result.lines.push(near
    ? [{ text: tx({ cs: 'Nemyslíš ', en: 'Did you mean ' }), color: 'dim' }, cmd(near), { text: '?', color: 'dim' }]
    : [{ text: tx({ cs: 'Co umím: ', en: 'What I know: ' }), color: 'dim' }, cmd('help')]);
  return result;
}

const lookup = (name: string) => {
  const known = Object.hasOwn(aliases, name) ? aliases[name] : name;
  return Object.hasOwn(commands, known) ? commands[known] : undefined;
};

export function execute(text: string, state: State): Result {
  const tx = (t: Text) => t[state.locale];

  if (state.isInVim) {
    return /^(:(q|wq|x|qa)!?|ZZ|ZQ)$/.test(text.trim())
      ? { lines: [line(tx({ cs: 'Ven z vimu na první pokus. Respekt.', en: 'Out of vim. Respect.' }), 'good')], state: { isInVim: false } }
      : fail(`E492: ${tx({ cs: 'tohle není příkaz editoru', en: 'Not an editor command' })}: ${text}`);
  }

  if (state.isWiped && !['rollback', 'exit', 'lang', 'reboot'].includes(words(text)[0])) {
    return { failed: true, lines: [line(`${words(text)[0]}: ${tx({ cs: 'takový příkaz už neexistuje. Smazals ho.', en: 'command not found. You deleted it.' })}`, 'main'), [cmd('rollback')]] };
  }
  if (state.isWiped && ['rollback', 'reboot'].includes(words(text)[0])) {
    const server = projects.find((p) => p.slug === 'server')!;
    return { state: { isWiped: false }, lines: [line(tx(server.says), 'good'), [{ text: tx({ cs: 'Přesně tohle umí můj server: ', en: 'This is exactly what my server does: ' }), color: 'dim' }, cmd('cat ~/projects/server')]] };
  }

  const total: Result = { lines: [], state: {} };
  for (const step of split(text, '&&')) {
    let input: Line[] | null = null;
    let last: Result = { lines: [] };
    for (const part of split(step, '|')) {
      const [name, ...args] = words(part);
      const call: Call = { args, input, state: { ...state, ...total.state }, tx };
      last = lookup(name.toLowerCase())?.run(call) ?? unknown(name, tx);
      Object.assign(total.state!, last.state);
      total.effect = last.effect ?? total.effect;
      if (last.failed) break;
      input = last.lines;
    }
    total.lines.push(...last.lines);
    if (last.failed) return { ...total, failed: true };
  }
  return total;
}

/** Tab: returns the completed text, or the candidates when there are more. */
export function complete(text: string, state: State): { text: string; options: string[] } {
  const start = text.search(/[^\s|&]*$/);
  const word = text.slice(start);
  const isCommand = /(^|\||&&)\s*$/.test(text.slice(0, start));

  let options: string[];
  if (isCommand) {
    options = Object.keys(commands).filter((name) => name.startsWith(word));
  } else if (/^(theme|lang)\s/.test(text)) {
    options = (text.startsWith('theme') ? themes.map((t) => t.id).filter((id) => id !== 'gold' || state.solved.length === puzzles.length) : ['cs', 'en']).filter((id) => id.startsWith(word));
  } else {
    const parent = word.slice(0, word.lastIndexOf('/') + 1);
    const dir = isLocked(parent || '.', state) ? undefined : find(parent || '.', state);
    options = dir && isDir(dir)
      ? Object.entries(dir.children).map(([name, child]) => `${parent}${name}${isDir(child) ? '/' : ''}`).filter((path) => path.startsWith(word))
      : [];
  }

  const shared = options.reduce((a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(0, i); }, options[0] ?? word);
  const isDone = options.length === 1 && !shared.endsWith('/');
  return { text: text.slice(0, start) + shared + (isDone ? ' ' : ''), options };
}
