import { Check } from 'lucide-react';

/*
 * Illustrative interface preview for the Merchandising Solution. PriFab has not
 * yet supplied approved screenshots for it, so it is a schematic mock-up drawn
 * with layout primitives. They show only capabilities listed for each product
 * (src/data/products.ts), use generic labels (Stop 1, Item A, Store A), and
 * contain no customer names or figures. The wrapper in ProductShowcase labels
 * them "Illustrative interface" and hides them from assistive technology.
 * VanSales now uses real screenshots (register D10). Replace this one when
 * PriFab provides approved Merchandising screenshots (register D7).
 */

const bar = (w: string, tone = 'bg-line') => <span className={`block h-1.5 rounded-sm ${tone}`} style={{ width: w }} />;
const H = 'h-[300px] sm:h-[340px]';

export function MerchandisingPreview() {
  const shelf = ['bg-brand-500', 'bg-brand-500', 'bg-leaf-500', 'bg-leaf-500', 'bg-ink-700', 'bg-ink-700', 'bg-brand-300', 'bg-brand-300', 'bg-leaf-300', 'bg-leaf-300', 'bg-ink-400', 'bg-ink-400'];
  const photo = [...shelf];
  photo[9] = 'bg-paper ring-1 ring-inset ring-ink-300';
  return (
    <div className={`relative ${H}`}>
      {/* Store visit: planogram against shelf photo */}
      <div className="absolute inset-y-0 left-0 w-full overflow-hidden rounded border border-line bg-white sm:w-[63%]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[11px] font-semibold text-ink-900">Store visit: Store A</span>
          <span className="rounded-sm bg-brand-50 px-1.5 py-0.5 text-[9px] font-medium text-brand-800">In progress</span>
        </div>
        <div className="grid grid-cols-2 gap-3 p-4">
          {[
            { title: 'Planogram', cells: shelf },
            { title: 'Shelf photo', cells: photo },
          ].map((panel) => (
            <div key={panel.title}>
              <span className="text-[9px] font-medium uppercase tracking-wide text-ink-500">{panel.title}</span>
              <div className="mt-1.5 rounded-sm border border-line bg-paper p-1.5">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="grid grid-cols-4 gap-1 border-b-2 border-ink-300 py-1 last:border-b-0">
                    {panel.cells.slice(row * 4, row * 4 + 4).map((c, i) => (
                      <span key={i} className={`h-5 rounded-[2px] sm:h-6 ${c}`} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="mx-4 divide-y divide-line border-t border-line">
          {[
            { label: 'Products placed as planned', ok: true },
            { label: 'Brand display consistent', ok: true },
            { label: 'Gap on shelf 3', ok: false },
          ].map((c) => (
            <li key={c.label} className="flex items-center gap-2 py-2 text-[10px] text-ink-800">
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${c.ok ? 'bg-leaf-500 text-white' : 'bg-ink-900 text-white'}`}>
                {c.ok ? <Check className="h-2.5 w-2.5" strokeWidth={3} /> : <span className="text-[8px] font-bold">!</span>}
              </span>
              <span className="flex-1">{c.label}</span>
              {!c.ok && <span className="text-[9px] font-medium text-ink-600">Task created</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* Tasks and locations (hidden on the narrowest screens) */}
      <div className="absolute right-0 top-0 hidden h-[48%] w-[34%] rounded border border-line bg-white p-3 sm:block">
        <span className="text-[10px] font-semibold text-ink-900">Store tasks</span>
        <ul className="mt-2 space-y-2">
          {[
            ['Refill shelf 3', 'Open'],
            ['Promotional display', 'Open'],
            ['Price labels', 'Done'],
          ].map(([t, s]) => (
            <li key={t} className="flex items-center justify-between gap-2 text-[9px] text-ink-700">
              <span className="truncate">{t}</span>
              <span className={`shrink-0 rounded-sm px-1 ${s === 'Done' ? 'bg-leaf-100 text-leaf-700' : 'bg-paper text-ink-700 ring-1 ring-line'}`}>{s}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-0 right-0 hidden h-[48%] w-[34%] rounded border border-line bg-white p-3 sm:block">
        <span className="text-[10px] font-semibold text-ink-900">Compliance by location</span>
        <div className="mt-2.5 space-y-2">
          {['Store A', 'Store B', 'Store C'].map((store, i) => (
            <div key={store}>
              <span className="block text-[9px] leading-tight text-ink-600">{store}</span>
              <span className="mt-1 block h-1.5 rounded-sm bg-paper">
                <span className="block h-1.5 rounded-sm bg-leaf-500" style={{ width: ['82%', '64%', '90%'][i] }} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Products page hero: the product family at a glance. Schematic, labelled
 * illustrative, generic labels only. Product names are repeated as text in
 * the page, so the drawing itself is hidden from assistive technology.
 */
export function ProductFamilyVisual() {
  return (
    <figure>
      <div aria-hidden="true" className="rounded border border-line bg-white p-5 shadow-panel sm:p-6">
        <div className="grid grid-cols-2 gap-4">
          {/* VanSales: route on a phone */}
          <div className="flex flex-col rounded border border-line bg-paper p-3 sm:p-4">
            <div className="mx-auto w-[78%] overflow-hidden rounded-[10px] border-4 border-ink-900 bg-white">
              <div className="bg-ink-900 px-2 pb-1 text-[8px] font-medium text-white">Today&apos;s route</div>
              {['Visited', 'Visited', 'Next', ''].map((st, i) => (
                <div key={i} className={`flex items-center gap-1.5 border-b border-line px-2 py-1.5 last:border-0 ${st === 'Next' ? 'bg-brand-50' : ''}`}>
                  <span className={`h-2 w-2 shrink-0 rounded-full ${st === 'Visited' ? 'bg-leaf-500' : st === 'Next' ? 'bg-brand-600' : 'ring-1 ring-line'}`} />
                  {bar(st === 'Next' ? '70%' : '55%')}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-ink-900">VanSales</p>
            <p className="text-xs leading-snug text-ink-500">Field and van sales</p>
          </div>
          {/* Merchandising: planogram check */}
          <div className="flex flex-col rounded border border-line bg-paper p-3 sm:p-4">
            <div className="rounded-sm border border-line bg-white p-1.5">
              {[0, 1, 2].map((row) => (
                <div key={row} className="grid grid-cols-4 gap-1 border-b-2 border-ink-300 py-1 last:border-b-0">
                  {[0, 1, 2, 3].map((c) => (
                    <span
                      key={c}
                      className={`h-3.5 rounded-[2px] sm:h-4 ${row === 2 && c === 1 ? 'bg-paper ring-1 ring-inset ring-ink-300' : ['bg-brand-500', 'bg-leaf-500', 'bg-ink-700'][row]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-2 space-y-1">
              <span className="flex items-center gap-1.5 text-[9px] text-ink-700">
                <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-leaf-500 text-white">
                  <Check className="h-2 w-2" strokeWidth={3} />
                </span>
                Planogram check
              </span>
              <span className="flex items-center gap-1.5 text-[9px] text-ink-700">
                <span className="h-2.5 w-2.5 rounded-full bg-ink-900" />
                Task created
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-ink-900">Merchandising Solution</p>
            <p className="text-xs leading-snug text-ink-500">Retail execution</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-4">
          <span className="mr-1 text-xs text-ink-500">Also</span>
          {['Asset Management Platform', 'HRMS', 'CRM', 'Billing Software', 'Admission and Fees Management'].map((n) => (
            <span key={n} className="rounded-sm border border-line px-2 py-0.5 text-xs text-ink-700">
              {n}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-ink-500">Illustrative overview, not product screenshots.</figcaption>
    </figure>
  );
}
