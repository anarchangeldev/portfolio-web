import type { Metadata } from 'next';
import { JetBrains_Mono, Unbounded } from 'next/font/google';
import './terminal.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { VercelToolbar } from '@vercel/toolbar/next';
import { LocaleProvider } from '@/components/LocaleProvider';
import { defaultTheme, themes } from '@/lib/themes';

const jetbrains = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-jetbrains', display: 'swap' });
const unbounded = Unbounded({ subsets: ['latin', 'latin-ext'], variable: '--font-unbounded', display: 'swap' });

const description = 'A real shell with files, pipes and a vault behind three puzzles.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.anarchangel.cz'),
  title: 'Terminal · Lukáš Petráček',
  description,
  // The same content as the site, which owns the search results
  robots: { index: false },
  alternates: { canonical: '/terminal' },
  openGraph: { title: 'Terminal · Lukáš Petráček', description, type: 'website', url: 'https://www.anarchangel.cz/terminal', siteName: 'anarchangel' },
};

const themeCSS = themes.map(({ id, colors: c }) => `[data-theme="${id}"] {
  --t-bg: ${c.bg}; --t-surface: ${c.surface}; --t-main: ${c.primary}; --t-good: ${c.secondary};
  --t-link: ${c.accent}; --t-dim: ${c.muted}; --t-text: ${c.textBody};
}`).join('\n');

// Applies the saved theme before the first paint
const restoreTheme = `try{var t=localStorage.getItem('theme');if(${JSON.stringify(themes.map((t) => t.id))}.includes(t))document.documentElement.dataset.theme=t}catch(e){}`;

export default function TerminalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning className={`${jetbrains.variable} ${unbounded.variable}`}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: themeCSS }} />
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        <LocaleProvider>{children}</LocaleProvider>
        <Analytics />
        <SpeedInsights />
        {process.env.VERCEL_ENV !== 'production' && <VercelToolbar />}
      </body>
    </html>
  );
}
