import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { getService, type Service } from '../data/services';
import { SOLUTIONS } from '../data/solutions';
import SolutionIcon from '../components/solutions/SolutionIcon';
import { PRODUCTS, demoLabel } from '../data/products';
import { TECH_GROUPS } from '../data/technologies';
import { CONTACT, CTAS } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage structure (see .claude/skills/ui-ux-professional):
 * 1 Hero · 2 Company introduction · 3 Core services · 4 Solutions ·
 * 5 Products · 6 Technology · 7 Industries · 8 Delivery approach ·
 * 9 Why PriFab · 10 Case studies · 11 Insights (only when published) ·
 * 12 Contact paths. Figures are derived from src/data/caseStudies.ts only.
 */

// The four things PriFab does, shown together beside the H1. This replaced a
// rotating carousel with drawn interfaces (owner decision, PR 5): without the
// drawings, rotation only hid three of the four areas.
interface HeroArea {
  id: string;
  label: string;
  title: string;
  body: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
}

const heroAreas: HeroArea[] = [
  {
    id: 'software',
    label: 'Software and digital',
    title: 'Web and mobile applications, designed and built end to end',
    body: 'Interfaces, backend services and integrations delivered by one team, from the first prototype to release and support.',
    primary: { label: 'Plan a web or mobile app', to: '/contact?service=web-application-development' },
    secondary: { label: 'Development services', to: '/services' },
  },
  {
    id: 'enterprise',
    label: 'Enterprise software',
    title: 'Workflow systems and dashboards for complex operations',
    body: 'Role-based applications, approvals, reporting and integrations, built new or modernised from the systems you already run.',
    primary: { label: 'Plan an enterprise application', to: '/contact?service=enterprise-application-development' },
    secondary: { label: 'Enterprise solutions', to: '/solutions#enterprise-workflow' },
  },
  {
    id: 'product',
    label: 'Product engineering',
    title: 'From product idea to launch, then steady improvement',
    body: 'Discovery, UX, engineering and release for new digital products. We build and run our own software too, including VanSales.',
    primary: { label: 'Talk about your product', to: '/contact?service=ui-ux-product-engineering' },
    secondary: { label: 'See PriFab products', to: '/products' },
  },
  {
    id: 'engineering',
    label: 'Flexible engineering',
    title: 'Extra engineering capacity, on terms that fit the work',
    body: 'Individual engineers in your team, a defined project or workstream, or a long-term dedicated team.',
    primary: { label: 'Hire a developer', to: '/hire-developers' },
    secondary: { label: 'Compare engagement models', to: '/staff-augmentation#models' },
  },
];

const HOME_SERVICES = [
  'custom-software-development',
  'enterprise-application-development',
  'web-application-development',
  'mobile-app-development',
  'ui-ux-product-engineering',
  'ai-and-machine-learning',
  'cloud-devops-modernisation',
  'application-maintenance-support',
  'staff-augmentation',
]
  .map((slug) => getService(slug))
  .filter((s): s is Service => Boolean(s));

const HOME_SOLUTIONS = SOLUTIONS.filter((s) => s.id !== 'education');
const leadProducts = PRODUCTS.filter((p) => p.lead);
// Homepage shows only technologies evidenced in the case studies (register C11):
// every group, filtered to items marked `documented`; groups left empty are dropped.
const HOME_TECH = TECH_GROUPS
  .map((g) => ({ ...g, items: g.items.filter((t) => t.documented) }))
  .filter((g) => g.items.length > 0);
const otherProducts = PRODUCTS.filter((p) => !p.lead);

const pick = (slugs: string[]) => slugs.map((s) => getCaseStudy(s)).filter((c): c is CaseStudy => Boolean(c));
const lead = getCaseStudy('enterprise-analytics-performance')!;
const supporting = pick(['real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']);
const sectors = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;

const INDUSTRIES = [
  ['distribution', 'Distribution and field sales'],
  ['ecommerce', 'E-commerce and retail'],
  ['financial-services', 'Financial services and insurance'],
  ['real-estate', 'Real estate and PropTech'],
  ['automotive', 'Automotive'],
  ['healthcare', 'Healthcare'],
  ['education', 'Education'],
  ['food-hospitality', 'Food, hospitality and delivery'],
  ['media', 'Media and entertainment'],
];

const approach = [
  { title: 'Requirement discovery', body: 'We learn the business goal, the users, the systems involved and the constraints.' },
  { title: 'Solution planning', body: 'Scope, priorities, team, milestones and commercial terms, agreed in writing.' },
  { title: 'UI/UX and architecture', body: 'Workflows, interface designs and technical architecture, reviewed before the main build.' },
  { title: 'Development', body: 'Iterative delivery, with working software demonstrated at regular intervals.' },
  { title: 'Quality assurance', body: 'Functional, regression and performance testing alongside development.' },
  { title: 'Deployment', body: 'Release, environment set-up, data migration and handover, planned in advance.' },
  { title: 'Maintenance and continuous improvement', body: 'Monitoring, fixes, updates and improvements after go-live.' },
];

const reasons = [
  { title: 'Services and products under one roof', body: 'We build software for clients and maintain our own products, so we understand both delivery and long-term ownership.' },
  { title: 'Experience inside larger teams', body: `Our case studies document work across ${sectors} sectors, with the engineer's role, technology and results set out for each.` },
  { title: 'Clear, written engagements', body: 'Scope, roles, responsibilities and notice terms are agreed in writing before work starts.' },
  { title: 'A model that fits the work', body: 'A fixed-scope project, ongoing development and support, or engineers who join your team. Engagements can change as needs change.' },
];

function AttributionTag({ study }: { study: CaseStudy }) {
  return <p className="text-xs leading-relaxed text-ink-500">{ATTRIBUTION_LABELS[study.attribution]}</p>;
}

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
        title="PriFab IT Solutions | Software Development, Enterprise Applications and IT Services"
        description="PriFab builds custom software, enterprise and mobile applications and digital products, develops business software such as VanSales, and offers engineering support."
        path="/"
        jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PriFab IT Solutions', url: 'https://prifabit.com/' }]}
      />

      {/* 1. Hero: one static, prominent H1 beside the four service areas */}
      <section className="border-b border-line bg-paper" aria-labelledby="home-h1">
        <div className="shell grid grid-cols-1 gap-6 pb-8 pt-6 sm:gap-10 sm:pb-12 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16 lg:pt-14">
          <div className="lg:col-span-5">
            <h1 id="home-h1" className="font-display text-[clamp(2.25rem,1.5vw+1.5rem,2.875rem)] font-semibold leading-[1.08] tracking-[-0.022em] text-balance text-ink-900">
              Custom software and digital solutions for growing businesses
            </h1>
            <p className="lede mt-4 max-w-[36rem] sm:mt-5">
              We design, build and support custom software, enterprise applications and digital products that solve real operational problems, and we develop our own business software.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <ButtonLink to={CTAS.softwareProject.href} track="home-hero" arrow className="w-full justify-center sm:w-auto">
                {CTAS.softwareProject.label}
              </ButtonLink>
              <ButtonLink to="/products" variant="secondary" track="home-hero" className="w-full justify-center sm:w-auto">
                See our products
              </ButtonLink>
            </div>
          </div>
          <ul aria-label="What PriFab does" className="border-b border-ink-900/15 lg:col-span-7">
            {heroAreas.map((a) => (
              <li key={a.id} className="grid gap-x-8 gap-y-1 border-t border-ink-900/15 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-y-2 sm:py-5">
                <p className="text-sm font-semibold text-brand-700 sm:pt-1">{a.label}</p>
                <div>
                  <h2 className="text-lg font-semibold leading-snug text-ink-900 sm:text-xl">{a.title}</h2>
                  <p className="mt-2 hidden text-base leading-relaxed text-ink-600 sm:block">{a.body}</p>
                  <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm sm:mt-3 sm:gap-x-6 sm:gap-y-2 sm:text-base">
                    <ButtonLink to={a.primary.to} variant="arrow" track="home-hero-areas">
                      {a.primary.label}
                    </ButtonLink>
                    <Link to={a.secondary.to} className="font-medium text-ink-600 underline decoration-line sm:text-[0.95rem] underline-offset-4 hover:text-brand-700 hover:decoration-brand-700">
                      {a.secondary.label}
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Company introduction */}
      <section className="section" aria-labelledby="intro-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="About PriFab" title={<span id="intro-h">An IT services and software company</span>} />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-600 lg:col-span-7">
            <p>
              PriFab IT Solutions designs, develops and supports software for businesses: custom applications, enterprise systems, web and mobile apps, and AI and data work. We also build and maintain our own business software, including solutions for field sales, retail execution, asset management, HR, billing and education.
            </p>
            <p>For clients with their own product teams, we also provide engineering support: individual engineers, a defined workstream or a long-term team.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
              <ButtonLink to="/about" variant="arrow">
                About the company
              </ButtonLink>
              <ButtonLink to="/case-studies" variant="arrow">
                Read our case studies
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core services */}
      <section className="section border-t border-line bg-paper" aria-labelledby="services-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Services"
              title={<span id="services-h">What we build and support</span>}
              intro="From a first version to long-term maintenance, for new products and for systems you already run."
            />
            <ButtonLink to="/services" variant="arrow">
              All services
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((service) => (
              <li key={service.slug} className="bg-white">
                <Link to={service.href} className="group flex h-full items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper sm:flex-col sm:items-stretch sm:justify-start sm:p-6">
                  <h3 className="text-base font-semibold leading-snug text-ink-900 group-hover:text-brand-700 sm:text-lg">{service.name}</h3>
                  <p className="mt-3 hidden text-[0.95rem] leading-relaxed text-ink-600 sm:block">{service.summary}</p>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-700 sm:mt-auto sm:pt-5">
                    <span className="hidden sm:inline">View service</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Solutions */}
      <section className="section" aria-labelledby="solutions-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Solutions"
              title={<span id="solutions-h">Business problems we solve</span>}
              intro="Start from the problem. We combine services and, where they fit, our own products."
            />
            <ButtonLink to="/solutions" variant="arrow">
              All solutions
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-x-10 gap-y-8 border-t border-ink-900/15 pt-8 md:grid-cols-2 lg:grid-cols-3">
            {HOME_SOLUTIONS.map((s) => (
              <li key={s.id}>
                <SolutionIcon id={s.id} />
                <h3 className="mt-4 text-lg font-semibold leading-snug">
                  <Link to={`/solutions#${s.id}`} className="hover:text-brand-700">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{s.problem}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Products */}
      <section className="section bg-ink-900 text-white" aria-labelledby="products-h">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="PriFab products"
              title={<span id="products-h">Software we build and run ourselves</span>}
              intro="Ready-made products that we configure for each organisation, and extend when needed."
            />
            <ButtonLink to="/products" variant="ghost-light" track="home-products">
              View all products
            </ButtonLink>
          </div>
          {/* One column per lead product, so an odd count never leaves an empty filled cell. */}
          <div className={`mt-12 grid gap-px overflow-hidden rounded bg-line-dark ${leadProducts.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
            {leadProducts.map((p) => (
              <article key={p.id} className="flex flex-col bg-ink-900 p-7 sm:p-8">
                <p className="text-sm text-brand-300">{p.tagline}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{p.description}</p>
                <dl className="mt-6 space-y-4 border-t border-line-dark pt-5 text-sm">
                  <div>
                    <dt className="text-ink-400">Built for</dt>
                    <dd className="mt-0.5 text-white">{p.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-400">Main capabilities</dt>
                    <dd className="mt-0.5 text-white">{p.features.slice(0, 4).join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-400">What it changes</dt>
                    <dd className="mt-0.5 text-white">{p.value[0]}</dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-7">
                  <ButtonLink to={`/contact?service=${p.enquiry}`} variant="brand" track={`home-product-${p.id}`} className="whitespace-normal text-left">
                    {demoLabel(p)}
                  </ButtonLink>
                  <Link to={`/products#${p.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-white">
                    Product details <span className="sr-only">for {p.name}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-ink-300">
            Also available:{' '}
            {otherProducts.map((p, i) => (
              <span key={p.id}>
                <Link to={`/products#${p.id}`} className="text-white underline decoration-line-dark underline-offset-4 hover:decoration-white">
                  {p.name}
                </Link>
                {i < otherProducts.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 6. Case studies */}
      <section className="section" aria-labelledby="work-h">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Case studies"
              title={<span id="work-h">Selected work by PriFab engineers</span>}
              intro="Each project describes what our engineers were responsible for, often inside a larger client or partner team."
            />
            <ButtonLink to="/case-studies" variant="secondary" track="home-work">
              View all case studies
            </ButtonLink>
          </div>

          {/* Text only: no drawn interfaces stand in for client systems on the homepage. */}
          <article className="mt-12 grid gap-8 border-t-2 border-ink-900 pt-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="meta">
                {lead.industry} · {lead.solutionType}
              </p>
              <h3 className="mt-3 font-display text-display-sm text-ink-900">
                <Link to={`/case-studies/${lead.slug}`} className="hover:text-brand-700">
                  {lead.title}
                </Link>
              </h3>
              <div className="mt-5 space-y-4">
                <AttributionTag study={lead} />
                <ButtonLink to={`/case-studies/${lead.slug}`} variant="arrow">
                  Read the case study
                </ButtonLink>
              </div>
            </div>
            <dl className="divide-y divide-line border-y border-line text-[0.95rem] lg:col-span-7">
              {[
                ['Context', lead.client],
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
          </article>

          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {supporting.map((c) => (
              <li key={c.slug} className="flex flex-col border-t border-ink-900/15 pt-5">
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
                <div className="mt-auto pt-4">
                  <AttributionTag study={c} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-500">{ATTRIBUTION_NOTE}</p>
        </div>
      </section>

      {/* 7. Delivery approach: 4 + 3 grid with a closing call to action */}
      <section id="approach" className="section scroll-mt-20" aria-labelledby="approach-h">
        <div className="shell">
          <SectionHeading
            eyebrow="How we deliver"
            title={<span id="approach-h">From requirements to long-term support</span>}
            intro="The same seven stages apply whether we build a new application or take over one you already run."
          />
          {/* Exactly seven numbered stages; the consultation CTA sits outside the list. */}
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.title} className="border-t border-ink-900/15 pt-5">
                <p className="text-sm font-semibold text-brand-700">Stage {i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-semibold leading-snug text-ink-900">Start with a conversation about your requirements.</p>
            <ButtonLink to={CTAS.consultation.href} variant="secondary" track="home-approach" className="justify-center">
              {CTAS.consultation.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 8. Why PriFab */}
      <section className="section border-t border-line bg-paper" aria-labelledby="why-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Why PriFab" title={<span id="why-h">What working with us looks like</span>} />
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-ink-900/15 pt-5">
                <dt className="text-lg font-semibold text-ink-900">{r.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-600">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 9. Industries */}
      <section className="section border-t border-line bg-paper" aria-labelledby="industries-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Industries" title={<span id="industries-h">Sectors we work in</span>} />
            <div className="mt-7">
              <ButtonLink to="/industries" variant="arrow">
                Explore industries
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {INDUSTRIES.map(([id, name]) => (
              <li key={id} className="border-b border-line">
                <Link to={`/industries#${id}`} className="group flex items-center justify-between gap-3 py-4 text-ink-800 hover:text-brand-700">
                  {name}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-400 group-hover:text-brand-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Technology */}
      <section className="section" aria-labelledby="tech-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technology"
              title={<span id="tech-h">Technologies across our documented projects</span>}
              intro="A selection of technologies used across the projects featured in our case studies. Explore our Technology page for the broader range of tools and platforms we work with."
            />
            <ButtonLink to="/technologies" variant="arrow">
              Technology details
            </ButtonLink>
          </div>
          <div className="mt-10 hidden border-t border-ink-900/15 sm:block">
            {HOME_TECH.map((g) => (
              <div key={g.key} className="grid gap-3 border-b border-line py-5 md:grid-cols-12 md:gap-8">
                <h3 className="font-semibold text-ink-900 md:col-span-3">{g.title}</h3>
                <p className="text-ink-700 md:col-span-9">{g.items.map((t) => t.name).join(', ')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 12. Contact paths */}
      <section className="bg-ink-900 text-white" aria-labelledby="contact-h">
        <div className="shell section">
          <SectionHeading tone="light" eyebrow="Next step" title={<span id="contact-h">How can we help?</span>} intro="Choose the route that matches what you need. Each one goes to the same team, with the right context." />
          <div className="mt-12 grid gap-px overflow-hidden rounded bg-line-dark md:grid-cols-3">
            {[
              { title: 'Build or modernise software', body: 'A new application, a platform, or changes to a system you already run.', label: CTAS.softwareProject.label, to: CTAS.softwareProject.href },
              { title: 'See a PriFab product', body: 'A walkthrough of VanSales for field sales, or ask about the Merchandising Solution and our other products.', label: CTAS.vansalesDemo.label, to: CTAS.vansalesDemo.href },
              { title: 'Add developers to your team', body: 'Individual developers, a dedicated team or a defined project, working with your process.', label: 'Hire a developer', to: '/hire-developers' },
            ].map((p) => (
              <div key={p.title} className="flex flex-col bg-ink-900 p-7">
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{p.body}</p>
                <div className="mt-auto pt-6">
                  <ButtonLink to={p.to} variant="ghost-light" track="home-contact">
                    {p.label}
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-ink-300">
            Prefer email?{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-white underline decoration-line-dark underline-offset-4 hover:decoration-white">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
