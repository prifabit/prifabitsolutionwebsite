import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import StepList from '../components/ui/StepList';
import { faqJsonLd } from '../lib/faq';
import FaqList from '../components/ui/FaqList';
import HomeFeatures from '../components/home/HomeFeatures';
import CaseStudyCard from '../components/pillars/CaseStudyCard';
import { CASE_FILTERS, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { PRODUCTS, demoLabel } from '../data/products';
import { PILLARS } from '../data/pillars';
import { TECH_GROUPS } from '../data/technologies';
import { CONTACT, CTAS, PRIMARY_CTA } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage (four-pillar repositioning, December 2026 owner brief). Evolves
 * the simplified PR 7 homepage: every section keeps to one idea and short
 * text, with detail on the inner pages.
 * 1 Hero · 2 At a glance · 3 Four service pillars · 4-7 One band per pillar ·
 * 8 Industries · 9 Case studies · 10 Products · 11 Why PriFab ·
 * 12 Technologies · 13 How an engagement works · FAQ · (Insights, only when
 * published) · 14 Contact paths. 15 is the site footer.
 * Figures come from src/data only; counts are computed, never typed.
 */

const leadProducts = PRODUCTS.filter((p) => p.lead);
const otherProducts = PRODUCTS.filter((p) => !p.lead);

const work = ['enterprise-analytics-performance', 'real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']
  .map((s) => getCaseStudy(s))
  .filter((c): c is CaseStudy => Boolean(c));
const sectors = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;
const roles = [...new Set(CASE_STUDIES.map((c) => c.role.split(' / ')[0]))];

// Hero proof: documented roles, straight from the case study data.
const heroProof = ['enterprise-analytics-performance', 'real-estate-property-platform', 'ai-shopping-platform']
  .map((s) => getCaseStudy(s))
  .filter((c): c is CaseStudy => Boolean(c));

const INDUSTRIES = [
  ...CASE_FILTERS.filter((f) => f.key !== 'all' && f.key !== 'ai-data').map((f) => f.label),
  'Distribution and field sales',
  'Education',
];

// Technologies used in the published case studies only (register C11).
const documentedTech = TECH_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.documented) })).filter((g) => g.items.length > 0);
const documentedCount = documentedTech.reduce((n, g) => n + g.items.length, 0);

const reasons = [
  { title: 'An engineering company, not an agency', body: 'We build software, run engineering engagements and maintain our own products, so we understand delivery from the inside.' },
  { title: 'Precise about our experience', body: `Our ${CASE_STUDIES.length} case studies across ${sectors} sectors state each engineer's role and what they were responsible for, and how the work reached us.` },
  { title: 'Flexible engagement', body: 'A defined project, an AI build, developers in your team or a data workstream, with changes agreed as your needs change.' },
  { title: 'Clear, written engagements', body: 'Scope, roles, responsibilities and notice terms are agreed in writing before work starts.' },
];

const ENGAGEMENT = [
  { title: 'Conversation', body: 'We learn your goal, users, systems and constraints, and which service or mix of services fits.' },
  { title: 'Proposal or profiles', body: 'A written proposal for a project, or relevant developer profiles for a staffing requirement.' },
  { title: 'Agreed in writing', body: 'Scope, roles, milestones, notice periods and commercial terms, before work starts.' },
  { title: 'Delivery and reviews', body: 'Working software shown at regular intervals, or developers in your team, with regular reviews.' },
];

// Answers use only facts published elsewhere on the site.
const FAQS = [
  {
    q: 'What does PriFab IT Solutions do?',
    a: 'PriFab is a technology and engineering partner with four services: AI engineering, staff augmentation, software engineering and data services. We also develop our own business software, such as VanSales.',
  },
  {
    q: 'Can I hire developers or a dedicated team?',
    a: 'Yes. You can add individual developers to your team, set up a dedicated development team or hand us a defined workstream. Developers come from PriFab’s own engineers and approved partners, and availability is confirmed for each requirement.',
  },
  {
    q: 'What kind of AI work do you do?',
    a: 'Practical AI inside business software: RAG chatbots and knowledge assistants, AI agents with controlled permissions, workflow automation and document intelligence. Each solution is designed and built with the client.',
  },
  {
    q: 'Which products does PriFab offer?',
    a: `Our lead products are ${leadProducts.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. We also offer ${otherProducts.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
  },
  {
    q: 'Where is PriFab based?',
    a: 'PriFab is based in India, with offices in Indore and Nanded, and works with clients in India and internationally.',
  },
];

const PATHS = [
  { title: 'Build an AI solution', body: 'An assistant, agent or automation connected to your systems.', cta: CTAS.aiProject },
  { title: 'Add developers to your team', body: 'Individual developers, a dedicated team or a defined workstream.', cta: CTAS.hire },
  { title: 'Build or modernise software', body: 'A new application, a platform, or changes to a system you already run.', cta: CTAS.softwareProject },
  { title: 'Prepare data for AI', body: 'Image, video, text, audio or document annotation to your guidelines.', cta: CTAS.dataProject },
];

function HomeInsights() {
  const [posts, setPosts] = useState<PublicPost[]>([]);
  useEffect(() => {
    let live = true;
    fetchPublishedPosts().then((r) => {
      if (live && r.ok) setPosts(r.data.slice(0, 3));
    });
    return () => {
      live = false;
    };
  }, []);
  // Nothing is shown until approved articles are published.
  if (posts.length === 0) return null;
  return (
    <section className="section border-t border-line" aria-labelledby="insights-h">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Insights" title={<span id="insights-h">Latest from our team</span>} />
          <ButtonLink to="/blog" variant="arrow">
            All articles
          </ButtonLink>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id} className="border-t-2 border-ink-900 pt-5">
              <p className="meta">{p.category}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug">
                <Link to={`/blog/${p.slug}`} className="hover:text-brand-700">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="PriFab IT Solutions | AI Engineering, Staff Augmentation and Software Development"
        description="India-based technology and engineering partner: AI engineering, IT staff augmentation and dedicated teams, custom software engineering and data annotation."
        path="/"
        jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PriFab IT Solutions', url: 'https://prifabit.com/' }, faqJsonLd(FAQS)]}
      />

      {/* 1. Hero */}
      <section className="border-b border-line bg-paper" aria-labelledby="home-h1">
        <div className="shell grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">PriFab: your technology and engineering partner</p>
            <h1 id="home-h1" className="mt-4 font-display text-[clamp(2.25rem,1.8vw+1.6rem,3.375rem)] font-semibold leading-[1.06] tracking-[-0.022em] text-balance text-ink-900">
              Build smarter. Scale faster. Engineer what’s next.
            </h1>
            <p className="lede mt-5 max-w-[36rem]">PriFab helps businesses scale engineering teams, build intelligent AI solutions and develop reliable software through flexible technology partnerships.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={PRIMARY_CTA.href} track="home-hero" arrow className="w-full justify-center sm:w-auto">
                {PRIMARY_CTA.label}
              </ButtonLink>
              <ButtonLink to="/services" variant="secondary" track="home-hero" className="w-full justify-center sm:w-auto">
                Explore our services
              </ButtonLink>
            </div>
            <p className="mt-6 text-[0.95rem] text-ink-600">
              Need developers now?{' '}
              <Link to={CTAS.hire.href} className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-800">
                Hire developers <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </p>
          </div>
          <aside className="lg:col-span-5" aria-label="Documented engineering roles">
            <div className="rounded border border-line bg-white p-6 shadow-panel sm:p-7">
              <p className="font-semibold text-ink-900">Recent roles held by PriFab engineers</p>
              <ul className="mt-4 divide-y divide-line">
                {heroProof.map((c) => (
                  <li key={c.slug} className="py-3.5">
                    <Link to={`/case-studies/${c.slug}`} className="group block">
                      <span className="block font-medium text-ink-900 group-hover:text-brand-700">{c.role}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-ink-600">
                        {c.shortTitle}, {c.industry.toLowerCase()}
                        {c.metric ? `. ${c.results[0].replace(/\.$/, '')}` : ''}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink-500">Individual engineer contributions inside client or partner teams. Client identities withheld.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. At a glance (facts only; counts computed from the data files) */}
      <section className="border-b border-line" aria-labelledby="trust-h">
        <div className="shell py-10">
          <h2 id="trust-h" className="text-sm font-semibold text-ink-900">
            PriFab at a glance
          </h2>
          <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: 'Based in India', v: 'Working with clients in India and internationally' },
              { k: `${CASE_STUDIES.length} case studies`, v: `Documented engineering work across ${sectors} sectors` },
              { k: `${roles.length} kinds of role`, v: 'From front-end lead to backend and mobile engineering' },
              { k: `${PRODUCTS.length} PriFab products`, v: 'Business software we build and maintain ourselves' },
            ].map((f) => (
              <div key={f.k} className="border-l-2 border-brand-500 pl-4">
                <dt className="text-lg font-semibold text-ink-900">{f.k}</dt>
                <dd className="mt-1 text-[0.95rem] leading-relaxed text-ink-600">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Four service pillars, in the owner's order */}
      <section className="section" aria-labelledby="services-h">
        <div className="shell">
          <SectionHeading eyebrow="Services" title={<span id="services-h">Four ways we help technology teams</span>} />
          <ul className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <li key={p.id} className="bg-white">
                <Link to={p.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper">
                  <h3 className="text-xl font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{p.name}</h3>
                  <p className="mt-2 font-medium leading-snug text-ink-800">{p.value}</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{p.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm text-ink-700">
                    {p.capabilities.slice(0, 3).map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-700">
                    Explore {p.name}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4-7. One band per pillar */}
      <HomeFeatures />

      {/* 8. Industries */}
      <section className="section border-t border-line" aria-labelledby="industries-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Industries" title={<span id="industries-h">Sectors our engineers and products have served</span>} />
            <div className="mt-6">
              <ButtonLink to="/industries" variant="arrow" track="home-industries">
                Industries we work with
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {INDUSTRIES.map((n) => (
              <li key={n} className="border-t border-line py-3.5 text-ink-800">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Case studies */}
      <section className="section border-t border-line bg-paper" aria-labelledby="work-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Case studies" title={<span id="work-h">Selected work by PriFab engineers</span>} intro="Each study states the engineer's role and how the work reached us." />
            <ButtonLink to="/case-studies" variant="arrow" track="home-work">
              All case studies
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {work.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Products */}
      <section className="section bg-ink-900 text-white" aria-labelledby="products-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading tone="light" eyebrow="PriFab products" title={<span id="products-h">Software we build and run ourselves</span>} intro="Our own products, separate from client work." />
            <ButtonLink to="/products" variant="ghost-light" track="home-products">
              View all products
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded bg-line-dark lg:grid-cols-3">
            {leadProducts.map((p) => (
              <article key={p.id} className="flex flex-col bg-ink-900 p-7">
                <p className="text-sm text-brand-300">{p.tagline}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{p.value[0]}.</p>
                <p className="mt-3 text-sm text-ink-400">For {p.audience.charAt(0).toLowerCase() + p.audience.slice(1)}.</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                  <ButtonLink to={`/contact?service=${p.enquiry}`} variant="brand" track={`home-product-${p.id}`} className="whitespace-normal text-left">
                    {demoLabel(p)}
                  </ButtonLink>
                  <Link to={`/products#${p.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-white">
                    Details <span className="sr-only">for {p.name}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-ink-300">
            Also: {otherProducts.map((p) => p.name).join(', ')}.{' '}
            <Link to="/products#more-products" className="font-semibold text-brand-300 hover:text-white">
              See all products
            </Link>
          </p>
        </div>
      </section>

      {/* 11. Why PriFab */}
      <section className="section" aria-labelledby="why-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Why PriFab" title={<span id="why-h">What working with us looks like</span>} />
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-ink-900/15 pt-5">
                <h3 className="text-lg font-semibold text-ink-900">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Technologies (owner-approved wording, register C11) */}
      <section className="section border-t border-line bg-paper" aria-labelledby="tech-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Technology expertise"
              title={<span id="tech-h">Technologies across our documented projects</span>}
              intro="A selection of technologies used across the projects featured in our case studies. Explore our Technology page for the broader range of tools and platforms we work with."
            />
            <p className="mt-4 text-sm text-ink-500">{documentedCount} technologies in {documentedTech.length} groups.</p>
            <div className="mt-6">
              <ButtonLink to="/technologies" variant="arrow" track="home-tech">
                Technology expertise
              </ButtonLink>
            </div>
          </div>
          <dl className="lg:col-span-8">
            {documentedTech.map((g) => (
              <div key={g.key} className="grid gap-2 border-t border-ink-900/15 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink-900">{g.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((i) => (
                      <li key={i.name} className="chip bg-white">
                        {i.name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 13. How an engagement works */}
      <section className="section" aria-labelledby="process-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Engagement and delivery" title={<span id="process-h">How an engagement works</span>} />
            <ButtonLink to="/about#approach" variant="arrow" track="home-process">
              Our delivery stages
            </ButtonLink>
          </div>
          <div className="mt-10">
            <StepList steps={ENGAGEMENT} />
          </div>
        </div>
      </section>

      {/* FAQ (answers mirrored in FAQPage JSON-LD) */}
      <section className="section border-t border-line" aria-labelledby="faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="faq-h">Frequently asked questions</span>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={FAQS} />
          </div>
        </div>
      </section>

      {/* Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 14. Contact paths */}
      <section className="bg-ink-900 text-white" aria-labelledby="contact-h">
        <div className="shell section">
          <SectionHeading tone="light" eyebrow="Next step" title={<span id="contact-h">How can we help?</span>} intro="Choose the route that matches what you need. Each one reaches the same team, with the right context." />
          <div className="mt-12 grid gap-px overflow-hidden rounded bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
            {PATHS.map((p) => (
              <div key={p.title} className="flex flex-col bg-ink-900 p-7">
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{p.body}</p>
                <div className="mt-auto pt-6">
                  <ButtonLink to={p.cta.href} variant="ghost-light" track="home-contact">
                    {p.cta.label}
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-ink-300">
            Interested in a product?{' '}
            <Link to={CTAS.vansalesDemo.href} className="text-white underline decoration-line-dark underline-offset-4 hover:decoration-white">
              {CTAS.vansalesDemo.label}
            </Link>
            . Prefer email?{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-white underline decoration-line-dark underline-offset-4 hover:decoration-white">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
