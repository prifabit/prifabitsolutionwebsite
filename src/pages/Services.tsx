import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import ServiceCard from '../components/services/ServiceCard';
import { PRINCIPAL_SERVICES, type Service } from '../data/services';

const groups: { key: Service['group']; title: string; intro: string }[] = [
  { key: 'build', title: 'Build software', intro: 'Design and engineering for custom, web, mobile, enterprise and e-commerce applications.' },
  { key: 'modernise', title: 'Modernise and add intelligence', intro: 'AI and data capabilities, cloud foundations and the modernisation of systems you already rely on.' },
  { key: 'support', title: 'Support and extend', intro: 'Keep live applications healthy, or add engineering capacity when your own team is the constraint.' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Software Development, Enterprise Applications and IT Services"
        description="Custom software, web, mobile, enterprise and e-commerce development, UI/UX, AI and data, cloud modernisation, application support and engineering support."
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
        lede={<p>Ten services, grouped by the kind of work: building new software, modernising what you have, and supporting it once it is live. Each lists what we typically deliver and the technologies involved.</p>}
      >
        <ButtonLink to="/contact?service=custom-software-development" track="services-hero" arrow>
          Discuss a software project
        </ButtonLink>
        <ButtonLink to="/solutions" variant="secondary" track="services-hero">
          Browse solutions by problem
        </ButtonLink>
      </PageHero>

      <nav aria-label="Service groups" className="border-b border-line bg-white">
        <ul className="shell flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm">
          {groups.map((g) => (
            <li key={g.key}>
              <a href={`#${g.key}`} className="font-medium text-ink-700 hover:text-brand-700">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((g, gi) => (
        <section key={g.key} id={g.key} aria-labelledby={`${g.key}-h`} className={`section scroll-mt-16 ${gi % 2 === 1 ? 'border-y border-line bg-paper' : ''}`}>
          <div className="shell">
            <div className="max-w-3xl">
              <h2 id={`${g.key}-h`} className="font-display text-display-md">
                {g.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">{g.intro}</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PRINCIPAL_SERVICES.filter((s) => s.group === g.key).map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
            {g.key === 'support' && (
              <div id="hire-a-developer" className="mt-6 flex scroll-mt-28 flex-col gap-5 rounded border border-line bg-white p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <h3 className="text-xl font-semibold leading-snug text-ink-900">
                    <Link to="/hire-developers" className="hover:text-brand-700">
                      Hire a Developer
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-600">
                    Individual developers for your team, a dedicated development team, or a project-based engagement, in React, Node.js, PHP, React Native and more.
                  </p>
                </div>
                <ButtonLink to="/hire-developers" variant="secondary" track="services-hire" className="shrink-0">
                  See hiring options
                </ButtonLink>
              </div>
            )}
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

      <CtaBand location="services" secondary={{ label: 'Read case studies', to: '/case-studies' }} />
    </>
  );
}
