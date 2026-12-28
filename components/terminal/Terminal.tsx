'use client';
import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { siteConfig } from '@/config/content';
import { ui, projects, type Text, type Tone } from '@/config/site';
import { sendMessage } from '@/lib/contact';
import { defaultTheme, themes, type ThemeName } from '@/lib/themes';
import { useLocale } from '@/components/LocaleProvider';
import { Art } from '@/components/site/Art';
import { clips } from '@/components/site/demos/Voice';
import { useCalm } from '@/components/site/useText';
import { line, type Line, type Span } from './files';
import { puzzles } from './puzzles';
import { complete, execute, welcome, type State } from './shell';

interface Block { id: number; prompt?: string; command?: string; lines: Line[] }

const TYPE_MS = 24;
const FALL_MS = 1500;
const PARTY_MS = 4200;
const TONES = ['sun', 'pink', 'cyan', 'mint', 'violet', 'coral'];

const mailSteps = ['name', 'email', 'message', 'confirm'] as const;
const mailPrompts: Record<(typeof mailSteps)[number], Text> = {
  name: ui.contact.name,
  email: ui.contact.email,
  message: ui.contact.message,
  confirm: { cs: 'Odeslat? (a/n)', en: 'Send it? (y/n)' },
};

const shortcuts: { run: string; label: Text }[] = [
  { run: 'ls ~/projects', label: ui.nav.projects },
  { run: 'cat ~/experience/codeyard', label: { cs: 'Kde pracuju', en: 'Where I work' } },
  { run: 'cat ~/about', label: ui.about.title },
  { run: 'open ~/cv.pdf', label: ui.cv.title },
  { run: 'unlock', label: { cs: 'Trezor', en: 'The vault' } },
  { run: 'help', label: { cs: 'Nápověda', en: 'Help' } },
];

const load = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key)!) ?? fallback; } catch { return fallback; }
};
const save = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
};

export function Terminal() {
  const { locale, setLocale } = useLocale();
  const calm = useCalm();
  const [rest, setRest] = useState<Omit<State, 'locale'>>({ theme: defaultTheme, path: [], solved: [], isWiped: false, isInVim: false, history: [] });
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [showWelcome, setShowWelcome] = useState(true);
  const [text, setText] = useState('');
  const [mail, setMail] = useState<Record<string, string> | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [show, setShow] = useState<'fall' | 'party' | null>(null);

  const input = useRef<HTMLInputElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const lastId = useRef(0);
  const clip = useRef(0);
  const recall = useRef<number | null>(null);

  const state: State = { ...rest, locale };
  const tx = (t: Text) => t[locale];
  const step = mail && mailSteps[Object.keys(mail).length];
  const prompt = step ? `${tx(mailPrompts[step])}:` : rest.isInVim ? ':' : ['~', ...rest.path].join('/');

  useEffect(() => {
    const solved = load<number[]>('terminal-solved', []).filter((n) => puzzles[n - 1]);
    let theme = document.documentElement.dataset.theme as ThemeName;
    if (!themes.some((t) => t.id === theme)) theme = defaultTheme;
    setRest((r) => ({ ...r, solved, theme }));
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus();
  }, []);

  useEffect(() => {
    if (blocks.length) window.scrollTo({ top: document.documentElement.scrollHeight });
  }, [blocks]);

  const print = useCallback((lines: Line[], command?: string, at?: string) => {
    setBlocks((all) => [...all, { id: ++lastId.current, lines, command, prompt: at }]);
  }, []);

  const change = (next: Partial<State>) => {
    const { locale: language, ...others } = next;
    if (language) setLocale(language);
    if (others.theme) {
      document.documentElement.dataset.theme = others.theme;
      try { localStorage.setItem('theme', others.theme); } catch { /* private mode */ }
    }
    if (others.solved) save('terminal-solved', others.solved);
    setRest((r) => ({ ...r, ...others }));
  };

  const finish = (kind: 'fall' | 'party', ms: number, then?: () => void) => {
    if (calm) return then?.();
    setShow(kind);
    setTimeout(() => { setShow(null); then?.(); }, ms);
  };

  const run = (command: string) => {
    recall.current = null;
    setText('');
    if (mail) return answer(command);
    if (!command.trim()) return print([], '', prompt);

    const isFresh = !rest.isInVim && rest.history.at(-1) !== command;
    const history = isFresh ? [...rest.history, command] : rest.history;
    const result = execute(command, { ...state, history });
    print(result.lines, command, prompt);
    change({ history, ...result.state });

    const { effect } = result;
    if (effect?.type === 'clear') { setBlocks([]); setShowWelcome(false); }
    if (effect?.type === 'go') window.location.assign(effect.href);
    if (effect?.type === 'mail') setMail({});
    if (effect?.type === 'party') finish('party', PARTY_MS);
    if (effect?.type === 'say') speak();
    if (effect?.type === 'wipe') {
      finish('fall', FALL_MS, () => {
        setShowWelcome(false);
        setBlocks([]);
        print([
          line(tx({ cs: 'Hotovo. Smazal jsi všechno.', en: 'Done. You deleted everything.' }), 'main'),
          [{ text: tx({ cs: 'Kdyby se ti stýskalo: ', en: 'In case you miss it: ' }) }, { text: 'rollback', run: 'rollback', color: 'link' }],
        ]);
      });
    }
  };

  const speak = () => {
    const { file, text: words } = clips[clip.current++ % clips.length];
    print([[{ text: 'Jarvis: ', color: 'main' }, { text: words }]]);
    const player = audio.current!;
    player.src = `/media/${file}.mp3`;
    player.play().catch(() => {});
  };

  /** One answer of the `mail` dialogue. Nothing is sent before the last yes. */
  const answer = async (value: string) => {
    print([], value, prompt);
    const reply = value.trim();
    if (step !== 'confirm') {
      const isValid = step === 'email' ? /^\S+@\S+\.\S+$/.test(reply) : reply;
      if (!isValid) return print([line(step === 'email' ? tx({ cs: 'Tohle nevypadá jako e-mail.', en: 'That doesn’t look like an email.' }) : tx({ cs: 'Tohle potřebuju vyplnit. Ctrl+C to zruší.', en: 'I need this one. Ctrl+C cancels.' }), 'main')]);
      return setMail({ ...mail, [step!]: reply });
    }
    setMail(null);
    if (!/^[ay]/i.test(reply)) return print([line(tx({ cs: 'Dobře, nic neodešlo.', en: 'All right, nothing was sent.' }))]);
    setIsBusy(true);
    const result = await sendMessage(mail!);
    setIsBusy(false);
    print([line(tx(ui.contact[result]), result === 'sent' ? 'good' : 'main')]);
  };

  /** Types a clicked command into the prompt, so it is clear what would have to be written. */
  const type = (command: string) => {
    if (isBusy || show === 'fall' || mail) return;
    if (calm) return run(command);
    setIsBusy(true);
    let length = 0;
    const timer = setInterval(() => {
      setText(command.slice(0, ++length));
      if (length < command.length) return;
      clearInterval(timer);
      setIsBusy(false);
      latest.current(command);
    }, TYPE_MS);
  };
  const latest = useRef(run);
  useEffect(() => { latest.current = run; });

  const cancel = () => {
    print([], `${text}^C`, prompt);
    setText('');
    setMail(null);
    if (rest.isInVim) print([line(tx({ cs: 'Vim to nezajímá. Zkus :q', en: 'Vim doesn’t care. Try :q' }), 'main')]);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key === 'l') { e.preventDefault(); setBlocks([]); setShowWelcome(false); }
    if (e.ctrlKey && e.key === 'c' && !window.getSelection()?.toString()) { e.preventDefault(); cancel(); }
    if (mail || rest.isInVim) return;

    // an empty prompt lets Tab move on, so the keyboard never gets stuck here
    if (e.key === 'Tab' && !e.shiftKey && text) {
      e.preventDefault();
      const done = complete(text, state);
      if (done.options.length > 1 && done.text === text) print([line(done.options.join('  '), 'dim')], text, prompt);
      setText(done.text);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const { history } = rest;
      const at = (recall.current ?? history.length) + (e.key === 'ArrowUp' ? -1 : 1);
      recall.current = Math.max(0, Math.min(history.length, at));
      setText(history[recall.current] ?? '');
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isBusy && show !== 'fall') run(text);
  };

  const focus = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button') || window.getSelection()?.toString()) return;
    input.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`term${show ? ` is-${show}` : ''}`} onClick={focus}>
      <header>
        {/* Different root layout, so plain full-page links */}
        {/* eslint-disable @next/next/no-html-link-for-pages */}
        <a className="brand" href="/">{siteConfig.nickname}</a>
        <a className="back" href="/">← {tx({ cs: 'zpátky na web', en: 'back to site' })}</a>
        {/* eslint-enable @next/next/no-html-link-for-pages */}
        <button type="button" onClick={() => type(`lang ${locale === 'cs' ? 'en' : 'cs'}`)} aria-label={tx(ui.nav.language)}>{locale === 'cs' ? 'EN' : 'CS'}</button>
      </header>

      <main>
        <h1 className="hidden">{siteConfig.name}, terminal</h1>
        <div className="log" role="log">
          {showWelcome && <Output lines={welcome(locale)} onRun={type} />}
          {blocks.map((block) => (
            <div className="block" key={block.id}>
              {block.command !== undefined && <p className="typed"><b>{block.prompt}</b> {block.command}</p>}
              <Output lines={block.lines} onRun={type} />
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} aria-busy={isBusy}>
          <label htmlFor="prompt">{prompt}</label>
          <input
            id="prompt"
            ref={input}
            value={text}
            onChange={(e) => !isBusy && setText(e.target.value)}
            onKeyDown={onKey}
            readOnly={isBusy}
            type="text"
            inputMode={step === 'email' ? 'email' : 'text'}
            enterKeyHint="send"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </form>
      </main>

      <nav aria-label={tx({ cs: 'Zkratky', en: 'Shortcuts' })}>
        {shortcuts.map((s) => <button key={s.run} type="button" onClick={() => type(s.run)}>{tx(s.label)}</button>)}
      </nav>

      <audio ref={audio} preload="none" />
      {show === 'party' && <Party />}
    </div>
  );
}

function Output({ lines, onRun }: { lines: Line[]; onRun: (command: string) => void }) {
  return (
    <div className="out">
      {lines.map((spans, i) => (
        <p key={i} className={spans.some((s) => s.art) ? 'arts' : undefined} style={{ '--i': i % 17 } as React.CSSProperties}>
          {spans.map((span, j) => <Piece key={j} span={span} onRun={onRun} />)}
        </p>
      ))}
    </div>
  );
}

/** Dark tones would get lost on the dark screen, so they take a lighter neighbour. */
const onDark: Partial<Record<Tone, string>> = { ink: 'night', heat: 'heat-lit' };

function Piece({ span, onRun }: { span: Span; onRun: (command: string) => void }) {
  const { text, color, run, href, art } = span;
  if (art) {
    const project = projects.find((p) => p.slug === art)!;
    return (
      <button type="button" className="art" onClick={() => onRun(run!)} aria-label={project.name}>
        <span style={{ background: `var(--${onDark[project.tone] ?? project.tone})` }}><Art slug={art} /></span>
        {text && <small>{text}</small>}
      </button>
    );
  }
  if (href) return <a className={color} href={href}>{text}</a>;
  if (run) return <button type="button" className={color ?? 'plain'} onClick={() => onRun(run)}>{text}</button>;
  return <span className={color}>{text}</span>;
}

/** Blocks of the site's colours raining over the screen. */
function Party() {
  return (
    <div className="party" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 61.8) % 100}%`, background: `var(--${TONES[i % TONES.length]})`, animationDelay: `${((i * 37) % 100) / 60}s`, '--turn': `${(i * 137) % 720 - 360}deg` } as React.CSSProperties} />
      ))}
    </div>
  );
}
