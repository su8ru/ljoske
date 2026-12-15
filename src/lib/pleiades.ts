// トップと共通 OGP で、アイコンの中心を原点にして星を配置する。
export const portraitLayout = {
  radius: 136,
  stars: { x: 114, y: -126, scale: 1.2, rotation: 45 },
} as const;

// M45 の明るい6星。Alcyone が原点、北が上、東が左（94単位/度）。
// https://messier.lamost.org/seds/seds.org/messier/en/more/m045_tab.html
// Atlas, Alcyone, Merope, Electra, Maia, Taygeta の順。
export const pleiades = [
  { cx: -35.99, cy: 4.86, r: 6, color: 'blue' },
  { cx: 0, cy: 0, r: 11, color: 'teal' },
  { cx: 24.85, cy: 14.74, r: 4, color: 'teal' },
  { cx: 55.97, cy: -0.77, r: 5.5, color: 'blue' },
  { cx: 35.56, cy: -24.69, r: 5, color: 'blue' },
  { cx: 48.83, cy: -34.04, r: 3.8, color: 'teal' },
] as const;
