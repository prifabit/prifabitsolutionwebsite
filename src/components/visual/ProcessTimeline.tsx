import type { LucideIcon } from 'lucide-react';

export interface TimelineStep {
  title: string;
  body: string;
  icon: LucideIcon;
}

/**
 * Numbered delivery timeline: a connected row of steps on large screens and
 * a vertical line on small screens.
 */
export default function ProcessTimeline({ steps, tone = 'light' }: { steps: TimelineStep[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <ol className={`relative grid gap-8 lg:gap-6 ${steps.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'}`}>
      <span aria-hidden="true" className={`absolute bottom-4 left-[1.6875rem] top-4 w-px lg:bottom-auto lg:left-8 lg:right-8 lg:top-[1.75rem] lg:h-px lg:w-auto ${dark ? 'bg-white/15' : 'bg-gradient-to-r from-brand-200 via-leaf-300 to-brand-200'}`} />
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="relative flex gap-5 lg:flex-col lg:gap-0" data-reveal="" data-reveal-delay={String(i * 80)}>
            <span className={`relative z-10 inline-flex h-14 w-14 flex-none items-center justify-center rounded-full border-4 ${dark ? 'border-ink-900 bg-brand-500 text-ink-900' : 'border-white bg-ink-900 text-brand-300'} shadow-panel`}>
              <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <span className="lg:mt-5">
              <span className={`block text-xs font-semibold tabular-nums ${dark ? 'text-brand-300' : 'text-brand-700'}`}>Step {i + 1}</span>
              <span className={`mt-1 block text-lg font-semibold leading-snug ${dark ? 'text-white' : 'text-ink-900'}`}>{s.title}</span>
              <span className={`mt-2 block text-[0.95rem] leading-relaxed ${dark ? 'text-ink-300' : 'text-ink-600'}`}>{s.body}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
