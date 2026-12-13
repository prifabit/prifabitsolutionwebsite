import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Picture from './Picture';
import { caseCount, type IndustryTile } from '../../data/industries';

/** Photo tile for one industry, linking to its section on /industries. */
export default function IndustryCard({ tile }: { tile: IndustryTile }) {
  const n = caseCount(tile.filter);
  const evidence = n > 0 ? `${n} case ${n === 1 ? 'study' : 'studies'}` : tile.evidence;
  return (
    <Link
      to={`/industries#${tile.id}`}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card bg-ink-800 p-5 text-white sm:aspect-[4/3] lg:aspect-[4/5]"
    >
      <span className="img-zoom absolute inset-0 -z-10">
        <Picture photo={tile.photo} alt="" sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 72vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
      </span>
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900 via-ink-900/55 to-ink-900/5 transition-colors duration-300 group-hover:from-brand-900" />
      {evidence && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink-900">{evidence}</span>}
      <span aria-hidden="true" className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-ink-900/30 opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ArrowUpRight className="h-4 w-4" />
      </span>
      <span className="text-lg font-semibold leading-snug">{tile.name}</span>
      <span className="mt-1 text-sm leading-relaxed text-white/80">{tile.line}</span>
    </Link>
  );
}
