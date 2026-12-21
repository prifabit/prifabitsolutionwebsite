import type { ProductScreen } from '../../data/products';

/**
 * A real product screenshot (see ProductScreen in src/data/products.ts).
 * Width and height are set so the image never shifts the layout.
 */
export default function ProductScreenshot({ screen: s, sizes, eager = false, className = '' }: { screen: ProductScreen; sizes: string; eager?: boolean; className?: string }) {
  const [large, small] = s.device === 'mobile' ? [780, 390] : [1600, 960];
  return (
    <img
      src={`${s.src}-${small}.webp`}
      srcSet={`${s.src}-${small}.webp ${small}w, ${s.src}-${large}.webp ${large}w`}
      sizes={sizes}
      width={s.width}
      height={s.height}
      alt={s.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-auto w-full rounded border border-line bg-ink-900 ${className}`}
    />
  );
}
