import type { Metadata } from 'next';
import { projects, slugs } from '@/config/site';
import { ProjectPage } from '@/components/site/ProjectPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug)!;
  const description = project.lead.en;
  const url = `/projects/${slug}`;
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
  return <ProjectPage slug={projects.find((p) => p.slug === slug)!.slug} />;
}
