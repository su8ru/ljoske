import { z } from 'astro/zod';

const url = 'https://slides.su8ru.dev/talks.json';

// 各項目の内容はコレクションのスキーマで検証する。重複は Astro が ID ごとに格納する前に検出する。
const talks = z
  .array(z.looseObject({ id: z.string().trim().min(1) }))
  .refine(
    (items) => new Set(items.map((item) => item.id)).size === items.length,
    '登壇資料の ID が重複しています',
  );

export async function fetchTalks() {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) {
    throw new Error(`${url} から登壇資料を取得できませんでした（HTTP ${response.status}）`);
  }
  return talks.parse(await response.json());
}
