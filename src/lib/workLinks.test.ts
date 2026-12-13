import { expect, test } from 'vite-plus/test';

import { getWorkLinks } from './workLinks';

test('URL のホスト名で表示名を決め、指定した順番と URL を保つ', () => {
  const site = 'https://github.com.example.org/';
  const repo = 'https://github.com/su8ru/slides';
  const steam = 'https://store.steampowered.com/app/2872930/project_canvas/';
  expect(getWorkLinks([site, repo, steam])).toEqual([
    { href: site, label: 'Website' },
    { href: repo, label: 'GitHub' },
    { href: steam, label: 'Steam' },
  ]);
});

test('同じ種類のリンクが並ぶときはサイトやリポジトリを区別する', () => {
  const links = getWorkLinks([
    'https://ja.frourio.com/',
    'https://frourio.com/',
    'https://github.com/frourios/ja.frourio.com',
    'https://github.com/frourios/frourio.com',
  ]);
  expect(links.map(({ label }) => label)).toEqual([
    'Website (ja.frourio.com)',
    'Website (frourio.com)',
    'GitHub (ja.frourio.com)',
    'GitHub (frourio.com)',
  ]);
});
