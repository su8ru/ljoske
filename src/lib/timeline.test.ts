import { expect, test } from 'vite-plus/test';

import { buildTimeline, sourceName } from './timeline';

const date = '2026-12-13';
const post = {
  id: 'note',
  data: { title: '時間割のデザイン', publishedOn: date, work: { id: 'timetable' } },
};
const activity = {
  id: 'contest',
  data: { title: 'コンテスト', date: '2026-12-14', url: 'https://example.com/contest' },
};
const talk = {
  id: '261213-lt',
  data: {
    title: '時間割の設計',
    date,
    event: '合同 LT 会 #1',
    url: 'https://slides.su8ru.dev/261213-lt',
    work: { id: 'timetable' },
  },
};

test('活動、公開記事、登壇を日付の降順でそれぞれ1件ずつ表示する', () => {
  const draft = { id: 'draft', data: { title: '草稿' } };
  const items = buildTimeline([post, draft], [activity], [talk]);
  expect(items).toEqual([
    { kind: 'activity', id: 'contest', ...activity.data },
    {
      kind: 'post',
      id: 'note',
      title: post.data.title,
      date,
      url: '/posts/note',
      workId: 'timetable',
    },
    {
      kind: 'talk',
      id: talk.id,
      title: talk.data.title,
      description: talk.data.event,
      date,
      url: talk.data.url,
      workId: 'timetable',
    },
  ]);
  expect(items.map(sourceName)).toEqual(['example.com', 'Posts', 'Talks']);
});

test('同日は記事、登壇、活動の順で、それぞれ入力順にかかわらず ID 順になる', () => {
  const posts = [post, { ...post, id: 'album' }];
  const talks = [talk, { ...talk, id: '261213-astro' }];
  const activities = [
    { id: 'entry', data: { title: '参加', date } },
    { id: 'award', data: { title: '受賞', date } },
  ];
  const items = buildTimeline(posts, activities, talks);
  expect(items.map((item) => item.id)).toEqual([
    'album',
    'note',
    '261213-astro',
    '261213-lt',
    'award',
    'entry',
  ]);
  expect(buildTimeline(posts.toReversed(), activities.toReversed(), talks.toReversed())).toEqual(
    items,
  );
});

test('説明を書いた活動だけに、改行を含めて説明文を引き継ぐ', () => {
  const description = '時間割アプリの設計について発表しました。\n発表資料を公開しています。';
  const items = buildTimeline(
    [post],
    [
      { ...activity, data: { ...activity.data, description } },
      { id: 'event', data: { title: '参加', date: '2026-12-12' } },
    ],
    [],
  );
  expect(items.map((item) => item.description)).toEqual([description, undefined, undefined]);
});

test('トップ用に選んだ公開記事と活動を引き継ぎ、下書きは含めない', () => {
  const items = buildTimeline(
    [
      { ...post, data: { ...post.data, featured: true } },
      { id: 'draft', data: { title: '草稿', featured: true } },
    ],
    [activity, { id: 'entry', data: { title: '入学', date: '2023-04', featured: true } }],
    [talk],
  );
  expect(items.map((item) => item.id)).toEqual(['contest', 'note', talk.id, 'entry']);
  expect(items.filter((item) => item.featured).map((item) => item.id)).toEqual(['note', 'entry']);
});

test('年月だけの活動は同じ月の日付付きの項目に続けて表示する', () => {
  const items = buildTimeline(
    [post],
    [
      { id: 'internship', data: { title: 'インターンに参加', date: '2026-12' } },
      { id: 'event', data: { title: '発表', date: '2026-12-01', url: 'https://example.com' } },
      {
        id: 'article',
        data: { title: '記事', date: '2026-11-30', url: 'https://qiita.com/example' },
      },
    ],
    [],
  );
  expect(items.map((item) => [item.date, sourceName(item)])).toEqual([
    ['2026-12-13', 'Posts'],
    ['2026-12-01', 'example.com'],
    ['2026-12', undefined],
    ['2026-11-30', 'Qiita'],
  ]);
});

test('在学中の経歴は先頭に1件だけ表示し、終了月を過ぎたら開始年の位置に戻す', () => {
  const school = {
    id: 'school',
    data: { title: '大学', date: '2023-04', endDate: '2027-03', featured: true },
  };
  const at = (time: string) => buildTimeline([post], [school], [], new Date(time));
  const current = at('2026-12-13T04:00:00Z');
  expect(current.map((item) => item.id)).toEqual(['school', 'note']);
  expect(current[0]).toMatchObject({
    featured: true,
    period: { endDate: '2027-03', current: true, futureEnd: true },
  });
  expect(at('2027-03-31T14:59:59Z')[0]?.period).toMatchObject({ current: true, futureEnd: false });

  const after = at('2027-03-31T15:00:00Z');
  expect(after.map((item) => item.id)).toEqual(['note', 'school']);
  expect(after[1]).toMatchObject({ date: '2023-04', period: { current: false, futureEnd: false } });
});

test('終了日を省いた単発の記録と null を指定した終了未定の期間を区別する', () => {
  const entries = [
    { id: 'event', data: { title: '登壇', date: '2025-05' } },
    { id: 'team', data: { title: '所属', date: '2023-04', endDate: null, featured: true } },
  ];
  const at = (time: string) => buildTimeline([], entries, [], new Date(time));
  expect(at('2023-03-31T14:59:59Z')[1]?.period?.current).toBe(false);
  for (const time of ['2023-03-31T15:00:00Z', '2030-04-01T00:00:00Z']) {
    const [team, event] = at(time);
    expect(team).toMatchObject({
      id: 'team',
      featured: true,
      period: { endDate: null, current: true, futureEnd: false },
    });
    expect(event?.period).toBeUndefined();
  }
});

test('日単位の期間は日本時間で開始日と終了日を含む', () => {
  const event = {
    id: 'event',
    data: { title: 'イベント', date: '2026-12-13', endDate: '2026-12-14' },
  };
  const currentAt = (time: string) =>
    buildTimeline([], [event], [], new Date(time))[0]?.period?.current;
  expect(currentAt('2026-12-12T14:59:59Z')).toBe(false);
  expect(currentAt('2026-12-12T15:00:00Z')).toBe(true);
  expect(currentAt('2026-12-14T14:59:59Z')).toBe(true);
  expect(currentAt('2026-12-14T15:00:00Z')).toBe(false);
});
