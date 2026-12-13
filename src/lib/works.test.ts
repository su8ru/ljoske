import { expect, test } from 'vite-plus/test';

import { sortWorks } from './works';

test('終了月を過ぎた作品は開始月まで下げず、終了月を単発の作品の公開日と比較する', () => {
  const works = [
    { id: 'older', data: { date: '2025-04-01' } },
    { id: 'project', data: { date: '2020-04', endDate: '2026-03' } },
    { id: 'ongoing', data: { date: '2023-09', endDate: null } },
    { id: 'newer', data: { date: '2026-04-01' } },
  ];
  const order = (time: string) => sortWorks(works, new Date(time)).map((work) => work.id);
  expect(order('2026-03-31T14:59:59Z')).toEqual(['ongoing', 'project', 'newer', 'older']);
  expect(order('2026-03-31T15:00:00Z')).toEqual(['ongoing', 'newer', 'project', 'older']);
});

test('終了日と公開日が同じ作品は ID 順に並べる', () => {
  const works = [
    { id: 'beta', data: { date: '2023-09-01', endDate: '2026-10-01' } },
    { id: 'alpha', data: { date: '2026-10-01' } },
  ];
  const sorted = sortWorks(works, new Date('2026-10-02T00:00:00Z'));
  expect(sorted.map((work) => work.id)).toEqual(['alpha', 'beta']);
});
