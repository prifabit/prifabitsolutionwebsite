export interface Step {
  title: string;
  body: string;
}

/**
 * A genuinely ordered sequence (delivery or engagement process) in an <ol>.
 * Four columns at most (project skill, section 2); longer lists wrap.
 */
export default function StepList({ steps, tone = 'dark' }: { steps: Step[]; tone?: 'dark' | 'light' }) {
  const light = tone === 'light';
  return (
    <ol className={`grid gap-px overflow-hidden rounded sm:grid-cols-2 lg:grid-cols-4 ${light ? 'bg-line-dark' : 'border border-line bg-line'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`flex flex-col p-6 ${light ? 'bg-ink-900' : 'bg-white'}`}>
          <span className={`text-sm font-semibold ${light ? 'text-brand-300' : 'text-brand-700'}`}>Step {i + 1}</span>
          <h3 className={`mt-2 text-lg font-semibold leading-snug ${light ? 'text-white' : 'text-ink-900'}`}>{s.title}</h3>
          <p className={`mt-2 text-[0.95rem] leading-relaxed ${light ? 'text-ink-300' : 'text-ink-600'}`}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
