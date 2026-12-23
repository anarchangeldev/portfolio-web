import type { Locale } from './locales';

export type Translations = {
  site: {
    jobTitle: string;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    scrollHint: string;
  };
  about: {
    spokenLanguages: string;
    labels: {
      name: string;
      alias: string;
      role: string;
      location: string;
    };
  };
  experience: {
    clickHint: string;
    labels: {
      role: string;
      period: string;
      stack: string;
      url: string;
    };
    descriptions: Record<string, string>;
  };
  testimonials: {
    quotes: Record<string, string>;
  };
  contact: {
    fields: {
      name: string;
      email: string;
      message: string;
    };
    submit: string;
    sending: string;
    success: {
      message: string;
      sendAnother: string;
    };
    error: {
      failed: string;
      noId: string;
    };
    altContact: string;
  };
};

const en: Translations = {
  site: {
    jobTitle: 'Backend Engineer',
  },
  nav: {
    home:       'home',
    about:      'about',
    skills:     'skills',
    experience: 'experience',
    projects:   'projects',
    contact:    'contact',
  },
  hero: {
    scrollHint: 'scroll down ↓',
  },
  about: {
    spokenLanguages: 'spoken languages',
    labels: {
      name:     'name',
      alias:    'alias',
      role:     'role',
      location: 'location',
    },
  },
  experience: {
    clickHint: 'select an entry to view details',
    labels: {
      role:   'role',
      period: 'period',
      stack:  'stack',
      url:    'url',
    },
    descriptions: {
      'deutsche-boerse': 'I moved developers and their virtual machines from an old AWS setup to GCP, so that they worked only there. I also developed an internal dashboard for managing those machines, in Node.js and React.',
      'codeyard':        'I develop an enterprise system for publishers and media: billing, advertising, orders and CRM. It is split into Spring Boot microservices on top of MongoDB, with a Vaadin UI. I work across the whole stack, from the data model to the screen, and deal with customers directly.',
    },
  },
  testimonials: {
    quotes: {},
  },
  contact: {
    fields: {
      name:    'name',
      email:   'email',
      message: 'message',
    },
    submit:  '[ send_message ]',
    sending: '[ sending... ]',
    success: {
      message:     '> Message sent successfully.',
      sendAnother: '> send another',
    },
    error: {
      failed: 'Submission failed. Try again.',
      noId:   'NEXT_PUBLIC_FORMSPREE_ID not set in .env.local',
    },
    altContact: 'or reach me directly:',
  },
};

const cs: Translations = {
  site: {
    jobTitle: 'Backend inženýr',
  },
  nav: {
    home:       'domů',
    about:      'o mně',
    skills:     'dovednosti',
    experience: 'zkušenosti',
    projects:   'projekty',
    contact:    'kontakt',
  },
  hero: {
    scrollHint: 'dolů ↓',
  },
  about: {
    spokenLanguages: 'mluvené jazyky',
    labels: {
      name:     'jméno',
      alias:    'alias',
      role:     'role',
      location: 'lokace',
    },
  },
  experience: {
    clickHint: 'vyber záznam pro zobrazení detailů',
    labels: {
      role:   'role',
      period: 'období',
      stack:  'stack',
      url:    'odkaz',
    },
    descriptions: {
      'deutsche-boerse': 'Převedl jsem vývojáře a jejich virtuální stroje ze starého systému na AWS do GCP, takže pak pracovali už jen tam. K tomu jsem vyvíjel interní dashboard na správu těch strojů v Node.js a Reactu.',
      'codeyard':        'Vyvíjím podnikový systém pro vydavatele a média: fakturaci, inzerci, objednávky a CRM. Je rozdělený na mikroslužby ve Spring Bootu nad MongoDB, rozhraní je ve Vaadinu. Dělám na celé cestě od datového modelu po obrazovku a řeším věci i přímo se zákazníky.',
    },
  },
  testimonials: {
    quotes: {},
  },
  contact: {
    fields: {
      name:    'jméno',
      email:   'email',
      message: 'zpráva',
    },
    submit:  '[ odeslat_zprávu ]',
    sending: '[ odesílám... ]',
    success: {
      message:     '> Zpráva úspěšně odeslána.',
      sendAnother: '> odeslat další',
    },
    error: {
      failed: 'Odeslání selhalo. Zkus to znovu.',
      noId:   'NEXT_PUBLIC_FORMSPREE_ID není nastaveno v .env.local',
    },
    altContact: 'nebo mě kontaktuj přímo:',
  },
};

export const translations: Record<Locale, Translations> = { en, cs };
