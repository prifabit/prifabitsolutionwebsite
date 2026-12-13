import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ATTRIBUTION_LABELS, type CaseStudy } from '../../data/caseStudies';

/**
 * Case study summary: industry, challenge, PriFab's actual contribution,
 * technologies, documented outcome (only where the source has one) and the
 * attribution note. Copy comes straight from src/data/caseStudies.ts.
 */
export default function CaseStudyCard({ study, headingLevel = 'h3' }: { study: CaseStudy; headingLevel?: 'h3' | 'h4' }) {
  const H = headingLevel;
  return (
    <article className="flex h-full flex-col rounded border border-line bg-white p-6">
      <p className="meta">{study.industry}</p>
      <H className="mt-2 text-lg font-semibold leading-snug text-ink-900">
        <Link to={`/case-studies/${study.slug}`} className="hover:text-brand-700">
          {study.title}
        </Link>
      </H>
      <dl className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
        <div>
          <dt className="font-medium text-ink-900">Challenge</dt>
          <dd className="text-ink-600">{study.challenge[0]}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink-900">PriFab contribution</dt>
          <dd className="text-ink-600">
            {study.role}: {study.contribution[0].charAt(0).toLowerCase() + study.contribution[0].slice(1)}
          </dd>
        </div>
        {study.metric && (
          <div>
            <dt className="font-medium text-ink-900">Documented outcome</dt>
            <dd className="text-ink-600">{study.results[0]}</dd>
          </div>
        )}
        <div>
          <dt className="font-medium text-ink-900">Technologies</dt>
          <dd className="text-ink-600">{study.stack.slice(0, 4).join(', ')}</dd>
        </div>
      </dl>
      <p className="mt-5 text-xs leading-relaxed text-ink-500">{ATTRIBUTION_LABELS[study.attribution]}</p>
      <Link to={`/case-studies/${study.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700 hover:text-brand-800">
        Read the case study <span className="sr-only">: {study.shortTitle}</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </article>
  );
}
