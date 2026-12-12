import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import ProductScreenshot from '../components/products/ProductScreenshot';
import { ATTRIBUTION_LABELS, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { PRODUCTS, demoLabel } from '../data/products';
import { CONTACT, CTAS } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage structure (simplified, December 2026, owner request): one idea per
 * section, short text, details on their own pages.
 * 1 Hero · 2 What we do · 3 Products · 4 Why PriFab · 5 Selected work ·
 * 6 FAQ · (Insights, only when published) · 7 Contact paths.
 * Solutions, technologies, industries and the delivery stages live on their
 * own pages and in the menu. Figures come from src/data/caseStudies.ts only.
 */

const WHAT_WE_DO = [
  {
    id: 'software',
    title: 'Custom software',
    body: 'Web and mobile applications designed and built end to end, from the first prototype to release and support.',
    link: { label: 'Development services', to: '/services' },
  },
  {
    id: 'enterprise',
    title: 'Enterprise applications',
    body: 'Workflow systems, approvals, dashboards and integrations, built new or modernised from the systems you already run.',
    link: { label: 'Enterprise software', to: '/services/enterprise-application-development' },
  },
  {
    id: 'products',
    title: 'Ready-made business software',
    body: 'Our own products for field sales, retail execution and asset tracking, configured for your organisation.',
    link: { label: 'See our products', to: '/products' },
  },
  {
    id: 'engineering',
    title: 'Engineering support',
    body: 'Individual developers in your team, a defined project or a long-term dedicated team.',
    link: { label: 'Hire a developer', to: '/hire-developers' },
  },
];

const leadProducts = PRODUCTS.filter((p) => p.lead);
const otherProducts = PRODUCTS.filter((p) => !p.lead);
const heroScreen = PRODUCTS.find((p) => p.id === 'vansales')?.showcase?.hero;

const work = ['enterprise-analytics-performance', 'real-estate-property-platform', 'vehicle-insurance-platform']
  .map((s) => getCaseStudy(s))
  .filter((c): c is CaseStudy => Boolean(c));
const sectors = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;

const reasons = [
  { title: 'Services and products under one roof', body: 'We build software for clients and maintain our own products, so we understand both delivery and long-term ownership.' },
  { title: 'Experience inside larger teams', body: `Our case studies document work across ${sectors} sectors, with the engineer's role, technology and results set out for each.` },
  { title: 'Clear, written engagements', body: 'Scope, roles, responsibilities and notice terms are agreed in writing before work starts.' },
  { title: 'A model that fits the work', body: 'A fixed-scope project, ongoing development and support, or engineers who join your team.' },
];

// Answers use only facts already published elsewhere on the site.
const FAQS = [
  {
    q: 'What does PriFab IT Solutions do?',
    a: 'We design, build and support custom software, enterprise applications, and web and mobile apps. We also develop our own business software, such as VanSales, and provide engineering support for teams that need extra developers.',
  },
  {
    q: 'Which products does PriFab offer?',
    a: `Our lead products are ${leadProducts.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. We also offer ${otherProducts.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Each one is configured for the organisation using it.`,
  },
  {
    q: 'Can I hire a developer or a dedicated team?',
    a: 'Yes. You can add individual developers to your team, set up a dedicated development team, or hand us a defined project. We confirm availability after a first discovery call.',
  },
  {
    q: 'How does a project start?',
    a: 'With a conversation about your goals, users and the systems involved. Scope, priorities, milestones and commercial terms are then agreed in writing before work starts.',
  },
  {
    q: 'Where is PriFab based?',
    a: 'Our office is in Indore, India, and we work with clients in India and internationally.',
  },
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
        title="PriFab IT Solutions | Software Development, Enterprise Applications and IT Services"
        description="PriFab builds custom software, enterprise and mobile applications and digital products, develops business software such as VanSales, and offers engineering support."
        path="/"
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'WebSite', name: 'PriFab IT Solutions', url: 'https://prifabit.com/' },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />

      {/* 1. Hero: one message, two actions, one real product screen */}
      <section className="border-b border-line bg-paper" aria-labelledby="home-h1">
        <div className="shell grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-6">
            <h1 id="home-h1" className="font-display text-[clamp(2.25rem,1.8vw+1.6rem,3.25rem)] font-semibold leading-[1.06] tracking-[-0.022em] text-balance text-ink-900">
              Custom software and digital solutions for growing businesses
            </h1>
            <p className="lede mt-5 max-w-[34rem]">
              We design, build and support software that solves real operational problems, and we make our own business products.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={CTAS.softwareProject.href} track="home-hero" arrow className="w-full justify-center sm:w-auto">
                {CTAS.softwareProject.label}
              </ButtonLink>
              <ButtonLink to="/products" variant="secondary" track="home-hero" className="w-full justify-center sm:w-auto">
                See our products
              </ButtonLink>
            </div>
          </div>
          {heroScreen && (
            <figure className="lg:col-span-6">
              <ProductScreenshot screen={heroScreen} sizes="(min-width: 1024px) 40vw, 100vw" eager className="shadow-panel" />
              <figcaption className="mt-3 text-sm text-ink-500">{heroScreen.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* 2. What we do */}
      <section className="section" aria-labelledby="services-h">
        <div className="shell">
          <SectionHeading eyebrow="What we do" title={<span id="services-h">Four ways we help</span>} />
          <ul className="mt-10 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((a) => (
              <li key={a.id} className="bg-white">
                <Link to={a.link.to} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper">
                  <h3 className="text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{a.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{a.body}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-700">
                    {a.link.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Products */}
      <section className="section bg-ink-900 text-white" aria-labelledby="products-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading tone="light" eyebrow="PriFab products" title={<span id="products-h">Software we build and run ourselves</span>} />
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
        </div>
      </section>

      {/* 4. Why PriFab */}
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

      {/* 5. Selected work */}
      <section className="section border-t border-line bg-paper" aria-labelledby="work-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Case studies" title={<span id="work-h">Selected work by PriFab engineers</span>} />
            <ButtonLink to="/case-studies" variant="arrow" track="home-work">
              All case studies
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {work.map((c) => (
              <li key={c.slug}>
                <Link to={`/case-studies/${c.slug}`} className="group flex h-full flex-col rounded border border-line bg-white p-6 transition-colors hover:border-ink-900/30">
                  <p className="meta">{c.industry}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{c.title}</h3>
                  <p className="mt-3 text-sm text-ink-700">
                    <span className="font-medium text-ink-900">Role:</span> {c.role}
                  </p>
                  {c.metric ? <p className="mt-2 text-sm text-ink-600">{c.results[0]}</p> : null}
                  <p className="mt-auto pt-5 text-xs leading-relaxed text-ink-500">{ATTRIBUTION_LABELS[c.attribution]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section" aria-labelledby="faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="faq-h">Frequently asked questions</span>} />
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-normal leading-none text-ink-500 group-open:rotate-45 motion-safe:transition-transform">+</span>
                </summary>
                <p className="pb-5 pr-8 leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 7. Contact paths */}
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
