// TEXTS THAT LUKÁŠ HAS NOT APPROVED YET. Nothing else on the site is a draft.
// While a project is here, its page stays out of search engines, the sitemap and the share images.
// Once he approves the wording: move the texts to config/site.ts, the sections to the project page, and delete the entry.
import type { Text } from './site';

export const drafts = {
  hashheater: {
    /** one line on the tile */
    blurb: { cs: 'Počítač stejně topí. Tak ať u toho aspoň maká.', en: 'Your PC heats the room anyway. Might as well make it work for it.' },
    /** the opening of the project page */
    lead: {
      cs: 'Rozbil se nám kotel a přímotop je strašně drahý. Pak mi došlo, že jedno topení už pod stolem mám.',
      en: 'Our boiler broke and running a space heater costs a fortune. Then I realised I already had a heater under my desk.',
    },
    /** what HashHeater "says" in the hero and in the terminal */
    says: { cs: 'Topím. A počítám, kolik.', en: 'Heating. And keeping count.' },
  },
  dl: {
    /** the card in the list of all projects */
    blurb: {
      cs: 'Claude pořád něco stahuje. Teď aspoň vím co. Postup, rychlost a zbývající čas přímo vedle chatu.',
      en: 'Claude is always downloading something. Now I know what. Progress, speed and time left, right next to the chat.',
    },
  },
} satisfies Record<string, Record<string, Text>>;

/** Sections of the HashHeater page. The last one is a plan, so it has to stay in the future tense. */
export const hashheaterSections: [title: Text, text: Text][] = [
  [{ cs: 'Přímotop, který umí počítat', en: 'A space heater that can do maths' }, {
    cs: 'Co si počítač vezme ze zásuvky, to nakonec skončí jako teplo v pokoji. Z jedné kilowatthodiny ho udělá stejně jako přímotop. Jenže přímotop u toho nic nespočítá.',
    en: 'Whatever a computer takes from the socket ends up as heat in the room. One kilowatt-hour gives you as much of it as a space heater would. The space heater just doesn’t compute anything along the way.',
  }],
  [{ cs: 'Co už umí', en: 'What it does now' }, {
    cs: 'Ukáže, kolik wattů zrovna topí, jak rychle se pokoj ohřeje a na kolik stupňů to vůbec může dotáhnout. A když je počítačů doma víc, sečte je dohromady.',
    en: 'It shows how many watts are heating the room right now, how fast the room will warm up and how far it can get. With more computers at home, it adds them up.',
  }],
  [{ cs: 'Co přijde', en: 'What’s next' }, {
    cs: 'Dát tomu teplu práci. Buď si na sebe počítač něco vydělá, nebo bude počítat pro vědu a pomůže světu. Topit bude tak jako tak.',
    en: 'Giving that heat a job. The computer either earns a little back, or crunches numbers for science and helps the world. It’ll be warm either way.',
  }],
];
