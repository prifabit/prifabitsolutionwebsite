import type { LucideIcon } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export interface WhyItem {
  title: string;
  body: string;
  icon: LucideIcon;
}

/** "Why PriFab" band with icon cards. Reasons are written per page, never shared. */
export default function WhyGrid({ id, title, intro, items, tone = 'paper' }: { id: string; title: string; intro?: string; items: WhyItem[]; tone?: 'paper' | 'white' }) {
  return (
    <section className={`section ${tone === 'paper' ? 'bg-paper' : 'bg-white'}`} aria-labelledby={id}>
      <div className="shell">
        <SectionHeading eyebrow="Why PriFab" title={<span id={id}>{title}</span>} intro={intro} />
        <ul className={`mt-12 grid gap-5 sm:grid-cols-2 ${items.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {items.map((w) => {
            const Icon = w.icon;
            return (
              <li key={w.title} className="card-lift group rounded-card border border-line bg-white p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-brand-300 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-ink-900">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{w.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
