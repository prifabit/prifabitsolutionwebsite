import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import HeroCarousel, { type HeroSlide } from '../components/home/HeroCarousel';
import { ServicesOverview, SolutionsOverview, CaseStudiesOverview } from '../components/home/HomeSections';
import { PRODUCTS, demoLabel } from '../data/products';
import { CASE_STUDIES } from '../data/caseStudies';
import { TECH_GROUPS } from '../data/technologies';
import { CONTACT, CTAS } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage structure (see .claude/skills/ui-ux-professional):
 * 1 Hero and capability carousel · 2 Company introduction · 3 Core services ·
 * 4 Solutions · 5 Products · 6 Technology · 7 Industries · 8 Delivery
 * approach · 9 Why PriFab · 10 Case studies · 11 Insights (only when
 * published) · 12 Contact paths.
 *
 * Art direction: each section has a layout suited to its content (grouped
 * service index, problem-led list, product feature band, technology table,
 * process timeline, editorial case study), so consecutive sections never
 * repeat the same composition. Everything is typographic: there are no drawn
 * interfaces or illustrations, because PriFab has no approved screenshots yet.
 * Navy is used for one band only (products); figures come from
 * src/data/caseStudies.ts only.
 */

const slides: HeroSlide[] = [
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

const leadProducts = PRODUCTS.filter((p) => p.lead);
const otherProducts = PRODUCTS.filter((p) => !p.lead);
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

const contactPaths = [
  { title: 'Build or modernise software', body: 'A new application, a platform, or changes to a system you already run.', label: CTAS.softwareProject.label, to: CTAS.softwareProject.href },
  { title: 'See a PriFab product', body: 'A walkthrough of VanSales for field sales, or ask about the Merchandising Solution and our other products.', label: CTAS.vansalesDemo.label, to: CTAS.vansalesDemo.href },
  { title: 'Add developers to your team', body: 'Individual developers, a dedicated team or a defined project, working with your process.', label: 'Hire a developer', to: '/hire-developers' },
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
          <SectionHeading title={<span id="insights-h">Latest from our team</span>} />
          <ButtonLink to="/blog" variant="arrow" className="shrink-0">
            All articles
          </ButtonLink>
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id} className="border-t border-ink-900 pt-5">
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

      {/* 1. Hero: one static H1, then the capability carousel below it */}
      <section className="border-b border-line bg-paper" aria-labelledby="home-h1">
        <div className="shell pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 id="home-h1" className="font-display text-display-xl text-balance text-ink-900 lg:col-span-6">
              Custom software and digital solutions for growing businesses
            </h1>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-lg leading-relaxed text-ink-600">
                We design, build and support custom software, enterprise applications and digital products that solve real operational problems, and we develop our own business software.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink to={CTAS.softwareProject.href} track="home-hero" arrow className="w-full justify-center sm:w-auto">
                  {CTAS.softwareProject.label}
                </ButtonLink>
                <ButtonLink to="/products" variant="secondary" track="home-hero" className="w-full justify-center sm:w-auto">
                  See our products
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="mt-10 sm:mt-14">
            <HeroCarousel label="What PriFab does" slides={slides} />
          </div>
        </div>
      </section>

      {/* 2. Company introduction: text-led */}
      <section className="section" aria-labelledby="intro-h">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="intro-h" className="font-display text-display-md text-balance lg:col-span-5">
            An IT services and software company
          </h2>
          <div className="max-w-prose space-y-5 text-lg leading-relaxed text-ink-600 lg:col-span-7">
            <p>
              PriFab IT Solutions designs, develops and supports software for businesses: custom applications, enterprise systems, web and mobile apps, and AI and data work. We also build and maintain our own products for field sales, retail execution, HR, billing and education.
            </p>
            <p>For clients with their own product teams, we also provide engineering support: individual engineers, a defined workstream or a long-term team.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2 text-base">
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

      {/* 3. Core services: grouped index on a white surface */}
      <ServicesOverview />

      {/* 4. Solutions: problem first */}
      <SolutionsOverview />

      {/* 5. Products: the one navy band on the page */}
      <section className="section bg-ink-900 text-white" aria-labelledby="products-h">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="light"
              title={<span id="products-h">Software we build and run ourselves</span>}
              intro="Ready-made products that we configure for each organisation, and extend when needed."
            />
            <ButtonLink to="/products" variant="ghost-light" track="home-products">
              View all products
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-12 border-t border-line-dark pt-10 md:grid-cols-2 md:gap-0">
            {leadProducts.map((p, i) => (
              <article key={p.id} className={`flex flex-col ${i === 0 ? 'md:pr-10 lg:pr-14' : 'md:border-l md:border-line-dark md:pl-10 lg:pl-14'}`}>
                <p className="text-sm text-brand-300">{p.tagline}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-ink-300">{p.description}</p>
                <dl className="mt-6 space-y-4 text-[0.95rem]">
                  <div>
                    <dt className="text-sm text-ink-400">Built for</dt>
                    <dd className="mt-0.5 text-white">{p.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-ink-400">Main capabilities</dt>
                    <dd className="mt-0.5 text-white">{p.features.slice(0, 4).join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-ink-400">What it changes</dt>
                    <dd className="mt-0.5 text-white">{p.value[0]}</dd>
                  </div>
                </dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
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
          <p className="mt-12 border-t border-line-dark pt-6 text-ink-300">
            Also available:{' '}
            {otherProducts.map((p, i) => (
              <span key={p.id}>
                <Link to={`/products#${p.id}`} className="text-white underline decoration-ink-500 underline-offset-4 hover:decoration-white">
                  {p.name}
                </Link>
                {i < otherProducts.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 6. Technology: a reference table */}
      <section className="section" aria-labelledby="tech-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              title={<span id="tech-h">Technologies grouped by what they are used for</span>}
              intro={
                <>
                  Items marked with a <span aria-hidden="true" className="inline-block h-2 w-2 -translate-y-px rounded-full bg-brand-600 align-middle" /> dot appear in the work described in our case studies.
                </>
              }
            />
            <ButtonLink to="/technologies" variant="arrow" className="shrink-0">
              Technology details
            </ButtonLink>
          </div>
          <div className="mt-10 border-t border-ink-900/20">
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
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading title={<span id="industries-h">Sectors we work in</span>} />
            <div className="mt-6">
              <ButtonLink to="/industries" variant="arrow">
                Explore industries
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:border-t-0">
            {INDUSTRIES.map(([id, name]) => (
              <li key={id} className="border-b border-line">
                <Link to={`/industries#${id}`} className="group flex min-h-[3.5rem] items-center justify-between gap-3 py-3 text-ink-800 hover:text-brand-700">
                  {name}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-400 group-hover:text-brand-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Delivery approach: a horizontal process in two rows (4 + 3) */}
      <section id="approach" className="section scroll-mt-20" aria-labelledby="approach-h">
        <div className="shell">
          <SectionHeading
            title={<span id="approach-h">From requirements to long-term support</span>}
            intro="The same seven stages apply whether we build a new application or take over one you already run."
          />
          <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-12">
            {approach.map((step, i) => (
              <li key={step.title} className="relative border-t border-ink-900/20 pr-6 pt-6 lg:pr-8">
                <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-brand-600 bg-canvas" />
                <p className="text-sm font-semibold text-brand-700">Stage {i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{step.body}</p>
              </li>
            ))}
            <li className="border-t border-ink-900/20 pt-6 sm:pr-6">
              <p className="text-lg font-semibold leading-snug text-ink-900">Every engagement starts with a conversation about your requirements.</p>
              <div className="mt-4">
                <ButtonLink to={CTAS.consultation.href} variant="arrow" track="home-approach">
                  {CTAS.consultation.label}
                </ButtonLink>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* 9. Why PriFab: a short definition list */}
      <section className="section border-t border-line bg-paper" aria-labelledby="why-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading title={<span id="why-h">What working with us looks like</span>} />
          </div>
          <dl className="border-b border-line lg:col-span-8">
            {reasons.map((r) => (
              <div key={r.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
                <dt className="text-lg font-semibold leading-snug text-ink-900">{r.title}</dt>
                <dd className="leading-relaxed text-ink-600">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 10. Case studies: editorial feature and an index */}
      <CaseStudiesOverview />

      {/* 11. Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 12. Contact paths: a light closing section above the dark footer */}
      <section className="section border-t border-line bg-paper" aria-labelledby="contact-h">
        <div className="shell">
          <SectionHeading title={<span id="contact-h">How can we help?</span>} intro="Choose the route that matches what you need. Each one goes to the same team, with the right context." />
          <ul className="mt-10 border-b border-line">
            {contactPaths.map((p) => (
              <li
                key={p.title}
                className="grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_auto]"
              >
                <h3 className="text-xl font-semibold text-ink-900 md:col-start-1">{p.title}</h3>
                <p className="leading-relaxed text-ink-600 md:col-start-1 lg:col-start-2 lg:row-start-1">{p.body}</p>
                <div className="pt-1 md:col-start-2 md:row-span-2 md:row-start-1 md:pt-0 lg:col-start-3 lg:row-span-1">
                  <ButtonLink to={p.to} variant="secondary" track="home-contact">
                    {p.label}
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-600">
            Prefer email?{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-ink-900 underline decoration-brand-500 underline-offset-4 hover:text-brand-700">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
