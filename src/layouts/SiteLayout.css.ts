import { divider, wrap } from '@/styles/common.css';
import { sprinkles, style, type } from '@/styles/design';

export const skipLink = style([
  sprinkles({ backgroundColor: 'highlight.teal', paddingInline: 'base', paddingBlock: 'sm' }),
  {
    position: 'fixed',
    zIndex: 1,
    left: 0,
    top: 0,
    transform: 'translateY(-150%)',
    selectors: { '&:focus': { transform: 'none' } },
  },
]);

const row = style({ display: 'flex', alignItems: 'center', justifyContent: 'space-between' });
export const header = style([wrap, row, sprinkles({ paddingBlock: { base: 'base', wide: 'lg' } })]);
export const brand = style([
  type.wordmark,
  sprinkles({ gap: 'sm' }),
  { display: 'inline-flex', alignItems: 'center', minHeight: '2.75rem' },
]);
export const wordmark = style({ '@media': { '(width < 22rem)': { display: 'none' } } });
export const numeral = sprinkles({ color: 'brand.blue' });
export const menu = style([sprinkles({ gap: { base: 'base', wide: 'xl' } }), { display: 'flex' }]);
export const main = style({ flex: '1' });
export const footer = style([
  wrap,
  divider,
  sprinkles({ marginBlockStart: 'section', paddingBlock: 'xl' }),
]);
export const footerRow = row;
export const credit = style([type.caption, sprinkles({ color: 'text.secondary' })]);
export const moon = style({ selectors: { '[data-theme="dark"] &': { display: 'none' } } });
export const sun = style({
  selectors: { ':root:not([data-theme="dark"]) &': { display: 'none' } },
});
