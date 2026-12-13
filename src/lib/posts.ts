import { japanDate } from './date';

interface Post {
  id: string;
  data: { publishedOn?: string };
}

export function selectPosts<T extends Post>(
  posts: readonly T[],
  { includeDrafts, now = new Date() }: { includeDrafts: boolean; now?: Date },
): T[] {
  const today = japanDate.format(now);

  return posts
    .filter(({ id, data: { publishedOn } }) => {
      if (!publishedOn) return includeDrafts;
      if (publishedOn > today) {
        throw new Error(
          `posts/${id}: 公開日 ${publishedOn} が日本時間の今日 ${today} より後です。`,
        );
      }
      return true;
    })
    .sort((a, b) => {
      // プレビューでは日付のない下書きを先頭に置く。
      const aDate = a.data.publishedOn;
      const bDate = b.data.publishedOn;
      if (aDate === bDate) return a.id.localeCompare(b.id, 'ja');
      if (!aDate) return -1;
      if (!bDate) return 1;
      return bDate.localeCompare(aDate);
    });
}
