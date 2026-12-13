import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

import { Renderer, type Node } from '@takumi-rs/core';

import { paletteColors as colors } from '@/styles/palette';

import { pleiades, portraitLayout } from './pleiades';

const renderer = new Renderer();
const cardSize = { width: 1200, height: 630 };
const titleSize = 84;
const titleLineHeight = 1.35;
const icon = readFileSync('src/images/icon.png');
const outfit = readFileSync(
  new URL(import.meta.resolve('@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2')),
);
const japanese = new URL(import.meta.resolve('@fontsource-variable/noto-sans-jp'));
const japaneseCss = readFileSync(japanese, 'utf8');

function portrait(size: number, withStars = false): Node {
  const { radius, avatarRatio, stars: cluster } = portraitLayout;
  const scale = size / (2 * radius * avatarRatio);
  return {
    type: 'container',
    style: { display: 'flex', position: 'relative', width: size, height: size },
    children: [
      {
        type: 'container',
        style: {
          position: 'absolute',
          top: -size * 0.018,
          left: -size * 0.035,
          width: size * 1.053,
          height: size * 1.053,
          backgroundColor: colors.primary,
          borderRadius: '50%',
        },
      },
      { type: 'image', src: icon, width: size, height: size, style: { position: 'relative' } },
      ...(withStars
        ? [stars(size / 2 + cluster.x * scale, size / 2 + cluster.y * scale, cluster.scale * scale)]
        : []),
    ],
  };
}

function wordmark(fontSize: number): Node {
  return {
    type: 'container',
    style: {
      display: 'flex',
      alignItems: 'baseline',
      fontSize,
      fontWeight: 580,
      letterSpacing: '-0.038em',
    },
    children: [
      { type: 'text', text: 'su' },
      { type: 'text', text: '8', style: { color: colors.primary } },
      { type: 'text', text: 'ru' },
      {
        type: 'container',
        style: {
          width: '.16em',
          height: '.16em',
          marginLeft: '.06em',
          borderRadius: '50%',
          backgroundColor: colors.accent,
        },
      },
    ],
  };
}

function stars(x: number, y: number, scale: number): Node {
  return {
    type: 'container',
    style: {
      position: 'absolute',
      left: x,
      top: y,
      transform: `rotate(${portraitLayout.stars.rotation}deg)`,
    },
    children: pleiades.map(({ cx, cy, r, color }) => ({
      type: 'container',
      style: {
        position: 'absolute',
        left: (cx - r) * scale,
        top: (cy - r) * scale,
        width: 2 * r * scale,
        height: 2 * r * scale,
        borderRadius: '50%',
        backgroundColor: colors[color],
      },
    })),
  };
}

function postCard(title: string, fontSize: number): Node[] {
  return [
    {
      type: 'text',
      text: title,
      lang: 'ja',
      style: {
        width: 1030,
        fontSize,
        fontWeight: 680,
        lineHeight: titleLineHeight,
        textWrap: 'balance',
        overflowWrap: 'anywhere',
        lineClamp: 5,
      },
    },
    {
      type: 'container',
      style: {
        display: 'flex',
        position: 'absolute',
        left: 90,
        bottom: 65,
        alignItems: 'center',
        gap: 22,
      },
      children: [portrait(80), wordmark(54)],
    },
    stars(1085, 76, 1.24),
  ];
}

function prepareCard(title?: string, fontSize = titleSize) {
  const card: Node = {
    type: 'container',
    style: {
      ...cardSize,
      display: 'flex',
      backgroundColor: colors.canvas,
      backgroundImage: `radial-gradient(circle, ${colors.rule} 1.5px, transparent 1.75px)`,
      backgroundSize: '32px 32px',
      backgroundPosition: 'center',
      fontFamily: title ? 'Outfit, "Noto Sans JP Variable"' : 'Outfit',
      color: colors.ink,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 104,
      paddingBottom: title ? 24 : 0,
    },
    children: title ? postCard(title, fontSize) : [wordmark(184), portrait(356, true)],
  };
  // Fontsource の unicode-range から、記事タイトルに使う日本語フォントだけを読み込む。
  return renderer.prepare(card, {
    ...cardSize,
    fonts: [{ name: 'Outfit', data: outfit }],
    css: title ? [japaneseCss] : [],
    images: { fetch: async (url) => new Response(await readFile(new URL(url, japanese))) },
  });
}

export async function renderOgp(title?: string) {
  let card = await prepareCard(title);
  if (!title) return renderer.render(card);

  // 標準サイズで3行分の高さに収める。最小サイズでは5行を超えた部分を省略する。
  const maxHeight = Math.ceil(titleSize * titleLineHeight * 3);
  for (const fontSize of [72, 62, 54, 48]) {
    const [heading] = (await renderer.measure(card)).children;
    if (heading && heading.height <= maxHeight) break;
    card = await prepareCard(title, fontSize);
  }
  return renderer.render(card);
}
