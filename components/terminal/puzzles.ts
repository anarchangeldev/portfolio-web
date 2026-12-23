import type { Text } from '@/config/site';
import type { Locale } from '@/lib/locales';

/** Three locks of the vault. `answer` is a hash, so reading the source is no shortcut. */
interface Puzzle { file: string; task: Text; hint: Text; answer: number }

export const puzzles: Puzzle[] = [
  {
    file: 'generations.log',
    task: {
      cs: 'Server si pamatuje své starší verze. Jednu někdo smazal ručně. Kterou?',
      en: 'The server remembers its older versions. Somebody deleted one by hand. Which one?',
    },
    hint: { cs: 'Řádky jsou zpřeházené. Seřadit je umí sort.', en: 'The lines are shuffled. sort can fix that.' },
    answer: 124804176,
  },
  {
    file: 'witnesses.txt',
    task: {
      cs: 'Někdo z nich shodil build. Pravdu mluví jen jeden. Kdo to byl?',
      en: 'One of them broke the build. Only one is telling the truth. Who did it?',
    },
    hint: { cs: 'Zkus postupně obvinit každého a spočítej, kolik vět by byla pravda.', en: 'Blame each of them in turn and count how many statements would be true.' },
    answer: 654832931,
  },
  {
    file: 'invoice.csv',
    task: {
      cs: 'Faktura nesedí o korunu. Na kterém řádku je chyba?',
      en: 'The invoice is off by a single crown. Which row is wrong?',
    },
    hint: { cs: 'Součet dole je správně. Kusy krát cena na jednom řádku ne.', en: 'The total at the bottom is right. Quantity times price on one of the rows isn’t.' },
    answer: 127154392,
  },
];

export const generations = [127, 119, 138, 122, 141, 130, 118, 135, 124, 140, 129, 121, 136, 126, 132, 120, 139, 134, 123, 131, 125, 137, 128];

export const witnesses: Record<Locale, string[]> = {
  cs: ['Jarvis:     Byl to Sidequest.', 'Sidequest:  Jarvis lže.', 'Tabule:     Já to nebyla.', 'Server:     Byl to Jarvis.'],
  en: ['Jarvis:     It was Sidequest.', 'Sidequest:  Jarvis is lying.', 'Tabule:     It wasn’t me.', 'Server:     It was Jarvis.'],
};

const rows: [name: Text, quantity: number, price: number, total: number][] = [
  [{ cs: 'káva', en: 'coffee' }, 12, 289, 3468],
  [{ cs: 'gumová kachnička', en: 'rubber duck' }, 7, 149, 1043],
  [{ cs: 'kabel USB', en: 'USB cable' }, 23, 87, 2001],
  [{ cs: 'sešit', en: 'notebook' }, 16, 64, 1024],
  [{ cs: 'samolepky', en: 'sticky notes' }, 38, 29, 1103],
  [{ cs: 'propiska', en: 'pen' }, 45, 17, 765],
  [{ cs: 'klávesnice', en: 'keyboard' }, 3, 1890, 5670],
  [{ cs: 'kytka na stůl', en: 'desk plant' }, 9, 219, 1971],
];

// narrow enough for a phone
const table = (locale: Locale, head: string[], total: string) => [
  head,
  ...rows.map(([name, ...numbers], i) => [i + 1, name[locale], ...numbers].map(String)),
  ['', total, '', '', '17044'],
].map(([row, name, ...numbers]) => row.padEnd(4) + name.padEnd(16) + numbers.map((n, i) => n.padStart(5 + i)).join(''));

export const invoice: Record<Locale, string[]> = {
  cs: table('cs', ['č.', 'položka', 'kusy', 'cena', 'celkem'], 'k úhradě'),
  en: table('en', ['row', 'item', 'qty', 'price', 'total'], 'to pay'),
};

/** FNV-1a. No security here, it only keeps the answers out of plain sight. */
export function hash(lock: number, answer: string) {
  let value = 0x811c9dc5;
  for (const char of `lock ${lock}: ${answer.trim().toLowerCase()}`) value = Math.imul(value ^ char.codePointAt(0)!, 0x01000193);
  return value >>> 0;
}

export const fits = (lock: number, answer: string) => hash(lock, answer) === puzzles[lock - 1].answer;
