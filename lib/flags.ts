import { flag } from '@vercel/flags/next';

export const showProjectsFlag = flag<boolean>({
  key: 'show-projects',
  defaultValue: false,
  description: 'Show the Projects section on the site',
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
  decide() {
    return this.defaultValue ?? false;
  },
});
