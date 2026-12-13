import { getCollection, type CollectionEntry } from 'astro:content';

import type { Period } from './date';
import { selectPosts } from './posts';
import { buildTimeline } from './timeline';
import { sortWorks } from './works';

export type Work = CollectionEntry<'works'> & { period?: Period };

export async function getWorks() {
  return sortWorks(await getCollection('works'));
}

export async function getTalks() {
  return (await getCollection('talks')).toSorted(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id, 'ja'),
  );
}

export function requireWork(works: Work[], id: string, source: string): Work {
  const work = works.find((entry) => entry.id === id);
  if (!work) throw new Error(`${source}: 作品「${id}」が見つかりません。`);
  return work;
}

export async function getPosts(includeDrafts = import.meta.env.DEV) {
  return selectPosts(await getCollection('posts'), { includeDrafts });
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
