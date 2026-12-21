import type { Photo } from '../../data/images';

interface PictureProps {
  photo: Photo;
  sizes: string;
  /** Overrides the photo's default alt text. Pass "" for decorative use. */
  alt?: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Responsive photo: AVIF first, WebP fallback, explicit width and height so
 * the layout never shifts. Below-the-fold photos are lazy-loaded.
 */
export default function Picture({ photo, sizes, alt, eager = false, className, imgClassName = '' }: PictureProps) {
  const set = (ext: string) => photo.widths.map((w) => `/images/${photo.name}-${w}.${ext} ${w}w`).join(', ');
  const base = photo.widths[Math.min(1, photo.widths.length - 1)];
  const w = photo.widths[photo.widths.length - 1];
  const ratio = photo.ratio ?? 1.5;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/images/${photo.name}-${base}.webp`}
        width={w}
        height={Math.round(w / ratio)}
        alt={alt ?? photo.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        {...(eager ? { fetchpriority: 'high' } : {})}
        className={imgClassName}
      />
    </picture>
  );
}
