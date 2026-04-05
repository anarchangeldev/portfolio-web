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
  description: string;
  url?: string;
}

// Character(s) used as the comment prefix in the TUI aesthetic.
// Shown before comment-style lines (e.g. "// spoken languages", "// no projects yet").
export const commentPrefix = '//';

export const siteConfig = {
  name: 'Lukáš Petráček',
  nickname: 'anarchangel',
  location: 'Czechia',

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
        { name: 'Java',       percent: 90 },
        { name: 'TypeScript', percent: 60 },
        { name: 'SQL',        percent: 70 },
        { name: 'MongoDB',        percent: 80 },
      ],
    },
    {
      category: 'backend',
      items: [
        { name: 'Spring Boot', percent: 75 },
        { name: 'REST APIs',   percent: 100 },
      ],
    },
    {
      category: 'tools',
      items: [
        { name: 'Git',    percent: 75 },
        { name: 'Vaadin',    percent: 60 },
        { name: 'Kubernetes', percent: 60 },
        { name: 'Docker', percent: 50 },
      ],
    },
  ] as SkillCategory[],

  projects: [
    // Uncomment and fill in when you have projects:
    // {
    //   name: 'project-name',
    //   description: 'What this project does and why it matters.',
    //   tags: ['java', 'spring', 'postgres'],
    //   repoUrl: 'https://github.com/USERNAME/repo',
    //   liveUrl: '',
    // },
  ] as Project[],

  experience: [
    {
      name: "Deutsche Börse Group",
      logo: "/logos/DBGLogo.svg",
      role: "Software Engineer",
      stack: ["Java", "Spring Boot", "SQL", "React", "AWS", "GCP"],
      description: "Migrated company infrastrucutre to GCP & created internal tools for managing development environments",
      url: "https://www.deutsche-boerse.com/dbg-en/"
    },
    {
      name: "Solutions For The Masses",
      logo: "/logos/S4MLogo.png",
      period: "ongoing",
      role: "Java Developer",
      stack: ["Java", "Vaadin", "MongoDB", "Kubernetes", "Groovy"],
      description: "Ongoing development of flagship product & customer communications",
      url: "https://media-sol.com"
    }
  ] as Experience[],
};
