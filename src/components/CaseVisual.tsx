import type { ReactNode } from 'react';
import type { CaseVisualKind } from '../data/caseStudies';

/*
 * Illustrative project visuals, drawn in HTML/CSS/SVG.
 * They suggest the type of product without reproducing any client interface,
 * branding or data, and are always labelled as illustrative.
 */

interface CaseVisualProps {
  kind: CaseVisualKind;
  className?: string;
  label?: boolean;
  tone?: 'paper' | 'ink' | 'brand' | 'leaf';
}

const toneBg: Record<NonNullable<CaseVisualProps['tone']>, string> = {
  paper: 'bg-paper-dark',
  ink: 'bg-ink-800',
  brand: 'bg-brand-100',
  leaf: 'bg-leaf-100',
};

const defaultTone: Record<CaseVisualKind, NonNullable<CaseVisualProps['tone']>> = {
  'property-app': 'paper',
  'rental-app': 'leaf',
  streaming: 'ink',
  'food-ordering': 'paper',
  'dining-membership': 'ink',
  'healthcare-app': 'brand',
  'live-tracking': 'leaf',
  'fashion-app': 'paper',
  'analytics-dashboard': 'ink',
  'shopping-agent': 'brand',
  'web-storefront': 'paper',
  'trade-dashboard': 'paper',
  'insurance-api': 'ink',
  'ai-assistant': 'brand',
  'market-assistant': 'paper',
  'bus-tracking': 'leaf',
};

function Phone({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`relative h-[78%] max-h-[340px] aspect-[9/18.5] rounded-[22px] border-[5px] ${
        dark ? 'border-ink-900 bg-ink-900' : 'border-ink-900 bg-white'
      } shadow-[0_18px_40px_-20px_rgba(15,30,36,0.55)] overflow-hidden`}
    >
      <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink-900/80" />
      <div className="flex h-full flex-col gap-1.5 p-2.5 pt-5">{children}</div>
    </div>
  );
}

function Browser({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`w-[86%] max-w-[560px] overflow-hidden rounded-[6px] border ${
        dark ? 'border-white/10 bg-ink-900' : 'border-ink-900/10 bg-white'
      } shadow-[0_18px_40px_-24px_rgba(15,30,36,0.5)]`}
    >
      <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? 'border-white/10' : 'border-ink-900/10'}`}>
        <span className="h-2 w-2 rounded-full bg-ink-300/70" />
        <span className="h-2 w-2 rounded-full bg-ink-300/70" />
        <span className="h-2 w-2 rounded-full bg-ink-300/70" />
        <span className={`ml-3 h-2 w-1/3 rounded-sm ${dark ? 'bg-white/10' : 'bg-ink-900/[0.06]'}`} />
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

const Bar = ({ w = 'w-full', c = 'bg-ink-900/10', h = 'h-1.5' }: { w?: string; c?: string; h?: string }) => (
  <div className={`${h} ${w} ${c} rounded-sm`} />
);

function Inner({ kind }: { kind: CaseVisualKind }) {
  switch (kind) {
    case 'property-app':
      return (
        <Phone>
          <Bar w="w-1/2" c="bg-ink-900/70" h="h-2" />
          <div className="mt-1 h-[28%] rounded-md bg-[linear-gradient(160deg,#0D5B6A,#0F1E24)] p-2">
            <div className="h-1.5 w-1/3 rounded-sm bg-white/60" />
            <div className="mt-auto pt-[30%]">
              <div className="h-2 w-2/3 rounded-sm bg-white/90" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {['Pay', 'Docs', 'NOC', 'Visit', 'Amen.', 'More'].map((t) => (
              <div key={t} className="flex aspect-square flex-col items-center justify-center rounded-md bg-paper text-[7px] font-medium text-ink-600">
                <span className="mb-1 h-2.5 w-2.5 rounded-sm bg-brand-500/80" />
                {t}
              </div>
            ))}
          </div>
          <div className="mt-1 space-y-1 rounded-md border border-ink-900/10 p-2">
            <Bar w="w-2/5" c="bg-ink-900/50" />
            <Bar />
            <Bar w="w-3/4" />
          </div>
        </Phone>
      );
    case 'rental-app':
      return (
        <div className="flex h-full items-center gap-4">
          <Phone>
            <Bar w="w-2/5" c="bg-ink-900/70" h="h-2" />
            <div className="flex gap-1">
              {['Owner', 'Tenant', 'Broker'].map((r, i) => (
                <span key={r} className={`rounded-sm px-1.5 py-0.5 text-[7px] ${i === 1 ? 'bg-leaf-700 text-white' : 'bg-paper text-ink-600'}`}>
                  {r}
                </span>
              ))}
            </div>
            <div className="rounded-md bg-leaf-700 p-2 text-white">
              <div className="text-[7px]">Rent due</div>
              <div className="mt-1 h-2 w-1/2 rounded-sm bg-white/90" />
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-1.5 rounded-md border border-ink-900/10 p-1.5">
                <span className="h-4 w-4 rounded-sm bg-paper-dark" />
                <div className="flex-1 space-y-1">
                  <Bar w="w-3/5" c="bg-ink-900/40" />
                  <Bar w="w-2/5" />
                </div>
              </div>
            ))}
          </Phone>
        </div>
      );
    case 'streaming':
      return (
        <div className="w-[82%] max-w-[520px]">
          <div className="relative aspect-video overflow-hidden rounded-md bg-[linear-gradient(135deg,#253A42,#0F1E24)] ring-1 ring-white/10">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40">
                <div className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white/80" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="h-1 rounded-full bg-white/15">
                <div className="h-1 w-2/5 rounded-full bg-brand-400" />
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-[2/3] rounded-sm bg-white/[0.07] ring-1 ring-white/5" />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[9px] text-ink-300">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" /> Downloaded for offline
          </div>
        </div>
      );
    case 'food-ordering':
      return (
        <Phone>
          <Bar w="w-1/2" c="bg-ink-900/70" h="h-2" />
          <div className="flex gap-1">
            {['Delivery', 'Pickup', 'Dine-in'].map((m, i) => (
              <span key={m} className={`rounded-sm px-1.5 py-0.5 text-[7px] ${i === 0 ? 'bg-ink-900 text-white' : 'bg-paper text-ink-600'}`}>
                {m}
              </span>
            ))}
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-1.5 rounded-md border border-ink-900/10 p-1.5">
              <span className="h-8 w-8 rounded-sm bg-[#E7D9C4]" />
              <div className="flex-1 space-y-1 pt-0.5">
                <Bar w="w-3/4" c="bg-ink-900/40" />
                <Bar w="w-1/2" />
              </div>
              <span className="self-center rounded-sm border border-ink-900/20 px-1 text-[8px] text-ink-700">+</span>
            </div>
          ))}
          <div className="mt-auto rounded-md bg-brand-500 py-1.5 text-center text-[8px] font-medium text-ink-900">Checkout</div>
        </Phone>
      );
    case 'dining-membership':
      return (
        <Phone dark>
          <div className="rounded-md bg-[linear-gradient(135deg,#C9A96E,#8C6E3D)] p-2.5">
            <div className="text-[7px] uppercase tracking-widest text-white/80">Member</div>
            <div className="mt-3 h-2 w-2/3 rounded-sm bg-white/80" />
            <div className="mt-1 h-1.5 w-1/3 rounded-sm bg-white/50" />
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.06] p-1.5">
              <span className="h-6 w-6 rounded-sm bg-white/10" />
              <div className="flex-1 space-y-1">
                <Bar w="w-3/5" c="bg-white/40" />
                <Bar w="w-2/5" c="bg-white/15" />
              </div>
              <span className="rounded-sm bg-leaf-500/80 px-1 text-[7px] text-ink-900">-{(i + 1) * 10}%</span>
            </div>
          ))}
        </Phone>
      );
    case 'healthcare-app':
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 px-6">
          <div className="hidden w-[52%] sm:block">
            <Browser>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 21 }).map((_, i) => (
                  <div key={i} className={`h-4 rounded-sm ${[3, 9, 10, 16].includes(i) ? 'bg-brand-500/70' : 'bg-ink-900/[0.05]'}`} />
                ))}
              </div>
              <div className="mt-3 space-y-1.5">
                <Bar w="w-2/3" c="bg-ink-900/30" />
                <Bar />
              </div>
            </Browser>
          </div>
          <Phone>
            <Bar w="w-1/2" c="bg-ink-900/70" h="h-2" />
            <div className="rounded-md bg-brand-50 p-2">
              <div className="text-[7px] text-brand-800">Next appointment</div>
              <div className="mt-1 h-2 w-3/4 rounded-sm bg-brand-700/70" />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1.5 rounded-md border border-ink-900/10 p-1.5">
                <span className="h-4 w-4 rounded-full bg-paper-dark" />
                <Bar w="w-3/5" c="bg-ink-900/30" />
              </div>
            ))}
            <div className="mt-auto flex items-center justify-center gap-1 font-mono text-[7px] text-leaf-700">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" /> Synced
            </div>
          </Phone>
        </div>
      );
    case 'live-tracking':
      return (
        <Phone>
          <div className="relative flex-1 overflow-hidden rounded-md bg-[#E9EEE9]">
            <svg viewBox="0 0 100 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M0 40 H100 M0 95 H100 M30 0 V160 M72 0 V160" stroke="#fff" strokeWidth="5" />
              <path d="M18 140 C 30 110, 30 100, 50 95 S 72 60, 80 28" fill="none" stroke="#2C8A66" strokeWidth="2.5" strokeDasharray="4 3" />
              <circle cx="18" cy="140" r="4" fill="#0F1E24" />
              <circle cx="80" cy="28" r="5" fill="#49BF93" stroke="#fff" strokeWidth="2" />
              <circle cx="50" cy="95" r="3.5" fill="#05ADC9" stroke="#fff" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="rounded-md border border-ink-900/10 p-1.5">
            <div className="flex justify-between text-[7px] text-ink-600">
              <span>On the way</span>
              <span className="font-mono">live</span>
            </div>
            <div className="mt-1 h-1 rounded-full bg-ink-900/10">
              <div className="h-1 w-3/5 rounded-full bg-leaf-500" />
            </div>
          </div>
        </Phone>
      );
    case 'fashion-app':
      return (
        <Phone>
          <div className="flex items-center justify-between">
            <Bar w="w-1/3" c="bg-ink-900/70" h="h-2" />
            <span className="h-2.5 w-2.5 rounded-sm border border-ink-900/40" />
          </div>
          <div className="h-[26%] rounded-md bg-[#E4DCD2] p-2">
            <div className="h-1.5 w-1/3 rounded-sm bg-ink-900/40" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {['#D9D3CA', '#C9D4D6', '#E8E1D5', '#D2D9CF'].map((c) => (
              <div key={c} className="flex flex-col gap-1">
                <div className="flex-1 rounded-sm" style={{ background: c }} />
                <Bar w="w-3/4" c="bg-ink-900/30" h="h-1" />
              </div>
            ))}
          </div>
        </Phone>
      );
    case 'analytics-dashboard':
      return (
        <Browser dark>
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2 w-24 rounded-sm bg-white/30" />
            <div className="flex items-center gap-2 font-mono text-[9px] text-leaf-500">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
              loaded in ~5s
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 rounded-sm bg-white/[0.04] p-2">
              <svg viewBox="0 0 200 80" className="h-auto w-full" aria-hidden="true">
                {[22, 38, 30, 52, 44, 60, 48, 70, 58, 66].map((h, i) => (
                  <rect key={i} x={i * 20 + 4} y={80 - h} width="12" height={h} fill={i === 7 ? '#05ADC9' : 'rgba(255,255,255,0.18)'} />
                ))}
              </svg>
            </div>
            <div className="space-y-2">
              {[0, 1].map((i) => (
                <div key={i} className="rounded-sm bg-white/[0.04] p-2">
                  <div className="h-1.5 w-1/2 rounded-sm bg-white/25" />
                  <div className="mt-2 h-3 w-3/4 rounded-sm bg-white/60" />
                </div>
              ))}
            </div>
            <div className="col-span-3 rounded-sm bg-white/[0.04] p-2">
              <svg viewBox="0 0 300 40" className="h-auto w-full" aria-hidden="true">
                <polyline points="0,30 30,26 60,28 90,18 120,22 150,12 180,16 210,8 240,12 270,6 300,9" fill="none" stroke="#49BF93" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </Browser>
      );
    case 'shopping-agent':
      return (
        <div className="w-[78%] max-w-[420px] space-y-2.5">
          <div className="ml-auto w-4/5 rounded-[10px] rounded-br-sm bg-ink-900 px-3 py-2 text-[11px] leading-snug text-white">
            Buy these trainers when the price drops below my limit.
          </div>
          <div className="w-4/5 rounded-[10px] rounded-bl-sm bg-white px-3 py-2 text-[11px] leading-snug text-ink-800 shadow-sm">
            Watching the price. I will place the order automatically when it drops.
          </div>
          <div className="flex w-4/5 items-center gap-2 rounded-[10px] border border-ink-900/10 bg-white px-3 py-2 shadow-sm">
            <span className="h-8 w-8 rounded-sm bg-paper-dark" />
            <div className="flex-1 space-y-1">
              <Bar w="w-3/4" c="bg-ink-900/40" />
              <Bar w="w-1/3" c="bg-brand-500/70" />
            </div>
            <span className="font-mono text-[9px] text-leaf-700">watching</span>
          </div>
          <div className="w-3/5 rounded-[10px] rounded-bl-sm bg-white px-3 py-2 text-[11px] text-ink-800 shadow-sm">
            You might also like…
          </div>
        </div>
      );
    case 'web-storefront':
      return (
        <Browser>
          <div className="mb-3 flex items-center justify-between">
            <Bar w="w-16" c="bg-ink-900/70" h="h-2" />
            <div className="flex gap-2">
              <Bar w="w-8" />
              <Bar w="w-8" />
              <Bar w="w-8" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['#E4DCD2', '#D2D9CF', '#C9D4D6', '#E8E1D5'].map((c, i) => (
              <div key={c}>
                <div className="aspect-[3/4] rounded-sm" style={{ background: c }} />
                <div className="mt-1.5 space-y-1">
                  <Bar w="w-3/4" c="bg-ink-900/30" h="h-1" />
                  {i === 1 && <span className="inline-block rounded-sm bg-brand-100 px-1 text-[7px] text-brand-800">For you</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-end gap-2">
            <span className="rounded-full bg-ink-900 px-2 py-1 text-[8px] text-white">Ask the assistant</span>
          </div>
        </Browser>
      );
    case 'trade-dashboard':
      return (
        <Browser>
          <div className="mb-3 flex items-center gap-2">
            <Bar w="w-24" c="bg-ink-900/60" h="h-2" />
            <span className="ml-auto rounded-sm bg-paper px-1.5 py-0.5 font-mono text-[8px] text-ink-500">simplified view</span>
          </div>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-sm border border-ink-900/10 p-2">
                <Bar w="w-1/2" />
                <div className="mt-2 h-2.5 w-2/3 rounded-sm bg-ink-900/60" />
              </div>
            ))}
          </div>
          <div className="divide-y divide-ink-900/[0.06] rounded-sm border border-ink-900/10">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 px-2 py-1.5">
                <Bar w="w-1/4" c="bg-ink-900/30" />
                <Bar w="w-1/5" />
                <span className={`ml-auto h-1.5 w-8 rounded-sm ${i % 2 ? 'bg-leaf-500/70' : 'bg-brand-500/60'}`} />
              </div>
            ))}
          </div>
        </Browser>
      );
    case 'insurance-api':
      return (
        <svg viewBox="0 0 420 230" className="h-auto w-[86%] max-w-[520px]" aria-hidden="true" fontFamily="IBM Plex Mono, monospace">
          {[
            { x: 10, y: 20, t: 'Policy' },
            { x: 10, y: 95, t: 'Claim' },
            { x: 10, y: 170, t: 'Payout' },
          ].map((n) => (
            <g key={n.t}>
              <rect x={n.x} y={n.y} width="96" height="40" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
              <text x={n.x + 48} y={n.y + 25} textAnchor="middle" fontSize="12" fill="#E2E8EA">
                {n.t}
              </text>
              <path d={`M${n.x + 96} ${n.y + 20} C 150 ${n.y + 20}, 150 115, 170 115`} fill="none" stroke="rgba(5,173,201,0.6)" strokeWidth="1.5" />
            </g>
          ))}
          <rect x="170" y="80" width="110" height="70" rx="3" fill="#05ADC9" />
          <text x="225" y="110" textAnchor="middle" fontSize="12" fill="#0F1E24" fontWeight="500">
            REST API
          </text>
          <text x="225" y="128" textAnchor="middle" fontSize="10" fill="#0F1E24">
            Express.js
          </text>
          <path d="M280 115 H 310" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={310 + i * 6} y={70 + i * 6} width="90" height="78" rx="3" fill="#182B32" stroke="rgba(255,255,255,0.18)" />
            </g>
          ))}
          <text x="361" y="118" textAnchor="middle" fontSize="11" fill="#E2E8EA">
            Lambda
          </text>
          <text x="361" y="134" textAnchor="middle" fontSize="9" fill="#7A8D94">
            serverless
          </text>
        </svg>
      );
    case 'ai-assistant':
      return (
        <div className="w-[78%] max-w-[420px] space-y-2.5">
          <div className="ml-auto w-4/5 rounded-[10px] rounded-br-sm bg-ink-900 px-3 py-2 text-[11px] leading-snug text-white">
            What does the guidance say about this?
          </div>
          <div className="w-[88%] rounded-[10px] rounded-bl-sm bg-white px-3 py-2 shadow-sm">
            <div className="space-y-1.5">
              <Bar c="bg-ink-900/30" />
              <Bar w="w-5/6" c="bg-ink-900/30" />
              <Bar w="w-2/3" c="bg-ink-900/30" />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['Source 1', 'Source 2'].map((s) => (
                <span key={s} className="rounded-sm border border-brand-500/40 bg-brand-50 px-1.5 py-0.5 text-[8px] text-brand-800">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-3/5 items-center gap-1.5 rounded-[10px] rounded-bl-sm bg-white px-3 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
            <span className="text-[10px] text-ink-700">Searching documents…</span>
          </div>
        </div>
      );
    case 'market-assistant':
      return (
        <Browser>
          <div className="mb-3 flex items-center gap-2">
            <Bar w="w-20" c="bg-ink-900/60" h="h-2" />
            <span className="ml-auto rounded-sm bg-paper px-1.5 py-0.5 font-mono text-[8px] text-ink-500">Stock A</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            <div className="col-span-3 rounded-sm border border-ink-900/10 p-2">
              <svg viewBox="0 0 200 80" className="h-auto w-full" aria-hidden="true">
                <path d="M0 20 H200 M0 40 H200 M0 60 H200" stroke="rgba(15,30,36,0.06)" strokeWidth="1" />
                <polyline points="0,62 20,58 40,60 60,48 80,52 100,40 120,44 140,30 160,34 180,22 200,26" fill="none" stroke="#05ADC9" strokeWidth="2" />
                <polyline points="140,30 160,28 180,20 200,16" fill="none" stroke="#49BF93" strokeWidth="2" strokeDasharray="4 3" />
              </svg>
            </div>
            <div className="col-span-2 space-y-1.5 rounded-sm border border-ink-900/10 p-2">
              <div className="text-[8px] font-medium text-ink-700">Summary</div>
              <Bar c="bg-ink-900/20" />
              <Bar w="w-4/5" c="bg-ink-900/20" />
              <div className="flex flex-wrap gap-1 pt-1">
                <span className="rounded-sm bg-leaf-100 px-1 text-[7px] text-leaf-700">Sentiment</span>
                <span className="rounded-sm bg-brand-100 px-1 text-[7px] text-brand-800">Trend</span>
              </div>
            </div>
          </div>
        </Browser>
      );
    case 'bus-tracking':
      return (
        <Phone>
          <div className="relative flex-1 overflow-hidden rounded-md bg-[#E9EEE9]">
            <svg viewBox="0 0 100 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path d="M0 50 H100 M0 115 H100 M40 0 V160 M80 0 V160" stroke="#fff" strokeWidth="5" />
              <path d="M10 150 L40 115 L40 50 L80 20" fill="none" stroke="#0A7488" strokeWidth="2.5" />
              {[
                [10, 150],
                [40, 115],
                [40, 50],
                [80, 20],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#fff" stroke="#0A7488" strokeWidth="1.5" />
              ))}
              <rect x="33" y="76" width="14" height="10" rx="2" fill="#49BF93" stroke="#fff" strokeWidth="1.5" />
            </svg>
          </div>
          {['Stop 1', 'Stop 2'].map((s, i) => (
            <div key={s} className="flex items-center justify-between rounded-md border border-ink-900/10 px-1.5 py-1 text-[7px] text-ink-600">
              <span>{s}</span>
              <span className={`h-1.5 w-6 rounded-sm ${i === 0 ? 'bg-leaf-500/70' : 'bg-ink-900/15'}`} />
            </div>
          ))}
        </Phone>
      );
    default:
      return null;
  }
}

export default function CaseVisual({ kind, className = '', label = true, tone }: CaseVisualProps) {
  const t = tone ?? defaultTone[kind];
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${toneBg[t]} ${className}`}>
      {/* Decorative mock-up: hidden from assistive technology, labelled below. */}
      <div aria-hidden="true" className="contents">
        <Inner kind={kind} />
      </div>
      {label && (
        <span
          className={`absolute bottom-2 right-2 rounded px-1.5 py-0.5 text-[11px] font-medium ${
            t === 'ink' ? 'bg-ink-900/80 text-ink-300' : 'bg-white/85 text-ink-700'
          }`}
        >
          Illustrative
        </span>
      )}
    </div>
  );
}
