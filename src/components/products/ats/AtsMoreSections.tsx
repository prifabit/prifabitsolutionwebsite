import { Plus } from 'lucide-react';
import SectionHeading from '../../ui/SectionHeading';
import { ATS_AI, ATS_BENEFITS, ATS_FAQS, ATS_MOBILE } from '../../../data/prifabAts';

/* Sections 6, 8, 9 and 10 of the PriFab ATS page. Content: src/data/prifabAts.ts. */

export function AtsAi() {
  return (
    <section id="ai" aria-labelledby="ai-h" className="section scroll-mt-20 bg-ink-900 text-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="light"
              eyebrow="AI-assisted recruitment"
              title={<span id="ai-h">Configurable AI that supports your recruiters</span>}
              intro="PriFab ATS can work with the AI provider and model your administrator chooses in its settings. A built-in parser is available as a fallback. AI output is a suggestion for your team to review, not a decision."
            />
          </div>
          <ul className="grid gap-px overflow-hidden rounded border border-line-dark bg-line-dark sm:grid-cols-2 lg:col-span-7">
            {ATS_AI.map((a) => (
              <li key={a.title} className="bg-ink-900 p-6 sm:p-7">
                <h3 className="font-semibold text-white">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AtsMobile() {
  return (
    <section id="mobile" aria-labelledby="mobile-h" className="section scroll-mt-20 border-y border-line bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="Mobile companion apps" title={<span id="mobile-h">Keep up with recruitment away from the desk</span>} intro={ATS_MOBILE.intro} />
        </div>
        <div className="lg:col-span-6 lg:pt-10">
          <ul className="divide-y divide-line rounded border border-line bg-white">
            {ATS_MOBILE.items.map((item) => (
              <li key={item} className="flex gap-3 px-5 py-4 text-ink-800">
                <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-3 shrink-0 bg-brand-500" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-600">{ATS_MOBILE.note}</p>
        </div>
      </div>
    </section>
  );
}

const TERMS: { term: string; detail: string }[] = [
  { term: 'Deployment', detail: 'A separate instance for each customer organisation. Not a shared multi-tenant service.' },
  { term: 'Organisations', detail: 'Manage multiple client and vendor organisations within your deployment.' },
  { term: 'Access', detail: 'Your administrator creates accounts and assigns roles. There is no public sign-up.' },
  { term: 'Pricing', detail: 'Available on discussion.' },
];

export function AtsBenefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-h" className="section scroll-mt-20">
      <div className="shell">
        <SectionHeading eyebrow="Benefits" title={<span id="benefits-h">What sets PriFab ATS apart</span>} />
        <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {ATS_BENEFITS.map((b) => (
            <li key={b.title} className="min-w-0 border-t-2 border-ink-900 pt-5">
              <h3 className="font-display text-display-sm text-ink-900">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-600">{b.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 rounded border border-line bg-paper p-6 sm:p-8">
          <h3 className="font-semibold text-ink-900">Deployment and commercial terms</h3>
          <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TERMS.map((t) => (
              <div key={t.term} className="min-w-0">
                <dt className="text-sm font-semibold text-brand-700">{t.term}</dt>
                <dd className="mt-1 leading-relaxed text-ink-700">{t.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function AtsFaq() {
  return (
    <section id="faqs" aria-labelledby="faqs-h" className="section scroll-mt-20 border-y border-line bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQs" title={<span id="faqs-h">Questions about PriFab ATS</span>} />
        </div>
        <div className="divide-y divide-line rounded border border-line bg-white lg:col-span-8">
          {ATS_FAQS.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-semibold text-ink-900 hover:text-brand-700 sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <Plus aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ink-500 transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-600 sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
