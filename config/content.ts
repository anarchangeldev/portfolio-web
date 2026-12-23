export interface SkillItem {
  name: string;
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

export const siteConfig = {
  name: 'Lukáš Petráček',
  nickname: 'anarchangel',
  /** Shown in the CV only, the site itself uses the contact form */
  email: 'petracek.protocol@gmail.com',
  githubUsername: 'anarchangeldev',

  socials: {
    github: 'https://github.com/anarchangeldev',
    linkedin: 'https://linkedin.com/in/lukas-petracek-zen1th/',
  },

  skills: [
    {
      category: 'languages',
      items: [
        { name: 'Java' },
        { name: 'Kotlin' },
        { name: 'TypeScript' },
        { name: 'SQL' },
        { name: 'MongoDB' },
      ],
    },
    {
      category: 'backend',
      items: [
        { name: 'Spring Boot' },
        { name: 'REST APIs' },
      ],
    },
    {
      category: 'tools',
      items: [
        { name: 'Git' },
        { name: 'Vaadin' },
        { name: 'Kubernetes' },
        { name: 'Docker' },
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
