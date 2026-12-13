import { sprinkles, style, type } from '@/styles/design';

export const sectionHead = style([
  sprinkles({ marginBlockEnd: { base: 'lg', wide: 'xl' } }),
  {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
]);
export const sectionTitle = type.section;
export const timeline = sprinkles({ marginBlockStart: 'section' });
