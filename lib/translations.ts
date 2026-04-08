import type { Locale } from './locales';

export type Translations = {
  site: {
    jobTitle: string;
    bio: string;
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
  projects: {
    empty: {
      // stored WITHOUT the // prefix — JSX renders // separately
      noProjects: string;
      addEntry: string;
      hiddenInProd: string;
    };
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
    bio: 'Backend developer focused on building reliable, scalable systems. Passionate about clean architecture and well-crafted APIs. When not writing Java, I explore TypeScript on the side.',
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
      'deutsche-boerse': 'Migrated company infrastructure to GCP & created internal tools for managing development environments.',
      's4m':             'Ongoing development of flagship product & customer communications.',
    },
  },
  projects: {
    empty: {
      noProjects:   'no projects yet',
      addEntry:     'add entries to config/content.ts to show them here',
      hiddenInProd: 'this section is hidden in production',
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
    bio: 'Backend vývojář zaměřený na budování spolehlivých a škálovatelných systémů. Vášnivý zastánce čisté architektury a dobře navržených API. Když zrovna nepíšu Javu, prozkoumávám TypeScript.',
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
      'deutsche-boerse': 'Migroval jsem infrastrukturu společnosti na GCP a vytvořil interní nástroje pro správu vývojových prostředí.',
      's4m':             'Průběžný vývoj vlajkového produktu a komunikace se zákazníky.',
    },
  },
  projects: {
    empty: {
      noProjects:   'zatím žádné projekty',
      addEntry:     'přidej záznamy do config/content.ts',
      hiddenInProd: 'tato sekce je v produkci skrytá',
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
