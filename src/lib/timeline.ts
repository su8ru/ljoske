import { japanDate } from './date';

interface Entry {
  id: string;
  data: { title: string; featured?: boolean; work?: { id: string } };
}

interface Post extends Entry {
  data: Entry['data'] & { publishedOn?: string };
}

interface Talk extends Entry {
  data: Entry['data'] & { date: string; event: string; url: string };
}

interface Activity extends Entry {
  data: Entry['data'] & {
    description?: string;
    date: string;
    endDate?: string | null;
    url?: string;
  };
}

export interface TimelineEntry {
  id: string;
  kind: 'post' | 'talk' | 'activity';
  title: string;
  description?: string;
  date: string;
  period?: { endDate: string | null; current: boolean; futureEnd: boolean };
  featured?: boolean;
  url?: string;
  workId?: string;
}

export const currentPeriodLabel = 'Now';

function getPeriod({ date, endDate }: Activity['data'], today: string): TimelineEntry['period'] {
  // 省略は単発の記録、null は終了未定の期間。
  if (endDate === undefined) return undefined;
  // 年月だけの期間は終了月の末日まで進行中とする。
  const asOf = today.slice(0, date.length);
  return {
    endDate,
    current: date <= asOf && (endDate === null || asOf <= endDate),
    futureEnd: endDate !== null && asOf < endDate,
  };
}

const kindOrder = { post: 0, talk: 1, activity: 2 };

export function buildTimeline(
  posts: readonly Post[],
  activities: readonly Activity[],
  talks: readonly Talk[],
  now = new Date(),
): TimelineEntry[] {
  const today = japanDate.format(now);
  const items: TimelineEntry[] = [];
  for (const { id, data } of posts) {
    if (!data.publishedOn) continue;
    items.push({
      id,
      kind: 'post',
      title: data.title,
      date: data.publishedOn,
      featured: data.featured,
      url: `/posts/${id}`,
      workId: data.work?.id,
    });
  }
  for (const { id, data } of activities) {
    items.push({
      id,
      kind: 'activity',
      title: data.title,
      description: data.description,
      date: data.date,
      period: getPeriod(data, today),
      featured: data.featured,
      url: data.url,
      workId: data.work?.id,
    });
  }
  for (const { id, data } of talks) {
    items.push({
      id,
      kind: 'talk',
      title: data.title,
      description: data.event,
      date: data.date,
      url: data.url,
      workId: data.work?.id,
    });
  }
  return items.sort((a, b) => {
    if (a.period?.current && !b.period?.current) return -1;
    if (b.period?.current && !a.period?.current) return 1;
    return (
      b.date.localeCompare(a.date) ||
      kindOrder[a.kind] - kindOrder[b.kind] ||
      a.id.localeCompare(b.id, 'ja')
    );
  });
}

export function sourceName(item: TimelineEntry): string | undefined {
  if (!item.url) return undefined;
  if (item.kind === 'post') return 'Posts';
  if (item.kind === 'talk') return 'Talks';
  const { hostname } = new URL(item.url);
  if (hostname === 'zenn.dev') return 'Zenn';
  if (hostname === 'qiita.com') return 'Qiita';
  return hostname;
}
