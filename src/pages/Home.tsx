import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import CaseVisual from '../components/CaseVisual';
import HeroCarousel, { type HeroSlide } from '../components/home/HeroCarousel';
import { EnterpriseVisual, ProductVisual, SoftwareVisual, TeamVisual } from '../components/home/HeroVisuals';
import { ATTRIBUTION_LABELS, ATTRIBUTION_NOTE, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { getService, type Service } from '../data/services';
import { SOLUTIONS } from '../data/solutions';
import { PRODUCTS } from '../data/products';
import { TECH_GROUPS } from '../data/technologies';
import { CONTACT } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage structure (see .claude/skills/ui-ux-professional):
 * 1 Hero carousel · 2 Company introduction · 3 Core services · 4 Solutions ·
 * 5 Products · 6 Technology · 7 Industries · 8 Delivery approach ·
 * 9 Why PriFab · 10 Case studies · 11 Insights (only when published) ·
 * 12 Contact paths. Figures are derived from src/data/caseStudies.ts only.
 */

const slides: HeroSlide[] = [
  {
    id: 'software',
    label: 'Software and digital',
    eyebrow: 'Software development and digital solutions',
    title: 'Custom software, enterprise apps and digital products.',
    body: 'PriFab designs, builds and supports web, mobile and enterprise software, and develops its own business products for sales, retail, HR and education.',
    primary: { label: 'Discuss your project', to: '/contact' },
    secondary: { label: 'Explore our services', to: '/services' },
    visual: <SoftwareVisual />,
  },
  {
    id: 'enterprise',
    label: 'Enterprise software',
    eyebrow: 'Enterprise and custom software',
    title: 'Applications shaped around how your teams actually work.',
    body: 'Workflow systems, dashboards, portals and integrations, built new or modernised from what you already run.',
    primary: { label: 'Plan an enterprise application', to: '/contact?service=enterprise-application-development' },
    secondary: { label: 'See enterprise solutions', to: '/solutions#enterprise-workflow' },
    visual: <EnterpriseVisual />,
  },
  {
    id: 'product',
    label: 'Product engineering',
    eyebrow: 'Product engineering',
    title: 'From product idea to a platform people use every day.',
    body: 'Discovery, UX, engineering and release, then steady improvement after launch. We apply the same approach to our own products, such as VanSales.',
    primary: { label: 'Talk about your product', to: '/contact?service=ui-ux-product-engineering' },
    secondary: { label: 'See PriFab products', to: '/products' },
    visual: <ProductVisual />,
  },
  {
    id: 'engineering',
    label: 'Flexible engineering',
    eyebrow: 'Flexible engineering and outsourcing',
    title: 'Extra engineering capacity when your roadmap needs it.',
    body: 'Experienced engineers who join your team, or a PriFab team that takes on a defined workstream, alongside the rest of our services.',
    primary: { label: 'Compare engagement models', to: '/staff-augmentation#models' },
    secondary: { label: 'Request engineers', to: '/contact?service=staff-augmentation' },
    visual: <TeamVisual />,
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
  { title: 'Discover', body: 'Understand the business goal, users, existing systems and constraints.' },
  { title: 'Plan', body: 'Agree scope, team, milestones and commercial terms in writing.' },
  { title: 'Design', body: 'Shape workflows, interfaces and architecture before heavy build work.' },
  { title: 'Build', body: 'Deliver in short iterations with working software reviewed regularly.' },
  { title: 'Test', body: 'Functional, regression and performance testing alongside development.' },
  { title: 'Launch', body: 'Release with deployment, data migration and handover planned in advance.' },
  { title: 'Support', body: 'Maintain, monitor and improve the application after it goes live.' },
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

      {/* 1. Hero carousel */}
      <HeroCarousel heading="PriFab IT Solutions: software development, digital solutions and IT services" slides={slides} />

      {/* 2. Company introduction */}
      <section className="section" aria-labelledby="intro-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="About PriFab" title={<span id="intro-h">An IT services and software company</span>} />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-600 lg:col-span-7">
            <p>
              PriFab IT Solutions designs, develops and supports software for businesses: custom applications, enterprise systems, web and mobile apps, and AI and data work. We also build and maintain our own products for field sales, retail execution, HR, billing and education.
            </p>
            <p>When a client already has a capable product team, we can add engineers to it or take on a defined workstream. That is one part of what we do, not the whole of it.</p>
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
                <h3 className="text-lg font-semibold leading-snug">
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
          <div className="mt-12 grid gap-px overflow-hidden rounded bg-line-dark md:grid-cols-2">
            {leadProducts.map((p) => (
              <article key={p.id} className="flex flex-col bg-ink-900 p-7 sm:p-9">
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
                    {`Request a ${p.name} demo`}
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

      {/* 6. Technology */}
      <section className="section" aria-labelledby="tech-h">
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

      {/* 7. Industries */}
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

      {/* 8. Delivery approach */}
      <section className="section" aria-labelledby="approach-h">
        <div className="shell">
          <SectionHeading eyebrow="How we deliver" title={<span id="approach-h">A delivery approach you can follow</span>} />
          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-7">
            {approach.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink-900 pt-5">
                <p className="text-sm font-semibold text-brand-700">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Why PriFab */}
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

      {/* 10. Case studies */}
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

      {/* 11. Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 12. Contact paths */}
      <section className="bg-ink-900 text-white" aria-labelledby="contact-h">
        <div className="shell section">
          <SectionHeading tone="light" eyebrow="Next step" title={<span id="contact-h">How can we help?</span>} intro="Choose the route that matches what you need. Each one goes to the same team, with the right context." />
          <div className="mt-12 grid gap-px overflow-hidden rounded bg-line-dark md:grid-cols-3">
            {[
              { title: 'Build or modernise software', body: 'A new application, a platform, or changes to a system you already run.', label: 'Start a software project', to: '/contact?service=custom-software-development' },
              { title: 'See a PriFab product', body: 'A walkthrough of VanSales, the Merchandising Solution or another product.', label: 'Book a product demo', to: '/contact?service=product-vansales' },
              { title: 'Add engineers to your team', body: 'Developers, QA or a small team working inside your process.', label: 'Discuss engineering support', to: '/contact?service=staff-augmentation' },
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
