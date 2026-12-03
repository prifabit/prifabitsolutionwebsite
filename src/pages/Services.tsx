import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { SERVICES, type Service } from '../data/services';

const groups: { key: Service['group']; title: string; intro: string }[] = [
  { key: 'build', title: 'Build software', intro: 'Design and engineering for custom, enterprise, web, mobile and e-commerce applications.' },
  { key: 'modernise', title: 'Modernise and add intelligence', intro: 'Cloud, data and AI work, and the modernisation of systems you already rely on.' },
  { key: 'support', title: 'Support and extend', intro: 'Keep applications running and improving, or add engineers and teams when your own capacity is the constraint.' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Software Development, Enterprise Applications and IT Services"
        description="Custom software, enterprise applications, web and mobile development, UI/UX, AI and data, cloud modernisation, application support and flexible engineering capacity."
        path="/services"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Software and IT services, from first design to long-term support."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
        lede={<p>We design, build and modernise business software, then support it in production. When a client already has a product team, we can also add engineers to it. Services are grouped below by the kind of work.</p>}
      >
        <ButtonLink to="/contact" track="services-hero" arrow>
          Request a proposal
        </ButtonLink>
        <ButtonLink to="/solutions" variant="secondary" track="services-hero">
          Browse solutions by problem
        </ButtonLink>
      </PageHero>

      {groups.map((g, gi) => (
        <section key={g.key} id={g.key} className={`section ${gi % 2 === 1 ? 'border-y border-line bg-paper' : ''}`}>
          <div className="shell grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-display-md">{g.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">{g.intro}</p>
            </div>
            <ul className="lg:col-span-8">
              {SERVICES.filter((s) => s.group === g.key).map((s) => (
                <li key={s.slug} id={s.slug} className="scroll-mt-28 border-t border-ink-900/15 first:border-t-0">
                  <Link to={s.href} className="group grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:gap-8 first:pt-0">
                    <span>
                      <span className="block text-xl font-medium text-ink-900 group-hover:text-brand-700">{s.name}</span>
                      <span className="mt-2 block leading-relaxed text-ink-600">{s.summary}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="hidden h-5 w-5 self-center text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-700 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section border-t border-line">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-display-sm">Software products</h2>
            <p className="mt-3 leading-relaxed text-ink-600">PriFab also builds its own business software: VanSales, a Merchandising Solution, HRMS, CRM, billing and education management.</p>
            <div className="mt-5">
              <ButtonLink to="/products" variant="arrow">
                View products
              </ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="font-display text-display-sm">Technology</h2>
            <p className="mt-3 leading-relaxed text-ink-600">See the languages, frameworks and platforms our engineers work with, grouped by capability.</p>
            <div className="mt-5">
              <ButtonLink to="/technologies" variant="arrow">
                Technology expertise
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand location="services" primary={{ label: 'Discuss your project', to: '/contact' }} secondary={{ label: 'Read case studies', to: '/case-studies' }} />
    </>
  );
}
