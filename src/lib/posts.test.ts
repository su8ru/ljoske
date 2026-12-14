import { expect, test } from 'vite-plus/test';

import { getPostExcerpt, getPostId, getPostListExcerpt, selectPosts } from './posts';

test('公開記事と下書きのディレクトリ名をそのまま記事 ID にする', () => {
  expect(getPostId('20260510-isekaijoucho/index.md', '2026-05-10')).toBe('20260510-isekaijoucho');
  expect(getPostId('draft-astro-7/index.md', undefined)).toBe('draft-astro-7');
});

test.each([
  ['20260510-note', '2026-05-11', '20260511-'],
  ['20260510-note', undefined, 'draft-'],
  ['draft-note', '2026-05-10', '20260510-'],
])('%s と publishedOn の不一致を検出する', (id, publishedOn, prefix) => {
  expect(() => getPostId(`${id}/index.md`, publishedOn)).toThrow(
    new RegExp(`posts/${id}.*publishedOn.*${prefix}`),
  );
});

test.each(['note', '260510-note', 'draft-', 'draft-Note', 'draft-a_b', 'draft-a--b', 'draft-a-'])(
  '規則に合わないディレクトリ名 %s を拒否する',
  (id) => {
    expect(() => getPostId(`${id}/index.md`, undefined)).toThrow(/ディレクトリ名.*slug/);
  },
);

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

test('見出しや画像、引用を除き、本文の先頭3段落を抜粋する', () => {
  const body = [
    '# 見出し',
    '![写真](./photo.webp)',
    '**最初**の[段落](https://example.com)。',
    '> 引用',
    '2段落目は\n途中で改行。',
    '最後は `code`。',
    '4段落目。',
  ].join('\n\n');
  expect(getPostExcerpt(body)).toBe('最初の段落。 2段落目は 途中で改行。 最後は code。');
});

test('コードブロックは中身を1段落として本文の順に抜粋する', () => {
  const body = ['前。', '```js\nconst x = 1;\n  console.log(x);\n```', '後。', '続き。'].join(
    '\n\n',
  );
  expect(getPostExcerpt(body)).toBe('前。 const x = 1; console.log(x); 後。');
  expect(getPostListExcerpt(body)).toBe(
    '前。\u3000const x = 1; console.log(x);\u3000後。\u3000続き。',
  );
});

test('3段落に満たない場合はある分だけ使い、本文がなければ抜粋を作らない', () => {
  expect(getPostExcerpt('ひとこと。')).toBe('ひとこと。');
  expect(getPostExcerpt('![写真](./photo.webp)')).toBeUndefined();
});

test('記事一覧では4段落目以降も使い、段落の間だけ全角スペースを入れる', () => {
  expect(getPostListExcerpt('一\n行\n\n二\n\n![写真](./photo.webp)\n\n三\n\n四')).toBe(
    '一 行\u3000二\u3000三\u3000四',
  );
  expect(getPostListExcerpt('## 見出し')).toBeUndefined();
});

test('記事一覧は省略記号を含めて200文字に収め、絵文字の途中で切らない', () => {
  const prefix = 'あ'.repeat(198) + '👩‍💻';
  expect(getPostListExcerpt(prefix + 'い')).toBe(prefix + 'い');
  expect(getPostListExcerpt(prefix + 'いう')).toBe(prefix + '…');
});

test('埋め込み URL は記事の説明と一覧の抜粋に含めない', () => {
  const body = '前。\n\nhttps://x.com/user/status/20\n\nhttps://youtu.be/N5hInoyU-WY\n\n後。';
  expect(getPostExcerpt(body)).toBe('前。 後。');
  expect(getPostListExcerpt(body)).toBe('前。　後。');
});
