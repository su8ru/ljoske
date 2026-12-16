import { createGlobalTheme } from '@vanilla-extract/css';

type Theme = 'light' | 'dark';
type Themed<T> = T | Record<Theme, T>;
type Chroma = 0.01 | 0.02 | 0.04 | 0.08;

type Channels = {
  lightness: Themed<number>;
  chroma: Themed<Chroma>;
};

const offset = (delta: number) => ({ light: 60 + delta, dark: 60 - delta });

function palette(theme: Theme) {
  const resolve = (value: Themed<number>) => (typeof value === 'number' ? value : value[theme]);
  const color =
    (hue: number) =>
    ({ lightness, chroma }: Channels) =>
      `oklch(${resolve(lightness)}% ${resolve(chroma)} ${hue})`;

  const blue = color(240);
  const teal = color(195);

  return {
    surface: {
      primary: blue({ lightness: offset(+38), chroma: 0.01 }),
      secondary: blue({ lightness: offset(+28), chroma: 0.02 }),
    },
    text: {
      primary: blue({
        lightness: offset(-28),
        chroma: { light: 0.08, dark: 0.02 },
      }),
      secondary: blue({
        lightness: offset(-16),
        chroma: 0.04,
      }),
      link: blue({ lightness: offset(-12), chroma: 0.08 }),
    },
    brand: {
      blue: blue({ lightness: 70, chroma: 0.08 }),
      teal: teal({ lightness: 80, chroma: 0.08 }),
    },
    highlight: {
      blue: blue({ lightness: offset(+24), chroma: 0.04 }),
      teal: teal({ lightness: offset(+24), chroma: 0.04 }),
    },
  };
}

export const lightColors = palette('light');

export const colors = createGlobalTheme(':root', lightColors);
createGlobalTheme(':root[data-theme="dark"]', colors, palette('dark'));
