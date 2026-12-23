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
  return { title: project.name, description: project.lead.en, alternates: { canonical: `/projects/${slug}` } };
}

export default async function Page({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params;
  return <ProjectPage slug={projects.find((p) => p.slug === slug)!.slug} />;
}
