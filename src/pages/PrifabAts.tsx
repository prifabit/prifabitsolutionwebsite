import { Mail, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ButtonLink from '../components/ui/ButtonLink';
import SectionHeading from '../components/ui/SectionHeading';
import AtsDemoForm from '../components/forms/AtsDemoForm';
import AtsScreens from '../components/products/ats/AtsScreens';
import { AtsFeatures, AtsPortals, AtsProblems, AtsWorkflow } from '../components/products/ats/AtsSections';
import { AtsAi, AtsBenefits, AtsFaq, AtsMobile } from '../components/products/ats/AtsMoreSections';
import { ATS_AI, ATS_DEMO_LABEL, ATS_FAQS, ATS_FEATURE_GROUPS, ATS_IMG_DIR, ATS_INTRO, ATS_PATH, ATS_SCREENS, ATS_SEO, screenSrc, screenSrcSet } from '../data/prifabAts';
import { COMPANY_NAME, CONTACT, SITE_URL } from '../lib/site';
import { trackEvent } from '../lib/analytics';

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'PriFab ATS', href: ATS_PATH },
];

const OG_IMAGE = `${ATS_IMG_DIR}/og-prifab-ats.jpg`;

const SOFTWARE_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PriFab ATS',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Applicant tracking and IT staffing software',
  operatingSystem: 'Web, iOS, Android',
  description: ATS_INTRO.description,
  url: `${SITE_URL}${ATS_PATH}`,
  image: `${SITE_URL}${OG_IMAGE}`,
  screenshot: ATS_SCREENS.map((s) => `${SITE_URL}${screenSrc(s.id, 1600)}`),
  featureList: [...ATS_FEATURE_GROUPS.flatMap((g) => g.items), ...ATS_AI.map((a) => a.title)],
  inLanguage: 'en',
  audience: { '@type': 'BusinessAudience', audienceType: 'IT staffing companies, recruitment agencies and staff augmentation businesses' },
  publisher: { '@type': 'Organization', name: COMPANY_NAME, url: SITE_URL },
};

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ATS_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const ON_PAGE = [
  { href: '#features', label: 'Features' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#portals', label: 'User portals' },
  { href: '#ai', label: 'AI capabilities' },
  { href: '#screens', label: 'Screens' },
  { href: '#mobile', label: 'Mobile apps' },
  { href: '#faqs', label: 'FAQs' },
  { href: '#demo', label: 'Request a demo' },
];

export default function PrifabAts() {
  const hero = ATS_SCREENS[0];
  return (
    <>
      <Seo title={ATS_SEO.title} description={ATS_SEO.description} path={ATS_PATH} image={OG_IMAGE} breadcrumbs={CRUMBS} jsonLd={[SOFTWARE_LD, FAQ_LD]} />

      {/* 1. Hero */}
      <section className="border-b border-line bg-paper">
        <div className="shell pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
          <Breadcrumbs items={CRUMBS} />
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="eyebrow">IT staffing software</p>
              <h1 className="mt-5 font-display text-display-lg text-balance text-ink-900">PriFab ATS</h1>
              <p className="mt-4 font-display text-display-sm text-balance text-ink-800">{ATS_INTRO.tagline}</p>
              <p className="mt-6 text-lg leading-relaxed text-ink-600">{ATS_INTRO.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink to="#demo" track="ats-hero" arrow>
                  {ATS_DEMO_LABEL}
                </ButtonLink>
                <ButtonLink to="#screens" variant="secondary" track="ats-hero">
                  See the screens
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {ATS_INTRO.facts.map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded border border-line bg-white shadow-panel">
                <img
                  src={screenSrc(hero.id, 1600)}
                  srcSet={screenSrcSet(hero.id)}
                  sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw"
                  width={hero.width}
                  height={hero.height}
                  alt={hero.alt}
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink-500">PriFab ATS operations dashboard, shown with fictional demo data.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav aria-label="On this page" className="border-b border-line bg-white">
        <ul className="shell flex flex-wrap gap-x-6 gap-y-2 py-4 text-sm">
          {ON_PAGE.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-medium text-ink-800 hover:text-brand-700">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <AtsProblems />
      <AtsFeatures />
      <AtsWorkflow />
      <AtsPortals />
      <AtsAi />

      {/* 7. Screens */}
      <section id="screens" aria-labelledby="screens-h" className="section scroll-mt-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Product screens"
            title={<span id="screens-h">See PriFab ATS in use</span>}
            intro="Screenshots from the PriFab ATS web application, shown with fictional demo data."
          />
          <AtsScreens />
        </div>
      </section>

      <AtsMobile />
      <AtsBenefits />
      <AtsFaq />

      {/* 11. Request a demo */}
      <section id="demo" aria-labelledby="demo-h" className="section scroll-mt-20">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Next step"
              title={<span id="demo-h">{ATS_DEMO_LABEL}</span>}
              intro="Tell us about your team and how you recruit today. We will reply by email to arrange a walkthrough of PriFab ATS that follows your own process, and discuss deployment and pricing."
            />
            <div className="mt-10 space-y-5">
              <a href={`mailto:${CONTACT.email}`} className="group flex items-start gap-4" onClick={() => trackEvent('contact_click', { method: 'email', location: 'ats-demo' })}>
                <Mail aria-hidden="true" className="mt-1 h-5 w-5 text-brand-700" />
                <span>
                  <span className="meta block">Email</span>
                  <span className="mt-1 block text-lg text-ink-900 group-hover:text-brand-700">{CONTACT.email}</span>
                </span>
              </a>
              <a href={CONTACT.phoneHref} className="group flex items-start gap-4" onClick={() => trackEvent('contact_click', { method: 'phone', location: 'ats-demo' })}>
                <Phone aria-hidden="true" className="mt-1 h-5 w-5 text-brand-700" />
                <span>
                  <span className="meta block">Phone</span>
                  <span className="mt-1 block text-lg text-ink-900 group-hover:text-brand-700">{CONTACT.phone}</span>
                </span>
              </a>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <div className="border border-line bg-white p-6 sm:p-10">
              <h3 className="font-display text-display-sm">Demo request</h3>
              <p className="mt-2 text-ink-600">Fields marked * are required.</p>
              <div className="mt-8">
                <AtsDemoForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
