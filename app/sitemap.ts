import type { MetadataRoute } from 'next';
import { slugs } from '@/config/site';

const paths = ['', '/style', '/cv', ...slugs.map((slug) => `/projects/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `https://www.anarchangel.cz${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));
}
