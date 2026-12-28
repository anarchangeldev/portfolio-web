import type { Metadata } from 'next';
import { siteConfig } from '@/config/content';
import { isDraft, projects, slugs, type Slug } from '@/config/site';
import { ProjectPage } from '@/components/site/ProjectPage';
import { fetchReleases, type Releases } from '@/lib/releases';

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug)!;
  const url = `/projects/${slug}`;
  if (isDraft(project)) return { title: project.name, alternates: { canonical: url }, robots: { index: false } };
  const description = project.lead.en;
  // drawn by scripts/og.mjs
  const image = { url: `/share/${slug}.png`, width: 1200, height: 630, alt: `${project.name}. ${project.blurb.en}` };
  return {
    title: project.name,
    description,
    alternates: { canonical: url },
    openGraph: { title: project.name, description, url, type: 'website', siteName: 'anarchangel', images: [image] },
  };
}

export default async function Page({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug)!;
  return <ProjectPage slug={project.slug} releases={await releasesOf(project.slug)} />;
}

/**
 * The page is made during the build and again once an hour. If GitHub fails then, the error stops only that renewal
 * and visitors keep getting the last good page. A build has nothing to fall back on, so it goes on without the section.
 */
async function releasesOf(slug: Slug): Promise<Releases> {
  try {
    return await fetchReleases(slug, siteConfig.socials.github);
  } catch (e) {
    const isRenewal = process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';
    if (isRenewal) throw e;
    console.warn(`No releases for ${slug}: ${e instanceof Error ? e.message : 'unknown error'}`);
    return { list: [] };
  }
}
