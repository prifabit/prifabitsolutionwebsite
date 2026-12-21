import SectionHeading from '../../ui/SectionHeading';
import { ATS_CUSTOMERS, ATS_FEATURE_GROUPS, ATS_PORTALS, ATS_PROBLEMS, ATS_WORKFLOW } from '../../../data/prifabAts';

/* Sections 2 to 5 of the PriFab ATS page. Content: src/data/prifabAts.ts. */

const Dot = () => <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />;

export function AtsProblems() {
  return (
    <section id="problems" aria-labelledby="problems-h" className="section scroll-mt-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why PriFab ATS"
              title={<span id="problems-h">Recruitment operations that have outgrown email and spreadsheets</span>}
              intro="Staffing teams juggle client requirements, vendor resumes, screening slots and client updates. When that work is spread across inboxes and spreadsheets, profiles are duplicated, slots are missed and nobody has a clear view of progress."
            />
            <h3 className="mt-8 text-sm font-semibold text-ink-900">Built for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {ATS_CUSTOMERS.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="hidden grid-cols-2 gap-px rounded-t border border-b-0 border-line bg-line text-sm font-semibold text-ink-900 sm:grid">
              <p className="bg-paper px-5 py-3">The problem</p>
              <p className="bg-paper px-5 py-3">How PriFab ATS handles it</p>
            </div>
            <ul className="grid gap-px overflow-hidden rounded border border-line bg-line sm:rounded-t-none">
              {ATS_PROBLEMS.map((p) => (
                <li key={p.problem} className="grid gap-px bg-line sm:grid-cols-2">
                  <p className="bg-white p-5 leading-relaxed text-ink-700">
                    <span aria-hidden="true" className="mb-1 block text-sm font-semibold text-ink-500 sm:hidden">The problem</span>
                    <span className="sr-only">Problem: </span>
                    {p.problem}
                  </p>
                  <p className="bg-white p-5 leading-relaxed text-ink-900">
                    <span aria-hidden="true" className="mb-1 block text-sm font-semibold text-brand-700 sm:hidden">How PriFab ATS handles it</span>
                    <span className="sr-only">How PriFab ATS handles it: </span>
                    {p.solution}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AtsFeatures() {
  return (
    <section id="features" aria-labelledby="features-h" className="section scroll-mt-20 border-y border-line bg-paper">
      <div className="shell">
        <SectionHeading
          eyebrow="Features"
          title={<span id="features-h">Six areas of recruitment work, in one platform</span>}
          intro="From the first client requirement to an onboarded candidate, each step is handled in the same system."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {ATS_FEATURE_GROUPS.map((g) => (
            <article key={g.id} className="min-w-0 bg-white p-6 sm:p-8">
              <h3 className="font-display text-display-sm text-ink-900">{g.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-600">{g.summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-700">
                    <Dot />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AtsWorkflow() {
  return (
    <section id="workflow" aria-labelledby="workflow-h" className="section scroll-mt-20">
      <div className="shell">
        <SectionHeading
          eyebrow="How it works"
          title={<span id="workflow-h">From client requirement to onboarded candidate</span>}
          intro="Each role works on its part of the process, and every step is recorded against the requirement and the submission."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {ATS_WORKFLOW.map((step, i) => (
            <li key={step.title} className="relative min-w-0 lg:pr-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900 bg-white text-sm font-semibold text-ink-900">{i + 1}</span>
                {i < ATS_WORKFLOW.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-ink-300 lg:block" />}
              </div>
              <h3 className="mt-4 font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AtsPortals() {
  return (
    <section id="portals" aria-labelledby="portals-h" className="section scroll-mt-20 border-y border-line bg-paper">
      <div className="shell">
        <SectionHeading
          eyebrow="User portals"
          title={<span id="portals-h">Five portals, one recruitment workflow</span>}
          intro="Each role sees the screens and actions it needs. Administrators control access with role-based permissions for each module."
        />
        <ul className="mt-12 divide-y divide-line overflow-hidden rounded border border-line bg-white">
          {ATS_PORTALS.map((p) => (
            <li key={p.role} className="grid gap-4 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <h3 className="font-display text-display-sm text-ink-900">{p.role} portal</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{p.summary}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:col-span-8 lg:pt-1">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-700">
                    <Dot />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
