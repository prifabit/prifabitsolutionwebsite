import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Store, Truck } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import SolutionIcon from '../components/solutions/SolutionIcon';
import { SOLUTIONS, type Solution } from '../data/solutions';
import { getService } from '../data/services';
import { PILLARS } from '../data/pillars';
import { CTAS } from '../lib/site';
import { demoLabel, getProduct } from '../data/products';

const FEATURED_ID = 'sales-distribution';

function ServiceLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {slugs.map((slug) => {
        const svc = getService(slug) ?? PILLARS.find((p) => p.id === slug);
        return svc ? (
          <li key={slug}>
            <Link to={svc.href} className="text-ink-700 underline decoration-line underline-offset-4 hover:text-brand-700">
              {svc.name}
            </Link>
          </li>
        ) : null;
      })}
    </ul>
  );
}

function Outcomes({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((o) => (
        <li key={o} className="flex gap-3 text-ink-700">
          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-3 shrink-0 bg-brand-500" />
          {o}
        </li>
      ))}
    </ul>
  );
}

/** Head office, field sales and stores, and which PriFab product connects each. */
function SalesDistributionDiagram() {
  const node = 'relative z-10 flex flex-col rounded border bg-white p-5';
  return (
    <figure className="rounded border border-line bg-paper p-5 sm:p-8">
      <figcaption className="text-sm font-semibold text-ink-900">How the two products fit together</figcaption>
      <div className="relative mt-6 grid gap-4 lg:grid-cols-3 lg:gap-10">
        {/* Connecting line behind the three nodes */}
        <div aria-hidden="true" className="absolute bottom-4 left-1/2 top-4 border-l border-dashed border-brand-600 lg:bottom-auto lg:left-8 lg:right-8 lg:top-1/2 lg:border-l-0 lg:border-t" />
        <div className={`${node} border-line`}>
          <Truck aria-hidden="true" className="h-5 w-5 text-brand-700" strokeWidth={1.75} />
          <p className="mt-3 text-sm text-ink-500">Field and van sales</p>
          <p className="mt-1 font-semibold text-ink-900">VanSales</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">Routes, stock on the van, customer visits and payments, with offline working and cloud sync.</p>
        </div>
        <div className={`${node} border-ink-900`}>
          <Building2 aria-hidden="true" className="h-5 w-5 text-ink-900" strokeWidth={1.75} />
          <p className="mt-3 text-sm text-ink-500">Head office</p>
          <p className="mt-1 font-semibold text-ink-900">One view for managers</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">Sales analytics from the field and a performance dashboard for store execution.</p>
        </div>
        <div className={`${node} border-line`}>
          <Store aria-hidden="true" className="h-5 w-5 text-brand-700" strokeWidth={1.75} />
          <p className="mt-3 text-sm text-ink-500">Stores</p>
          <p className="mt-1 font-semibold text-ink-900">Merchandising Solution</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">Planograms, photo verification and store tasks across many locations.</p>
        </div>
      </div>
    </figure>
  );
}

function FeaturedArea({ s }: { s: Solution }) {
  const products = (s.products ?? []).map(getProduct).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <section id={s.id} aria-labelledby={`${s.id}-h`} className="section scroll-mt-20 border-b border-line">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <SolutionIcon id={s.id} />
              <p className="eyebrow">Built on PriFab products</p>
            </div>
            <h2 id={`${s.id}-h`} className="mt-5 font-display text-display-md text-balance">
              {s.name}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{s.problem}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:pt-14">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">How we help</h3>
              <p className="mt-3 leading-relaxed text-ink-700">{s.approach}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink-900">What should change</h3>
              <Outcomes items={s.outcomes} />
            </div>
          </div>
        </div>

        <div className="mt-12">
          <SalesDistributionDiagram />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.id} className="flex flex-col rounded border border-line bg-white p-6 sm:p-8">
              <p className="text-sm text-brand-700">{p.tagline}</p>
              <h3 className="mt-1 text-2xl font-semibold text-ink-900">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-ink-600">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                <ButtonLink to={`/contact?service=${p.enquiry}`} track={`solution-${p.id}`} className="whitespace-normal text-left">
                  {demoLabel(p)}
                </ButtonLink>
                <ButtonLink to={`/products#${p.id}`} variant="arrow">
                  Product details
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-ink-600">
          Where neither product fits your routes, catalogue or store formats, we build a custom field or retail application through our{' '}
          <Link to="/services/mobile-app-development" className="text-ink-800 underline decoration-line underline-offset-4 hover:text-brand-700">
            mobile app development
          </Link>{' '}
          and{' '}
          <Link to="/services/custom-software-development" className="text-ink-800 underline decoration-line underline-offset-4 hover:text-brand-700">
            custom software
          </Link>{' '}
          services.
        </p>
      </div>
    </section>
  );
}

function AreaDetail({ s, shaded }: { s: Solution; shaded: boolean }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-20 py-14 sm:py-16 ${shaded ? 'border-y border-line bg-paper' : ''}`}>
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SolutionIcon id={s.id} />
          <h2 id={`${s.id}-h`} className="mt-5 font-display text-display-sm text-balance">
            {s.name}
          </h2>
          <p className="mt-4 leading-relaxed text-ink-600">{s.problem}</p>
          <div className="mt-6">
            <ButtonLink to={s.cta.to} variant="secondary" track={`solution-${s.id}`} className="whitespace-normal text-left">
              {s.cta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-4">
          <h3 className="text-sm font-semibold text-ink-900">How we help</h3>
          <p className="mt-3 leading-relaxed text-ink-700">{s.approach}</p>
          <h3 className="mt-7 text-sm font-semibold text-ink-900">What should change</h3>
          <Outcomes items={s.outcomes} />
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div>
            <h3 className="text-sm font-semibold text-ink-900">Typical work</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {s.examples.map((e) => (
                <li key={e} className="py-2 text-ink-700">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            {s.products && (
              <>
                <h3 className="text-sm font-semibold text-ink-900">PriFab product</h3>
                <ul className="mb-6 mt-3 space-y-2">
                  {s.products.map((id) => {
                    const p = getProduct(id);
                    return p ? (
                      <li key={id}>
                        <Link to={`/products#${p.id}`} className="font-medium text-brand-700 hover:text-brand-800">
                          {p.name}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </>
            )}
            <h3 className="text-sm font-semibold text-ink-900">Services involved</h3>
            <ServiceLinks slugs={s.services} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Solutions() {
  const featured = SOLUTIONS.find((s) => s.id === FEATURED_ID);
  const others = SOLUTIONS.filter((s) => s.id !== FEATURED_ID);
  const ordered = featured ? [featured, ...others] : others;

  return (
    <>
      <Seo
        title="Business Software Solutions: Automation, Enterprise, Platforms and Data"
        description="Software solutions for business process automation, enterprise workflow applications, SaaS platforms, sales and distribution, HR, education and data and AI."
        path="/solutions"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Solutions', href: '/solutions' },
        ]}
      />
      <PageHero
        eyebrow="Solutions"
        title="Start from the business problem."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Solutions', href: '/solutions' },
        ]}
        lede={<p>Each area starts with the problem, then explains how we help and what should change. Where one of our products fits, we configure it. Where none does, we build.</p>}
      >
        <ButtonLink to="/contact" track="solutions-hero" arrow>
          Describe your challenge
        </ButtonLink>
        <ButtonLink to="/products" variant="secondary" track="solutions-hero">
          See our products
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="areas-h" className="section border-b border-line bg-paper">
        <div className="shell">
          <h2 id="areas-h" className="font-display text-display-sm">
            Seven solution areas
          </h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {ordered.map((s) => {
              const isFeatured = s.id === FEATURED_ID;
              return (
                <li key={s.id} className={`flex flex-col bg-white p-6 ${isFeatured ? 'sm:col-span-2' : ''}`}>
                  <div className="flex items-start justify-between gap-4">
                    <SolutionIcon id={s.id} />
                    {isFeatured && <span className="rounded-sm bg-ink-900 px-2 py-1 text-xs font-medium text-white">VanSales and Merchandising</span>}
                  </div>
                  <h3 className="mt-5 font-semibold leading-snug text-ink-900">{s.name}</h3>
                  <p className={`mt-2 leading-relaxed text-ink-600 ${isFeatured ? 'max-w-xl' : 'text-sm'}`}>{isFeatured ? s.problem : s.headline}</p>
                  {!isFeatured && s.products && (
                    <p className="mt-3 text-xs font-medium text-brand-700">With PriFab {s.products.map((id) => getProduct(id)?.name).filter(Boolean).join(' and ')}</p>
                  )}
                  <a href={`#${s.id}`} className="link-arrow mt-auto self-start pt-5 text-sm">
                    How we help<span className="sr-only"> with {s.name.toLowerCase()}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {featured && <FeaturedArea s={featured} />}

      {others.map((s, i) => (
        <AreaDetail key={s.id} s={s} shaded={i % 2 === 1} />
      ))}

      <CtaBand
        location="solutions"
        title="Not sure which area fits?"
        body="Tell us what is slowing your team down or what you want to launch. We will suggest whether a PriFab product, a custom build or a mix of both makes sense."
        primary={{ label: CTAS.consultation.label, to: CTAS.consultation.href }}
        secondary={{ label: 'Browse services', to: '/services' }}
      />
    </>
  );
}
