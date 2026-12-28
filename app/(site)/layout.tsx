import type { Metadata } from 'next';
import { Figtree, Unbounded } from 'next/font/google';
import './site.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { VercelToolbar } from '@vercel/toolbar/next';
import { LocaleProvider } from '@/components/LocaleProvider';
import { SiteFoot } from '@/components/site/SiteFoot';
import { siteConfig } from '@/config/content';
import { restoreView } from '@/lib/projectViews';

const figtree = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-figtree', display: 'swap' });
const unbounded = Unbounded({ subsets: ['latin', 'latin-ext'], variable: '--font-unbounded', display: 'swap' });

const description = 'Backend developer from Czechia. Java at work, my own tools on the side.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.anarchangel.cz'),
  title: { default: 'Lukáš Petráček', template: '%s · Lukáš Petráček' },
  description,
  openGraph: { title: 'Lukáš Petráček', description, type: 'website', siteName: 'anarchangel' },
};

/** Person schema for rich search snippets */
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  alternateName: siteConfig.nickname,
  jobTitle: 'Backend Developer',
  url: 'https://www.anarchangel.cz',
  sameAs: Object.values(siteConfig.socials),
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${figtree.variable} ${unbounded.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreView }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
        <LocaleProvider>
          {children}
          <SiteFoot />
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
        {process.env.VERCEL_ENV !== 'production' && <VercelToolbar />}
      </body>
    </html>
  );
}
