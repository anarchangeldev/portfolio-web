'use client';
import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type RefObject } from 'react';
import { useLocale } from '@/components/LocaleProvider';
import { emojiCategories, ui } from '@/config/site';
import data from '@/config/emoji.json';
import type { Category, Emoji } from '@/lib/articleStats';
import { recall, remember } from './articleStats';
import { useText } from './useText';

interface Item extends Emoji { words: string[] }
interface Section { id: string; label: string; items: Item[] }
export interface PickerProps { anchor: RefObject<HTMLButtonElement | null>; mine: string[]; onPick: (emoji: Emoji) => void; onClose: () => void }

const RECENT = 'reactions-recent';
const PHONE = '(max-width: 560px)';
const HEIGHT = 440;
const plain = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const split = (text: string) => plain(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

// the same as emojiId on the server, which can't be imported here
const idOf = (emoji: string) => [...emoji].map((char) => char.codePointAt(0)!.toString(16)).filter((code) => code !== 'fe0f').join('-');

const catalogue = (data as Category[]).map(({ id, items }) => ({
  id,
  items: items.map(([emoji, cs, en, csWords, enWords]): Item => ({ id: idOf(emoji), emoji, name: { cs, en }, words: [...split(cs), ...split(en), ...split(csWords), ...split(enWords)] })),
}));
const everything = catalogue.flatMap(({ items }) => items);

/** Every typed word has to start some word of the emoji, in either language. A match in the name goes first. */
function search(text: string) {
  const typed = split(text);
  const isNamed = ({ name }: Item) => [name.cs, name.en].some((one) => split(one).some((word) => word === typed[0]));
  const found = everything.filter(({ words }) => typed.every((part) => words.some((word) => word.startsWith(part))));
  return [...found.filter(isNamed), ...found.filter((item) => !isNamed(item))];
}

/** A window by the button on a computer, a panel from the bottom on a phone. */
export function EmojiPicker({ anchor, mine, onPick, onClose }: PickerProps) {
  const tx = useText();
  const { locale } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState('');
  const text = useDeferredValue(typed);
  const [recent] = useState(() => recall('localStorage', RECENT));
  const [current, setCurrent] = useState<string>(emojiCategories[0].id);
  const isSearching = split(text).length > 0;

  const sections = useMemo((): Section[] => {
    if (isSearching) return [{ id: 'found', label: tx(ui.articles.found), items: search(text) }];
    const used = recent.flatMap((id) => everything.filter((item) => item.id === id));
    return [
      ...(used.length ? [{ id: 'recent', label: tx(ui.articles.recent), items: used }] : []),
      ...catalogue.map(({ id, items }) => ({ id, items, label: tx(emojiCategories.find((category) => category.id === id)!.label) })),
    ];
    // tx changes with every render, the language is what matters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, recent, locale]);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const button = anchor.current;
    function place() {
      const { left, top, bottom } = button!.getBoundingClientRect();
      const width = element.offsetWidth;
      const below = window.innerHeight - bottom - 22;
      // the header stays on top of the page
      const above = top - document.querySelector('.head')!.getBoundingClientRect().height - 22;
      const isBelow = below >= HEIGHT || below >= above;
      const height = Math.max(260, Math.min(HEIGHT, isBelow ? below : above));
      element.style.height = `${height}px`;
      element.style.left = `${Math.max(12, Math.min(left, document.documentElement.clientWidth - width - 12)) + window.scrollX}px`;
      element.style.top = `${(isBelow ? bottom + 10 : top - height - 10) + window.scrollY}px`;
    }
    /** The keyboard of a phone lies over the page, so the panel moves above it. */
    function makeRoom() {
      const seen = window.visualViewport;
      if (!seen) return;
      element.style.setProperty('--keyboard', `${Math.max(0, window.innerHeight - seen.height - seen.offsetTop)}px`);
      element.style.setProperty('--seen', `${seen.height - 12}px`);
    }
    function fit() {
      const isPhone = window.matchMedia(PHONE).matches;
      if (isPhone) element.style.left = element.style.top = element.style.height = '';
      else place();
      makeRoom();
    }

    // opening moves the focus, and the page would jump to wherever the window is at that moment
    element.style.top = `${window.scrollY}px`;
    if (!element.open) element.showModal();
    fit();
    // on a phone the keyboard would cover half of the panel before anybody wants to type
    if (window.matchMedia(PHONE).matches) element.focus({ preventScroll: true });
    else input.current!.focus({ preventScroll: true });
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', makeRoom);
    window.visualViewport?.addEventListener('scroll', makeRoom);
    return () => {
      window.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('resize', makeRoom);
      window.visualViewport?.removeEventListener('scroll', makeRoom);
    };
  }, [anchor]);

  // new results start from the top, and after a search the chosen category has to come back first
  const wanted = useRef<string | null>(null);
  useEffect(() => {
    showSection(wanted.current);
    wanted.current = null;
  }, [text]);

  function showSection(id: string | null) {
    const section = id && list.current?.querySelector<HTMLElement>(`[data-section='${id}']`);
    list.current?.scrollTo({ top: section ? section.offsetTop : 0, behavior: 'instant' });
  }

  function close() {
    dialog.current?.close();
  }

  function pick(item: Item) {
    remember('localStorage', RECENT, [item.id, ...recall('localStorage', RECENT).filter((id) => id !== item.id)].slice(0, 16));
    close();
    onPick(item);
  }

  function pickFrom(event: MouseEvent) {
    const id = (event.target as HTMLElement).closest<HTMLElement>('[data-id]')?.dataset.id;
    const item = everything.find((one) => one.id === id);
    if (item) pick(item);
  }

  const buttons = () => [...list.current!.querySelectorAll<HTMLButtonElement>('[data-id]')];

  function focusOn(button?: HTMLButtonElement) {
    if (!button) return;
    // only one emoji at a time is reachable by Tab, the arrows move among the rest
    buttons().forEach((one) => { one.tabIndex = one === button ? 0 : -1; });
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: 'nearest' });
  }

  function move(event: KeyboardEvent) {
    const all = buttons();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    if (at < 0) return;
    const grid = all[at].parentElement!;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const grids = [...list.current!.querySelectorAll('.grid')];
    const row = [...grid.children] as HTMLButtonElement[];
    const place = row.indexOf(all[at]);
    const column = place % columns;

    /** The same column in the next or the previous row, even across categories. */
    function vertical(step: 1 | -1) {
      const inside = row[place + step * columns];
      if (inside) return inside;
      const isLastRow = Math.floor(place / columns) === Math.floor((row.length - 1) / columns);
      if (step === 1 && !isLastRow) return row.at(-1);
      const next = [...(grids[grids.indexOf(grid) + step]?.children ?? [])] as HTMLButtonElement[];
      const start = step === 1 ? 0 : Math.floor((next.length - 1) / columns) * columns;
      return next[Math.min(start + column, next.length - 1)];
    }

    const target = {
      ArrowRight: () => all[at + 1],
      ArrowLeft: () => all[at - 1],
      ArrowDown: () => vertical(1),
      ArrowUp: () => vertical(-1) ?? input.current,
      Home: () => all[0],
      End: () => all.at(-1),
    }[event.key];
    if (!target) return;
    event.preventDefault();
    const next = target();
    if (next === input.current) input.current!.focus();
    else focusOn(next as HTMLButtonElement | undefined);
  }

  function typing(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusOn(buttons()[0]);
    }
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault();
      // straight from what is typed, the list may be a moment behind
      const first = split(typed).length ? search(typed)[0] : undefined;
      if (first) pick(first);
    }
  }

  function goTo(id: string) {
    setCurrent(id);
    if (!typed) return showSection(id);
    wanted.current = id;
    setTyped('');
  }

  function follow() {
    const top = list.current!.scrollTop + 1;
    const passed = [...list.current!.querySelectorAll<HTMLElement>('[data-section]')].filter((section) => section.offsetTop <= top);
    const id = passed.at(-1)?.dataset.section;
    if (id && id !== 'recent' && id !== 'found') setCurrent(id);
  }

  return (
    <dialog ref={dialog} className="picker" tabIndex={-1} aria-label={tx(ui.articles.react)} onClose={onClose} onClick={(event) => { if (event.target === dialog.current) close(); }}>
      <div className="top-row">
        <input ref={input} type="text" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder={tx(ui.articles.search)} aria-label={tx(ui.articles.search)} value={typed} onChange={(event) => setTyped(event.target.value)} onKeyDown={typing} />
        <button type="button" className="close" aria-label={tx(ui.articles.close)} onClick={close}>×</button>
      </div>
      <nav aria-label={tx(ui.articles.categories)}>
        {emojiCategories.map(({ id, emoji, label }) => (
          <button key={id} type="button" aria-label={tx(label)} title={tx(label)} aria-current={!isSearching && id === current ? 'true' : undefined} onClick={() => goTo(id)}>{emoji}</button>
        ))}
      </nav>
      <div ref={list} className="all" tabIndex={-1} onClick={pickFrom} onKeyDown={move} onScroll={follow}>
        <p className="sr" role="status">{isSearching && `${tx(ui.articles.found)}: ${sections[0].items.length}`}</p>
        {sections.map(({ id, label, items }, at) => (
          <section key={id} data-section={id} aria-label={label}>
            {id !== 'found' && <h3>{label}</h3>}
            <div className="grid">
              {items.map((item, i) => (
                <button key={item.id} type="button" data-id={item.id} tabIndex={at === 0 && i === 0 ? 0 : -1} aria-label={item.name[locale]} title={item.name[locale]} aria-pressed={mine.includes(item.id)}>{item.emoji}</button>
              ))}
            </div>
          </section>
        ))}
        {isSearching && !sections[0].items.length && <p className="note">{tx(ui.articles.notFound)}</p>}
      </div>
    </dialog>
  );
}
