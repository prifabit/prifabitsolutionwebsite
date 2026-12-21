import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Picture from '../visual/Picture';
import { ATTRIBUTION_LABELS, type CaseStudy } from '../../data/caseStudies';
import { industryPhoto } from '../../data/industries';

/**
 * Case study summary card: industry photo, PriFab role, documented outcome
 * (only where the source has one), challenge, PriFab's actual contribution,
 * technologies and the attribution note. Copy comes straight from
 * src/data/caseStudies.ts. Used on the homepage carousel and pillar pages.
 */
/** Short evidence label shown on the photo, from the study's attribution. */
const EVIDENCE: Record<CaseStudy['attribution'], string> = {
  direct: 'Delivered by PriFab',
  partner: 'Via a technology partner',
  withheld: 'Engineer contribution',
};

export default function CaseStudyCard({ study: s }: { study: CaseStudy }) {
  return (
    <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
      <div className="img-zoom relative aspect-[16/9] overflow-hidden bg-ink-800">
        <Picture photo={industryPhoto(s.industry)} alt="" sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 86vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />
        <p className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink-900">{s.industry}</p>
        <p className="absolute right-4 top-4 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{EVIDENCE[s.attribution]}</p>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <p className="text-sm font-semibold text-white">
            <span className="block text-xs font-medium text-brand-300">PriFab role</span>
            {s.role}
          </p>
          {s.metric && (
            <p className="rounded bg-brand-500 px-2.5 py-1.5 text-right text-ink-900">
              <span className="block text-base font-bold leading-none tabular-nums">{s.metric.value}</span>
              <span className="mt-0.5 block text-[0.6875rem] font-semibold leading-none">{s.metric.label}</span>
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug text-ink-900">
          <Link to={`/case-studies/${s.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700 focus-visible:outline-none">
            {s.title}
          </Link>
        </h3>
        <dl className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-500">Business problem</dt>
            <dd className="mt-0.5 text-ink-700">{s.challenge[0]}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-500">PriFab contribution</dt>
            <dd className="mt-0.5 text-ink-700">{s.contribution[0]}</dd>
          </div>
          <div className={s.metric ? '-mx-2 rounded bg-leaf-100 px-2 py-2' : ''}>
            <dt className={`text-xs font-semibold uppercase tracking-[0.06em] ${s.metric ? 'text-leaf-700' : 'text-ink-500'}`}>Documented outcome</dt>
            <dd className={`mt-0.5 ${s.metric ? 'font-semibold text-ink-900' : 'text-ink-700'}`}>{s.results[0]}</dd>
          </div>
        </dl>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {s.stack.slice(0, 4).map((t) => (
            <li key={t} className="chip bg-paper">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-ink-500">
          {s.attribution === 'partner' ? `${s.role} through a technology partner. End customer not named.` : ATTRIBUTION_LABELS[s.attribution]}
        </p>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
          View case study
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-card ring-2 ring-transparent transition group-focus-within:ring-brand-600" />
    </article>
  );
}
