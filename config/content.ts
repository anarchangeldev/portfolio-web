export interface SkillItem {
  name: string;
  percent?: number;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Experience {
  name: string;
  logo: string;        // path to file in /public, e.g. '/logos/company.svg'
  role: string;
  from: string;         // 'YYYY-MM'
  to?: string;          // 'YYYY-MM', omit for the current job
  stack: string[];
  description: string;         // English fallback shown when descriptionKey is not set
  descriptionKey?: string;     // key into t.experience.descriptions for translated text
  url?: string;
  main?: boolean;       // auto-selected on load; falls back to the last entry if omitted
}

// ─── Animation timings ────────────────────────────────────────────────────────
// All durations in milliseconds unless the key ends with `S` (seconds).
// Tweak these to speed up or slow down every animated element site-wide.

export const animationConfig = {
  // Boot screen phases
  boot: {
    crtOnMs:          800,   // how long the beam + screen-expand phase lasts
    expandDurationS:  0.7,   // crt-expand CSS animation duration (seconds)
    expandDelayS:     0.1,   // delay before expand starts so beam shows first (seconds)
    beamFadeDurationS: 0.8,  // crt-beam-fade CSS animation duration (seconds)
    typingCharMs:     5,    // ms per character while typing boot lines
    typingLineMs:     68,    // ms pause between lines
    typingBlankLineMs: 30,   // ms pause after blank (empty) lines
    postTypingPauseMs: 475,  // ms pause after last line before collapse
    crtOffMs:         450,   // how long the collapse animation phase lasts
    collapseDurationS: 0.45, // crt-collapse CSS animation duration (seconds)
  },

  // Section command typing ($ whoami, $ ls -la skills/, etc.)
  commandTyping: {
    charMs: 20, // ms per character
  },
};

// Character(s) used as the comment prefix in the TUI aesthetic.
// Shown before comment-style lines (e.g. "// spoken languages", "// no projects yet").
export const commentPrefix = '//';

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
  /** Key into t.testimonials.quotes for translated text (optional) */
  quoteKey?: string;
}

export const siteConfig = {
  name: 'Lukáš Petráček',
  nickname: 'anarchangel',
  location: 'Czechia',
  /** Shown in the CV only, the site itself uses the contact form */
  email: 'petracek.protocol@gmail.com',
  githubUsername: 'anarchangeldev',

  /** Path to CV/resume PDF in /public. Leave empty to hide the download button. */
  cvUrl: '/media/lukas-petracek-cv-en.pdf',

  /** "Now" status — what you're currently up to. Leave text empty to hide. */
  now: {
    text: 'Redesigning this portfolio.',
    updatedAt: '2026-12',
  },

  testimonials: [] as Testimonial[],

  socials: {
    github: 'https://github.com/anarchangeldev',
    linkedin: 'https://linkedin.com/in/lukas-petracek-zen1th/',
  },

  languages: [
    { name: 'Czech',   level: 'Native' },
    { name: 'English', level: 'Native' },
  ],

  skills: [
    {
      category: 'languages',
      items: [
        { name: 'Java',       percent: 95 },
        { name: 'Kotlin',       percent: 70 },
        { name: 'TypeScript', percent: 75 },
        { name: 'SQL',        percent: 70 },
        { name: 'MongoDB',        percent: 80 },
      ],
    },
    {
      category: 'backend',
      items: [
        { name: 'Spring Boot', percent: 90 },
        { name: 'REST APIs',   percent: 100 },
      ],
    },
    {
      category: 'tools',
      items: [
        { name: 'Git',    percent: 90 },
        { name: 'Vaadin',    percent: 60 },
        { name: 'Kubernetes', percent: 60 },
        { name: 'Docker', percent: 50 },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      name: "Deutsche Börse Group",
      logo: "/logos/DBGLogo.svg",
      role: "Junior Developer",
      from: "2022-09",
      to: "2023-06",
      stack: ["Java", "Spring Boot", "SQL", "Node.js", "React", "AWS", "GCP"],
      description: "Moved developers and their virtual machines from AWS to GCP and developed an internal dashboard for managing them",
      descriptionKey: "deutsche-boerse",
      url: "https://www.deutsche-boerse.com/dbg-en/"
    },
    {
      name: "CODEYARD s.r.o.",
      logo: "/logos/S4MLogo.png",
      from: "2024-03",
      role: "Java Developer",
      stack: ["Java", "Spring Boot", "Vaadin", "MongoDB", "Kubernetes", "Groovy"],
      description: "Enterprise system for publishers and media: billing, advertising, orders and CRM",
      descriptionKey: "codeyard",
      url: "https://media-sol.com",
      main: true,
    }
  ] as Experience[],
};
