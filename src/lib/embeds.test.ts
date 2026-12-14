import { markdownToHtml } from 'satteri';
import { expect, test } from 'vite-plus/test';

import { embeds } from './embeds';

function render(markdown: string) {
  return markdownToHtml(markdown, { mdastPlugins: [embeds] }).html;
}

const tweet = 'https://x.com/su8ru_n/status/1985356827249529089';
const video = 'https://www.youtube.com/watch?v=N5hInoyU-WY';

test('複数の投稿を埋め込んでもウィジェットの読み込みは記事ごとに1回だけ', () => {
  const html = render(`${tweet}?s=20\n\nhttps://twitter.com/__user__/status/20?conversation=none`);
  expect(html.match(/class="twitter-tweet"/g)).toHaveLength(2);
  expect(html).toContain(`<a href="${tweet}">${tweet}</a>`);
  expect(html).toContain('data-conversation="none"');
  expect(html.match(/platform.twitter.com\/widgets.js/g)).toHaveLength(1);
  expect(render(video)).not.toContain('widgets.js');
});

test.each([
  video,
  'https://youtu.be/N5hInoyU-WY?si=abc',
  'https://youtube.com/shorts/N5hInoyU-WY',
  'https://www.youtube.com/live/N5hInoyU-WY',
])('%s をプライバシー強化モードで埋め込む', (url) => {
  const html = render(url);
  expect(html).toContain('<iframe src="https://www.youtube-nocookie.com/embed/N5hInoyU-WY"');
  expect(html).toContain('loading="lazy"');
});

test('URL だけの段落を埋め込む', () => {
  const html = render(`前。\n\n${tweet}\n\n${video}\n\n後。`);
  expect(html).toContain('<blockquote class="twitter-tweet"');
  expect(html).toContain('<iframe');
});

test.each([`## 見出し\n${tweet}`, `${video}\n## 見出し`])(
  '見出しとの間に空行がなくても URL が独立した段落なら埋め込む（%s）',
  (markdown) => {
    expect(render(markdown)).toMatch(/<blockquote class="twitter-tweet"|<iframe/);
  },
);

test.each([
  `前。\n${tweet}`,
  `${video}\n後。`,
  `${tweet}\n${video}`,
  'https://example.com/watch?v=N5hInoyU-WY',
  `文中の ${tweet}`,
  `${video} の紹介`,
  `[${tweet}](${tweet})`,
  `<${video}>`,
  '`' + tweet + '`',
  '```\n' + video + '\n```',
  'https://x.com/su8ru_n',
  'https://x.com.example.com/user/status/20',
  'https://www.youtube.com/watch?v=invalid',
  'https://www.youtube.com/watch?v=N5hInoyU-WY%22',
])('埋め込み対象外の %s は Markdown の表示を変えない', (markdown) => {
  expect(render(markdown)).toBe(markdownToHtml(markdown).html);
});
