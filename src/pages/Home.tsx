import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';
import CaseVisual from '../components/CaseVisual';
import { ATTRIBUTION_NOTE, CASE_FILTERS, CASE_STUDIES, getCaseStudy } from '../data/caseStudies';
import { SERVICES } from '../data/services';
import { TECH_GROUPS } from '../data/technologies';

const HOME_SERVICES = [
  'staff-augmentation',
  'dedicated-development-teams',
  'custom-software-development',
  'mobile-app-development',
  'ai-and-machine-learning',
  'it-outsourcing',
]
  .map((slug) => SERVICES.find((s) => s.slug === slug))
  .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

const featureLead = getCaseStudy('enterprise-analytics-performance')!;
const featureRest = ['real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']
  .map((s) => getCaseStudy(s))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

const heroLedger = [
  getCaseStudy('enterprise-analytics-performance')!,
  getCaseStudy('real-estate-property-platform')!,
  getCaseStudy('vehicle-insurance-platform')!,
];

const industryCount = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;

const strengths = [
  {
    title: 'Engineering capability',
    body: 'Front-end, mobile, backend and cloud engineers who have led modules, owned performance work and built applications from the ground up.',
  },
  {
    title: 'Dedicated resources',
    body: 'Engineers allocated to one client at a time, working in your tools and to your processes, for as long as you need them.',
  },
  {
    title: 'Technology experience',
    body: 'Hands-on work across React, React Native, Node.js, GraphQL, Python services and AWS, documented in our case studies.',
  },
  {
    title: 'Industry exposure',
    body: `Project contributions across ${industryCount} sectors, including automotive, real estate, retail, insurance, healthcare and media.`,
  },
  {
    title: 'International delivery',
    body: 'Engineering in India, with offices listed in Dubai and the UK, working to UK, European, US and Gulf time zones.',
  },
];

const reasons = [
  {
    title: 'Engagement models that fit the work',
    body: 'One specialist for six months, a team for three years, or a fixed-scope project. You choose the model, and you can change it as the work changes.',
  },
  {
    title: 'Engineers who stay on your product',
    body: 'Dedicated means dedicated. Your engineers are not shared across other clients, and we plan for continuity from the first week.',
  },
  {
    title: 'Technical depth you can interview',
    body: 'You see profiles and interview candidates before they start. If someone is not the right fit, we replace them.',
  },
  {
    title: 'Open collaboration',
    body: 'Engineers join your stand-ups, use your repositories and ticketing, and report progress to your leads, not to a separate layer of account managers.',
  },
  {
    title: 'Capacity that scales both ways',
    body: 'Add engineers ahead of a launch, release them when the push is over. Notice periods are agreed upfront, so there are no surprises.',
  },
  {
    title: 'Built for long-term partnership',
    body: 'Many engagements start with one engineer and grow. We care more about being useful in year two than about the first invoice.',
  },
];

const resourceCategories = [
  'React and Next.js developers',
  'React Native developers',
  'Node.js and NestJS developers',
  'Full stack developers',
  'Angular developers',
  'Python and Django developers',
  'PHP and Laravel developers',
  'Android and iOS developers',
  'DevOps engineers',
  'QA engineers',
  'UI/UX designers',
];

const engagementTypes = [
  {
    name: 'Dedicated developer',
    body: 'An individual engineer who joins your team full-time and works under your technical leadership.',
    best: 'Filling a specific skill gap',
  },
  {
    name: 'Dedicated team',
    body: 'Several engineers, optionally with QA and a delivery lead, working as a stable unit on your roadmap.',
    best: 'Ongoing product development',
  },
  {
    name: 'Project-based',
    body: 'A defined scope delivered to agreed milestones, with PriFab responsible for planning and delivery.',
    best: 'Clear, bounded requirements',
  },
];

const process = [
  { title: 'Understand requirements', body: 'A call with your technical lead about the product, stack, team and timelines.' },
  { title: 'Define the engagement', body: 'Roles, seniority, model, working hours and commercial terms, agreed in writing.' },
  { title: 'Identify suitable resources', body: 'We shortlist engineers and share profiles. You interview the ones you like.' },
  { title: 'Onboard the team', body: 'Access, tooling and introductions, usually within the first week of starting.' },
  { title: 'Deliver and collaborate', body: 'Engineers work in your sprints and tools, with regular check-ins from our side.' },
  { title: 'Scale as required', body: 'Add or release capacity with agreed notice as your roadmap changes.' },
];

export default function Home() {
  return (
    <>
      <Seo
        title="PriFab IT Solutions | Dedicated Developers and Software Engineering"
        description="PriFab provides dedicated developers, engineering teams and custom software development for businesses in the UK, US, UAE and Europe. React, React Native, Node.js and AI expertise."
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'PriFab IT Solutions',
            url: 'https://prifabit.com/',
          },
        ]}
      />

      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div className="shell grid gap-14 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-rise">Dedicated engineering talent and software development</p>
            <h1 className="mt-6 animate-rise font-display text-display-xl text-balance text-ink-900 [animation-delay:60ms]">
              Engineering teams and software solutions that move businesses forward.
            </h1>
            <p className="lede mt-7 max-w-2xl animate-rise [animation-delay:120ms]">
              From dedicated engineering talent to end-to-end software development, PriFab helps businesses build, scale and modernise their technology with experienced development teams.
            </p>
            <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:180ms]">
              <ButtonLink to="/contact" track="home-hero" arrow>
                Discuss Your Project
              </ButtonLink>
              <ButtonLink to="/case-studies" variant="secondary" track="home-hero">
                Explore Our Work
              </ButtonLink>
            </div>
            <p className="mt-10 max-w-xl text-sm text-ink-500">
              Working with companies in the UK, US, UAE, Europe and India. Engineers available for React, React Native, Node.js, Python, cloud and QA roles.
            </p>
          </div>

          <aside className="lg:col-span-5" aria-label="Selected engineering contributions">
            <div className="bg-ink-900 text-white shadow-[0_30px_60px_-30px_rgba(15,30,36,0.6)]">
              <div className="flex items-center justify-between border-b border-line-dark px-6 py-4">
                <p className="eyebrow-light">From our case studies</p>
                <span className="font-mono text-[11px] text-ink-400">{CASE_STUDIES.length} documented</span>
              </div>
              <ol className="divide-y divide-line-dark">
                {heroLedger.map((c, i) => (
                  <li key={c.slug}>
                    <Link to={`/case-studies/${c.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03]">
                      <span className="pt-0.5 font-mono text-xs text-ink-400">0{i + 1}</span>
                      <span>
                        <span className="block text-[0.95rem] font-medium leading-snug text-white">{c.shortTitle}</span>
                        <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                          {c.industry} · {c.role}
                        </span>
                        {c.metric && (
                          <span className="mt-3 inline-flex items-baseline gap-2">
                            <span className="font-display text-2xl text-brand-300">{c.metric.value}</span>
                            <span className="text-xs text-ink-300">{c.metric.label.toLowerCase()}</span>
                          </span>
                        )}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-400 transition-colors group-hover:text-brand-300" />
                    </Link>
                  </li>
                ))}
              </ol>
              <p className="border-t border-line-dark px-6 py-4 text-xs leading-relaxed text-ink-400">
                Contributions by PriFab-provided engineers within client and partner teams. Client names withheld.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Trust and expertise */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="What we bring"
              title="A practical engineering partner, not another agency."
              intro="PriFab supplies experienced engineers and delivers software for companies that need dependable capacity and people who can take responsibility for real parts of a product."
            />
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
            {strengths.map((s, i) => (
              <div key={s.title} className={`border-t border-line py-7 ${i === strengths.length - 1 ? 'sm:col-span-2 sm:max-w-[calc(50%-1.5rem)]' : ''}`}>
                <dt className="flex items-baseline gap-3 text-lg font-medium text-ink-900">
                  <span className="font-mono text-xs text-brand-700">0{i + 1}</span>
                  {s.title}
                </dt>
                <dd className="mt-3 leading-relaxed text-ink-600">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Core services */}
      <section className="section border-t border-line bg-paper">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Services" title="How we can help" />
            <ButtonLink to="/services" variant="arrow">
              All services
            </ButtonLink>
          </div>
          <ul className="mt-12 border-t border-ink-900/15">
            {HOME_SERVICES.map((service, i) => (
              <li key={service.slug} className="border-b border-ink-900/15">
                <Link to={service.href} className="group grid gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-8">
                  <span className="font-mono text-xs text-ink-500 sm:col-span-1">0{i + 1}</span>
                  <span className="font-display text-display-sm text-ink-900 transition-colors group-hover:text-brand-700 sm:col-span-4">
                    {service.shortName === 'Staff augmentation' ? 'Staff augmentation and dedicated developers' : service.name}
                  </span>
                  <span className="leading-relaxed text-ink-600 sm:col-span-6">{service.summary}</span>
                  <span className="hidden justify-end sm:col-span-1 sm:flex">
                    <ArrowRight aria-hidden="true" className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-700" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Why PriFab */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why PriFab"
                title="What working with us is actually like"
                intro="The questions buyers ask us most are about flexibility, continuity and control. Here is how we answer them."
              />
              <div className="mt-8">
                <ButtonLink to="/about" variant="arrow">
                  About PriFab
                </ButtonLink>
              </div>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {reasons.map((r, i) => (
              <li key={r.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 lg:first:pt-2">
                <span className="font-display text-2xl text-brand-600">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-medium text-ink-900">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-600">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Selected case studies */}
      <section className="section border-t border-line bg-paper" aria-labelledby="work-heading">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">Selected project contributions</p>
              <h2 id="work-heading" className="mt-4 font-display text-display-md text-balance">
                Enterprise project experience, delivered through dedicated engineering engagements
              </h2>
            </div>
            <ButtonLink to="/case-studies" variant="secondary" track="home-work">
              View All Case Studies
            </ButtonLink>
          </div>

          {/* Lead feature */}
          <article className="mt-14 grid overflow-hidden bg-white lg:grid-cols-12">
            <CaseVisual kind={featureLead.visual} className="min-h-[280px] lg:col-span-7 lg:min-h-[440px]" />
            <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
              <p className="meta">
                {featureLead.industry} · {featureLead.solutionType}
              </p>
              <h3 className="mt-4 font-display text-display-sm text-ink-900">
                <Link to={`/case-studies/${featureLead.slug}`} className="hover:text-brand-700">
                  {featureLead.title}
                </Link>
              </h3>
              {featureLead.metric && (
                <p className="mt-6 flex items-baseline gap-3 border-y border-line py-4">
                  <span className="font-display text-4xl text-ink-900">{featureLead.metric.value}</span>
                  <span className="text-sm text-ink-500">{featureLead.metric.label}</span>
                </p>
              )}
              <p className="mt-6 leading-relaxed text-ink-600">{featureLead.summary}</p>
              <p className="mt-6 text-sm text-ink-700">
                <span className="font-medium">PriFab contribution:</span> {featureLead.role}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {featureLead.stack.slice(0, 4).map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink to={`/case-studies/${featureLead.slug}`} variant="arrow">
                  Read the case study
                </ButtonLink>
              </div>
            </div>
          </article>

          {/* Supporting features */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {featureRest.map((c, i) => (
              <article key={c.slug} className={`flex flex-col bg-white ${i === 1 ? 'md:mt-10' : ''}`}>
                <CaseVisual kind={c.visual} className="aspect-[4/3]" />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="meta">{c.industry}</p>
                  <h3 className="mt-3 text-xl font-medium leading-snug text-ink-900">
                    <Link to={`/case-studies/${c.slug}`} className="hover:text-brand-700">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-ink-500">{c.solutionType}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-600">{c.summary}</p>
                  <p className="mt-5 text-sm text-ink-700">
                    <span className="font-medium">Role:</span> {c.role}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {c.stack.slice(0, 3).map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <ButtonLink to={`/case-studies/${c.slug}`} variant="arrow">
                      Read case study
                    </ButtonLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-ink-500">{ATTRIBUTION_NOTE}</p>
        </div>
      </section>

      {/* 6. Staff augmentation */}
      <section className="section bg-ink-900 text-white" aria-labelledby="staff-heading">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow-light">Staff augmentation</p>
              <h2 id="staff-heading" className="mt-4 font-display text-display-lg text-balance text-white">
                Add experienced engineers to your team, without the hiring cycle.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
                Our engineers join your team, use your tools and report to your leads. You interview them first, they stay dedicated to you, and you can scale up or down with agreed notice.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink to="/staff-augmentation#hire" variant="brand" track="home-staff" arrow>
                  Hire Dedicated Developers
                </ButtonLink>
                <ButtonLink to="/staff-augmentation" variant="ghost-light">
                  How it works
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="meta !text-ink-400">Roles we provide</h3>
              <ul className="mt-5 grid grid-cols-1 border-t border-line-dark sm:grid-cols-2">
                {resourceCategories.map((r) => (
                  <li key={r} className="border-b border-line-dark py-3 text-[0.95rem] text-ink-300 sm:odd:pr-4">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 grid gap-px bg-line-dark md:grid-cols-3">
            {engagementTypes.map((e) => (
              <div key={e.name} className="bg-ink-900 p-7 md:p-8">
                <h3 className="text-xl font-medium text-white">{e.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{e.body}</p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-brand-300">Best for: {e.best}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-display text-display-sm text-white">Onboarding and scaling</h3>
            </div>
            <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              <li>
                <p className="font-mono text-xs text-brand-300">Week 0</p>
                <p className="mt-2 leading-relaxed text-ink-300">Profiles shared and interviews held with your technical lead.</p>
              </li>
              <li>
                <p className="font-mono text-xs text-brand-300">Week 1</p>
                <p className="mt-2 leading-relaxed text-ink-300">Access set up, codebase walkthrough, first tickets picked up.</p>
              </li>
              <li>
                <p className="font-mono text-xs text-brand-300">Ongoing</p>
                <p className="mt-2 leading-relaxed text-ink-300">Monthly check-ins. Add or release engineers with agreed notice.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Technology expertise */}
      <section className="section">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technology"
              title="Organised by engineering capability"
              intro={
                <>
                  Technologies marked <span className="inline-block h-2 w-2 translate-y-[-1px] rounded-full bg-brand-500 align-middle" /> appear in the engineering work described in our case studies.
                </>
              }
            />
            <ButtonLink to="/technologies" variant="arrow">
              Technology details
            </ButtonLink>
          </div>
          <div className="mt-12 border-t border-ink-900/15">
            {TECH_GROUPS.slice(0, 6).map((g) => (
              <div key={g.key} className="grid gap-4 border-b border-line py-6 md:grid-cols-12 md:gap-8">
                <h3 className="text-lg font-medium text-ink-900 md:col-span-3">{g.title}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-9">
                  {g.items.map((t) => (
                    <li key={t.name} className="inline-flex items-center gap-2 text-ink-700">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${t.documented ? 'bg-brand-500' : 'bg-ink-300'}`} />
                      {t.name}
                      {t.documented && <span className="sr-only">(used in documented projects)</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Industries */}
      <section className="section border-t border-line bg-paper">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Industries"
              title="Where our engineers have worked"
              intro="Each sector below is backed by at least one documented project contribution."
            />
            <div className="mt-8">
              <ButtonLink to="/industries" variant="arrow">
                Industry experience
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-px self-start bg-line sm:grid-cols-2 lg:col-span-8">
            {CASE_FILTERS.filter((f) => f.key !== 'all').map((f) => {
              const count = CASE_STUDIES.filter((c) => c.filters.includes(f.key as never)).length;
              return (
                <li key={f.key} className="bg-paper">
                  <Link to={`/case-studies?industry=${f.key}`} className="group flex items-center justify-between gap-4 p-6 transition-colors hover:bg-white">
                    <span className="text-lg text-ink-900">{f.label}</span>
                    <span className="font-mono text-xs text-ink-500 group-hover:text-brand-700">
                      {count} {count === 1 ? 'project' : 'projects'}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 9. Engagement process */}
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Engagement process" title="From first call to a working team" />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {process.map((step, i) => (
              <li key={step.title} className="relative border-t-2 border-ink-900 pt-5">
                <span className="font-mono text-xs text-brand-700">Step {i + 1}</span>
                <h3 className="mt-2 text-lg font-medium leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. Final CTA */}
      <CtaBand location="home-final" />
    </>
  );
}
