// Watches over config/emoji.json on its own: it knows nothing about the lists in scripts/emoji.mjs.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import catalogue from '../config/emoji.json' with { type: 'json' };
import { emojiId } from '../lib/articleStats.ts';

const items = catalogue.flatMap((category) => category.items);
const all = items.map(([emoji]) => emoji.replaceAll('\uFE0F', ''));
// the only two exceptions
const checked = all.filter((emoji) => !['🆗', '💯'].includes(emoji));
const codes = (emoji) => [...emoji].map((char) => char.codePointAt(0));
const none = (found) => assert.deepEqual(found, []);

test('is big, has the wanted ones, and every id and name once', () => {
  assert.ok(items.length > 1200, String(items.length));
  for (const emoji of ['🍆', '🍑', '🔥', '😂', '❤', '👍', '🧠', '🆗', '💯', '👌', '🙅', '🙆']) assert.ok(all.includes(emoji), emoji);
  assert.equal(new Set(items.map(([emoji]) => emojiId(emoji))).size, items.length);
  for (const locale of [1, 2]) assert.equal(new Set(items.map((item) => item[locale])).size, items.length);
  none(items.filter(([, cs, en]) => !cs || !en));
});

test('has no letters, digits, flags, clocks, arrows, skin tones or signs', () => {
  const ranges = {
    'text and digits': [0x0, 0x200c], 'keycaps': [0x20d0, 0x20ff], 'letter-like': [0x2100, 0x214f], 'arrows': [0x2190, 0x21ff],
    'enclosed': [0x2460, 0x24ff], 'shapes': [0x25a0, 0x25ff], 'more arrows': [0x27f0, 0x297f], 'big shapes': [0x2b00, 0x2b4f],
    'Japanese signs': [0x3000, 0x33ff], 'enclosed letters and flags': [0x1f100, 0x1f2ff], 'skin tones': [0x1f3fb, 0x1f3ff],
    'buttons and signs': [0x1f500, 0x1f506], 'keys with text': [0x1f51e, 0x1f524], 'coloured shapes': [0x1f532, 0x1f53d],
    'clocks': [0x1f550, 0x1f567], 'road signs': [0x1f6ab, 0x1f6ab], 'more signs': [0x1f6ad, 0x1f6b1], 'more shapes': [0x1f7e0, 0x1f7f0], 'tags': [0xe0000, 0xe007f],
  };
  for (const [name, [from, to]] of Object.entries(ranges)) {
    none(checked.filter((emoji) => emoji !== '⭐' && codes(emoji).some((code) => code >= from && code <= to)).map((emoji) => `${name}: ${emoji}`));
  }
});

test('has none of the known look-alikes', () => {
  const banned = '🅰🅱🆎🅾🅿🆑🆒🆓🆔🆕🆖🆘🆙🆚🈁🈂⭕❌❎➕➖➗✖🟰❗❓❕❔‼⁉ℹ™©®Ⓜ💲💱〽♾🔤🔡🔠🔢🔣🔞🏧🚾🚻📛🔰⛎♈♉♊♋♌♍♎♏♐♑♒♓☮✝☪🕉☸✡☯☦♀♂⚧⚕♻⚜🔱🏁🚩🎌🏴🏳⛳⌚⏰⏱⏲🕰⌛⏳🥇🥈🥉🎱🎰🃏🀄📅📆🗓🛑🚏🏪🏦🏨🏥🧭⌨📰🪧💤😴💵💴💶💷💰🤑🤬';
  none([...banned].filter((emoji) => all.some((item) => item.split('\u200D')[0] === emoji)));
});

test('has no name that speaks of letters or signs', () => {
  const words = /\b(letters?|buttons?|signs?|flags?|clock|o’clock|watch|arrow|keycap|digit|number|numbers|symbol|mark|input|squared?|circled?|medium|latin|japanese “|ok|zzz|dollar|yen|euro|pound|currency|heavy|facing right|skin tone|plus|minus|multiply|bus stop|taxi|family|calendar|newspaper)\b/i;
  // only the words are there, not the thing
  const allowed = ['🆗', '💌', '💘', '💋', '🤘', '🔉', '📫', '📪', '📬', '📭', '🏹', '👌', '🙆', '🙆‍♂️', '🙆‍♀️'];
  none(items.filter(([emoji, , en]) => words.test(en) && !allowed.includes(emoji)).map(([emoji, , en]) => `${emoji} ${en}`));
});
