import { dirname } from 'node:path';

import { markdownToMdast, type MdastNode } from 'satteri';

import { japanDate } from './date';
import { embeds } from './embeds';

interface Post {
  id: string;
  data: { publishedOn?: string };
}

export function getPostId(entry: string, publishedOn: unknown): string {
  const id = dirname(entry);
  const match = /^(draft|\d{8})-[a-z0-9]+(?:-[a-z0-9]+)*$/.exec(id);
  if (!match) {
    throw new Error(
      `posts/${entry}: ディレクトリ名は YYYYMMDD-<slug> または draft-<slug> とし、slug には半角英小文字・数字と区切りのハイフンを使ってください。`,
    );
  }

  // generateId はスキーマ検証より先に呼ばれる。日付自体の妥当性はスキーマで検証する。
  if (publishedOn === undefined && match[1] !== 'draft') {
    throw new Error(
      `posts/${entry}: publishedOn を指定するか、下書きならディレクトリ名を draft- で始めてください。`,
    );
  }
  if (typeof publishedOn === 'string') {
    const prefix = publishedOn.replaceAll('-', '');
    if (match[1] !== prefix) {
      throw new Error(
        `posts/${entry}: publishedOn（${publishedOn}）に合わせてディレクトリ名を ${prefix}- で始めてください。`,
      );
    }
  }
  return id;
}

export function selectPosts<T extends Post>(
  posts: readonly T[],
  { includeDrafts, now = new Date() }: { includeDrafts: boolean; now?: Date },
): T[] {
  const today = japanDate.format(now);

  return posts
    .filter(({ id, data: { publishedOn } }) => {
      if (!publishedOn) return includeDrafts;
      if (publishedOn > today) {
        throw new Error(
          `posts/${id}: 公開日 ${publishedOn} が日本時間の今日 ${today} より後です。`,
        );
      }
      return true;
    })
    .sort((a, b) => {
      // プレビューでは日付のない下書きを先頭に置く。
      const aDate = a.data.publishedOn;
      const bDate = b.data.publishedOn;
      if (aDate === bDate) return a.id.localeCompare(b.id, 'ja');
      if (!aDate) return -1;
      if (!bDate) return 1;
      return bDate.localeCompare(aDate);
    });
}

function inlineText(node: MdastNode): string {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  if (node.type === 'break') return ' ';
  return 'children' in node ? node.children.map(inlineText).join('') : '';
}

function* postParagraphs(body = '') {
  for (const node of markdownToMdast(body, { mdastPlugins: [embeds] }).children) {
    if (node.type !== 'paragraph' && node.type !== 'code') continue;
    const content = node.type === 'code' ? node.value : inlineText(node);
    const text = content.replace(/\s+/g, ' ').trim();
    if (text) yield text;
  }
}

export function getPostExcerpt(body?: string) {
  return postParagraphs(body).take(3).toArray().join(' ') || undefined;
}

const graphemes = new Intl.Segmenter('ja', { granularity: 'grapheme' });
const listExcerptLimit = 200;

export function getPostListExcerpt(body?: string) {
  const text = postParagraphs(body).toArray().join('\u3000');
  if (!text) return undefined;

  const chars = Iterator.from(graphemes.segment(text))
    .take(listExcerptLimit + 1)
    .map(({ segment }) => segment)
    .toArray();
  if (chars.length <= listExcerptLimit) return text;
  return (
    chars
      .slice(0, listExcerptLimit - 1)
      .join('')
      .trimEnd() + '…'
  );
}
