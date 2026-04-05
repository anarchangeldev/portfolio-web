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
};
