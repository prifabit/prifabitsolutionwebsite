import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import CtaBand from '../components/ui/CtaBand';
import CaseVisual from '../components/CaseVisual';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { SERVICES } from '../data/services';
import { TECH_GROUPS } from '../data/technologies';

/*
 * Homepage structure (see .claude/skills/ui-ux-professional):
 * 1 Hero · 2 Credibility · 3 Core services · 4 Engagement models ·
 * 5 Featured case studies · 6 Technology · 7 Delivery approach · 8 Final CTA
 * Every figure on this page is derived from src/data/caseStudies.ts, which
 * is itself limited to the supplied case study documents.
 */

const pick = (slugs: string[]) => slugs.map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));

const HOME_SERVICES = [
  'dedicated-development-teams',
  'staff-augmentation',
  'custom-software-development',
  'enterprise-application-development',
  'web-application-development',
  'mobile-app-development',
  'ecommerce-development',
  'ai-and-machine-learning',
]
  .map((slug) => SERVICES.find((s) => s.slug === slug))
  .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

const lead = getCaseStudy('enterprise-analytics-performance')!;
const supporting = pick(['real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']);
const heroList = pick(['enterprise-analytics-performance', 'real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']);

const sectors = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;
const roleCount = new Set(CASE_STUDIES.flatMap((c) => c.role.split('/').map((r) => r.trim()))).size;

const evidence = [
  { value: String(CASE_STUDIES.length), label: 'documented project contributions, each with role, technology and results' },
  { value: String(sectors), label: 'sectors, from automotive and financial services to retail and healthcare' },
  { value: '40s → 5s', label: 'dashboard load time after front-end work on an enterprise analytics platform' },
  { value: String(roleCount), label: 'distinct roles held, from developer to front-end lead and module leader' },
];

const models = [
  {
    name: 'Dedicated engineers',
    body: 'Individual developers join your team and work under your technical leadership, in your repositories and ceremonies.',
    who: 'Your team leads the work',
    fit: 'Filling specific skill gaps or adding capacity',
    to: '/staff-augmentation',
  },
  {
    name: 'Dedicated team',
    body: 'A stable group of engineers, with QA and a delivery lead where needed, working on your roadmap over the long term.',
    who: 'Shared: your product owner, our delivery lead',
    fit: 'Ongoing product development',
    to: '/services/dedicated-development-teams',
  },
  {
    name: 'Project-based delivery',
    body: 'A defined scope delivered against agreed milestones, with PriFab responsible for planning, engineering and testing.',
    who: 'PriFab leads delivery',
    fit: 'Clear, bounded requirements',
    to: '/services/custom-software-development',
  },
];

const approach = [
  { title: 'Understand the requirement', body: 'A conversation with your technical lead about the product, stack, team and timeline.' },
  { title: 'Agree the engagement', body: 'Roles, seniority, model, working hours and commercial terms, agreed in writing before work starts.' },
  { title: 'Select the engineers', body: 'We share profiles of engineers with relevant experience. You decide who to interview.' },
  { title: 'Onboard and deliver', body: 'Engineers are set up in your tools and work in your sprints, with regular check-ins from our side.' },
  { title: 'Review and adjust', body: 'Capacity and scope are reviewed as your roadmap changes, within the notice terms in the contract.' },
];

function AttributionTag({ study }: { study: CaseStudy }) {
  return <p className="text-xs leading-relaxed text-ink-500">{ATTRIBUTION_LABELS[study.attribution]}</p>;
}

export default function Home() {
  return (
    <>
      <Seo
        title="PriFab IT Solutions | Dedicated Engineering Teams and Software Development"
        description="Dedicated engineers, engineering teams and enterprise software development. PriFab engineers work inside your team on web, mobile, e-commerce and AI-enabled products."
        path="/"
        jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PriFab IT Solutions', url: 'https://prifabit.com/' }]}
      />

      {/* 1. Hero */}
      <section className="border-b border-line bg-paper">
        <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-rise">Dedicated engineering teams and enterprise software development</p>
            <h1 className="mt-5 max-w-[18ch] animate-rise font-display text-display-xl text-balance text-ink-900 [animation-delay:60ms]">
              Build and scale your engineering team with PriFab
            </h1>
            <p className="lede mt-6 max-w-[36rem] animate-rise [animation-delay:120ms]">
              Experienced engineers who join your team and work in your tools, or a team that delivers a defined product for you. Web, mobile, e-commerce and AI-enabled software.
            </p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:180ms]">
              <ButtonLink to="/contact" track="home-hero" arrow>
                Discuss your project
              </ButtonLink>
              <ButtonLink to="/services" variant="secondary" track="home-hero">
                Explore our capabilities
              </ButtonLink>
            </div>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-500">
              Engineers for React, React Native, Node.js, Python, cloud and QA roles.
            </p>
          </div>

          <aside className="lg:col-span-5" aria-labelledby="hero-work">
            <div className="rounded bg-white shadow-panel">
              <div className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                <h2 id="hero-work" className="text-sm font-semibold text-ink-900">
                  Recent engineering contributions
                </h2>
                <Link to="/case-studies" className="text-sm font-medium text-brand-700 hover:text-brand-800">
                  All {CASE_STUDIES.length} case studies
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {heroList.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/case-studies/${c.slug}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-4 transition-colors hover:bg-paper sm:px-6"
                    >
                      <span>
                        <span className="block font-medium leading-snug text-ink-900 group-hover:text-brand-700">{c.shortTitle}</span>
                        <span className="mt-1 block text-sm text-ink-500">
                          {c.industry} · {c.role}
                        </span>
                        {c.metric && (
                          <span className="mt-2 block text-sm text-ink-700">
                            <span className="font-semibold text-ink-900">{c.metric.value}</span> {c.metric.label.toLowerCase()}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 text-ink-400 group-hover:text-brand-700" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line px-5 py-3 text-xs leading-relaxed text-ink-500 sm:px-6">
                Work by PriFab engineers inside client and partner teams. Client names withheld.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Credibility */}
      <section className="section" aria-labelledby="evidence-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Track record"
              title={<span id="evidence-h">Experience documented project by project</span>}
              intro="We do not publish client counts or headline statistics. Each case study sets out the engineer's role, the technology and what changed."
            />
            <div className="mt-7">
              <ButtonLink to="/case-studies" variant="arrow">
                Read the case studies
              </ButtonLink>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 self-start lg:col-span-8">
            {evidence.map((e) => (
              <div key={e.label} className="border-t border-line py-6 sm:pr-8">
                <dt className="sr-only">{e.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{e.value}</span>
                  <span className="mt-2 block max-w-xs leading-relaxed text-ink-600">{e.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Core services */}
      <section className="section border-t border-line bg-paper" aria-labelledby="services-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Services"
              title={<span id="services-h">Engineering capacity first, software delivery when you need it</span>}
            />
            <ButtonLink to="/services" variant="arrow">
              All services
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((service) => (
              <li key={service.slug} className="bg-white">
                <Link to={service.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper">
                  <h3 className="text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{service.name}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{service.summary}</p>
                  <span className="mt-auto pt-5">
                    <ArrowRight aria-hidden="true" className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-700" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Engagement models */}
      <section className="section bg-ink-900 text-white" aria-labelledby="models-h">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="Engagement models"
              title={<span id="models-h">Three ways to work with us</span>}
              intro="Start with the model that fits the work. Roles, hours and terms are agreed in writing before anyone starts."
            />
            <ButtonLink to="/staff-augmentation" variant="ghost-light" track="home-models">
              How staff augmentation works
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded bg-line-dark md:grid-cols-3">
            {models.map((m) => (
              <article key={m.name} className="flex flex-col bg-ink-900 p-7">
                <h3 className="text-xl font-semibold text-white">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{m.body}</p>
                <dl className="mt-6 space-y-3 border-t border-line-dark pt-5 text-sm">
                  <div>
                    <dt className="text-ink-400">Who directs the work</dt>
                    <dd className="mt-0.5 text-white">{m.who}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-400">Good fit for</dt>
                    <dd className="mt-0.5 text-white">{m.fit}</dd>
                  </div>
                </dl>
                <Link to={m.to} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-300 hover:text-white">
                  Learn more <span className="sr-only">about {m.name.toLowerCase()}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured case studies */}
      <section className="section" aria-labelledby="work-h">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Case studies"
              title={<span id="work-h">Selected work by PriFab engineers</span>}
              intro="Each project describes what our engineer was responsible for, inside a larger client or partner team."
            />
            <ButtonLink to="/case-studies" variant="secondary" track="home-work">
              View all case studies
            </ButtonLink>
          </div>

          <article className="mt-12 grid overflow-hidden rounded border border-line lg:grid-cols-12">
            <CaseVisual kind={lead.visual} className="min-h-[260px] lg:col-span-6 lg:min-h-full" />
            <div className="p-6 sm:p-9 lg:col-span-6">
              <p className="meta">
                {lead.industry} · {lead.solutionType}
              </p>
              <h3 className="mt-3 font-display text-display-sm text-ink-900">
                <Link to={`/case-studies/${lead.slug}`} className="hover:text-brand-700">
                  {lead.title}
                </Link>
              </h3>
              <dl className="mt-6 divide-y divide-line border-y border-line text-[0.95rem]">
                {[
                  ['Context', lead.client],
                  ['Challenge', lead.challenge[0]],
                  ['PriFab contribution', `${lead.role}. ${lead.contribution[1]}`],
                  ['Technology', lead.stack.slice(0, 4).join(', ')],
                  ['Documented outcome', lead.results[0]],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="font-medium text-ink-900">{k}</dt>
                    <dd className="text-ink-600">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <AttributionTag study={lead} />
                <ButtonLink to={`/case-studies/${lead.slug}`} variant="arrow">
                  Read the case study
                </ButtonLink>
              </div>
            </div>
          </article>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {supporting.map((c) => (
              <article key={c.slug} className="flex flex-col overflow-hidden rounded border border-line">
                <CaseVisual kind={c.visual} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-6">
                  <p className="meta">{c.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">
                    <Link to={`/case-studies/${c.slug}`} className="hover:text-brand-700">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{c.summary}</p>
                  <p className="mt-4 text-sm text-ink-700">
                    <span className="font-medium text-ink-900">Role:</span> {c.role}
                  </p>
                  <p className="mt-1 text-sm text-ink-700">
                    <span className="font-medium text-ink-900">Technology:</span> {c.stack.slice(0, 3).join(', ')}
                  </p>
                  <div className="mt-auto pt-5">
                    <AttributionTag study={c} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-500">{ATTRIBUTION_NOTE}</p>
        </div>
      </section>

      {/* 6. Technology */}
      <section className="section border-t border-line bg-paper" aria-labelledby="tech-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technology"
              title={<span id="tech-h">Technologies grouped by what they are used for</span>}
              intro={
                <>
                  Items marked with a <span aria-hidden="true" className="inline-block h-2 w-2 -translate-y-px rounded-full bg-brand-600 align-middle" /> dot appear in the work described in our case studies.
                </>
              }
            />
            <ButtonLink to="/technologies" variant="arrow">
              Technology details
            </ButtonLink>
          </div>
          <div className="mt-10 border-t border-ink-900/15">
            {TECH_GROUPS.slice(0, 6).map((g) => (
              <div key={g.key} className="grid gap-3 border-b border-line py-5 md:grid-cols-12 md:gap-8">
                <h3 className="font-semibold text-ink-900 md:col-span-3">{g.title}</h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-9">
                  {g.items.map((t) => (
                    <li key={t.name} className="inline-flex items-center gap-2 text-ink-700">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${t.documented ? 'bg-brand-600' : 'bg-ink-300'}`} />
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

      {/* 7. Delivery approach */}
      <section className="section" aria-labelledby="approach-h">
        <div className="shell">
          <SectionHeading eyebrow="How we work" title={<span id="approach-h">From first conversation to a working team</span>} />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink-900 pt-5">
                <p className="text-sm font-semibold text-brand-700">Step {i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Final CTA */}
      <CtaBand location="home-final" />
    </>
  );
}
