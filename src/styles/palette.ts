const palette = (hue: number) => (lightness: number, chroma: number) =>
  `oklch(${lightness}% ${chroma} ${hue})`;

const primary = palette(240);
const accent = palette(195);

export const paletteColors = {
  primary: primary(68, 0.085),
  ink: primary(34, 0.058),
  muted: primary(50, 0.052),
  link: primary(47, 0.1),
  rule: primary(90, 0.022),
  canvas: primary(98, 0.005),
  highlight: primary(78, 0.04),
  accent: accent(78, 0.078),
  accentInk: accent(46, 0.08),
};
