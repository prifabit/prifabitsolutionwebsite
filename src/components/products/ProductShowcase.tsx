import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import ProductScreenshot from './ProductScreenshot';
import { demoLabel, type Product } from '../../data/products';

/**
 * Full showcase for a lead product: positioning, a real screenshot (or an
 * illustrative interface until PriFab supplies one), screens from the product,
 * the problem it addresses, who it is for, grouped capabilities, a usage
 * workflow, what it changes, and a demo CTA. Content comes only from
 * src/data/products.ts.
 */
export default function ProductShowcase({ product: p, preview, shaded = false }: { product: Product; preview?: ReactNode; shaded?: boolean }) {
  const sc = p.showcase;
  if (!sc) return null;
  const demo = demoLabel(p);
  const demoTo = `/contact?service=${p.enquiry}`;

  return (
    <article id={p.id} aria-labelledby={`${p.id}-h`} className={`section scroll-mt-20 ${shaded ? 'border-y border-line bg-paper' : ''}`}>
      <div className="shell">
        {/* Positioning and preview */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">{p.tagline}</p>
            <h2 id={`${p.id}-h`} className="mt-4 font-display text-display-lg">
              {p.name}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{p.description}</p>
            <h3 className="mt-7 text-sm font-semibold text-ink-900">Who it is for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sc.customers.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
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
          {sc.hero ? (
            <figure className="lg:col-span-7">
              <ProductScreenshot screen={sc.hero} sizes="(min-width: 1024px) 50vw, 100vw" />
              <figcaption className="mt-3 text-sm text-ink-500">{sc.hero.caption}</figcaption>
            </figure>
          ) : (
            <figure className="lg:col-span-7">
              <div className={`rounded border border-line p-4 sm:p-6 ${shaded ? 'bg-white' : 'bg-paper'}`} aria-hidden="true">
                {preview}
              </div>
              <figcaption className="mt-3 text-xs text-ink-500">Illustrative interface, not a product screenshot.</figcaption>
            </figure>
          )}
        </div>

        {/* Problem and capabilities */}
        <div className="mt-14 grid gap-px overflow-hidden rounded border border-line bg-line lg:grid-cols-12">
          <div className="bg-ink-900 p-6 text-white sm:p-8 lg:col-span-4">
            <h3 className="text-sm font-semibold text-brand-300">The problem it addresses</h3>
            <p className="mt-3 leading-relaxed text-ink-300">{sc.problem}</p>
          </div>
          <div className="grid gap-px bg-line sm:grid-cols-3 lg:col-span-8">
            {sc.capabilityGroups.map((g) => (
              <div key={g.title} className="bg-white p-6 sm:p-7">
                <h3 className="text-sm font-semibold text-ink-900">{g.title}</h3>
                <ul className="mt-3 space-y-2">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-700">
                      <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Screens from the product */}
        {sc.screens && sc.screens.length > 0 && (
          <div className="mt-14">
            <h3 className="font-display text-display-sm">{sc.screensTitle ?? `Screens from ${p.name}`}</h3>
            {sc.screensIntro && <p className="mt-2 text-ink-600">{sc.screensIntro}</p>}
            <div className="mt-6 space-y-10">
              <div className={`grid gap-8 md:grid-cols-2 ${sc.screens.filter((s) => s.device !== 'mobile').length === 3 ? 'lg:grid-cols-3' : ''}`}>
                {sc.screens
                  .filter((s) => s.device !== 'mobile')
                  .map((s) => (
                    <figure key={s.src}>
                      <ProductScreenshot screen={s} sizes="(min-width: 768px) 50vw, 100vw" />
                      <figcaption className="mt-2 text-sm text-ink-500">{s.caption}</figcaption>
                    </figure>
                  ))}
              </div>
              <div className="grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                {sc.screens
                  .filter((s) => s.device === 'mobile')
                  .map((s) => (
                    <figure key={s.src}>
                      <ProductScreenshot screen={s} sizes="(min-width: 768px) 240px, (min-width: 640px) 30vw, 45vw" className="rounded-lg" />
                      <figcaption className="mt-2 text-sm text-ink-500">{s.caption}</figcaption>
                    </figure>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Workflow */}
        <div id={`${p.id}-workflow`} className="mt-14 scroll-mt-24">
          <h3 className="font-display text-display-sm">How it works</h3>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {sc.workflow.map((step, i) => (
              <li key={step.title} className="relative lg:pr-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900 bg-white text-sm font-semibold text-ink-900">{i + 1}</span>
                  {i < sc.workflow.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-ink-300 lg:block" />}
                </div>
                <p className="mt-4 font-semibold text-ink-900">{step.title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Value and CTA */}
        <div className="mt-14 flex flex-col gap-8 border-t border-line pt-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-ink-900">What it changes</h3>
            <ul className="mt-3 grid gap-x-10 gap-y-2 md:grid-cols-3">
              {p.value.map((v) => (
                <li key={v} className="flex gap-3 text-ink-700">
                  <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-3 shrink-0 bg-brand-500" />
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
