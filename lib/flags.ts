import { flag } from 'flags/next';
import { vercelAdapter } from '@flags-sdk/vercel';

export const showProjectsFlag = flag<boolean>({
  key: 'show-projects',
  defaultValue: false,
  description: 'Show the Projects section on the site',
  adapter: vercelAdapter(),
  options: [
    { value: false, label: 'Hidden' },
    { value: true, label: 'Visible' },
  ],
});
