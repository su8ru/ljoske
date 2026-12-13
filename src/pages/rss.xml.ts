import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';

import { description } from '@/lib/bio';
import { getPosts } from '@/lib/content';
import { getPostExcerpt } from '@/lib/posts';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('RSS の生成には site の設定が必要です。');
  const posts = await getPosts(false);

  return rss({
    site,
    title: 'Posts | su8ru.dev',
    description,
    trailingSlash: false,
    customData: '<language>ja</language>',
    items: posts.map(({ id, data, body }) => ({
      title: data.title,
      description: getPostExcerpt(body),
      link: `/posts/${id}`,
      pubDate: new Date(`${data.publishedOn}T00:00:00+09:00`),
    })),
  });
};
