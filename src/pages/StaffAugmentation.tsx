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
    title: 'Hire in weeks, not months',
    body: 'Recruiting senior engineers locally can take a quarter or more. We shortlist from people we already know, so you can interview quickly.',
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
  { title: 'Onboarding', body: 'Contracts signed, access granted, codebase walkthrough. Engineers pick up first tickets in their first week.' },
  { title: 'Ongoing collaboration', body: 'Engineers attend your ceremonies and report to your leads. We check in monthly on fit and performance.' },
  { title: 'Adjust as needed', body: 'Scale the team up or down, swap skills as the roadmap changes, or convert to a dedicated team.' },
];

const collaboration = [
  { label: 'Working hours', value: 'Agreed overlap with your core hours (UK, Europe, Gulf or US)' },
  { label: 'Tools', value: 'Your repositories, ticketing, chat and documentation' },
  { label: 'Ceremonies', value: 'Stand-ups, planning, reviews and retrospectives as part of your team' },
  { label: 'Reporting', value: 'Day-to-day to your leads, with a monthly review from PriFab' },
  { label: 'Screening', value: 'Technical screening by PriFab before profiles reach you, then your own interviews' },
  { label: 'Continuity', value: 'Documented handovers and notice periods agreed upfront' },
];

const models = [
  { name: 'Dedicated developer', fit: 'You have a team and a lead. You need one or more extra engineers with specific skills.', control: 'You direct the work day to day.' },
  { name: 'Dedicated team', fit: 'You need a stable group of engineers, QA and possibly a delivery lead working on one product.', control: 'Shared: your product owner sets priorities, a delivery lead runs the team.' },
  { name: 'Project-based', fit: 'You have a defined scope and want an agreed outcome, timeline and budget.', control: 'PriFab plans and delivers against milestones.' },
];

export default function StaffAugmentation() {
  const proof = getCaseStudiesBySlugs(['enterprise-analytics-performance', 'real-estate-property-platform', 'vehicle-insurance-platform']);

  return (
    <>
      <Seo
        title="Hire Dedicated Developers | IT Staff Augmentation Company"
        description="Hire dedicated React, Node.js, React Native, full stack, Python, PHP, DevOps and QA engineers who work as part of your team. Flexible staff augmentation for UK, US, UAE and European companies."
        path="/staff-augmentation"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Staff augmentation', href: '/staff-augmentation' },
        ]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'IT staff augmentation',
            name: 'Dedicated developers and IT staff augmentation',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: 'https://prifabit.com' },
            areaServed: ['GB', 'US', 'AE', 'EU', 'IN'],
            url: 'https://prifabit.com/staff-augmentation',
          },
        ]}
      />

      <PageHero
        eyebrow="Staff augmentation"
        title="Dedicated developers who work as part of your team."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Staff augmentation', href: '/staff-augmentation' },
        ]}
        lede={
          <p>
            Add experienced React, Node.js, React Native, Python, DevOps and QA engineers to your product team. You interview them, they work in your tools, and you can scale up or down as your roadmap changes.
          </p>
        }
        aside={
          <div className="bg-ink-900 p-7 text-white">
            <p className="eyebrow-light">At a glance</p>
            <dl className="mt-5 divide-y divide-line-dark">
              {[
                ['Engagement', 'Full-time, dedicated to one client'],
                ['Selection', 'You interview and approve every engineer'],
                ['Management', 'Day-to-day direction from your leads'],
                ['Flexibility', 'Scale up or down with agreed notice'],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400">{k}</dt>
                  <dd className="text-[0.95rem] text-ink-300">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <ButtonLink to="#hire" track="staff-hero" arrow>
          Hire Dedicated Developers
        </ButtonLink>
        <ButtonLink to="/case-studies" variant="secondary">
          See our engineers' work
        </ButtonLink>
      </PageHero>

      {/* Roles */}
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Roles" title="Engineers you can add to your team" intro="Mid-level and senior engineers. Tell us the skills and seniority you need and we will share relevant profiles." />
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
      <section className="section border-t border-line bg-paper">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The case for it"
              title="Why businesses choose dedicated engineering resources"
              intro="Staff augmentation is not the right answer for every situation. It works best when you have product direction and technical leadership, and need more experienced hands."
            />
          </div>
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r) => (
              <div key={r.title} className="bg-paper p-7">
                <h3 className="text-lg font-medium text-ink-900">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="section">
        <div className="shell">
          <SectionHeading eyebrow="Engagement models" title="Dedicated or project-based: choosing the right model" />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Comparison of engagement models</caption>
              <thead>
                <tr className="border-b-2 border-ink-900">
                  <th scope="col" className="py-4 pr-6 font-mono text-xs font-medium uppercase tracking-wider text-ink-500">Model</th>
                  <th scope="col" className="py-4 pr-6 font-mono text-xs font-medium uppercase tracking-wider text-ink-500">Good fit when</th>
                  <th scope="col" className="py-4 font-mono text-xs font-medium uppercase tracking-wider text-ink-500">Who directs the work</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name} className="border-b border-line align-top">
                    <th scope="row" className="py-6 pr-6 text-lg font-medium text-ink-900">{m.name}</th>
                    <td className="py-6 pr-6 leading-relaxed text-ink-600">{m.fit}</td>
                    <td className="py-6 leading-relaxed text-ink-600">{m.control}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                <span className="font-mono text-xs text-brand-300">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium text-white">{p.title}</h3>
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
              Share the role and we will reply within one business day with questions or suitable profiles.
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
