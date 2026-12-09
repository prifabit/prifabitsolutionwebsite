import { Link } from 'react-router-dom';
import { ATTRIBUTION_LABELS, type CaseStudy } from '../../data/caseStudies';

interface CaseStudyIndexProps {
  studies: CaseStudy[];
  /** Show the one-paragraph summary under each title. */
  summary?: boolean;
  /** Show the attribution line (direct, partner or withheld) for each study. */
  attribution?: boolean;
  /** Heading level for the study titles, to keep the page outline in order. */
  as?: 'h2' | 'h3';
  className?: string;
}

/**
 * Typographic list of case studies, used wherever a page points to project
 * work. There are no drawn visuals: PriFab has no approved screenshots of
 * client systems, so case studies are presented as text (see
 * docs/CASE_STUDY_ATTRIBUTION_STATUS.md).
 */
export default function CaseStudyIndex({ studies, summary = false, attribution = false, as: Title = 'h3', className = '' }: CaseStudyIndexProps) {
  return (
    <ul className={`border-b border-line ${className}`}>
      {studies.map((c) => (
        <li key={c.slug} className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8 md:py-7">
          <p className="meta md:col-span-3 md:pt-1">{c.industry}</p>
          <div className="min-w-0 md:col-span-9">
            <Title className="text-lg font-semibold leading-snug text-ink-900">
              <Link to={`/case-studies/${c.slug}`} className="hover:text-brand-700">
                {c.title}
              </Link>
            </Title>
            {summary && <p className="mt-2 max-w-prose leading-relaxed text-ink-600">{c.summary}</p>}
            <p className="mt-2 text-sm text-ink-600">
              <span className="font-medium text-ink-800">Role:</span> {c.role}
              {c.metric && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="sr-only">. </span>
                  {c.metric.label}: {c.metric.value}
                </>
              )}
            </p>
            {attribution && <p className="mt-1.5 text-sm text-ink-500">{ATTRIBUTION_LABELS[c.attribution]}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
