import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import HiringForm from '../components/forms/HiringForm';
import CaseVisual from '../components/CaseVisual';
import { getCaseStudiesBySlugs } from '../data/caseStudies';
import { CONTACT } from '../lib/site';

const roles = [
  { title: 'React developers', skills: 'React, Next.js, TypeScript, state management, performance work' },
  { title: 'Node.js developers', skills: 'Node.js, Express, NestJS, REST and GraphQL APIs, serverless on AWS Lambda' },
  { title: 'Full stack developers', skills: 'React or Angular front ends with Node.js, Python or PHP backends' },
  { title: 'React Native developers', skills: 'React Native CLI and Expo, Redux Toolkit, payments, CI/CD, Jest and Detox' },
  { title: 'Angular developers', skills: 'Angular, TypeScript, RxJS, enterprise front ends' },
  { title: 'Python developers', skills: 'Python, Django, FastAPI, data processing and AI integrations' },
  { title: 'PHP developers', skills: 'PHP, Laravel, MySQL, API development and maintenance' },
  { title: 'DevOps engineers', skills: 'AWS, Azure, Docker, Kubernetes, GitHub Actions, Azure DevOps' },
  { title: 'QA engineers', skills: 'Manual and automated testing, Jest, Detox, regression suites' },
  { title: 'UI/UX designers', skills: 'Figma, user research, prototyping, design systems' },
];

const reasons = [
  {
    title: 'Skip a long recruitment cycle',
    body: 'Recruiting senior engineers locally can take months. We share profiles of engineers with relevant experience, so you can start interviewing without running a full recruitment process.',
  },
  {
    title: 'Keep control of the work',
    body: 'Augmented engineers work under your technical leadership, to your coding standards and priorities. There is no separate project to manage.',
  },
  {
    title: 'Scale with the roadmap',
    body: 'Add capacity for a launch or a migration and release it afterwards with agreed notice, without permanent headcount.',
  },
  {
    title: 'Fill specific gaps',
    body: 'Bring in a React Native specialist, a DevOps engineer or a QA lead for the part of the product that needs it.',
  },
];

const process = [
  { title: 'Discovery call', body: 'We talk through the product, stack, team structure, time zone and the skills you are missing.' },
  { title: 'Profiles', body: 'We share a shortlist of engineers with relevant experience. You decide who to interview.' },
  { title: 'Technical interviews', body: 'Your team interviews candidates however you prefer: technical discussion, code review or a short task.' },
  { title: 'Onboarding', body: 'Contracts signed, access granted and a codebase walkthrough, then engineers pick up their first tickets.' },
  { title: 'Ongoing collaboration', body: 'Engineers attend your ceremonies and report to your leads. We check in monthly on fit and performance.' },
  { title: 'Adjust as needed', body: 'Scale the team up or down, swap skills as the roadmap changes, or convert to a dedicated team.' },
];

const collaboration = [
  { label: 'Working hours', value: 'Agreed overlap with your core business hours' },
  { label: 'Tools', value: 'Your repositories, ticketing, chat and documentation' },
  { label: 'Ceremonies', value: 'Stand-ups, planning, reviews and retrospectives as part of your team' },
  { label: 'Reporting', value: 'Day-to-day to your leads, with a monthly review from PriFab' },
  { label: 'Screening', value: 'Technical screening by PriFab before profiles reach you, then your own interviews' },
  { label: 'Continuity', value: 'Documented handovers and notice periods agreed upfront' },
];

// The three engagement models within "Engineering support and flexible engagements".
const models = [
  {
    id: 'individual',
    name: 'Individual engineering support',
    summary: 'One or more experienced engineers join your team and work in your tools, sprints and code review.',
    fit: 'You have product direction and technical leadership, and need specific skills or more capacity.',
    control: 'You direct the work day to day.',
    cta: { label: 'Request engineers', to: '#hire' },
  },
  {
    id: 'workstream',
    name: 'Project or workstream delivery',
    summary: 'PriFab takes responsibility for a defined project or workstream, such as a product module, QA or maintenance.',
    fit: 'The scope is clear and you want an agreed outcome, timeline and reporting.',
    control: 'PriFab plans and delivers against agreed milestones.',
    cta: { label: 'How workstream delivery works', to: '/services/it-outsourcing' },
  },
  {
    id: 'dedicated-team',
    name: 'Long-term dedicated development team',
    summary: 'A stable team of engineers, with QA and a delivery lead where needed, working on your product over the long term.',
    fit: 'You have an ongoing roadmap and want continuity rather than short engagements.',
    control: 'Shared: your product owner sets priorities, a delivery lead runs the team.',
    cta: { label: 'How dedicated teams work', to: '/services/dedicated-development-teams' },
  },
];

export default function StaffAugmentation() {
  const proof = getCaseStudiesBySlugs(['enterprise-analytics-performance', 'real-estate-property-platform', 'vehicle-insurance-platform']);

  return (
    <>
      <Seo
        title="Engineering Support and Flexible Engagements"
        description="Engineering support from PriFab: individual engineers in your team, delivery of a defined project or workstream, or a long-term dedicated development team."
        path="/staff-augmentation"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Engineering support', href: '/staff-augmentation' },
        ]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'IT staff augmentation and outsourcing',
            name: 'Engineering support and flexible engagements',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: 'https://prifabit.com' },
            areaServed: ['GB', 'US', 'AE', 'EU', 'IN'],
            url: 'https://prifabit.com/staff-augmentation',
          },
        ]}
      />

      <PageHero
        eyebrow="Engineering support"
        title="Engineering support and flexible engagements"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Engineering support', href: '/staff-augmentation' },
        ]}
        lede={
          <p>
            When your own team needs more capacity, we can add experienced engineers to it, take on a defined project or workstream, or build a long-term team around your product.
          </p>
        }
        aside={
          <div className="bg-ink-900 p-7 text-white">
            <p className="eyebrow-light">Three ways to engage</p>
            <ol className="mt-5 divide-y divide-line-dark">
              {models.map((m) => (
                <li key={m.id} className="py-3">
                  <a href={`#${m.id}`} className="font-medium text-white hover:text-brand-300">
                    {m.name}
                  </a>
                  <p className="mt-1 text-sm text-ink-300">{m.control}</p>
                </li>
              ))}
            </ol>
          </div>
        }
      >
        <ButtonLink to="#hire" track="staff-hero" arrow>
          Tell us what you need
        </ButtonLink>
        <ButtonLink to="#models" variant="secondary">
          Compare engagement models
        </ButtonLink>
      </PageHero>

      {/* Engagement models */}
      <section id="models" aria-labelledby="models-h" className="section scroll-mt-16">
        <div className="shell">
          <SectionHeading
            eyebrow="Engagement models"
            title={<span id="models-h">Choose the model that fits the work</span>}
            intro="Roles, responsibilities and notice terms are agreed in writing before work starts. Engagements can move from one model to another as your needs change."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {models.map((m) => (
              <article key={m.id} id={m.id} className="flex scroll-mt-24 flex-col rounded border border-line bg-white p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-snug text-ink-900">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{m.summary}</p>
                <dl className="mt-6 space-y-4 border-t border-line pt-5 text-[0.95rem]">
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Good fit when</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{m.fit}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Who directs the work</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{m.control}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-6">
                  <ButtonLink to={m.cta.to} variant="arrow" track={`engagement-${m.id}`}>
                    {m.cta.label}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="section border-t border-line bg-paper">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Roles" title="Engineers you can add to your team" intro="Mid-level and senior engineers. Tell us the skills and seniority you need and we will share relevant profiles." />
            <ButtonLink to="/hire-developers" variant="arrow" track="staff-roles">
              Hire a developer
            </ButtonLink>
          </div>
          <dl className="mt-12 grid border-t border-ink-900/15 md:grid-cols-2 md:gap-x-12">
            {roles.map((r) => (
              <div key={r.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-lg font-medium text-ink-900">{r.title}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-ink-600">{r.skills}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Individual engineering support"
              title="When adding engineers to your team makes sense"
              intro="Adding engineers is not the right answer for every situation. It works best when you have product direction and technical leadership, and need more experienced hands."
            />
          </div>
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white p-7">
                <h3 className="text-lg font-semibold text-ink-900">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-ink-900 text-white">
        <div className="shell">
          <SectionHeading tone="light" eyebrow="How it works" title="From first call to a productive engineer" />
          <ol className="mt-14 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <li key={p.title} className="bg-ink-900 p-7">
                <span className="text-sm font-semibold text-brand-300">Step {i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Collaboration */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Remote collaboration" title="How day-to-day work happens" />
          </div>
          <dl className="lg:col-span-8">
            {collaboration.map((c) => (
              <div key={c.label} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <dt className="meta pt-1">{c.label}</dt>
                <dd className="text-lg leading-relaxed text-ink-800">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Proof */}
      <section className="section border-t border-line bg-paper">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Evidence" title="What our engineers have done in client teams" />
            <ButtonLink to="/case-studies" variant="arrow">
              All case studies
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {proof.map((c) => (
              <li key={c.slug}>
                <Link to={`/case-studies/${c.slug}`} className="group block h-full bg-white">
                  <CaseVisual kind={c.visual} className="aspect-[16/10]" label={false} />
                  <div className="p-6">
                    <p className="meta">{c.role}</p>
                    <p className="mt-2 text-lg font-medium leading-snug text-ink-900 group-hover:text-brand-700">{c.title}</p>
                    {c.metric && (
                      <p className="mt-3 text-sm text-ink-600">
                        <span className="font-display text-xl text-brand-700">{c.metric.value}</span> {c.metric.label.toLowerCase()}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form */}
      <section id="hire" className="section scroll-mt-16 border-t border-line" aria-labelledby="hire-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Hiring enquiry</p>
            <h2 id="hire-h" className="mt-4 font-display text-display-md">Tell us who you need</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Share the role and we will reply by email with questions or suitable profiles.
            </p>
            <p className="mt-8 text-[0.95rem] text-ink-600">
              Prefer email? Write to{' '}
              <a href={`mailto:${CONTACT.email}?subject=Dedicated%20developers`} className="text-brand-700 underline underline-offset-4">
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <HiringForm />
          </div>
        </div>
      </section>
    </>
  );
}
