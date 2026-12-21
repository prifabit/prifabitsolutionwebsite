import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { demoLabel, productDemoHref, productHref, type Product } from '../../data/products';
import { trackCta } from '../../lib/analytics';

/**
 * Reusable product summary card. Everything comes from src/data/products.ts,
 * so a new product (for example a future Asset Management product) needs only
 * a data entry: cards link to the product's own page when it has one
 * (`page`), otherwise to its section on /products.
 */
export default function ProductCard({ product: p, headingLevel: H = 'h3' }: { product: Product; headingLevel?: 'h2' | 'h3' }) {
  const detailsHref = productHref(p);
  return (
    <article className="flex min-w-0 flex-col bg-white p-6 sm:p-8">
      <p className="meta">{p.tagline}</p>
      <H className="mt-2 font-display text-display-sm text-ink-900">{p.name}</H>
      <p className="mt-3 leading-relaxed text-ink-600">{p.description}</p>
      <p className="mt-4 text-sm text-ink-600">
        <span className="font-medium text-ink-800">Built for:</span> {p.audience}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
        <Link to={detailsHref} className="link-arrow" onClick={() => trackCta(`${p.name} details`, 'product-card')}>
          {p.page ? 'Explore the product' : 'Product details'}
          <span className="sr-only"> for {p.name}</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
        <Link to={productDemoHref(p)} className="text-sm font-semibold text-ink-700 underline decoration-line underline-offset-4 hover:text-brand-700 hover:decoration-brand-700" onClick={() => trackCta(demoLabel(p), 'product-card')}>
          {demoLabel(p)}
        </Link>
      </div>
    </article>
  );
}
