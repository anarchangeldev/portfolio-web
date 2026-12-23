import { siteConfig } from '@/config/content';
import { cvFile, projects, ui, type Slug } from '@/config/site';
import type { Locale } from '@/lib/locales';
import { translations } from '@/lib/translations';
import { span } from '@/components/site/span';
import { generations, invoice, witnesses, puzzles } from './puzzles';

export type Color = 'main' | 'good' | 'link' | 'dim';

/** A piece of output. `run` makes it a button that types the command, `art` draws a project's picture. */
export interface Span { text: string; color?: Color; run?: string; href?: string; art?: Slug }
export type Line = Span[];

export interface File { lines: Line[]; href?: string }
export interface Dir { children: Record<string, Entry>; locked?: boolean }
export type Entry = File | Dir;

export const isDir = (entry: Entry): entry is Dir => 'children' in entry;

export const line = (text = '', color?: Color): Line => [{ text, color }];
export const textOf = (l: Line) => l.map((s) => s.text).join('');
const pair = (key: string, value: Span): Line => [{ text: key.padEnd(11), color: 'dim' }, value];
const link = (href: string): Span => ({ text: href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''), href, color: 'link' });

/** The visitor's home directory, built from the same texts as the rest of the site. */
export function home(locale: Locale, solved: number[]): Dir {
  const cs = locale === 'cs';
  const isOpen = solved.length === puzzles.length;

  return {
    children: {
      about: {
        lines: [
          line(ui.about.lead[locale]),
          line(),
          line(ui.about.more[locale]),
          line(),
          ...ui.about.facts.map(([term, value]) => pair(term[locale], { text: value[locale] })),
        ],
        href: '/#about',
      },
      experience: {
        children: Object.fromEntries(siteConfig.experience.map((job) => [
          job.descriptionKey!,
          {
            lines: [
              line(job.name, 'main'),
              line(`${job.role}, ${span(job, ui.now[locale])}`, 'dim'),
              line(),
              line(translations[locale].experience.descriptions[job.descriptionKey!]),
              line(),
              line(job.stack.join(', '), 'good'),
            ],
            href: job.url,
          },
        ])),
      },
      projects: {
        children: Object.fromEntries(projects.map((p) => [
          p.slug,
          {
            lines: [
              [{ text: '', art: p.slug, run: `open ${p.slug}` }],
              line(p.name, 'main'),
              line(p.lead[locale]),
              line(),
              line(p.stack, 'good'),
              [{ text: cs ? 'Celá stránka: ' : 'The whole page: ', color: 'dim' }, { text: `open ${p.slug}`, run: `open ${p.slug}`, color: 'link' }],
              ...(p.repo ? [[{ text: `${ui.code[locale]}: `, color: 'dim' as const }, link(`${siteConfig.socials.github}/${p.repo}`)]] : []),
            ],
            href: `/projects/${p.slug}`,
          },
        ])),
      },
      puzzles: {
        children: {
          'generations.log': { lines: generations.map((n) => line(`generation ${n}  ok`)) },
          'witnesses.txt': { lines: witnesses[locale].map((text) => line(text)) },
          'invoice.csv': { lines: invoice[locale].map((text) => line(text)) },
        },
      },
      vault: {
        locked: !isOpen,
        children: {
          letter: {
            lines: (cs
              ? ['Cvaklo to.', '', 'Prošel jsi log, rozsoudil hádku a našel korunu.', 'Přesně kvůli téhle chvíli mám hádanky rád.', '', 'Napiš mi a začni slovem CVAK. Budu vědět, s kým mluvím.']
              : ['It clicked.', '', 'You went through a log, settled an argument and found the crown.', 'This moment is exactly why I love puzzles.', '', 'Write to me and start with the word CLICK. I’ll know who I’m talking to.']
            ).map((text, i) => line(text, i === 0 ? 'main' : undefined)).concat([line(), [{ text: 'mail', run: 'mail', color: 'link' }]]),
          },
          gold: { lines: [[{ text: 'theme gold', run: 'theme gold', color: 'link' }]] },
        },
      },
      contact: {
        lines: [
          line(ui.contact.lead[locale]),
          line(),
          pair('LinkedIn', link(siteConfig.socials.linkedin)),
          pair('GitHub', link(siteConfig.socials.github)),
          pair(cs ? 'Odsud' : 'From here', { text: 'mail', run: 'mail', color: 'link' }),
        ],
        href: '/#contact',
      },
      'cv.pdf': {
        lines: [[{ text: cs ? 'PDF se v terminálu čte špatně. ' : 'A PDF doesn’t read well in a terminal. ' }, { text: 'open cv.pdf', run: 'open cv.pdf', color: 'link' }]],
        href: cvFile(locale),
      },
    },
  };
}
