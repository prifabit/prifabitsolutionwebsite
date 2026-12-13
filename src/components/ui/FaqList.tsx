import type { Faq } from '../../lib/faq';

export type { Faq };


/** Accessible question list (native <details>), shared by the homepage and the pillar pages. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-2xl font-normal leading-none text-ink-500 group-open:rotate-45 motion-safe:transition-transform">
              +
            </span>
          </summary>
          <p className="pb-5 pr-8 leading-relaxed text-ink-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
