import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ButtonLink from '../components/ui/ButtonLink';
import CtaBand from '../components/ui/CtaBand';
import { OFFICES } from '../lib/site';
import { CASE_STUDIES } from '../data/caseStudies';

const principles = [
  {
    title: 'Senior people on real work',
    body: 'Our engineers have led front-end performance work, owned modules and built applications from the ground up. We put people forward for roles they can genuinely do.',
  },
  {
    title: 'Your process, not ours',
    body: 'Augmented engineers adopt your tools, standards and rituals. We do not add a layer of account management between you and the people writing your code.',
  },
  {
    title: 'Continuity is planned, not hoped for',
    body: 'Engineers stay dedicated to one client. Knowledge is written down as the work happens, and notice periods are agreed before anyone starts.',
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
        description="PriFab IT Solutions is an IT services company providing dedicated developers, engineering teams and custom software to businesses in the UK, US, UAE, Europe and India."
        path="/about"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
      />
      <PageHero
        eyebrow="About PriFab"
        title="A dependable technology partner for companies building and scaling digital products."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
        lede={
          <p>
            PriFab IT Solutions provides experienced engineering talent and software development services. Founded in 2019 and based in India, we work with businesses that need capable engineers and a partner they can rely on for the long term.
          </p>
        }
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="What we do" title="Three things, done properly" />
          </div>
          <div className="space-y-10 lg:col-span-7">
            {[
              {
                h: 'Dedicated engineers and staff augmentation',
                p: 'Our main line of business. We provide React, React Native, Node.js, Python, PHP, DevOps and QA engineers who join client teams and work under their leadership, for months or years.',
              },
              {
                h: 'Custom software development',
                p: 'We design and build web, mobile and enterprise applications for clients who want a partner to deliver a defined scope, and we support them after launch.',
              },
              {
                h: 'Our own software products',
                p: 'We also build business software for field sales, HR, CRM, billing and education management.',
              },
            ].map((b) => (
              <div key={b.h} className="border-t border-line pt-6">
                <h3 className="text-xl font-medium">{b.h}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-600">{b.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper">
        <div className="shell">
          <SectionHeading eyebrow="How we work" title="Principles we hold ourselves to" />
          <div className="mt-12 grid gap-px bg-line md:grid-cols-2">
            {principles.map((p, i) => (
              <div key={p.title} className="bg-paper p-8 lg:p-10">
                <span className="font-display text-3xl text-brand-600">{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{p.title}</h3>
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
              Much of our experience comes from engineers we have placed inside client and partner teams. In those projects, our engineer was one contributor in a wider team, and sometimes another company held the client relationship.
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

      <CtaBand location="about" />
    </>
  );
}
