import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import { childServices, type Service } from '../../data/services';

/**
 * Principal service card for the Services page. Kept short for scanning (V3.2):
 * one-sentence purpose, up to three deliverables, up to four technologies, and
 * the same two actions on every card. Full detail lives on the service page.
 */
export default function ServiceCard({ service }: { service: Service }) {
  const children = childServices(service.slug);
  return (
    <article id={service.slug} className="flex scroll-mt-28 flex-col rounded border border-line bg-white p-6 sm:p-7">
      <h3 className="text-xl font-semibold leading-snug text-ink-900">
        <Link to={service.href} className="hover:text-brand-700">
          {service.name}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-ink-600">{service.summary}</p>

      {service.deliverables && (
        <div className="mt-5">
          <h4 className="text-sm font-semibold text-ink-900">Typical deliverables</h4>
          <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ink-700">
            {service.deliverables.slice(0, 3).map((d) => (
              <li key={d} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-brand-600" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {children.length > 0 && (
        <p className="mt-4 text-sm text-ink-600">
          <span className="font-medium text-ink-800">Includes: </span>
          {children.map((c, i) => (
            <span key={c.slug}>
              <Link to={c.href} className="text-brand-700 underline decoration-brand-700/30 underline-offset-4 hover:decoration-brand-700">
                {c.shortName}
              </Link>
              {i < children.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      )}

      {service.technologies.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Technologies for ${service.shortName}`}>
          {service.technologies.slice(0, 4).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
        <ButtonLink to={`/contact?service=${encodeURIComponent(service.slug)}`} variant="secondary" track={`services-${service.slug}`}>
          Discuss this service
        </ButtonLink>
        <Link to={service.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800">
          Service details <span className="sr-only">for {service.name}</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
