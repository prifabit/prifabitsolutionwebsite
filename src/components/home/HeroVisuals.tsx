/*
 * Decorative, schematic illustrations for the hero slides. They are drawn
 * with layout primitives (no stock photos, no fake data). Every visual has
 * the same fixed height so slides never change the hero's size.
 * All are rendered inside an aria-hidden wrapper by HeroCarousel.
 */

const frame = 'h-[340px] overflow-hidden rounded bg-white shadow-panel';
const bar = (w: string, tone = 'bg-line') => <span className={`block h-2 rounded-sm ${tone}`} style={{ width: w }} />;

export function SoftwareVisual() {
  return (
    <div className="relative h-[340px]">
      <div className={`${frame} absolute inset-y-0 left-0 right-16`}>
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-4 h-4 flex-1 rounded-sm bg-paper" />
        </div>
        <div className="grid grid-cols-[7rem_1fr] gap-0">
          <div className="space-y-3 border-r border-line p-4">
            {bar('80%', 'bg-ink-900')}
            {bar('60%')}
            {bar('70%')}
            {bar('50%')}
            {bar('65%')}
          </div>
          <div className="space-y-4 p-5">
            {bar('45%', 'bg-ink-800')}
            <div className="grid grid-cols-3 gap-3">
              {['bg-brand-100', 'bg-paper', 'bg-paper'].map((t, i) => (
                <div key={i} className={`h-16 rounded ${t}`} />
              ))}
            </div>
            <div className="space-y-2.5">
              {bar('92%')}
              {bar('84%')}
              {bar('70%')}
            </div>
            <div className="h-20 rounded border border-line" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-36 rounded-[14px] border-[6px] border-ink-900 bg-white p-3 shadow-panel">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />
        <div className="mt-3 space-y-2">
          {bar('70%', 'bg-ink-800')}
          <div className="h-14 rounded bg-brand-100" />
          {bar('90%')}
          {bar('60%')}
          <div className="mt-2 h-6 rounded bg-ink-900" />
        </div>
      </div>
    </div>
  );
}

export function EnterpriseVisual() {
  const rows = [
    ['Purchase request', 'Approved', 'bg-leaf-100 text-leaf-700'],
    ['Vendor onboarding', 'In review', 'bg-brand-50 text-brand-800'],
    ['Stock transfer', 'Approved', 'bg-leaf-100 text-leaf-700'],
    ['Expense claim', 'Waiting', 'bg-paper text-ink-600'],
    ['Contract renewal', 'In review', 'bg-brand-50 text-brand-800'],
  ];
  return (
    <div className={frame}>
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="text-sm font-semibold text-ink-900">Operations workflow</span>
        <span className="rounded bg-ink-900 px-2.5 py-1 text-xs font-medium text-white">New request</span>
      </div>
      <div className="grid grid-cols-3 gap-px border-b border-line bg-line">
        {['Open', 'In review', 'Closed this week'].map((k) => (
          <div key={k} className="bg-white px-5 py-3">
            <span className="block text-xs text-ink-500">{k}</span>
            <span className="mt-2 block h-3 w-10 rounded-sm bg-ink-800" />
          </div>
        ))}
      </div>
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map(([name, status, tone]) => (
            <tr key={name} className="border-b border-line last:border-0">
              <td className="px-5 py-3 text-ink-800">{name}</td>
              <td className="px-5 py-3">
                <span className="block h-2 w-16 rounded-sm bg-line" />
              </td>
              <td className="px-5 py-3 text-right">
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${tone}`}>{status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProductVisual() {
  const stages = ['Discover', 'Design', 'Build', 'Launch', 'Improve'];
  return (
    <div className={`${frame} flex flex-col p-6`}>
      <span className="text-sm font-semibold text-ink-900">Product roadmap</span>
      <ol className="mt-5 grid grid-cols-5 gap-2">
        {stages.map((s, i) => (
          <li key={s} className="text-xs">
            <span className={`block h-1 rounded-full ${i < 3 ? 'bg-brand-600' : 'bg-line'}`} />
            <span className={`mt-2 block ${i < 3 ? 'font-medium text-ink-900' : 'text-ink-500'}`}>{s}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 grid flex-1 grid-cols-3 gap-3">
        {[
          ['Backlog', 3],
          ['In progress', 2],
          ['Released', 2],
        ].map(([col, n]) => (
          <div key={col as string} className="rounded bg-paper p-3">
            <span className="text-xs font-medium text-ink-600">{col}</span>
            <div className="mt-3 space-y-2">
              {Array.from({ length: n as number }).map((_, i) => (
                <div key={i} className="space-y-1.5 rounded border border-line bg-white p-2.5">
                  {bar('85%', 'bg-ink-700')}
                  {bar('55%')}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeamVisual() {
  const people = [
    { role: 'Product owner', side: 'Your team' },
    { role: 'Tech lead', side: 'Your team' },
    { role: 'React engineer', side: 'PriFab' },
    { role: 'Node.js engineer', side: 'PriFab' },
    { role: 'QA engineer', side: 'PriFab' },
  ];
  return (
    <div className={`${frame} p-6`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink-900">One product team</span>
        <span className="flex items-center gap-4 text-xs text-ink-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink-800" /> Your team
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-500" /> PriFab
          </span>
        </span>
      </div>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {people.map((p) => (
          <li key={p.role} className="flex items-center gap-3 py-3">
            <span className={`h-8 w-8 rounded-full ${p.side === 'PriFab' ? 'bg-brand-100 ring-2 ring-brand-500' : 'bg-paper ring-2 ring-ink-800'}`} />
            <span className="flex-1 text-sm text-ink-800">{p.role}</span>
            <span className="text-xs text-ink-500">{p.side}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-2">
        {['Same sprints', 'Same repositories', 'Same stand-ups'].map((t) => (
          <span key={t} className="rounded bg-paper px-2.5 py-1 text-xs text-ink-600">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
