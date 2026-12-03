import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { SOLUTIONS } from '../data/solutions';
import { getService } from '../data/services';
import { getProduct } from '../data/products';

export default function Solutions() {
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
        lede={<p>Each area below describes a problem we solve, how we approach it, and the services or PriFab products involved. Where one of our products fits, we configure it. Where none does, we build.</p>}
      >
        <ButtonLink to="/contact" track="solutions-hero" arrow>
          Describe your challenge
        </ButtonLink>
        <ButtonLink to="/products" variant="secondary" track="solutions-hero">
          See our products
        </ButtonLink>
      </PageHero>

      <nav aria-label="Solution areas" className="border-b border-line bg-white">
        <ul className="shell flex flex-wrap gap-x-6 gap-y-2 py-5 text-sm">
          {SOLUTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="font-medium text-ink-700 hover:text-brand-700">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SOLUTIONS.map((s, i) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`section scroll-mt-20 ${i % 2 ? 'border-y border-line bg-paper' : ''}`}>
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id={`${s.id}-h`} className="font-display text-display-md text-balance">
                {s.name}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-600">{s.problem}</p>
              <p className="mt-4 leading-relaxed text-ink-700">{s.approach}</p>
              <div className="mt-7">
                <ButtonLink to={s.cta.to} track={`solution-${s.id}`} variant={i % 2 ? 'primary' : 'secondary'}>
                  {s.cta.label}
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="text-sm font-semibold text-ink-900">Typical work</h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {s.examples.map((e) => (
                    <li key={e} className="py-2.5 text-ink-700">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                {s.products && (
                  <>
                    <h3 className="text-sm font-semibold text-ink-900">PriFab products</h3>
                    <ul className="mt-3 space-y-2">
                      {s.products.map((id) => {
                        const p = getProduct(id);
                        return p ? (
                          <li key={id}>
                            <Link to={`/products#${p.id}`} className="font-medium text-brand-700 hover:text-brand-800">
                              {p.name}
                            </Link>
                            <span className="block text-sm text-ink-600">{p.tagline}</span>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </>
                )}
                <h3 className={`text-sm font-semibold text-ink-900 ${s.products ? 'mt-6' : ''}`}>Related services</h3>
                <ul className="mt-3 space-y-2">
                  {s.services.map((slug) => {
                    const svc = getService(slug);
                    return svc ? (
                      <li key={slug}>
                        <Link to={svc.href} className="text-ink-700 underline decoration-line underline-offset-4 hover:text-brand-700">
                          {svc.name}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        location="solutions"
        title="Not sure which area fits?"
        body="Tell us what is slowing your team down or what you want to launch. We will suggest whether a PriFab product, a custom build or a mix of both makes sense."
        primary={{ label: 'Start a conversation', to: '/contact' }}
        secondary={{ label: 'Browse services', to: '/services' }}
      />
    </>
  );
}
