import { getCollection, type CollectionEntry } from 'astro:content';

import { selectPosts } from './posts';
import { buildTimeline } from './timeline';

export type Work = CollectionEntry<'works'>;

export async function getWorks() {
  const works = await getCollection('works');
  return works.toSorted(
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

export async function getTimeline() {
  const [posts, activities, works] = await Promise.all([
    getPosts(false),
    getCollection('activities'),
    getWorks(),
  ]);
  return buildTimeline(posts, activities).map((item) => ({
    ...item,
    work: item.workId
      ? requireWork(
          works,
          item.workId,
          `${item.kind === 'post' ? 'posts' : 'activities'}/${item.id}`,
        )
      : undefined,
  }));
}
