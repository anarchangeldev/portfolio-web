import type { Metadata } from 'next';
import { JetBrains_Mono, Fira_Code } from 'next/font/google';
import './globals.css';
import { themes } from '@/lib/themes';
import { ThemeProvider } from '@/components/ThemeProvider';
import { FontProvider } from '@/components/FontProvider';
import { LocaleProvider } from '@/components/LocaleProvider';
import { Navbar } from '@/components/Navbar';
import { BootScreen } from '@/components/BootScreen';
import { CRTOverlay } from '@/components/CRTOverlay';
import { ScrollBar } from '@/components/ScrollBar';
import { Analytics } from '@vercel/analytics/next';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-firacode',
  display: 'swap',
});

/** Generate theme CSS from the single source of truth in lib/themes.ts */
function generateThemeCSS(): string {
  return themes
    .map((theme) => {
      const { bg, surface, primary, secondary, accent, border, muted, textBody } = theme.colors;
      const block = `[data-theme="${theme.id}"] {
  --bg:          ${bg};
  --surface:     ${surface};
  --primary:     ${primary};
  --secondary:   ${secondary};
  --accent:      ${accent};
  --border:      ${border};
  --muted:       ${muted};
  --text-body:   ${textBody};
  --crt-enabled: ${theme.crtEnabled ? 1 : 0};
}`;
      // Matrix is also the default — duplicate as :root so nothing is unstyled on SSR
      return theme.id === 'matrix' ? `:root { --crt-enabled: 1; }\n${block}` : block;
    })
    .join('\n');
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.anarchangel.cz'),
  title: 'anarchangel — Lukáš Petráček',
  description: 'Backend engineer from Czechia. Java, TypeScript, and good systems.',
  openGraph: {
    title: 'anarchangel — Lukáš Petráček',
    description: 'Backend engineer from Czechia. Java, TypeScript, and good systems.',
    type: 'website',
    url: 'https://www.anarchangel.cz',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="matrix"
      suppressHydrationWarning
      className={`${jetbrainsMono.variable} ${firaCode.variable}`}
    >
      <head>
        {/* Theme CSS — generated from lib/themes.ts so colors have a single source of truth */}
        <style dangerouslySetInnerHTML={{ __html: generateThemeCSS() }} />
        {/* Restore theme, font, and locale from localStorage before first paint — prevents flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                if (t) document.documentElement.setAttribute('data-theme', t);
              } catch(e) {}
              try {
                var f = localStorage.getItem('font');
                if (f) document.documentElement.setAttribute('data-font', f);
              } catch(e) {}
              try {
                var l = localStorage.getItem('locale');
                if (l === 'cs') document.documentElement.lang = 'cs';
              } catch(e) {}
            `,
          }}
        />
        {/* Structured data — Person schema for rich search snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Lukáš Petráček',
              alternateName: 'anarchangel',
              jobTitle: 'Backend Engineer',
              url: 'https://www.anarchangel.cz',
              sameAs: [
                'https://github.com/anarchangeldev',
                'https://linkedin.com/in/lukas-petracek-zen1th/',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen">
        <ThemeProvider>
          <FontProvider>
            <LocaleProvider>
              <BootScreen />
              <Navbar />
              <CRTOverlay />
              <ScrollBar />
              <div id="crt-content">
                {children}
              </div>
            </LocaleProvider>
          </FontProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
