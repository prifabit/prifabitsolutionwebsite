import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Picture from './Picture';
import PillarIcon from './PillarIcon';
import type { Pillar } from '../../data/pillars';
import type { Photo } from '../../data/images';
import { trackCta } from '../../lib/analytics';

/**
 * Service pillar card: photo, icon, name, value line, short description,
 * key capabilities and a link to the pillar page. The whole card is one link
 * target through the heading link; the footer link repeats it for clarity.
 */
export default function ServiceCard({ pillar, photo, index }: { pillar: Pillar; photo: Photo; index: number }) {
  return (
    <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
      <div className="img-zoom relative aspect-[16/10] overflow-hidden bg-ink-800">
        <Picture photo={photo} alt="" sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
        <span aria-hidden="true" className="absolute left-4 top-4 rounded-full bg-ink-900/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="relative flex flex-1 flex-col px-6 pb-6">
        <span className="-mt-7 inline-flex h-14 w-14 items-center justify-center rounded-card border-4 border-white bg-brand-500 text-ink-900 shadow-panel transition-colors duration-300 group-hover:bg-leaf-500">
          <PillarIcon pillar={pillar.id} className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-xl font-semibold leading-snug text-ink-900">
          <Link to={pillar.href} onClick={() => trackCta(pillar.name, 'home-services')} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {pillar.name}
          </Link>
        </h3>
        <p className="mt-2 font-medium leading-snug text-ink-800">{pillar.value}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{pillar.summary}</p>
        <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink-700">
          {pillar.capabilities.slice(0, 4).map((c) => (
            <li key={c} className="flex gap-2.5">
              <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-leaf-500" strokeWidth={2.5} />
              {c}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-700 group-hover:text-brand-800">
          View service
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-card ring-2 ring-transparent transition group-focus-within:ring-brand-600" />
    </article>
  );
}
