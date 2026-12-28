'use client';
import Link from 'next/link';
import { useLocale } from '@/components/LocaleProvider';
import type { Article, ArticleHead } from '@/config/articles';
import { projects, ui } from '@/config/site';
import { Prose, toneOf, When } from './ArticleParts';
import { useArticleStats } from './articleStats';
import { Band } from './blocks';
import { Reactions, Views } from './Reactions';
import { SiteHead } from './SiteHead';
import { useText } from './useText';

export function ArticlePage({ article, next }: { article: Article; next: ArticleHead }) {
  const tx = useText();
  const { locale } = useLocale();
  const tone = toneOf(article);
  const stats = useArticleStats(article.slug);
  // the workflow and the council are not projects, the closest one is the board; the rest leads to the Java style
  const project = projects.find((p) => p.slug === (['workflow', 'council'].includes(article.about) ? 'tabule' : article.about));

  return (
    <>
      <SiteHead tone={tone} />
      <main id="obsah">
        <article>
          <header className={`band t-${tone}`} style={{ paddingTop: 12 }}>
            <div className="in">
              <Link className="link" href="/articles">{tx(ui.articles.all)}</Link>
              <h1 style={{ marginTop: 14 }}>{tx(article.title)}</h1>
              <p className="lead">{tx(article.lead)}</p>
              <p className="when"><When date={article.date} /><Views count={stats.counters?.views} /></p>
            </div>
          </header>
          <Band tone="calm">
            <Prose blocks={article.body[locale]} />
            <Reactions {...stats} />
          </Band>
        </article>
        <nav className={`band next t-${toneOf(next)}`}>
          <div className="in">
            {project
              ? <Link className="link" href={`/projects/${project.slug}`}>{tx(ui.articles.project)}: {project.name}</Link>
              : <Link className="link" href="/style">{tx(ui.articles.style)}</Link>}
            <Link className="link" href={`/articles/${next.slug}`}>{tx(ui.articles.next)}: {tx(next.title)}</Link>
          </div>
        </nav>
      </main>
    </>
  );
}
