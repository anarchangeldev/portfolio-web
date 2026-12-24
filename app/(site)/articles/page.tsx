import type { Metadata } from 'next';
import { articles } from '@/config/articles';
import { ui } from '@/config/site';
import { ArticleList } from '@/components/site/ArticleList';

export const metadata: Metadata = {
  title: ui.nav.articles.en,
  description: ui.articles.lead.en,
  alternates: { canonical: '/articles' },
};

export default function Page() {
  // without the bodies, they would only make the page heavier
  return <ArticleList articles={articles.map(({ slug, about, date, title, lead }) => ({ slug, about, date, title, lead }))} />;
}
