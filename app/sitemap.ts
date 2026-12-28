import type { MetadataRoute } from 'next';
import { articles } from '@/config/articles';
import { isDraft, projects } from '@/config/site';

const paths = ['', '/style', '/cv', '/articles', '/services', '/projects', ...projects.filter((p) => !isDraft(p)).map((p) => `/projects/${p.slug}`), ...articles.map((a) => `/articles/${a.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `https://www.anarchangel.cz${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));
}
