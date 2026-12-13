import { currentFirst, getPeriod, japanDate, type DateRange, type Period } from './date';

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
  data: Entry['data'] &
    DateRange & {
      description?: string;
      url?: string;
    };
}

export interface TimelineEntry {
  id: string;
  kind: 'post' | 'talk' | 'activity';
  title: string;
  description?: string;
  date: string;
  period?: Period;
  featured?: boolean;
  url?: string;
  workId?: string;
}

export const currentPeriodLabel = 'Now';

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
    return (
      currentFirst(a.period, b.period) ||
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
