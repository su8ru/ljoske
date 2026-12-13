import { style as vanillaStyle, type CSSProperties } from '@vanilla-extract/css';

export { sprinkles } from './sprinkles.css';
export { type, wide } from './theme.css';

// ページや部品では配置だけを自由に指定する。色・余白・文字組みはテーマから選ぶ。
type Layout = Pick<
  CSSProperties,
  | 'display'
  | 'position'
  | 'zIndex'
  | 'inset'
  | 'top'
  | 'left'
  | 'width'
  | 'maxWidth'
  | 'minWidth'
  | 'maxHeight'
  | 'minHeight'
  | 'aspectRatio'
  | 'objectFit'
  | 'overflow'
  | 'containerType'
  | 'gridTemplateColumns'
  | 'gridColumn'
  | 'gridRow'
  | 'flex'
  | 'flexWrap'
  | 'flexShrink'
  | 'alignItems'
  | 'alignSelf'
  | 'justifyContent'
  | 'justifySelf'
  | 'placeItems'
  | 'textAlign'
  | 'textWrap'
  | 'whiteSpace'
  | 'overflowWrap'
  | 'WebkitBoxOrient'
  | 'WebkitLineClamp'
  | 'borderRadius'
  | 'transform'
  | 'transition'
>;

type LayoutRule = Layout & {
  selectors?: Record<string, Layout>;
  '@media'?: Record<string, Layout>;
  '@container'?: Record<string, Layout>;
};

export const style: (rule: LayoutRule | (LayoutRule | string)[]) => string = vanillaStyle;
