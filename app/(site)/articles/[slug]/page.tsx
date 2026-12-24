import type { Metadata } from 'next';
import { articles } from '@/config/articles';
import { siteConfig } from '@/config/content';
import { ArticlePage } from '@/components/site/ArticlePage';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/articles/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const { title, lead, date } = articles.find((a) => a.slug === slug)!;
  const url = `/articles/${slug}`;
  // drawn by scripts/og.mjs
  const image = { url: `/share/article-${slug}.png`, width: 1200, height: 630, alt: title.en };
  return {
    title: title.en,
    description: lead.en,
    alternates: { canonical: url },
    openGraph: { title: title.en, description: lead.en, url, type: 'article', publishedTime: date, authors: [siteConfig.name], siteName: 'anarchangel', images: [image] },
  };
}

export default async function Page({ params }: PageProps<'/articles/[slug]'>) {
  const { slug } = await params;
  const index = articles.findIndex((a) => a.slug === slug);
  const { slug: nextSlug, about, date, title, lead } = articles[(index + 1) % articles.length];
  return <ArticlePage key={slug} article={articles[index]} next={{ slug: nextSlug, about, date, title, lead }} />;
}
