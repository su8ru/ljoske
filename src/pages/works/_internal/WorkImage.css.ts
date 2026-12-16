import { sprinkles, style, type } from '@/styles/design';

export const open = style({ display: 'block', width: '100%', textAlign: 'left' });
export const image = style({ width: '100%' });
export const caption = style([
  type.small,
  sprinkles({ color: 'text.secondary', marginBlockStart: 'sm' }),
  { display: 'block' },
]);
export const dialog = style({ width: '96vw', maxWidth: '96vw', maxHeight: '96svh' });
export const controls = style([
  sprinkles({ paddingInline: 'base', paddingBlock: 'sm', gap: 'base' }),
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
]);
export const text = type.small;
export const close = style([
  type.small,
  sprinkles({ gap: 'xs' }),
  { display: 'flex', flexShrink: 0, alignItems: 'center', minHeight: '2.75rem' },
]);
export const large = style({
  width: '100%',
  maxHeight: 'calc(96svh - 5.5rem)',
  objectFit: 'contain',
});
