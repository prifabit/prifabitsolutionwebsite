import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBand from '../components/ui/CtaBand';
import CaseVisual from '../components/CaseVisual';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, CASE_FILTERS, CASE_STUDIES, type CaseFilter, type CaseStudy } from '../data/caseStudies';
import { trackEvent } from '../lib/analytics';

const validKeys = new Set(CASE_FILTERS.map((f) => f.key));

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="meta">{label}</dt>
      <dd className="mt-1 text-sm text-ink-800">{value}</dd>
    </div>
  );
}

/** Wide editorial row: visual and text side by side, alternating sides. */
function WideEntry({ study, flip }: { study: CaseStudy; flip: boolean }) {
  return (
    <article className="grid border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
      <Link
        to={`/case-studies/${study.slug}`}
        className={`block lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}
        aria-hidden="true"
        tabIndex={-1}
      >
        <CaseVisual kind={study.visual} className="aspect-[16/10]" />
      </Link>
      <div className={`mt-7 flex flex-col lg:col-span-6 lg:mt-0 ${flip ? 'lg:order-1' : ''}`}>
        <p className="meta">
          {study.industry} · {study.solutionType}
        </p>
        <h2 className="mt-3 font-display text-display-sm text-ink-900">
          <Link to={`/case-studies/${study.slug}`} className="hover:text-brand-700">
            {study.title}
          </Link>
        </h2>
        {study.metric && (
          <p className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold tracking-tight text-brand-700">{study.metric.value}</span>
            <span className="text-sm text-ink-500">{study.metric.label}</span>
          </p>
        )}
        <p className="mt-5 leading-relaxed text-ink-600">{study.summary}</p>
        {study.statusNote && <p className="mt-4 border-l-2 border-ink-300 pl-3 text-sm text-ink-500">Discontinued by the client after a change in priorities.</p>}
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5">
          <Meta label="Role" value={study.role} />
          <Meta label="Attribution" value={ATTRIBUTION_LABELS[study.attribution]} />
        </dl>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {study.stack.slice(0, 5).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Link to={`/case-studies/${study.slug}`} className="link-arrow">
            Read case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Compact entry used in a two-column grid between wide rows. */
function CompactEntry({ study }: { study: CaseStudy }) {
  return (
    <article className="flex flex-col border-t border-line pt-8">
      <Link to={`/case-studies/${study.slug}`} tabIndex={-1} aria-hidden="true">
        <CaseVisual kind={study.visual} className="aspect-[16/10]" />
      </Link>
      <p className="meta mt-6">{study.industry}</p>
      <h2 className="mt-2 text-xl font-semibold leading-snug text-ink-900">
        <Link to={`/case-studies/${study.slug}`} className="hover:text-brand-700">
          {study.title}
        </Link>
      </h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{study.summary}</p>
      {study.statusNote && <p className="mt-3 border-l-2 border-ink-300 pl-3 text-sm text-ink-500">Discontinued by the client after a change in priorities.</p>}
      <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
        <Meta label="Role" value={study.role} />
        <Meta label="Attribution" value={ATTRIBUTION_LABELS[study.attribution]} />
      </dl>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {study.stack.slice(0, 4).map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Link to={`/case-studies/${study.slug}`} className="link-arrow">
          Read case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('industry') ?? 'all';
  const active = (validKeys.has(raw as CaseFilter) ? raw : 'all') as CaseFilter | 'all';

  const results = useMemo(
    () => (active === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.filters.includes(active))),
    [active],
  );

  const setFilter = (key: CaseFilter | 'all') => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('industry');
    else next.set('industry', key);
    setParams(next, { replace: true, preventScrollReset: true });
    trackEvent('case_study_filter', { filter: key });
  };

  // Layout rhythm: wide, pair, wide, pair...
  const blocks: { type: 'wide' | 'pair'; items: CaseStudy[] }[] = [];
  let i = 0;
  while (i < results.length) {
    blocks.push({ type: 'wide', items: [results[i]] });
    i += 1;
    if (i < results.length) {
      blocks.push({ type: 'pair', items: results.slice(i, i + 2) });
      i += 2;
    }
  }

  const activeLabel = CASE_FILTERS.find((f) => f.key === active)?.label ?? 'All projects';

  return (
    <>
      <Seo
        title="Case Studies: Engineering Experience and Project Contributions"
        description="Thirteen documented project contributions by PriFab engineers across automotive, real estate, e-commerce, financial services, healthcare, media and food delivery."
        path="/case-studies"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Case Studies', href: '/case-studies' },
        ]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'PriFab case studies',
            url: 'https://prifabit.com/case-studies',
            hasPart: CASE_STUDIES.map((c) => ({
              '@type': 'Article',
              headline: c.title,
              url: `https://prifabit.com/case-studies/${c.slug}`,
            })),
          },
        ]}
      />

      <PageHero
        eyebrow="Case studies"
        title="Engineering experience, project by project."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Case Studies', href: '/case-studies' },
        ]}
        lede={
          <p>
            Selected contributions by PriFab engineers to platforms in automotive analytics, real estate, retail, insurance, healthcare, streaming and food delivery. Each case study states the engineer's role and what they were responsible for.
          </p>
        }
        aside={
          <div id="attribution" className="scroll-mt-28 border-l-2 border-brand-500 bg-white p-6">
            <p className="meta !text-ink-700">How to read these case studies</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{ATTRIBUTION_NOTE}</p>
          </div>
        }
      />

      <section className="pb-section">
        <div className="sticky top-[4.5rem] z-30 border-b border-line bg-white/95 backdrop-blur-sm">
          <div className="shell">
            <div role="group" aria-label="Filter case studies by industry" className="-mx-5 flex gap-1 overflow-x-auto px-5 py-3 sm:mx-0 sm:flex-wrap sm:px-0">
              {CASE_FILTERS.map((f) => {
                const selected = f.key === active;
                const count = f.key === 'all' ? CASE_STUDIES.length : CASE_STUDIES.filter((c) => c.filters.includes(f.key as CaseFilter)).length;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    aria-pressed={selected}
                    className={`shrink-0 rounded px-3.5 py-2 text-sm transition-colors ${
                      selected ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-paper hover:text-ink-900'
                    }`}
                  >
                    {f.label}
                    <span className={`ml-2 text-[11px] ${selected ? 'text-ink-300' : 'text-ink-400'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="shell pt-6">
          <p className="py-4 text-sm text-ink-500" aria-live="polite">
            Showing {results.length} {results.length === 1 ? 'project' : 'projects'}
            {active !== 'all' && <> in {activeLabel}</>}
          </p>
          {blocks.map((block, idx) =>
            block.type === 'wide' ? (
              <WideEntry key={block.items[0].slug} study={block.items[0]} flip={idx % 4 === 2} />
            ) : (
              <div key={block.items.map((b) => b.slug).join('-')} className="grid gap-10 py-6 md:grid-cols-2 md:gap-12 lg:py-10">
                {block.items.map((s) => (
                  <CompactEntry key={s.slug} study={s} />
                ))}
              </div>
            ),
          )}
        </div>
      </section>

      <CtaBand
        location="case-studies"
        title="Need this kind of experience on your project?"
        body="Tell us about the software you are building or the roles you need. We will suggest a delivery approach or suitable engineers."
        primary={{ label: 'Discuss a software project', to: '/contact?service=custom-software-development' }}
        secondary={{ label: 'Browse our services', to: '/services' }}
      />
    </>
  );
}
