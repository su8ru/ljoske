import { afterEach, expect, test, vi } from 'vite-plus/test';

import { fetchTalks } from './talks';

afterEach(() => {
  vi.unstubAllGlobals();
});

const talk = {
  id: '260603-workers',
  title: 'セルフホスト PostgreSQL に Hyperdrive する',
  date: '2026-06-03',
  event: 'Cloudflare Workers Tech Talks in Hokkaido #2 - #workers_tech',
  url: 'https://slides.su8ru.dev/260603-workers',
  image: 'https://slides.su8ru.dev/260603-workers/index.jpg',
  work: 'hupass',
};

test('公開中の一覧を取得し、作品 ID やイベント名を含むデータを Astro に渡す', async () => {
  const request = vi.fn<typeof fetch>().mockResolvedValue(Response.json([talk]));
  vi.stubGlobal('fetch', request);

  await expect(fetchTalks()).resolves.toEqual([talk]);
  expect(request).toHaveBeenCalledWith('https://slides.su8ru.dev/talks.json', {
    signal: expect.any(AbortSignal),
  });
});

test('取得に失敗したときは取得先とステータスを示して停止する', async () => {
  vi.stubGlobal('fetch', async () => new Response(null, { status: 404 }));
  await expect(fetchTalks()).rejects.toThrow(/slides\.su8ru\.dev\/talks\.json.*404/);
});

test.each([
  ['HTML', '<!doctype html>'],
  ['配列以外の JSON', '{}'],
  ['ID なし', '[{}]'],
  ['空の ID', '[{"id":" "}]'],
  ['重複した ID', JSON.stringify([talk, talk])],
])('%s を返す一覧は取り込まない', async (_, body) => {
  vi.stubGlobal('fetch', async () => new Response(body));
  await expect(fetchTalks()).rejects.toThrow();
});
