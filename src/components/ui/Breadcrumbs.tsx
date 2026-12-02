import { Link } from 'react-router-dom';
import type { Crumb } from '../Seo';

export default function Breadcrumbs({ items, tone = 'dark' }: { items: Crumb[]; tone?: 'dark' | 'light' }) {
  const base = tone === 'light' ? 'text-ink-300' : 'text-ink-500';
  const current = tone === 'light' ? 'text-white' : 'text-ink-800';
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs ${base}`}>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={current}>
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.href} className="underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
