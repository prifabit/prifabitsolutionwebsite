import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { PRODUCTS } from '../data/products';

export default function Products() {
  const lead = PRODUCTS.filter((p) => p.lead);
  const rest = PRODUCTS.filter((p) => !p.lead);
  return (
    <>
      <Seo
        title="Software Products: VanSales, Merchandising Solution, HRMS, CRM, Billing"
        description="PriFab's own business software: VanSales for field sales, the Merchandising Solution for retail execution, HRMS, CRM, billing, and admissions for education."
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
        lede={<p>Alongside client work, PriFab develops its own products for field sales, retail execution, HR, customer management, billing and education. Each can be configured for your organisation.</p>}
      >
        <ButtonLink to="/contact?service=products" track="products-hero" arrow>
          Request a demo
        </ButtonLink>
      </PageHero>

      <section className="section">
        <div className="shell space-y-6">
          {lead.map((p, i) => (
            <article key={p.id} id={p.id} className={`grid scroll-mt-28 gap-0 lg:grid-cols-12 ${i % 2 ? 'bg-paper' : 'bg-ink-900 text-white'}`}>
              <div className="p-8 sm:p-12 lg:col-span-6">
                <p className={i % 2 ? 'eyebrow' : 'eyebrow-light'}>{p.tagline}</p>
                <h2 className={`mt-4 font-display text-display-md ${i % 2 ? '' : 'text-white'}`}>{p.name}</h2>
                <p className={`mt-5 text-lg leading-relaxed ${i % 2 ? 'text-ink-600' : 'text-ink-300'}`}>{p.description}</p>
                <p className={`mt-6 text-sm font-medium ${i % 2 ? 'text-ink-700' : 'text-white'}`}>Built for</p>
                <p className={`mt-1 ${i % 2 ? 'text-ink-600' : 'text-ink-300'}`}>{p.audience}</p>
                <p className={`mt-6 text-sm font-medium ${i % 2 ? 'text-ink-700' : 'text-white'}`}>What it changes</p>
                <ul className={`mt-2 space-y-1.5 ${i % 2 ? 'text-ink-600' : 'text-ink-300'}`}>
                  {p.value.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink to={`/contact?service=${p.enquiry}`} variant={i % 2 ? 'primary' : 'brand'} track={`product-${p.id}`} className="whitespace-normal text-left">
                    {`Request a ${p.name} demo`}
                  </ButtonLink>
                </div>
              </div>
              <ul className={`grid content-center gap-x-8 p-8 sm:grid-cols-2 sm:p-12 lg:col-span-6 ${i % 2 ? 'border-line lg:border-l' : 'border-line-dark lg:border-l'}`}>
                {p.features.map((f) => (
                  <li key={f} className={`border-b py-3 text-[0.95rem] ${i % 2 ? 'border-line text-ink-700' : 'border-line-dark text-ink-300'}`}>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell">
          <h2 className="font-display text-display-md">Business management tools</h2>
          <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {rest.map((p) => (
              <article key={p.id} id={p.id} className="scroll-mt-28 border-t-2 border-ink-900 pt-6">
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
                <div className="mt-5">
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
        primary={{ label: 'Request a demo', to: '/contact?service=products' }}
        secondary={{ label: 'Need something custom? See our services', to: '/services' }}
      />
    </>
  );
}
