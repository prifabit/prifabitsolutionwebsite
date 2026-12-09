import { ArrowRight } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import { demoLabel, type Product } from '../../data/products';

/**
 * Full showcase for a lead product: positioning, the problem it addresses,
 * who it is for, grouped capabilities, a usage workflow, what it changes, and
 * a demo CTA. Content comes only from src/data/products.ts.
 *
 * The showcase is typographic. PriFab has no approved product screenshots
 * yet, and drawn stand-ins for a real product interface are not used. When
 * approved screenshots exist, add them beside the positioning block as a
 * <figure> with a real caption.
 */
export default function ProductShowcase({ product: p, shaded = false }: { product: Product; shaded?: boolean }) {
  const sc = p.showcase;
  if (!sc) return null;
  const demo = demoLabel(p);
  const demoTo = `/contact?service=${p.enquiry}`;

  return (
    <article id={p.id} aria-labelledby={`${p.id}-h`} className={`section scroll-mt-20 ${shaded ? 'border-y border-line bg-paper' : ''}`}>
      <div className="shell">
        {/* Positioning, problem and audience */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="eyebrow">{p.tagline}</p>
            <h2 id={`${p.id}-h`} className="mt-3 font-display text-display-lg">
              {p.name}
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-600">{p.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to={demoTo} track={`product-${p.id}`} arrow className="whitespace-normal text-left">
                {demo}
              </ButtonLink>
              <a href={`#${p.id}-workflow`} className="link-arrow">
                See how it works
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-1">
            <h3 className="text-sm font-semibold text-ink-900">The problem it addresses</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink-800">{sc.problem}</p>
            <h3 className="mt-8 text-sm font-semibold text-ink-900">Who it is for</h3>
            <ul className="mt-3 border-t border-line">
              {sc.customers.map((c) => (
                <li key={c} className="border-b border-line py-2.5 text-ink-700">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Capabilities, grouped */}
        <div className="mt-16">
          <h3 className="font-display text-display-sm">Capabilities</h3>
          <div className="mt-6 grid gap-8 border-t border-ink-900/20 pt-6 sm:grid-cols-3 sm:gap-10">
            {sc.capabilityGroups.map((g) => (
              <div key={g.title}>
                <h4 className="font-semibold text-ink-900">{g.title}</h4>
                <ul className="mt-3 space-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-700">
                      <span aria-hidden="true" className="mt-[0.5rem] h-px w-2.5 shrink-0 bg-ink-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow: an ordered sequence, drawn as a simple timeline */}
        <div id={`${p.id}-workflow`} className="mt-16 scroll-mt-24">
          <h3 className="font-display text-display-sm">How it works</h3>
          <ol className="mt-8 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {sc.workflow.map((step, i) => (
              <li key={step.title} className="relative border-t border-ink-900/20 pr-6 pt-5">
                <span aria-hidden="true" className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-brand-600 ${shaded ? 'bg-paper' : 'bg-canvas'}`} />
                <p className="text-sm font-semibold text-brand-700">Step {i + 1}</p>
                <p className="mt-1.5 font-semibold text-ink-900">{step.title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Value and CTA */}
        <div className="mt-16 flex flex-col gap-8 border-t border-line pt-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-ink-900">What it changes</h3>
            <ul className="mt-3 grid gap-x-10 gap-y-2 md:grid-cols-3">
              {p.value.map((v) => (
                <li key={v} className="flex gap-2.5 text-ink-700">
                  <span aria-hidden="true" className="mt-[0.7rem] h-px w-2.5 shrink-0 bg-ink-500" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="shrink-0">
            <ButtonLink to={demoTo} variant="secondary" track={`product-${p.id}-end`} className="whitespace-normal text-left">
              {demo}
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
