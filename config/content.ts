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

export const siteConfig = {
  name: 'Lukáš Petráček',
  nickname: 'anarchangel',
  location: 'Czechia',
  title: 'Backend Engineer',
  bio: 'Backend developer focused on building reliable, scalable systems. Passionate about clean architecture and well-crafted APIs. When not writing Java, I explore TypeScript on the side.',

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
        { name: 'Java',       percent: 80 },
        { name: 'TypeScript', percent: 60 },
        { name: 'SQL',        percent: 70 },
      ],
    },
    {
      category: 'backend',
      items: [
        { name: 'Spring Boot', percent: 75 },
        { name: 'REST APIs',   percent: 80 },
      ],
    },
    {
      category: 'tools',
      items: [
        { name: 'Git',    percent: 75 },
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
