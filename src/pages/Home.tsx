import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  Blocks,
  Bot,
  BrainCircuit,
  Check,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  FileSearch,
  FileText,
  Film,
  Handshake,
  Image as ImageIcon,
  Layers,
  LifeBuoy,
  MessagesSquare,
  MonitorSmartphone,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Text as TextIcon,
  Workflow,
  Wrench,
} from 'lucide-react';
import Seo from '../components/Seo';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import FaqList from '../components/ui/FaqList';
import { faqJsonLd } from '../lib/faq';
import HeroCarousel from '../components/visual/HeroCarousel';
import ServiceCard from '../components/visual/ServiceCard';
import ServiceFeature from '../components/visual/ServiceFeature';
import IndustryCard from '../components/visual/IndustryCard';
import CaseStudyCarousel from '../components/visual/CaseStudyCarousel';
import ProductTabs from '../components/visual/ProductTabs';
import ProcessTimeline, { type TimelineStep } from '../components/visual/ProcessTimeline';
import TestimonialCarousel from '../components/visual/TestimonialCarousel';
import CtaSection from '../components/visual/CtaSection';
import Picture from '../components/visual/Picture';
import ProductScreenshot from '../components/products/ProductScreenshot';
import useReveal from '../hooks/useReveal';
import { ATTRIBUTION_LABELS, CASE_STUDIES, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { PRODUCTS } from '../data/products';
import { PILLARS } from '../data/pillars';
import { TECH_GROUPS } from '../data/technologies';
import { PHOTOS } from '../data/images';
import { HERO_SLIDES } from '../data/heroSlides';
import { INDUSTRY_TILES } from '../data/industries';
import { TESTIMONIALS } from '../data/testimonials';
import { CONTACT, CTAS, PRIMARY_CTA } from '../lib/site';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';

/*
 * Homepage, visual redesign (December 2026 owner brief). Sections:
 * 1 Hero carousel · 2 Company introduction · 3 Four service pillars ·
 * 4 AI Engineering · 5 Staff Augmentation · 6 Software Engineering ·
 * 7 Data Services · 8 Industries · 9 Case study carousel · 10 Products ·
 * 11 Why PriFab · 12 Technologies · 13 Delivery process ·
 * 14 Testimonials (only once approved ones exist) · 15 FAQ · (Insights,
 * only when published) · 16 Final CTA. 17 is the site footer.
 * Every figure is computed from src/data; nothing is typed in. Photos are
 * real Unsplash photographs (src/data/images.ts); product screens are real.
 */

const leadProducts = PRODUCTS.filter((p) => p.lead);
const otherProducts = PRODUCTS.filter((p) => !p.lead);
const assetPlatform = PRODUCTS.find((p) => p.id === 'asset-platform');

const work = ['enterprise-analytics-performance', 'real-estate-property-platform', 'ai-shopping-platform', 'vehicle-insurance-platform']
  .map((s) => getCaseStudy(s))
  .filter((c): c is CaseStudy => Boolean(c));
const sectors = new Set(CASE_STUDIES.flatMap((c) => c.filters.filter((f) => f !== 'ai-data'))).size;
const roles = [...new Set(CASE_STUDIES.map((c) => c.role.split(' / ')[0]))];

const analytics = getCaseStudy('enterprise-analytics-performance');
const screenProducts = PRODUCTS.filter((p) => p.showcase?.hero);
const EVIDENCE_TYPES = [
  { label: 'Individual PriFab engineer in a client team', count: CASE_STUDIES.filter((c) => c.attribution === 'withheld').length },
  { label: 'Through a technology partner', count: CASE_STUDIES.filter((c) => c.attribution === 'partner').length },
  { label: 'Delivered directly by PriFab', count: CASE_STUDIES.filter((c) => c.attribution === 'direct').length },
].filter((e) => e.count > 0);

const FACTS = [
  { value: String(CASE_STUDIES.length), label: 'Documented case studies', sub: 'Each states the engineer’s role' },
  { value: String(sectors), label: 'Sectors in our case studies', sub: 'From automotive to healthcare' },
  { value: String(roles.length), label: 'Kinds of engineering role', sub: 'Front-end lead to backend developer' },
  { value: String(PRODUCTS.length), label: 'PriFab software products', sub: 'Built and maintained in-house' },
];

const CARD_PHOTOS = [PHOTOS.cardAi, PHOTOS.cardStaff, PHOTOS.cardSoftware, PHOTOS.cardData];

const AI_ITEMS = [
  { title: 'RAG knowledge assistants', body: 'Answers drawn from your own documents, with sources.' },
  { title: 'AI agents', body: 'Act in approved systems under controlled permissions.' },
  { title: 'LLM applications', body: 'Language models built into business software.' },
  { title: 'AI workflow automation', body: 'Fewer repetitive, manual steps.' },
  { title: 'Document intelligence', body: 'Structured data extracted from documents.' },
  { title: 'Enterprise AI integrations', body: 'AI inside ERP, CRM and business apps.' },
];

const STAFF_MODELS = [
  { title: 'Individual developers', body: 'One or more developers joining your team.' },
  { title: 'Dedicated teams', body: 'A team working on your product, led with you.' },
  { title: 'Flexible engagement', body: 'Scale up or down with agreed notice.' },
];

const STAFF_ITEMS = [
  { title: 'Requirement understanding', body: 'Skills, seniority, time zone and ways of working.' },
  { title: 'Technical screening', body: 'Assessment against your stack and role.' },
  { title: 'Communication assessment', body: 'Clear written and spoken communication.' },
  { title: 'Client interview coordination', body: 'You meet and choose the developers.' },
  { title: 'Flexible engagement', body: 'Individuals, a dedicated team or a workstream.' },
  { title: 'Ongoing coordination', body: 'We stay involved after onboarding.' },
];

const SOFTWARE_ITEMS = [
  { title: 'Web applications', body: 'Custom web software and customer portals.', icon: MonitorSmartphone },
  { title: 'Mobile applications', body: 'iOS and Android apps, native or cross-platform.', icon: Smartphone },
  { title: 'Enterprise platforms', body: 'Internal systems, dashboards and workflows.', icon: Layers },
  { title: 'SaaS and product engineering', body: 'Multi-tenant products, from first release onwards.', icon: Rocket },
  { title: 'API integration', body: 'APIs, ERP and CRM extensions and third-party services.', icon: Blocks },
  { title: 'Cloud and modernisation', body: 'Cloud development and legacy system upgrades.', icon: Cloud },
];

const DATA_ITEMS = [
  { title: 'Image annotation', body: 'Boxes, polygons, keypoints and classification.', icon: ImageIcon },
  { title: 'Video annotation', body: 'Frames, object tracking and events.', icon: Film },
  { title: 'Text annotation', body: 'Classification, entities, sentiment and intent.', icon: TextIcon },
  { title: 'Audio annotation', body: 'Transcription, speaker labelling and classification.', icon: AudioLines },
  { title: 'Document data services', body: 'OCR validation, classification and extraction.', icon: FileText },
  { title: 'Data quality review', body: 'Review and rework before each delivery.', icon: ClipboardCheck },
];

const REASONS = [
  { title: 'Engineering-focused delivery', body: 'We build software, run engineering engagements and maintain our own products.', icon: Code2 },
  { title: 'Flexible team extension', body: 'Add one developer, a dedicated team or a defined workstream.', icon: Handshake },
  { title: 'Practical AI and software', body: 'AI built into working business software, not demos.', icon: BrainCircuit },
  { title: 'Documented project experience', body: `${CASE_STUDIES.length} case studies, each stating the engineer’s role and how the work reached us.`, icon: FileSearch },
  { title: 'Transparent communication', body: 'Regular reviews, working software shown early, and clear points of contact.', icon: MessagesSquare },
  { title: 'Structured engagement', body: 'Scope, roles, responsibilities and notice terms agreed in writing.', icon: ShieldCheck },
];

// Homepage technology groups, in the order the owner asked for. Documented
// technologies only (register C11); keys map to src/data/technologies.ts.
const SE = { label: 'Software Engineering', href: '/services/software-engineering' };
const TECH_ORDER: { key: string; title: string; icon: typeof Code2; service: { label: string; href: string } }[] = [
  { key: 'frontend', title: 'Frontend Engineering', icon: MonitorSmartphone, service: SE },
  { key: 'backend', title: 'Backend Engineering', icon: Server, service: SE },
  { key: 'mobile', title: 'Mobile Engineering', icon: Smartphone, service: SE },
  { key: 'ai', title: 'AI and Data', icon: Sparkles, service: { label: 'AI Engineering', href: '/services/ai-engineering' } },
  { key: 'data', title: 'Databases', icon: Database, service: SE },
  { key: 'cloud', title: 'Cloud and DevOps', icon: Cloud, service: SE },
];
const techGroups = TECH_ORDER.map((t) => ({ ...t, items: (TECH_GROUPS.find((g) => g.key === t.key)?.items ?? []).filter((i) => i.documented) })).filter((g) => g.items.length > 0);

const PROCESS: TimelineStep[] = [
  { title: 'Requirement discussion', body: 'Your goal, users, systems and constraints, and which service fits.', icon: MessagesSquare },
  { title: 'Proposal or profiles', body: 'A written proposal, or screened developer profiles for a staffing need.', icon: FileText },
  { title: 'Agreed in writing', body: 'Scope, roles, milestones and commercial terms before work starts.', icon: BadgeCheck },
  { title: 'Build or onboard', body: 'Iterative delivery, or developers joining your team.', icon: Wrench },
  { title: 'Review and deliver', body: 'Working software shown at regular intervals, tested and released.', icon: Workflow },
  { title: 'Ongoing support', body: 'Maintenance, improvements and continued coordination.', icon: LifeBuoy },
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
  { title: 'Build an AI solution', cta: CTAS.aiProject },
  { title: 'Add developers', cta: CTAS.hire },
  { title: 'Build software', cta: CTAS.softwareProject },
  { title: 'Prepare data for AI', cta: CTAS.dataProject },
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
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.id} className="card-lift rounded-card border border-line bg-white p-6">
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

const first = HERO_SLIDES[0].photo;
const avifSet = first.widths.map((w) => `/images/${first.name}-${w}.avif ${w}w`).join(', ');

export default function Home() {
  useReveal();
  return (
    <>
      <Seo
        title="PriFab IT Solutions | AI Engineering, Staff Augmentation, Software Engineering & Data Services"
        description="PriFab helps businesses build intelligent AI solutions, extend engineering teams, develop custom software and prepare quality data for AI applications."
        path="/"
        jsonLd={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'PriFab IT Solutions', url: 'https://prifabit.com/' }, faqJsonLd(FAQS)]}
      />
      {/* Preload only the first hero photo (AVIF; every current browser supports it). */}
      <Helmet>
        <link rel="preload" as="image" type="image/avif" imageSrcSet={avifSet} imageSizes="100vw" fetchPriority="high" />
      </Helmet>

      {/* 1. Hero carousel */}
      <HeroCarousel />

      {/* 2. Company introduction (facts only; counts computed from the data files) */}
      <section className="relative overflow-hidden bg-white" aria-labelledby="trust-h">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-50 blur-3xl" />
        <div className="shell relative grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5" data-reveal="">
            <p className="eyebrow inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-leaf-500" />
              About PriFab
            </p>
            <h2 id="trust-h" className="mt-4 font-display text-display-lg text-balance">
              Your Technology &amp; Engineering Partner
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              PriFab IT Solutions is an India-based technology and engineering company. We build software and practical AI, extend client teams with screened developers and prepare data for machine learning, for clients in India and internationally.
            </p>
            <p className="mt-4 leading-relaxed text-ink-600">Engagements are flexible: a defined project, developers in your team or a data workstream, agreed in writing and adjusted as your needs change.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to="/about" variant="arrow" track="home-intro">
                About PriFab
              </ButtonLink>
              <ButtonLink to="/case-studies" variant="arrow" track="home-intro">
                Our case studies
              </ButtonLink>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-7">
            {FACTS.map((f, i) => (
              <div
                key={f.label}
                data-reveal=""
                data-reveal-delay={String(i * 80)}
                className={`relative overflow-hidden rounded-card border p-5 sm:p-7 ${i === 0 ? 'border-ink-900 bg-ink-900 text-white' : i === 3 ? 'border-brand-500 bg-brand-500 text-ink-900' : 'border-line bg-paper'}`}
              >
                <dd className={`text-[2.5rem] font-semibold leading-none tracking-tight tabular-nums sm:text-6xl ${i === 0 ? 'text-brand-300' : i === 3 ? 'text-ink-900' : 'text-ink-900'}`}>{f.value}</dd>
                <dt className={`mt-3 font-semibold leading-snug ${i === 0 ? 'text-white' : 'text-ink-900'}`}>{f.label}</dt>
                <dd className={`mt-1 text-sm leading-relaxed ${i === 0 ? 'text-ink-300' : i === 3 ? 'text-ink-800' : 'text-ink-600'}`}>{f.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Four service pillars, in the owner's order */}
      <section className="section relative bg-paper" aria-labelledby="services-h">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
        <div className="shell">
          <SectionHeading
            align="center"
            size="lg"
            eyebrow="Our services"
            title={<span id="services-h">Technology Capabilities That Move Your Business Forward</span>}
            intro="Four ways to work with PriFab. Use one on its own, or combine them as your needs change."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map((p, i) => (
              <li key={p.id} data-reveal="" data-reveal-delay={String(i * 90)}>
                <ServiceCard pillar={p} photo={CARD_PHOTOS[i]} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. AI Engineering */}
      <ServiceFeature
        id="feature-ai-h"
        eyebrow="AI Engineering"
        title="Practical AI, Connected to Your Systems and Your Rules"
        body="AI that does a specific job inside the software your teams already use: answering from your documents, removing repetitive steps or acting in approved systems with a person in control."
        items={AI_ITEMS}
        photo={PHOTOS.featureAi}
        imageSide="left"
        tone="white"
        primary={{ label: 'Explore AI Engineering', href: '/services/ai-engineering' }}
        secondary={CTAS.aiProject}
        track="home-feature-ai"
        note="These are the kinds of solution we design and build with each client, not packaged products. Our AI client experience comes from engineers contributing to AI commerce projects through a technology partner."
        badge={
          <div className="rounded-card border border-line bg-white p-4 shadow-panel">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink-900">
              <Bot aria-hidden="true" className="h-4 w-4 text-brand-600" /> Your data, your permissions
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-600">Assistants answer from approved sources; agents act only where you allow.</p>
          </div>
        }
      />

      {/* 5. Staff Augmentation (dark band for prominence) */}
      <ServiceFeature
        id="feature-staff-h"
        eyebrow="Staff Augmentation"
        title="Extend Your Team With Developers Screened for Your Requirements"
        body={
          <>
            Extend your technology capabilities with carefully screened developers and flexible engineering support aligned with your project requirements. Fulfilment is requirement-led: for each role we source from PriFab’s own engineers and approved partners, assess candidates and stay involved once they join your team.
          </>
        }
        extra={
          <ul className="mt-7 grid gap-3 sm:grid-cols-3" aria-label="Engagement models">
            {STAFF_MODELS.map((m) => (
              <li key={m.title} className="rounded-card border border-brand-500/40 bg-brand-500/10 p-4">
                <span className="block font-semibold text-white">{m.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-300">{m.body}</span>
              </li>
            ))}
          </ul>
        }
        items={STAFF_ITEMS}
        ordered
        photo={PHOTOS.featureStaff}
        imageSide="right"
        tone="ink"
        primary={{ label: 'Hire Developers', href: CTAS.hire.href }}
        secondary={{ label: 'Request Developer Profiles', href: '/hire-developers#enquiry' }}
        tertiary={{ label: 'How staff augmentation works', href: '/services/staff-augmentation' }}
        track="home-feature-staff"
        note="Availability is confirmed for each requirement; we do not keep a bench of idle developers."
        badge={
          <div className="rounded-card bg-brand-500 p-4 text-ink-900 shadow-panel">
            <p className="text-sm font-semibold">React, Node.js, Python, full-stack and React Native</p>
            <Link to="/hire-developers#roles" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2">
              Roles we cover <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      {/* 6. Software Engineering (different layout: real product screen + capability grid) */}
      <section className="section bg-white" aria-labelledby="feature-software-h">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Software Engineering" title={<span id="feature-software-h">Complete Software Systems, Designed, Built and Supported</span>} />
            </div>
            <p className="text-lg leading-relaxed text-ink-600 lg:col-span-5">From a first workshop to long-term maintenance: the applications, platforms and integrations your business runs on.</p>
          </div>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {assetPlatform?.showcase?.hero && (
              <figure className="relative lg:col-span-6" data-reveal="">
                <div className="relative overflow-hidden rounded-card bg-ink-900 p-5 sm:p-8">
                  <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
                  <div aria-hidden="true" className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-leaf-500/20 blur-3xl" />
                  <p className="relative text-sm font-semibold text-brand-300">Built by PriFab</p>
                  <p className="relative mt-1 text-xl font-semibold text-white">{assetPlatform.name}</p>
                  <div className="relative mt-6 overflow-hidden rounded-card border border-white/10 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)]">
                    <ProductScreenshot screen={assetPlatform.showcase.hero} sizes="(min-width: 1024px) 44vw, 88vw" className="rounded-none border-0" />
                  </div>
                  <figcaption className="relative mt-4 text-sm text-ink-300">{assetPlatform.showcase.hero.caption}</figcaption>
                </div>
              </figure>
            )}
            <div className="lg:col-span-6">
              <ul className="grid gap-4 sm:grid-cols-2">
                {SOFTWARE_ITEMS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title} className="card-lift group rounded-card border border-line bg-white p-5 hover:border-brand-200" data-reveal="" data-reveal-delay={String(i * 60)}>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-card bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-ink-900">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <h3 className="mt-4 font-semibold text-ink-900">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600">{s.body}</p>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ButtonLink to="/services/software-engineering" track="home-feature-software" arrow className="btn-lift">
                  Explore Software Engineering
                </ButtonLink>
                <ButtonLink to={CTAS.softwareProject.href} variant="arrow" track="home-feature-software">
                  {CTAS.softwareProject.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Data Services (image-led) */}
      <section className="relative bg-ink-900 text-white" aria-labelledby="feature-data-h">
        <figure className="relative">
          <Picture photo={PHOTOS.featureData} sizes="100vw" className="block" imgClassName="h-[22rem] w-full object-cover object-[60%_70%] sm:h-[28rem] lg:h-[34rem]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-ink-900/10 lg:bg-gradient-to-r lg:from-ink-900/95 lg:via-ink-900/50 lg:to-transparent" />
          <figcaption className="absolute right-4 top-4 rounded bg-ink-900/70 px-2.5 py-1 text-xs text-ink-300">Illustration: bounding-box labels drawn by PriFab on a stock photo.</figcaption>
          <div className="absolute inset-x-0 bottom-0 lg:inset-y-0">
            <div className="shell flex h-full items-end pb-8 lg:items-center lg:pb-0">
              <div className="max-w-xl" data-reveal="">
                <SectionHeading tone="light" eyebrow="Data Services" title={<span id="feature-data-h">Annotated, Quality-Checked Data for AI and Machine Learning</span>} />
              </div>
            </div>
          </div>
        </figure>
        <div className="shell relative pb-20 pt-8">
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-white/80 lg:mt-14">Annotation to your guidelines, starting with a pilot batch for your review, with quality review and rework before each delivery.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DATA_ITEMS.map((d, i) => {
              const Icon = d.icon;
              return (
                <li key={d.title} className="flex gap-4 rounded-card border border-white/10 bg-ink-800/90 p-5 backdrop-blur" data-reveal="" data-reveal-delay={String(i * 60)}>
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-card bg-brand-500/15 text-brand-300">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{d.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-300">{d.body}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink to="/services/data-services" variant="brand" track="home-feature-data" arrow className="btn-lift">
              Explore Data Services
            </ButtonLink>
            <ButtonLink to={CTAS.dataProject.href} variant="arrow" track="home-feature-data" className="text-white hover:text-brand-300">
              {CTAS.dataProject.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 8. Industries */}
      <section className="section bg-white" aria-labelledby="industries-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Industries" title={<span id="industries-h">Sectors our engineers and products have served</span>} intro="Every sector here is backed by a published case study or by one of PriFab’s own products." />
            <ButtonLink to="/industries" variant="arrow" track="home-industries" className="flex-none">
              Industries we work with
            </ButtonLink>
          </div>
          <ul className="scroller -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {INDUSTRY_TILES.map((t, i) => (
              <li key={t.id} className="w-[72%] flex-none snap-start sm:w-auto" data-reveal="" data-reveal-delay={String((i % 4) * 70)}>
                <IndustryCard tile={t} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8b. Credibility: documented evidence only (no testimonials or logos until approved) */}
      <section className="section bg-white" aria-labelledby="proof-h">
        <div className="shell">
          <SectionHeading
            size="lg"
            eyebrow="Evidence"
            title={<span id="proof-h">Engineering Experience You Can Build On</span>}
            intro="What we can show you, and how each piece of work reached us."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {analytics?.metric && (
              <Link
                to={`/case-studies/${analytics.slug}`}
                className="card-lift group relative isolate flex flex-col justify-between overflow-hidden rounded-card bg-ink-900 p-7 text-white lg:col-span-5 lg:row-span-2"
                data-reveal=""
              >
                <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
                <p className="text-sm font-semibold text-brand-300">Documented outcome · {analytics.industry}</p>
                <div className="mt-10">
                  <p className="text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">{analytics.metric.value}</p>
                  <p className="mt-3 text-xl font-semibold">{analytics.metric.label}</p>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-300">{analytics.results[0]} The PriFab engineer was {analytics.role} on an enterprise analytics platform for a {analytics.client.charAt(0).toLowerCase() + analytics.client.slice(1)}.</p>
                </div>
                <p className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <span className="text-ink-400">{ATTRIBUTION_LABELS[analytics.attribution]}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-brand-300 group-hover:text-white">
                    Read the case study <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </p>
              </Link>
            )}
            <div className="rounded-card border border-line bg-paper p-7 lg:col-span-7" data-reveal="" data-reveal-delay="80">
              <h3 className="text-lg font-semibold text-ink-900">Roles PriFab engineers have held</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {roles.map((r) => (
                  <li key={r} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink-800">
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">From {CASE_STUDIES.length} published case studies across {sectors} sectors.</p>
            </div>
            <div className="rounded-card border border-line bg-paper p-7 lg:col-span-4" data-reveal="" data-reveal-delay="120">
              <h3 className="text-lg font-semibold text-ink-900">How each project reached us</h3>
              <dl className="mt-4 space-y-3">
                {EVIDENCE_TYPES.map((e) => (
                  <div key={e.label} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                    <dt className="text-sm leading-snug text-ink-700">{e.label}</dt>
                    <dd className="text-2xl font-semibold tabular-nums text-ink-900">{e.count}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Link to="/products" className="card-lift group flex flex-col rounded-card border border-line bg-white p-7 lg:col-span-3" data-reveal="" data-reveal-delay="160">
              <h3 className="text-lg font-semibold text-ink-900">Real product screens</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{screenProducts.map((p) => p.name).join(' and ')}: screenshots from PriFab’s own software, with demo data.</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700">
                See our products <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Featured case studies carousel */}
      <section className="section overflow-hidden bg-paper" aria-labelledby="work-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              size="lg"
              eyebrow="Case studies"
              title={<span id="work-h">Selected Work by PriFab Engineers</span>}
              intro="Each study states the PriFab engineer’s role and how the work reached us. Client identities are withheld."
            />
            <ButtonLink to="/case-studies" variant="arrow" track="home-work" className="flex-none">
              {`All ${CASE_STUDIES.length} case studies`}
            </ButtonLink>
          </div>
          <div className="mt-8">
            <CaseStudyCarousel studies={work} />
          </div>
        </div>
      </section>

      {/* 10. Products */}
      <section className="section relative overflow-hidden bg-ink-900 text-white" aria-labelledby="products-h">
        <div aria-hidden="true" className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-500/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-leaf-500/10 blur-3xl" />
        <div className="shell relative">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading tone="light" size="lg" eyebrow="PriFab products" title={<span id="products-h">Software We Build and Run Ourselves</span>} intro="Our own business software, separate from client work." />
            <ButtonLink to="/products" variant="ghost-light" track="home-products" className="flex-none">
              View all products
            </ButtonLink>
          </div>
          <div className="mt-10">
            <ProductTabs products={leadProducts} />
          </div>
          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="text-sm font-semibold text-white">Also from PriFab</p>
            <p className="mt-1 text-sm text-ink-400">Business software we offer alongside our lead products. Ask us for details and a demo.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {otherProducts.map((p) => (
                <li key={p.id}>
                  <Link to="/products#more-products" className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-ink-300 transition-colors hover:border-white/50 hover:text-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Why PriFab */}
      <section className="section bg-white" aria-labelledby="why-h">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Why PriFab" title={<span id="why-h">What working with us looks like</span>} />
            <div className="relative mt-10" data-reveal="">
              <div className="img-zoom overflow-hidden rounded-card shadow-panel">
                <Picture photo={PHOTOS.why} sizes="(min-width: 1024px) 38vw, 92vw" className="block" imgClassName="aspect-[4/3] h-auto w-full object-cover" />
              </div>
              <div className="relative -mt-12 ml-4 mr-4 rounded-card bg-ink-900 p-5 text-white shadow-panel sm:absolute sm:-bottom-8 sm:-right-4 sm:m-0 sm:max-w-[16rem]">
                <p className="text-3xl font-semibold tabular-nums text-brand-300">{CASE_STUDIES.length}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-300">published case studies, each with the engineer’s role stated</p>
              </div>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <li key={r.title} className="card-lift group rounded-card border border-line bg-paper p-6 hover:bg-white" data-reveal="" data-reveal-delay={String((i % 2) * 80)}>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-brand-300 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-ink-900">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{r.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 12. Technologies (documented only, owner-approved wording, register C11) */}
      <section className="section bg-paper" aria-labelledby="tech-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technology expertise"
              title={<span id="tech-h">Technologies across our documented projects</span>}
              intro="A selection of technologies used across the projects featured in our case studies. Explore our Technology page for the broader range of tools and platforms we work with."
            />
            <ButtonLink to="/technologies" variant="arrow" track="home-tech" className="flex-none">
              Technology expertise
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((g, i) => {
              const Icon = g.icon;
              return (
                <li key={g.key} className="flex flex-col rounded-card border border-line bg-white p-6" data-reveal="" data-reveal-delay={String((i % 3) * 70)}>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-card bg-leaf-100 text-leaf-700">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-lg font-semibold text-ink-900">{g.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <li key={t.name} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink-800">
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-leaf-500" strokeWidth={3} />
                        {t.name}
                      </li>
                    ))}
                  </ul>
                  <Link to={g.service.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700 hover:text-brand-800">
                    {g.service.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 13. Delivery process */}
      <section className="section bg-white" aria-labelledby="process-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Engagement and delivery" title={<span id="process-h">How an engagement works</span>} intro="From the first conversation to support after go-live." />
            <ButtonLink to="/about#approach" variant="arrow" track="home-process" className="flex-none">
              Our delivery stages
            </ButtonLink>
          </div>
          <div className="mt-14">
            <ProcessTimeline steps={PROCESS} />
          </div>
        </div>
      </section>

      {/* 14. Testimonials: renders only when client-approved testimonials exist */}
      <TestimonialCarousel items={TESTIMONIALS} />

      {/* 15. FAQ (answers mirrored in FAQPage JSON-LD) */}
      <section className="section border-t border-line bg-paper" aria-labelledby="faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="faq-h">Frequently asked questions</span>} />
            <p className="mt-5 leading-relaxed text-ink-600">
              Something else?{' '}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand-700 underline underline-offset-4">
                {CONTACT.email}
              </a>
            </p>
          </div>
          <div className="rounded-card border border-line bg-white px-6 lg:col-span-8">
            <FaqList faqs={FAQS} />
          </div>
        </div>
      </section>

      {/* Insights: rendered only when approved posts are published */}
      <HomeInsights />

      {/* 16. Final CTA */}
      <CtaSection
        id="contact-h"
        eyebrow="Next step"
        title="Let’s Build Something That Moves Your Business Forward."
        body="Tell us what you need. We reply with next steps, whether that is a proposal, developer profiles or a short call."
        primary={{ label: 'Discuss Your Project', href: PRIMARY_CTA.href }}
        secondary={{ label: 'Hire Developers', href: CTAS.hire.href }}
        track="home-contact"
      >
        <ul className="mt-10 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map((p) => (
            <li key={p.title}>
              <Link to={p.cta.href} className="group flex items-center justify-between gap-3 rounded-card border border-white/15 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-brand-300 hover:bg-white/5">
                {p.title}
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-300 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </CtaSection>
    </>
  );
}
