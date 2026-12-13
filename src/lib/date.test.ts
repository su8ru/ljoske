import { expect, test } from 'vite-plus/test';

import { dateRange, yearRange } from './date';

test('単発、終了未定、終了日が決まっている期間を区別する', () => {
  for (const range of [
    { date: '2024-04-01' },
    { date: '2023-09', endDate: null },
    { date: '2020-04', endDate: '2024-01' },
    { date: '2026-10-01', endDate: '2026-10-01' },
  ]) {
    expect(dateRange.parse(range)).toStrictEqual(range);
  }
});

test('開始日より前の終了日、年月と年月日の混在、不正な日付は受け付けない', () => {
  for (const range of [
    { date: '2024-04', endDate: '2024-03' },
    { date: '2024-04', endDate: '2024-05-01' },
    { date: '2024-04-01', endDate: '2024-05' },
    { date: '2024-13' },
    { date: '2023-02-29' },
  ]) {
    expect(dateRange.safeParse(range).success).toBe(false);
  }
});

test('一覧は単発と年内に完結した期間を1年にまとめ、終了未定と年をまたぐ期間を区別する', () => {
  expect(yearRange({ date: '2024-04-01' })).toEqual({ date: '2024' });
  expect(yearRange({ date: '2024-04', endDate: '2024-09' })).toEqual({ date: '2024' });
  expect(yearRange({ date: '2023-09', endDate: null })).toEqual({ date: '2023', endDate: null });
  expect(yearRange({ date: '2023-12-31', endDate: '2024-01-01' })).toEqual({
    date: '2023',
    endDate: '2024',
  });
});
