/*
 * Decorative, schematic illustrations for the four hero slides. Each one uses a
 * different visual idea so the slides are easy to tell apart:
 *   1. Software development   -> connected web and mobile screens
 *   2. Enterprise software    -> an approval workflow with a small dashboard
 *   3. Product engineering    -> a product interface and its delivery lifecycle
 *   4. Engineering support    -> one sprint board shared by two teams
 * They are drawn with layout primitives (no images, no stock photos, no
 * client data, no figures) and rendered inside an aria-hidden wrapper that
 * HeroCarousel labels "Illustrative". All share one fixed height per
 * breakpoint, so changing slides never changes the size of the hero.
 */

const H = 'h-[190px] sm:h-[240px]';
const bar = (w: string, tone = 'bg-line') => <span className={`block h-1.5 rounded-sm ${tone}`} style={{ width: w }} />;

export function ConnectedProductsVisual() {
  return (
    <div className={`relative ${H}`}>
      {/* Web application */}
      <div className="absolute inset-y-0 left-0 right-[24%] overflow-hidden rounded border border-line bg-white">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
          <span className="ml-3 h-3 flex-1 rounded-sm bg-paper" />
        </div>
        <div className="grid h-full grid-cols-[22%_1fr]">
          <div className="space-y-2.5 border-r border-line p-3">
            {bar('85%', 'bg-ink-800')}
            {bar('65%')}
            {bar('75%', 'bg-brand-500')}
            {bar('55%')}
            {bar('70%')}
          </div>
          <div className="space-y-3 p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-ink-900">Orders</span>
              <span className="rounded-sm bg-ink-900 px-1.5 py-0.5 text-[9px] font-medium text-white">New</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-9 rounded-sm bg-brand-100 sm:h-12" />
              <div className="h-9 rounded-sm bg-paper sm:h-12" />
              <div className="h-9 rounded-sm bg-paper sm:h-12" />
            </div>
            {['92%', '78%', '86%', '64%'].map((w, i) => (
              <div key={i} className="flex items-center gap-2 border-b border-line pb-1.5 last:border-0">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-paper ring-1 ring-line" />
                {bar(w)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sync connection between the two screens */}
      <div className="absolute left-[58%] right-[16%] top-[46%] border-t border-dashed border-brand-600" />
      <span className="absolute left-[61%] top-[46%] -translate-y-1/2 rounded-sm bg-ink-900 px-1.5 py-0.5 text-[9px] font-medium text-white">API</span>

      {/* Mobile application */}
      <div className="absolute bottom-0 right-0 top-[6%] w-[28%] max-w-[136px] rounded-[12px] border-[4px] border-ink-900 bg-white p-2">
        <div className="mx-auto h-1 w-8 rounded-full bg-line" />
        <div className="mt-2 space-y-1.5">
          <span className="block text-[9px] font-semibold text-ink-900">Orders</span>
          <div className="h-8 rounded-sm bg-brand-100 sm:h-10" />
          {bar('90%')}
          {bar('70%')}
          {bar('80%')}
        </div>
        <div className="absolute inset-x-2 bottom-2 h-4 rounded-sm bg-ink-900" />
      </div>
    </div>
  );
}

export function WorkflowVisual() {
  const steps = [
    { name: 'Request', state: 'done' },
    { name: 'Review', state: 'done' },
    { name: 'Approve', state: 'current' },
    { name: 'Fulfil', state: 'pending' },
  ];
  const dot = { done: 'bg-leaf-500', current: 'bg-brand-500', pending: 'bg-ink-300' } as const;
  return (
    <div className={`flex flex-col gap-3 ${H}`}>
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {steps.map((s, i) => (
          <li key={s.name} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
            <span
              className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded border bg-white px-1.5 py-1.5 text-[10px] sm:justify-start sm:px-2 sm:text-[11px] ${
                s.state === 'current' ? 'border-brand-600 font-semibold text-ink-900' : 'border-line text-ink-600'
              }`}
            >
              <span className={`hidden h-1.5 w-1.5 shrink-0 rounded-full sm:block ${dot[s.state as keyof typeof dot]}`} />
              <span className="truncate">{s.name}</span>
            </span>
            {i < steps.length - 1 && <span className="hidden shrink-0 text-[10px] text-ink-400 sm:inline">→</span>}
          </li>
        ))}
      </ol>
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col rounded border border-line bg-white p-3">
          <span className="text-[10px] font-semibold text-ink-900">Requests by department</span>
          <div className="mt-2 flex flex-1 items-end gap-1.5 sm:gap-2">
            {['55%', '80%', '40%', '68%', '90%', '60%'].map((h, i) => (
              <span key={i} className={`flex-1 rounded-t-sm ${i === 4 ? 'bg-brand-500' : 'bg-ink-800'}`} style={{ height: h }} />
            ))}
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-2 rounded border border-line bg-white p-3">
          <span className="text-[10px] font-semibold text-ink-900">Waiting for you</span>
          {[
            ['bg-brand-50 text-brand-800', 'Review'],
            ['bg-leaf-100 text-leaf-700', 'Approved'],
            ['bg-paper text-ink-600', 'Draft'],
          ].map(([tone, label]) => (
            <div key={label} className="flex items-center justify-between gap-2 border-b border-line pb-1.5 last:border-0">
              {bar('45%')}
              <span className={`rounded-sm px-1.5 py-0.5 text-[9px] font-medium ${tone}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LifecycleVisual() {
  const stages = ['Discover', 'Design', 'Build', 'Release', 'Measure', 'Improve'];
  const R = 74;
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:gap-6 ${H}`}>
      {/* Product interface built from a small design system */}
      <div className="flex h-full flex-col gap-2.5 rounded border border-line bg-white p-3 sm:p-4">
        <span className="text-[10px] font-semibold text-ink-900">Product interface</span>
        <div className="flex gap-1.5">
          {['bg-ink-900', 'bg-brand-500', 'bg-leaf-500', 'bg-paper ring-1 ring-line'].map((c) => (
            <span key={c} className={`h-4 w-4 rounded-sm ${c}`} />
          ))}
        </div>
        <div className="flex h-6 items-center rounded-sm border border-line px-2">{bar('55%')}</div>
        <div className="flex items-center justify-between">
          <span className="h-6 w-16 rounded-sm bg-ink-900 sm:w-20" />
          <span className="flex h-3.5 w-7 items-center rounded-full bg-brand-500 p-0.5">
            <span className="ml-auto h-2.5 w-2.5 rounded-full bg-white" />
          </span>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2">
          <div className="h-8 rounded-sm bg-paper sm:h-12" />
          <div className="h-8 rounded-sm bg-brand-100 sm:h-12" />
        </div>
      </div>

      {/* Delivery lifecycle */}
      <svg viewBox="0 0 200 200" className="h-[150px] w-[150px] sm:h-[210px] sm:w-[210px]" role="presentation">
        <circle cx="100" cy="100" r={R} fill="none" stroke="#C3CED2" strokeWidth="1.5" strokeDasharray="4 5" />
        <text x="100" y="97" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F1E24">
          Your
        </text>
        <text x="100" y="111" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F1E24">
          product
        </text>
        {stages.map((s, i) => {
          const a = ((-90 + i * 60) * Math.PI) / 180;
          const x = 100 + R * Math.cos(a);
          const y = 100 + R * Math.sin(a);
          const active = i < 4;
          return (
            <g key={s}>
              <circle cx={x} cy={y} r="17" fill={active ? '#0F1E24' : '#FFFFFF'} stroke={active ? '#0F1E24' : '#C3CED2'} />
              <text x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fontWeight="600" fill={active ? '#FFFFFF' : '#3C5059'}>
                {s}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CollaborationVisual() {
  const cols = [
    { name: 'To do', cards: ['you', 'prifab'] },
    { name: 'In progress', cards: ['prifab', 'prifab'] },
    { name: 'Review', cards: ['you'] },
    { name: 'Done', cards: ['prifab', 'you'] },
  ];
  const ring = { you: 'bg-paper ring-2 ring-ink-800', prifab: 'bg-brand-100 ring-2 ring-brand-500' } as const;
  return (
    <div className={`flex flex-col gap-3 ${H}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold text-ink-900">One sprint board, one team</span>
        <span className="flex items-center gap-3 text-[10px] text-ink-600">
          <span className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${ring.you}`} /> Your team
          </span>
          <span className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${ring.prifab}`} /> PriFab
          </span>
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-4 gap-2">
        {cols.map((c) => (
          <div key={c.name} className="flex flex-col gap-1.5 rounded bg-white p-2 ring-1 ring-line">
            <span className="truncate text-[9px] font-medium text-ink-600 sm:text-[10px]">{c.name}</span>
            {c.cards.map((who, i) => (
              <div key={i} className="space-y-1.5 rounded-sm border border-line p-1.5">
                {bar('85%', 'bg-ink-700')}
                <div className="flex items-center justify-between">
                  {bar('45%')}
                  <span className={`h-2.5 w-2.5 rounded-full ${ring[who as keyof typeof ring]}`} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {['Shared repository', 'Daily stand-up', 'Sprint review'].map((t) => (
          <span key={t} className="rounded-sm bg-white px-2 py-0.5 text-[10px] text-ink-600 ring-1 ring-line">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
