import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { OFFICES } from '../lib/site';
import { CASE_STUDIES } from '../data/caseStudies';

const approach = [
  { title: 'Requirement discovery', body: 'We learn the business goal, the users, the systems involved and the constraints.' },
  { title: 'Solution planning', body: 'Scope, priorities, team, milestones and commercial terms, agreed in writing.' },
  { title: 'UI/UX and architecture', body: 'Workflows, interface designs and technical architecture, reviewed before the main build.' },
  { title: 'Development', body: 'Iterative delivery, with working software demonstrated at regular intervals.' },
  { title: 'Quality assurance', body: 'Functional, regression and performance testing alongside development.' },
  { title: 'Deployment', body: 'Release, environment set-up, data migration and handover, planned in advance.' },
  { title: 'Maintenance and continuous improvement', body: 'Monitoring, fixes, updates and improvements after go-live.' },
];

const principles = [
  {
    title: 'Experienced people on real work',
    body: 'Our engineers have led front-end performance work, owned modules and built applications from the ground up. We staff projects and roles with people who can genuinely do them.',
  },
  {
    title: 'Direct access to the people doing the work',
    body: 'Whether we run the project or join your team, you talk to the engineers and leads building your software, not a layer of account management.',
  },
  {
    title: 'Continuity is planned, not hoped for',
    body: 'Knowledge is written down as the work happens, so a product does not depend on one person, and notice periods are agreed before anyone starts.',
  },
  {
    title: 'Plain commercial terms',
    body: 'Rates, notice periods and responsibilities are agreed in writing before work starts. You should be able to explain the arrangement to your finance team in two sentences.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About PriFab IT Solutions"
        description="PriFab IT Solutions is an IT services and software company: custom and enterprise software, our own business products, and flexible engineering support."
        path="/about"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
      />
      <PageHero
        eyebrow="About PriFab"
        title="An IT services and software company that builds, supports and owns software"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
        lede={
          <p>
            PriFab IT Solutions designs, develops and supports business software, and builds its own products. Founded in 2019 and based in India, we work with organisations that want a long-term technology partner.
          </p>
        }
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our work" title="Three areas, one company" />
          </div>
          <div className="space-y-10 lg:col-span-7">
            {[
              {
                h: 'Software development and IT services',
                p: 'We design, build and modernise custom, enterprise, web and mobile applications, add AI and data capabilities, and support them after launch.',
              },
              {
                h: 'PriFab products',
                p: 'We build and maintain our own business software: VanSales, the Merchandising Solution, HRMS, CRM, billing and admission and fees management.',
              },
              {
                h: 'Flexible engineering support',
                p: 'For clients with their own product teams, we add React, React Native, Node.js, Python, PHP, DevOps and QA engineers, or take on a defined workstream.',
              },
            ].map((b) => (
              <div key={b.h} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold">{b.h}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-600">{b.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper">
        <div className="shell">
          <SectionHeading eyebrow="How we work" title="Working principles" />
          <div className="mt-12 grid gap-px bg-line md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="bg-paper p-8 lg:p-10">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our track record" title="Being precise about our work" />
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-ink-700">
              Much of the experience in our case studies comes from engineers working inside client and partner teams. In those projects, our engineer was one contributor in a wider team, and sometimes another company held the client relationship.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">
              Our {CASE_STUDIES.length} published case studies say exactly that. Each one names the engineer's role and what they were responsible for, and withholds client names unless publication has been approved. We would rather undersell than mislead.
            </p>
            <div className="mt-8">
              <ButtonLink to="/case-studies" variant="arrow">
                Read the case studies
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="where-h">
        <div className="shell">
          <h2 id="where-h" className="font-display text-display-md">
            Where we are
          </h2>
          <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((o) => (
              <li key={o.label} className="bg-paper p-6">
                <p className="meta">{o.label}</p>
                <p className="mt-2 text-lg font-medium">{o.city}</p>
                <address className="mt-2 text-[0.95rem] not-italic leading-relaxed text-ink-600">{o.address}</address>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we deliver (moved from the homepage, December 2026). Seven stages only. */}
      <section id="approach" className="section scroll-mt-20" aria-labelledby="approach-h">
        <div className="shell">
          <SectionHeading
            eyebrow="How we deliver"
            title={<span id="approach-h">From requirements to long-term support</span>}
            intro="The same seven stages apply whether we build a new application or take over one you already run."
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.title} className="border-t border-ink-900/15 pt-5">
                <p className="text-sm font-semibold text-brand-700">Stage {i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand location="about" />
    </>
  );
}
