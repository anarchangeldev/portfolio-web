import type { Metadata } from 'next';
import { About } from '@/components/site/About';
import { Calm } from '@/components/site/Calm';
import { HeroOrbit } from '@/components/site/HeroOrbit';
import { ProjectTiles } from '@/components/site/ProjectTiles';
import { SiteHead } from '@/components/site/SiteHead';
import { fetchContributions } from '@/lib/github';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const weeks = await fetchContributions();
  // The sketched graph is for the prototype only, the live site never shows made-up data
  const showGraph = weeks !== null || process.env.VERCEL_ENV !== 'production';

  return (
    <>
      <SiteHead tone="sun" />
      <main id="obsah">
        <HeroOrbit />
        <ProjectTiles />
        <About />
        <Calm weeks={weeks} showGraph={showGraph} />
      </main>
    </>
  );
}
