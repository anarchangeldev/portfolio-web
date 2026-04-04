import type { Locale } from './locales';

export type Translations = {
  site: {
    jobTitle: string;
    bio: string;
  };
  nav: {
    about: string;
    skills: string;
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
  projects: {
    empty: {
      // stored WITHOUT the // prefix — JSX renders // separately
      noProjects: string;
      addEntry: string;
      hiddenInProd: string;
    };
  };
  contact: {
    fields: {
      name: string;
      email: string;
      message: string;
    };
    // fieldId is the HTML id attribute (always English: 'name', 'email', 'message')
    placeholder: (fieldId: string) => string;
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
    about:   'about',
    skills:  'skills',
    contact: 'contact',
  },
  hero: {
    scrollHint: 'scroll down ↓',
  },
  about: {
    spokenLanguages: '// spoken languages',
    labels: {
      name:     'name',
      alias:    'alias',
      role:     'role',
      location: 'location',
    },
  },
  projects: {
    empty: {
      noProjects:   'no projects yet',
      addEntry:     'add entries to config/content.ts to show them here',
      hiddenInProd: 'this section is hidden in production',
    },
  },
  contact: {
    fields: {
      name:    'name',
      email:   'email',
      message: 'message',
    },
    placeholder: (fieldId) =>
      fieldId === 'message' ? '// your message here' : `// ${fieldId}`,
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
    altContact: '// or reach me directly:',
  },
};

const cs: Translations = {
  site: {
    jobTitle: 'Backend inženýr',
    bio: 'Backend vývojář zaměřený na budování spolehlivých a škálovatelných systémů. Vášnivý zastánce čisté architektury a dobře navržených API. Když zrovna nepíšu Javu, prozkoumávám TypeScript.',
  },
  nav: {
    about:   'o mně',
    skills:  'dovednosti',
    contact: 'kontakt',
  },
  hero: {
    scrollHint: 'dolů ↓',
  },
  about: {
    spokenLanguages: '// mluvené jazyky',
    labels: {
      name:     'jméno',
      alias:    'alias',
      role:     'role',
      location: 'lokace',
    },
  },
  projects: {
    empty: {
      noProjects:   'zatím žádné projekty',
      addEntry:     'přidej záznamy do config/content.ts',
      hiddenInProd: 'tato sekce je v produkci skrytá',
    },
  },
  contact: {
    fields: {
      name:    'jméno',
      email:   'email',
      message: 'zpráva',
    },
    placeholder: (fieldId) =>
      fieldId === 'message' ? '// tvoje zpráva zde' : `// ${fieldId}`,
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
    altContact: '// nebo mě kontaktuj přímo:',
  },
};

export const translations: Record<Locale, Translations> = { en, cs };
