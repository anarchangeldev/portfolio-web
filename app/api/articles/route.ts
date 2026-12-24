import { articles } from '@/config/articles';
import catalogue from '@/config/emoji.json';
import { createApi, storeFrom, type Category } from '@/lib/articleStats';

export const dynamic = 'force-dynamic';

export const { GET, POST } = createApi({
  store: storeFrom(process.env),
  slugs: articles.map(({ slug }) => slug),
  catalogue: catalogue as Category[],
  secret: process.env.KV_REST_API_TOKEN ?? 'local',
});
