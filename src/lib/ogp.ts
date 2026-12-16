import { readFileSync } from 'node:fs';

import { Renderer, type Node } from '@takumi-rs/core';
import { experimental_getFontFileURL, fontData } from 'astro:assets';

import { lightColors as colors } from '@/styles/palette.css';

import { pleiades, portraitLayout } from './pleiades';

const renderer = new Renderer();
const cardSize = { width: 1200, height: 630 };
const titleSize = 84;
const titleLineHeight = 1.35;
const icon = readFileSync('src/images/icon.png');

async function loadFont(path: string | undefined) {
  if (!path) throw new Error('OGP 用のフォントが見つかりません。');
  const response = await fetch(experimental_getFontFileURL(path));
  if (!response.ok) throw new Error(`フォントの取得に失敗しました (${response.status}) ${path}`);
  return response.arrayBuffer();
}

const fonts = [
  {
    name: 'Outfit',
    data: () =>
      loadFont(fontData['--font-outfit'].find((font) => font.subset === 'latin')?.src[0]?.url),
  },
  {
    name: 'Noto Sans JP',
    data: () => loadFont(fontData['--font-og-japanese'][0]?.src[0]?.url),
  },
];

function portrait(size: number, borderWidth: number, withStars = false): Node {
  const { radius, stars: cluster } = portraitLayout;
  const scale = size / (2 * radius);
  const imageSize = size - 2 * borderWidth;
  return {
    type: 'container',
    style: { display: 'flex', position: 'relative', width: size, height: size },
    children: [
      {
        type: 'container',
        style: {
          width: size,
          height: size,
          border: `${borderWidth}px solid ${colors.brand.blue}`,
          borderRadius: '50%',
        },
        children: [{ type: 'image', src: icon, width: imageSize, height: imageSize }],
      },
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
      { type: 'text', text: '8', style: { color: colors.brand.blue } },
      { type: 'text', text: 'ru' },
      {
        type: 'container',
        style: {
          width: '.16em',
          height: '.16em',
          marginLeft: '.06em',
          borderRadius: '50%',
          backgroundColor: colors.brand.teal,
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
        backgroundColor: colors.brand[color],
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
      children: [portrait(88, 4), wordmark(54)],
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
      backgroundColor: colors.surface.primary,
      backgroundImage: `radial-gradient(circle, ${colors.surface.secondary} 1.5px, transparent 1.75px)`,
      backgroundSize: '32px 32px',
      backgroundPosition: 'center',
      fontFamily: title ? 'Outfit, "Noto Sans JP"' : 'Outfit',
      color: colors.text.primary,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 104,
      paddingBottom: title ? 24 : 0,
    },
    children: title ? postCard(title, fontSize) : [wordmark(184), portrait(372, 8, true)],
  };
  return renderer.prepare(card, { ...cardSize, fonts });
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
