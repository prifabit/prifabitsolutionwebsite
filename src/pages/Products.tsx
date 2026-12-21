import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import ProductShowcase from '../components/products/ProductShowcase';
import ProductCard from '../components/products/ProductCard';
import { MerchandisingPreview, ProductFamilyVisual, VanSalesPreview } from '../components/products/ProductPreviews';
import { PRODUCTS } from '../data/products';

const PREVIEWS: Record<string, JSX.Element> = {
  vansales: <VanSalesPreview />,
  merchandising: <MerchandisingPreview />,
};

export default function Products() {
  const lead = PRODUCTS.filter((p) => p.lead);
  // Cards at the top: the lead products and any product with a page of its own.
  const featured = PRODUCTS.filter((p) => p.lead || p.page);
  const rest = PRODUCTS.filter((p) => !p.lead && !p.page);
  return (
    <>
      <Seo
        title="Software Products: VanSales, Merchandising Solution, PriFab ATS, HRMS, CRM"
        description="PriFab's own business software: VanSales, the Merchandising Solution, PriFab ATS for IT staffing and recruitment, HRMS, CRM, billing and admissions."
        path="/products"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ]}
      />
      <PageHero
        eyebrow="Products"
        title="Business software we build and maintain ourselves."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
        ]}
        lede={<p>Alongside client work, PriFab develops its own products. VanSales and the Merchandising Solution are our lead products for sales, distribution and retail execution, and PriFab ATS manages recruitment for IT staffing businesses. Each product can be configured for your organisation.</p>}
        aside={<ProductFamilyVisual />}
      >
        <ButtonLink to="/contact?service=product-vansales" track="products-hero" arrow>
          Request a VanSales demo
        </ButtonLink>
        <ButtonLink to="/contact?service=product-merchandising" variant="secondary" track="products-hero">
          Request a Merchandising demo
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="product-overview-h" className="section">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 id="product-overview-h" className="font-display text-display-md">
              Our products
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">Software for field sales, retail execution and IT recruitment, each available for a demo.</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="Products on this page" className="border-y border-line bg-white">
        <ul className="shell flex flex-wrap gap-x-6 gap-y-2 py-4 text-sm">
          {lead.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="font-medium text-ink-800 hover:text-brand-700">
                {p.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#more-products" className="font-medium text-ink-800 hover:text-brand-700">
              Business management tools
            </a>
          </li>
        </ul>
      </nav>

      {lead.map((p, i) => (
        <ProductShowcase key={p.id} product={p} preview={PREVIEWS[p.id]} shaded={i % 2 === 1} />
      ))}

      <section id="more-products" aria-labelledby="more-products-h" className="section scroll-mt-20">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 id="more-products-h" className="font-display text-display-md">
              Business management tools
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">Smaller products for HR, education, customer management and billing, configured for each organisation.</p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-2">
            {rest.map((p) => (
              <article key={p.id} id={p.id} className="flex scroll-mt-28 flex-col bg-white p-6 sm:p-8">
                <p className="meta">{p.tagline}</p>
                <h3 className="mt-2 font-display text-display-sm">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{p.description}</p>
                <p className="mt-3 text-sm text-ink-600">
                  <span className="font-medium text-ink-800">Built for:</span> {p.audience}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="chip">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <ButtonLink to={`/contact?service=${p.enquiry}`} variant="arrow" track={`product-${p.id}`}>
                    {`Ask about ${p.name}`}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        location="products"
        title="Want to see a product in use?"
        body="Tell us which product you are interested in and how your team works today. We will arrange a walkthrough."
        primary={{ label: 'Request a VanSales demo', to: '/contact?service=product-vansales' }}
        secondary={{ label: 'Request a Merchandising demo', to: '/contact?service=product-merchandising' }}
      />
    </>
  );
}
