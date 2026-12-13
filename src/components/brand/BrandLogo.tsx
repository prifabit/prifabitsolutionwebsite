import { BRAND, type LogoAsset } from '../../config/brand';

type Tone = 'light' | 'dark';
type Size = 'header' | 'footer' | 'auth';

/*
 * Logo slot heights. The slot is fixed, so swapping the placeholder for the
 * official logo never changes the header height. Width follows the artwork's
 * own proportions (height fixed, width auto), capped so a very wide logo
 * cannot crowd the navigation.
 */
const SLOT: Record<Size, { box: string; img: string; maxW: string }> = {
  // Header: artwork 40 px tall on phones and 44 px from 640 px (the files add
  // a small clear-space margin, so the slot is 42 / 46 px). That is about 55-60 %
  // of the 72 px header, the usual proportion for a header logo, and keeps the
  // logo at roughly 40 % of a 360 px phone's width. The heavier "IT solutions"
  // line stays readable at these sizes. The header height does not change.
  header: { box: 'h-[42px] sm:h-[46px]', img: 'h-[42px] sm:h-[46px]', maxW: 'max-w-[200px] sm:max-w-[220px]' },
  footer: { box: 'h-[46px]', img: 'h-[46px]', maxW: 'max-w-[220px]' },
  auth: { box: 'h-12', img: 'h-10', maxW: 'max-w-[240px]' },
};

function LogoImage({ asset, size, alt }: { asset: LogoAsset; size: Size; alt: string }) {
  const s = SLOT[size];
  const cls = `${s.img} ${s.maxW} w-auto object-contain`;
  const lazy = size === 'footer' ? 'lazy' : undefined;
  const png = asset.png ? { src: asset.png, srcSet: asset.png2x ? `${asset.png} 1x, ${asset.png2x} 2x` : undefined } : null;

  if (asset.svg && png) {
    return (
      <picture>
        <source srcSet={asset.svg} type="image/svg+xml" />
        <img src={png.src} srcSet={png.srcSet} alt={alt} width={asset.width} height={asset.height} className={cls} loading={lazy} decoding="async" />
      </picture>
    );
  }
  const src = asset.svg ?? png?.src;
  if (!src) return null;
  return <img src={src} srcSet={asset.svg ? undefined : png?.srcSet} alt={alt} width={asset.width} height={asset.height} className={cls} loading={lazy} decoding="async" />;
}

/** Text placeholder used until an official logo file is configured. Not a logo design. */
function Wordmark({ tone, size }: { tone: Tone; size: Size }) {
  const big = size === 'auth';
  return (
    <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap leading-none">
      <span className={`${big ? 'text-[1.75rem]' : 'text-[1.375rem] sm:text-[1.5rem]'} font-semibold tracking-tight ${tone === 'dark' ? 'text-white' : 'text-ink-900'}`}>
        {BRAND.wordmark.primary}
      </span>{' '}
      <span className={`${big ? 'text-lg' : 'text-[0.9375rem] sm:text-base'} font-medium ${tone === 'dark' ? 'text-ink-300' : 'text-ink-500'}`}>
        {BRAND.wordmark.secondary}
      </span>
    </span>
  );
}

/**
 * The PriFab logo, in one place. `tone` is the background it sits on.
 * Renders the configured logo (SVG preferred, PNG fallback) or the text
 * wordmark. Wrap it in a link where needed; the link supplies the accessible
 * name ("PriFab IT Solutions home").
 */
export default function BrandLogo({ tone = 'light', size = 'header', className = '' }: { tone?: Tone; size?: Size; className?: string }) {
  // On a dark background without a dark variant, the light logo is shown on a
  // white plate so it keeps its contrast and its clear space.
  const asset = BRAND.logo[tone] ?? (tone === 'dark' ? BRAND.logo.light : null);
  const plate = tone === 'dark' && !BRAND.logo.dark && Boolean(BRAND.logo.light);
  return (
    <span
      className={`inline-flex ${SLOT[size].box} items-center ${plate ? 'box-content rounded bg-white px-3 py-2' : ''} ${className}`}
      data-brand-logo={asset ? 'asset' : 'wordmark'}
    >
      {asset ? <LogoImage asset={asset} size={size} alt={BRAND.name} /> : <Wordmark tone={tone} size={size} />}
    </span>
  );
}
