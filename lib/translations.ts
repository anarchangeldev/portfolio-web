import type { Locale } from './locales';

export type Translations = {
  experience: { descriptions: Record<string, string> };
};

export const translations: Record<Locale, Translations> = {
  en: {
    experience: {
      descriptions: {
        'deutsche-boerse': 'I moved developers and their virtual machines from an old AWS setup to GCP, so that they worked only there. I also developed an internal dashboard for managing those machines, in Node.js and React.',
        'codeyard':        'I develop an enterprise system for publishers and media: billing, advertising, orders and CRM. It is split into Spring Boot microservices on top of MongoDB, with a Vaadin UI. I work across the whole stack, from the data model to the screen, and deal with customers directly.',
      },
    },
  },
  cs: {
    experience: {
      descriptions: {
        'deutsche-boerse': 'Převedl jsem vývojáře a jejich virtuální stroje ze starého systému na AWS do GCP, takže pak pracovali už jen tam. K tomu jsem vyvíjel interní dashboard na správu těch strojů v Node.js a Reactu.',
        'codeyard':        'Vyvíjím podnikový systém pro vydavatele a média: fakturaci, inzerci, objednávky a CRM. Je rozdělený na mikroslužby ve Spring Bootu nad MongoDB, rozhraní je ve Vaadinu. Dělám na celé cestě od datového modelu po obrazovku a řeším věci i přímo se zákazníky.',
      },
    },
  },
};
