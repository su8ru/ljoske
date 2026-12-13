import { globalStyle, style } from '@vanilla-extract/css';

import { colors, space, type, wide } from './theme.css';

export const prose = style([
  type.body,
  {
    minWidth: 0,
    lineBreak: 'strict',
    overflowWrap: 'anywhere',
  },
]);

globalStyle(`${prose} > * + *`, { marginBlockStart: space.lg });
// X が読み込み後にインラインで指定する上下 10px のうち、上側を本文の間隔に揃える。
globalStyle(`${prose} > * + .twitter-tweet`, { marginBlockStart: `${space.lg} !important` });
globalStyle(`${prose} :is(h2, h3, h4)`, {
  lineHeight: 1.55,
  fontWeight: 620,
  textWrap: 'pretty',
  marginBlockStart: space.xl,
  marginBlockEnd: space.base,
});
globalStyle(`${prose} h2`, {
  fontSize: 'clamp(1.375rem, 3vw, 1.75rem)',
  marginBlockStart: space.xxl,
  '@media': { [wide]: { marginBlockStart: space.xxxl } },
});
globalStyle(`${prose} h3`, { fontSize: '1.25rem' });
globalStyle(`${prose} a`, {
  color: colors.link,
  textDecoration: 'underline',
  textDecorationThickness: '1px',
  textUnderlineOffset: '.22em',
});
globalStyle(`${prose} a:hover`, { textDecorationThickness: '2px' });
globalStyle(`${prose} :is(ul,ol)`, { paddingInlineStart: space.lg });
globalStyle(`${prose} ul`, { listStyleType: 'disc' });
globalStyle(`${prose} ol`, { listStyleType: 'decimal' });
globalStyle(`${prose} li + li`, { marginBlockStart: space.sm });
globalStyle(`${prose} li::marker`, { color: colors.link });
globalStyle(`${prose} blockquote`, {
  borderInlineStart: `4px solid ${colors.highlight}`,
  paddingInlineStart: space.base,
  color: colors.muted,
});
globalStyle(`${prose} img`, { maxWidth: '100%', height: 'auto', marginInline: 'auto' });
globalStyle(`${prose} iframe[src^="https://www.youtube-nocookie.com/embed/"]`, {
  display: 'block',
  width: '100%',
  aspectRatio: '16 / 9',
  border: 0,
});
globalStyle(`${prose} code`, {
  fontFamily: 'ui-monospace, "SFMono-Regular", Consolas, monospace',
  fontSize: '.9em',
  letterSpacing: 'normal',
});
globalStyle(`${prose} :not(pre) > code`, {
  backgroundColor: `color-mix(in oklch, ${colors.primary} 22%, transparent)`,
  paddingInline: space.xs,
});
globalStyle(`${prose} :is(pre, table)`, { display: 'block', maxWidth: '100%', overflowX: 'auto' });
globalStyle(`${prose} pre`, {
  padding: space.base,
  border: `1px solid ${colors.rule}`,
  lineHeight: 1.7,
});
globalStyle(`${prose} table`, { borderCollapse: 'collapse', fontSize: '.9375rem' });
globalStyle(`${prose} :is(th,td)`, {
  minWidth: '7em',
  padding: `${space.md} ${space.md}`,
  borderBottom: `1px solid ${colors.rule}`,
  textAlign: 'start',
  textWrap: 'pretty',
});
globalStyle(`${prose} th`, {
  backgroundColor: `color-mix(in oklch, ${colors.primary} 17%, transparent)`,
});
globalStyle(`${prose} hr`, {
  border: 0,
  borderTop: `1px solid ${colors.rule}`,
  marginBlock: space.xxl,
});
globalStyle(`${prose} > :first-child`, { marginBlockStart: 0 });
