import { articles } from '@/config/articles';
import { reactions } from '@/config/site';
import { createApi, storeFrom } from '@/lib/articleStats';

export const dynamic = 'force-dynamic';

export const { GET, POST } = createApi({
  store: storeFrom(process.env),
  slugs: articles.map(({ slug }) => slug),
  reactions: reactions.map(({ id }) => id),
  secret: process.env.KV_REST_API_TOKEN ?? 'local',
});
