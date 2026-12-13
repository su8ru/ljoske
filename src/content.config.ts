import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection, reference } from 'astro:content';

import { date, dateRange } from './lib/date';
import { getPostId } from './lib/posts';
import { fetchTalks } from './lib/talks';

const title = z.string().trim().min(1);
const webUrl = z.url({ protocol: /^https?$/ });

const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '*/index.md' }),
  schema: ({ image }) => {
    const picture = z.object({ src: image(), alt: z.string().min(1) });
    return dateRange.safeExtend({
      title,
      description: z.string().min(1),
      type: z.string(),
      role: z.string().optional(),
      links: z.array(webUrl).default([]),
      images: z.tuple([picture]).rest(picture),
    });
  },
});

const postFiles = glob({
  base: './src/content/posts',
  pattern: '*/index.md',
  generateId: ({ entry, data }) => getPostId(entry, data['publishedOn']),
});

const posts = defineCollection({
  loader: {
    name: 'posts',
    async load(context) {
      await postFiles.load(context);
      // ページ生成時の絞り込みだけでは、下書きの画像も配信用のファイルに含まれる。
      if (import.meta.env.PROD) {
        for (const post of context.store.values()) {
          if (!post.data['publishedOn']) context.store.delete(post.id);
        }
      }
    },
  },
  schema: z.object({
    title,
    publishedOn: date.optional(),
    sizumeUrl: z.url({ protocol: /^https$/, hostname: /^sizu\.me$/ }).optional(),
    featured: z.boolean().optional(),
    work: reference('works').optional(),
  }),
});

const activities = defineCollection({
  loader: file('src/content/activities.yaml'),
  schema: dateRange.safeExtend({
    title,
    description: z.string().trim().min(1).optional(),
    url: webUrl.optional(),
    featured: z.boolean().optional(),
    work: reference('works').optional(),
  }),
});

const slideUrl = z.url({ protocol: /^https$/, hostname: /^slides\.su8ru\.dev$/ });
const talks = defineCollection({
  loader: fetchTalks,
  schema: z.object({
    title,
    date,
    event: z.string().trim().min(1),
    url: slideUrl,
    image: slideUrl,
    work: reference('works').optional(),
  }),
});

export const collections = { works, posts, activities, talks };
