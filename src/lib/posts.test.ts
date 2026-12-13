import { expect, test } from 'vite-plus/test';

import { selectPosts } from './posts';

const draft = { id: 'draft', data: {} };
const today = { id: 'today', data: { publishedOn: '2026-12-13' } };
const older = { id: 'older', data: { publishedOn: '2026-12-12' } };
const midnight = new Date('2026-12-12T15:00:00Z');

test('本番は日本時間の公開日から新しい順に掲載し、下書きを除く', () => {
  expect(selectPosts([older, draft, today], { includeDrafts: false, now: midnight })).toEqual([
    today,
    older,
  ]);
});

test('開発中は下書きを先頭に置く', () => {
  expect(selectPosts([today, draft], { includeDrafts: true, now: midnight })).toEqual([
    draft,
    today,
  ]);
});

test('公開日前なら対象の原稿を示して止める', () => {
  const now = new Date(midnight.getTime() - 1);
  expect(() => selectPosts([today], { includeDrafts: false, now })).toThrow(
    /posts\/today.*2026-12-13.*2026-12-12/,
  );
});
