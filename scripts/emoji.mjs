// Writes config/emoji.json, the catalogue of reactions under the articles.
// Emoji and their order come from Unicode, Czech and English names from CLDR (licence in config/emoji.LICENSE.txt).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const EMOJI = 'https://unicode.org/Public/emoji/16.0/emoji-test.txt';
const CLDR = 'https://cdn.jsdelivr.net/npm/cldr-annotations';
const LICENSE = 'https://www.unicode.org/license.txt';
/** Newer ones are still missing on many phones. */
const NEWEST = 15.1;

// Nobody may spell a word out of the reactions, so nothing with letters, digits, signs, flags, clocks or arrows gets in.
const groups = {
  'Smileys & Emotion': 'smileys',
  'People & Body': 'people',
  'Animals & Nature': 'nature',
  'Food & Drink': 'food',
  'Travel & Places': 'travel',
  Activities: 'activities',
  Objects: 'objects',
};
// Symbols are out as a whole; hearts belong to smileys. So is everything that shows the time.
const bannedSubgroups = ['time', 'keycap', 'alphanum', 'arrow'];
const banned = new Set([
  '💤', '😴', '🤬', '🤑', '❣', '💢', '👌', '🙅', '🙆', // inscriptions, punctuation, signs, and hands saying OK or X
  '🧭', '🏥', '🏦', '🏨', '🏩', '🏪', '🏫', '🏣', '🏧', '🚏', '🛑', '🚕', '🚖', '🚑', '🚓', '🚔', // written on buildings, signs and cars
  '🎱', '🎰', '🃏', '🀄', '🥇', '🥈', '🥉', '🎫', '🎟', '♠', '♥', '♦', '♣', '⛳', // digits, letters, suits, a flag
  '⌨', '📀', '📼', '📟', '📰', '🗞', '📅', '📆', '🗓', '📇', '📧', '📤', '📥', '📩', '📲', '🛗', '🪪', '🪦', '🪧', '🧧', '⛑', // letters, digits, arrows, crosses
  '💰', '💴', '💵', '💶', '💷', '💸', '💹', '🧾', // currency signs
  '🔋', '🪫', // plus and minus
]);

// The only two with an inscription that may stay: 💯, which is among the smileys anyway, and one from the symbols.
const exceptions = { '🆗': 'smileys' };

const load = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
};
const bare = (emoji) => emoji.replaceAll('\uFE0F', '');

async function names(locale) {
  const [basic, derived] = await Promise.all([
    load(`${CLDR}-full@46.0.0/annotations/${locale}/annotations.json`).then((r) => r.json()),
    load(`${CLDR}-derived-full@46.0.0/annotationsDerived/${locale}/annotations.json`).then((r) => r.json()),
  ]);
  return { ...basic.annotations.annotations, ...derived.annotationsDerived.annotations };
}

const [list, cs, en, license] = await Promise.all([load(EMOJI).then((r) => r.text()), names('cs'), names('en'), load(LICENSE).then((r) => r.text())]);

/** Words to search by that the name doesn't already have. */
function words({ default: keywords = [], tts: [name] }) {
  const known = new Set(name.toLowerCase().split(/[\s,:–-]+/));
  const more = keywords.join(' ').toLowerCase().split(/[\s,:–-]+/);
  return [...new Set(more)].filter((word) => word.length > 1 && !known.has(word)).join(' ');
}

const catalogue = Object.values(groups).map((id) => ({ id, items: [] }));
let group;
let subgroup;
for (const line of list.split('\n')) {
  if (line.startsWith('# group: ')) group = groups[line.slice(9)];
  if (line.startsWith('# subgroup: ')) subgroup = line.slice(12);
  const [, codes, version] = line.match(/^([\dA-F ]+?)\s*; fully-qualified\s*# \S+ E([\d.]+) /) ?? [];
  if (!codes || Number(version) > NEWEST) continue;
  // skin tones, and pairs with an arrow or a square (person facing right, black cat, lime): old devices draw the two apart
  if (/\b(1F3F[B-F]|27A1|219[45]|2B1B|1F7E[\dA-F])\b/.test(codes)) continue;

  const emoji = String.fromCodePoint(...codes.split(' ').map((code) => parseInt(code, 16)));
  const key = bare(emoji);
  const category = exceptions[key] ?? (bannedSubgroups.includes(subgroup) ? undefined : group);
  if (!category) continue;
  // the pair, the couple and the kiss start with the same people, so a family is known by a child in it
  if (/^(?:👪|.*\u200D[👦👧🧒])/u.test(key)) continue; // drawn like signs
  if (banned.has(key) || banned.has(key.split('\u200D')[0])) continue;
  if (!cs[key]?.tts || !en[key]?.tts) throw new Error(`No name for ${emoji}`);
  catalogue.find(({ id }) => id === category).items.push([emoji, cs[key].tts[0], en[key].tts[0], words(cs[key]), words(en[key])]);
}

const file = (name) => fileURLToPath(new URL(`../config/${name}`, import.meta.url));
const lines = catalogue.map(({ id, items }) => `{"id":"${id}","items":[\n${items.map((item) => JSON.stringify(item)).join(',\n')}\n]}`);
writeFileSync(file('emoji.json'), `[\n${lines.join(',\n')}\n]\n`);
writeFileSync(file('emoji.LICENSE.txt'), `config/emoji.json is made from the Unicode data files ${EMOJI}\nand CLDR 46 annotations, under this licence:\n\n${license}`);
console.log(catalogue.map(({ id, items }) => `${id} ${items.length}`).join(', '));
