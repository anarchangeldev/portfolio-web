'use client';
import Link from 'next/link';
import type { ArticleHead } from '@/config/articles';
import { ui } from '@/config/site';
import { ArticleArt, toneOf, When } from './ArticleParts';
import { useAllStats } from './articleStats';
import { Band } from './blocks';
import { Views } from './Reactions';
import { SiteHead } from './SiteHead';
import { useText } from './useText';

export function ArticleList({ articles }: { articles: ArticleHead[] }) {
  const tx = useText();
  const stats = useAllStats();

  return (
    <>
      <SiteHead tone="sun" />
      <main id="obsah">
        <section className="band t-sun" style={{ paddingTop: 12 }}>
          <div className="in">
            <Link className="link" href="/">{tx(ui.home)}</Link>
            <h1 style={{ marginTop: 14 }}>{tx(ui.nav.articles)}</h1>
            <p className="lead">{tx(ui.articles.lead)}</p>
          </div>
        </section>
        <Band tone="calm">
          <ul className="posts">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link href={`/articles/${article.slug}`}>
                  <span className={`pic t-${toneOf(article)}`}><ArticleArt about={article.about} /></span>
                  <div>
                    <h2>{tx(article.title)}</h2>
                    <p>{tx(article.lead)}</p>
                    <p className="when"><When date={article.date} /><Views count={stats?.[article.slug]?.views} /></p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Band>
      </main>
    </>
  );
}
