import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';
import CaseVisual from '../components/CaseVisual';
import NotFound from './NotFound';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, getCaseStudy, getRelatedCaseStudies } from '../data/caseStudies';
import { trackEvent } from '../lib/analytics';
import { BRAND } from '../config/brand';

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-12">
      <div className="grid gap-4 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2 id={`${id}-h`} className="text-xl font-semibold text-ink-900">
            {title}
          </h2>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function List({ items, marker = 'dash' }: { items: string[]; marker?: 'dash' | 'check' }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-ink-700">
          {marker === 'check' ? (
            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-leaf-700" />
          ) : (
            <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-400" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  useEffect(() => {
    if (study) trackEvent('case_study_view', { case_study: study.slug, industry: study.industry });
  }, [study]);

  if (!study) return <NotFound />;

  const related = getRelatedCaseStudies(study, 3);
  const path = `/case-studies/${study.slug}`;
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: study.shortTitle, href: path },
  ];

  const facts = [
    { label: 'Industry', value: study.industry },
    { label: 'End customer', value: study.client },
    ...(study.deliveryPartner ? [{ label: 'Delivery partner', value: study.deliveryPartner }] : []),
    { label: 'Attribution', value: ATTRIBUTION_LABELS[study.attribution] },
    { label: 'Engagement', value: study.engagementModel },
    { label: 'PriFab role', value: study.role },
    { label: 'Platform', value: study.platform },
  ];

  return (
    <>
      <Seo
        title={`${study.title} | Case Study`}
        description={study.summary.slice(0, 158)}
        path={path}
        type="article"
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.summary,
            about: study.industry,
            author: { '@type': 'Organization', name: 'PriFab IT Solutions' },
            publisher: { '@type': 'Organization', name: 'PriFab IT Solutions', logo: { '@type': 'ImageObject', url: BRAND.schemaLogo } },
            mainEntityOfPage: `https://prifabit.com${path}`,
            keywords: study.stack.join(', '),
          },
        ]}
      />

      {/* 1. Project introduction */}
      <header className="border-b border-line bg-paper">
        <div className="shell pb-14 pt-10 sm:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                Case study · {study.industry}
              </p>
              <h1 className="mt-5 font-display text-display-lg text-balance text-ink-900">{study.title}</h1>
              <p className="lede mt-6">{study.introduction}</p>
              {study.statusNote && (
                <p className="mt-6 border-l-2 border-ink-400 bg-white px-4 py-3 text-[0.95rem] text-ink-700">{study.statusNote}</p>
              )}
            </div>
            <aside className="lg:col-span-5" aria-label="Project facts">
              {study.metric && (
                <div className="mb-6 bg-ink-900 p-6 text-white">
                  <p className="text-sm text-ink-300">Documented result</p>
                  <p className="mt-3 text-5xl font-semibold tracking-tight text-brand-300">{study.metric.value}</p>
                  <p className="mt-2 text-ink-300">{study.metric.label}</p>
                </div>
              )}
              <dl className="divide-y divide-line border-y border-line bg-white px-5">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-3.5">
                    <dt className="meta pt-0.5">{f.label}</dt>
                    <dd className="text-[0.95rem] text-ink-800">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </header>

      <div className="shell">
        <CaseVisual kind={study.visual} className="-mt-px aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" />
      </div>

      <article className="shell py-section">
        <div className="mx-auto max-w-5xl">
          <Block id="overview" title="Project overview">
            <p className="text-lg leading-relaxed text-ink-700">{study.industryContext}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-700">{study.engagementContext}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              This case study covers the PriFab engineer's documented contribution. It does not claim ownership of the wider platform, which was delivered by a larger team.
            </p>
          </Block>

          <Block id="challenge" title="Business challenge">
            <List items={study.challenge} />
          </Block>

          <Block id="contribution" title="PriFab contribution">
            <p className="mb-5 text-sm text-ink-500">Role: {study.role}</p>
            <List items={study.contribution} marker="check" />
          </Block>

          <Block id="implementation" title="Technical implementation">
            <List items={study.implementation} />
            <h3 className="mt-8 text-sm font-semibold text-ink-900">Technology</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((t) => (
                <li key={t} className="chip !text-[0.8125rem]">
                  {t}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="results" title="Documented results">
            <List items={study.results} marker="check" />
            <p className="mt-5 text-sm text-ink-500">As recorded in the project documentation. No figures have been added or estimated.</p>
          </Block>

          <Block id="value" title="Business value">
            <List items={study.businessValue} />
          </Block>
        </div>

        <p className="mx-auto mt-12 max-w-5xl border-t border-line pt-6 text-sm leading-relaxed text-ink-500">{ATTRIBUTION_NOTE}</p>
      </article>

      {/* Related case studies */}
      <section className="border-t border-line bg-paper py-section" aria-labelledby="related-h">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-h" className="font-display text-display-md">
              Related case studies
            </h2>
            <Link to="/case-studies" className="link-arrow">
              All case studies <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/case-studies/${r.slug}`} className="group block bg-white">
                  <CaseVisual kind={r.visual} className="aspect-[16/10]" label={false} />
                  <div className="p-6">
                    <p className="meta">{r.industry}</p>
                    <p className="mt-2 text-lg font-medium leading-snug text-ink-900 group-hover:text-brand-700">{r.title}</p>
                    <p className="mt-2 text-sm text-ink-500">{r.role}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        location={`case-study-${study.slug}`}
        title="Working on something similar?"
        body={`Our engineers have ${study.stack.slice(0, 3).join(', ')} experience. We can deliver a project like this or work alongside your team.`}
        primary={{ label: 'Discuss a software project', to: '/contact?service=custom-software-development' }}
        secondary={{ label: 'More case studies', to: '/case-studies' }}
      />
    </>
  );
}
