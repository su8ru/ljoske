import { getCollection, type CollectionEntry } from 'astro:content';

import { getPostExcerpt, selectPosts } from './posts';
import { buildTimeline } from './timeline';

export type Work = CollectionEntry<'works'>;

type DatedEntry = CollectionEntry<'works' | 'talks'>;

function newestFirst(a: DatedEntry, b: DatedEntry) {
  return b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id, 'ja');
}

export async function getWorks() {
  return (await getCollection('works')).toSorted(newestFirst);
}

export async function getTalks() {
  return (await getCollection('talks')).toSorted(newestFirst);
}

export function requireWork(works: Work[], id: string, source: string): Work {
  const work = works.find((entry) => entry.id === id);
  if (!work) throw new Error(`${source}: 作品「${id}」が見つかりません。`);
  return work;
}

export async function getPosts(includeDrafts = import.meta.env.DEV) {
  const posts = selectPosts(await getCollection('posts'), { includeDrafts });
  return posts.map((post) => ({ ...post, excerpt: getPostExcerpt(post.body) }));
}

const sources = { post: 'posts', activity: 'activities', talk: 'talks' };

export async function getTimeline() {
  const [posts, activities, talks, works] = await Promise.all([
    getPosts(false),
    getCollection('activities'),
    getCollection('talks'),
    getCollection('works'),
  ]);
  return buildTimeline(posts, activities, talks).map((item) => ({
    ...item,
    work: item.workId
      ? requireWork(works, item.workId, `${sources[item.kind]}/${item.id}`)
      : undefined,
  }));
}
