import { Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import CaseVisual from '../components/CaseVisual';
import NotFound from './NotFound';
import { getService, SERVICE_DETAIL_PAGES } from '../data/services';
import { getCaseStudiesBySlugs } from '../data/caseStudies';
import { Link } from 'react-router-dom';

export default function ServiceDetail() {
  const { slug } = useParams();
  if (slug === 'staff-augmentation') return <Navigate to="/staff-augmentation" replace />;
  const service = getService(slug);
  if (!service || !service.href.startsWith('/services/')) return <NotFound />;

  const related = getCaseStudiesBySlugs(service.relatedCaseStudies);
  const parent = service.parent ? getService(service.parent) : undefined;
  const others = SERVICE_DETAIL_PAGES.filter((s) => s.slug !== service.slug && s.group === service.group).slice(0, 4);
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    ...(parent ? [{ label: parent.shortName, href: parent.href }] : []),
    { label: service.shortName, href: service.href },
  ];

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.href}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.summary,
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: 'https://prifabit.com' },
            url: `https://prifabit.com${service.href}`,
          },
        ]}
      />
      <PageHero
        eyebrow={parent ? parent.shortName : 'Service'}
        title={service.name}
        breadcrumbs={crumbs}
        lede={<p>{service.intro}</p>}
      >
        <ButtonLink to={`/contact?service=${encodeURIComponent(service.slug)}`} track={`service-${service.slug}`} arrow>
          Discuss a software project
        </ButtonLink>
        {service.parent === 'staff-augmentation' ? (
          <ButtonLink to="/staff-augmentation#models" variant="secondary">
            Compare engagement models
          </ButtonLink>
        ) : (
          <ButtonLink to="/case-studies" variant="secondary">
            See related case studies
          </ButtonLink>
        )}
      </PageHero>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-4 font-display text-display-md">Scope of work</h2>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {service.whatWeDo.map((w) => (
              <div key={w.title} className="border-t border-line py-6">
                <dt className="text-lg font-medium text-ink-900">{w.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-600">{w.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-y border-line bg-paper">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">How it works</p>
            <ol className="mt-6">
              {service.howItWorks.map((step, i) => (
                <li key={step} className="grid grid-cols-[2.5rem_1fr] border-t border-ink-900/15 py-4">
                  <span className="text-sm font-semibold leading-7 text-brand-700">{i + 1}.</span>
                  <span className="leading-7 text-ink-800">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-10 lg:col-span-5 lg:col-start-8">
            <div>
              <p className="eyebrow">Technologies</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">A good fit for</p>
              <ul className="mt-5 space-y-2">
                {service.goodFitFor.map((g) => (
                  <li key={g} className="flex gap-3 text-ink-700">
                    <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-400" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Related experience</p>
                <h2 className="mt-4 font-display text-display-md">Relevant case studies</h2>
              </div>
              <ButtonLink to="/case-studies" variant="arrow">
                All case studies
              </ButtonLink>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug}>
                  <Link to={`/case-studies/${c.slug}`} className="group block h-full border border-line">
                    <CaseVisual kind={c.visual} className="aspect-[16/10]" label={false} />
                    <div className="p-6">
                      <p className="meta">{c.industry}</p>
                      <p className="mt-2 text-lg font-medium leading-snug text-ink-900 group-hover:text-brand-700">{c.title}</p>
                      <p className="mt-2 text-sm text-ink-500">Role: {c.role}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t border-line py-12">
          <div className="shell">
            <p className="meta">Related services</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={o.href} className="link-arrow">
                    {o.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand location={`service-${service.slug}-final`} primary={{ label: 'Discuss a software project', to: `/contact?service=${service.slug}` }} secondary={{ label: 'See case studies', to: '/case-studies' }} />
    </>
  );
}
