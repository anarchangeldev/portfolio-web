export interface SkillItem {
  name: string;
  percent?: number;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  name: string;
  logo: string;        // path to file in /public, e.g. '/logos/company.svg'
  role: string;
  period?: string;      // e.g. '2022-06 → 2024-01'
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
  githubUsername: 'anarchangeldev',

  /** Path to CV/resume PDF in /public. Leave empty to hide the download button. */
  cvUrl: '',

  /** "Now" status — what you're currently up to. Leave text empty to hide. */
  now: {
    text: 'Building my portfolio site with Next.js and a TUI aesthetic.',
    updatedAt: '2026-04',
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

  projects: [
    {
      name: 'portfolio-web',
      description: 'This portfolio site — built with Next.js, TypeScript, Tailwind CSS v4, and a TUI/terminal aesthetic.',
      tags: ['next.js', 'typescript', 'tailwind'],
      repoUrl: 'https://github.com/anarchangeldev/portfolio-web',
    },
  ] as Project[],

  experience: [
    {
      name: "Deutsche Börse Group",
      logo: "/logos/DBGLogo.svg",
      role: "Software Engineer",
      stack: ["Java", "Spring Boot", "SQL", "React", "AWS", "GCP"],
      description: "Migrated company infrastructure to GCP & created internal tools for managing development environments",
      descriptionKey: "deutsche-boerse",
      url: "https://www.deutsche-boerse.com/dbg-en/"
    },
    {
      name: "Solutions For The Masses",
      logo: "/logos/S4MLogo.png",
      period: "ongoing",
      role: "Java Developer",
      stack: ["Java", "Vaadin", "MongoDB", "Kubernetes", "Groovy"],
      description: "Ongoing development of flagship product & customer communications",
      descriptionKey: "s4m",
      url: "https://media-sol.com",
      main: true,
    }
  ] as Experience[],
};
