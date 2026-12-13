import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { PILLARS, type PillarId } from '../data/pillars';
import { SERVICE_DETAIL_PAGES } from '../data/services';

// Specialist pages listed under each pillar (the pillar pages themselves excluded).
const subPages = (id: PillarId) => SERVICE_DETAIL_PAGES.filter((s) => s.pillar === id && s.slug !== 'staff-augmentation');
const extraLinks: Partial<Record<PillarId, { label: string; href: string }[]>> = {
  'staff-augmentation': [{ label: 'Hire developers', href: '/hire-developers' }],
};

export default function Services() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ];
  return (
    <>
      <Seo
        title="Services: AI Engineering, Staff Augmentation, Software and Data"
        description="PriFab's four service pillars: AI engineering, IT staff augmentation and dedicated teams, custom software engineering, and data annotation services for AI."
        path="/services"
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'PriFab services',
            itemListElement: PILLARS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://prifabit.com${p.href}` })),
          },
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Four ways we work with technology teams"
        breadcrumbs={crumbs}
        lede={<p>Build intelligent AI solutions, extend your engineering team, develop complete software systems, or prepare the data your AI depends on. Each service has its own page, process and enquiry form.</p>}
      >
        <ButtonLink to="/contact?service=consultation" track="services-hero" arrow>
          Discuss your project
        </ButtonLink>
        <ButtonLink to="/hire-developers" variant="secondary" track="services-hero">
          Hire developers
        </ButtonLink>
      </PageHero>

      <nav aria-label="Service pillars" className="border-b border-line bg-white">
        <ul className="shell flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm">
          {PILLARS.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="font-medium text-ink-700 hover:text-brand-700">
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {PILLARS.map((p, i) => {
        const subs = [...subPages(p.id).map((s) => ({ label: s.shortName, href: s.href })), ...(extraLinks[p.id] ?? [])];
        return (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className={`section scroll-mt-16 ${i % 2 === 1 ? 'border-y border-line bg-paper' : ''}`}>
            <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 id={`${p.id}-h`} className="font-display text-display-md">
                  <Link to={p.href} className="hover:text-brand-700">
                    {p.name}
                  </Link>
                </h2>
                <p className="mt-3 text-xl font-medium leading-snug text-ink-800">{p.value}</p>
                <p className="mt-4 text-lg leading-relaxed text-ink-600">{p.summary}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink to={p.href} variant={i === 0 ? 'primary' : 'secondary'} track={`services-${p.id}`} arrow>
                    {`Explore ${p.name}`}
                  </ButtonLink>
                  <ButtonLink to={p.cta.href} variant="arrow" track={`services-${p.id}`}>
                    {p.cta.label}
                  </ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-7">
                <h3 className="text-sm font-semibold text-ink-900">What it covers</h3>
                <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                  {p.capabilities.map((c) => (
                    <li key={c} className="border-t border-line py-3 text-ink-800">
                      {c}
                    </li>
                  ))}
                </ul>
                {subs.length > 0 && (
                  <>
                    <h3 className="mt-8 text-sm font-semibold text-ink-900">Specialist pages</h3>
                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {subs.map((s) => (
                        <li key={s.href}>
                          <Link to={s.href} className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-brand-700 hover:text-brand-800">
                            {s.label}
                            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section border-t border-line">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-display-sm">PriFab products</h2>
            <p className="mt-3 leading-relaxed text-ink-600">Separate from our services, PriFab builds its own business software: VanSales, the Merchandising Solution, the Asset Management Platform, HRMS, CRM, billing and admissions.</p>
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

      <CtaBand location="services" secondary={{ label: 'Read case studies', to: '/case-studies' }} />
    </>
  );
}
