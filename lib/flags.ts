import { flag } from 'flags/next';
import { vercelAdapter } from '@flags-sdk/vercel';
import { themes } from '@/lib/themes';

export const showWhoamiFlag = flag<boolean>({
  key: 'show-whoami',
  defaultValue: true,
  description: 'Show the About (whoami) section',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});

export const showSkillsFlag = flag<boolean>({
  key: 'show-skills',
  defaultValue: true,
  description: 'Show the Skills section',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});

export const showExperienceFlag = flag<boolean>({
  key: 'show-experience',
  defaultValue: true,
  description: 'Show the Experience section',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});

export const showProjectsFlag = flag<boolean>({
  key: 'show-projects',
  defaultValue: false,
  description: 'Show the Projects section',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});

export const showContactFlag = flag<boolean>({
  key: 'show-contact',
  defaultValue: true,
  description: 'Show the Contact section',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});

/* ─── String flags — configurable from the Vercel dashboard ──────────── */

export const defaultThemeFlag = flag<string>({
  key: 'default-theme',
  defaultValue: 'matrix',
  description: 'Default theme for new visitors (no localStorage)',
  adapter: vercelAdapter(),
  options: themes.map((t) => ({ value: t.id, label: t.label })),
});

export const defaultLocaleFlag = flag<string>({
  key: 'default-locale',
  defaultValue: 'en',
  description: 'Default locale for new visitors (no localStorage)',
  adapter: vercelAdapter(),
  options: [
    { value: 'en', label: 'English' },
    { value: 'cs', label: 'Czech' },
  ],
});
