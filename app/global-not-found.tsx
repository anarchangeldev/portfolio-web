// Two root layouts (site + terminal) mean there is no shared layout to compose a 404 from,
// so unmatched URLs reuse the site layout explicitly.
import type { Metadata } from 'next';
import SiteLayout from './(site)/layout';
import { Lost } from '@/components/site/Lost';

export const metadata: Metadata = { title: '404 · Lukáš Petráček' };

export default function GlobalNotFound() {
  return <SiteLayout><Lost /></SiteLayout>;
}
