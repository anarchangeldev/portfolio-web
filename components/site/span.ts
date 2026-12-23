import type { Experience } from '@/config/content';

const month = (value: string) => value.split('-').reverse().map(Number).join('/');

/** "9/2022 – 7/2023", or up to `now` for the current job. */
export function span({ from, to }: Experience, now: string) {
  return `${month(from)} – ${to ? month(to) : now}`;
}
