import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../../components/Seo';
import WhyGrid from '../../components/visual/WhyGrid';
import { FileSearch, MonitorCheck, Package, Workflow } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import { PHOTOS } from '../../data/images';
import ButtonLink from '../../components/ui/ButtonLink';
import SectionHeading from '../../components/ui/SectionHeading';
import StepList from '../../components/ui/StepList';
import { faqJsonLd } from '../../lib/faq';
import FaqList from '../../components/ui/FaqList';
import CtaBand from '../../components/ui/CtaBand';
import CaseStudyCard from '../../components/pillars/CaseStudyCard';
import EnquirySection from '../../components/pillars/EnquirySection';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { getCaseStudiesBySlugs } from '../../data/caseStudies';
import { TECH_GROUPS } from '../../data/technologies';
import { DELIVERY_STAGES } from '../../data/delivery';
import { SOFTWARE_CATEGORIES, SOFTWARE_FAQS, SOFTWARE_FORM_FIELDS } from '../../data/softwareEngineering';
import { SITE_URL } from '../../lib/site';

const PATH = '/services/software-engineering';
const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Software Engineering', href: PATH },
];

// Only technologies used in the published case studies (register C11 rule).
const documentedGroups = TECH_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => i.documented) })).filter((g) => g.items.length > 0 && g.key !== 'ai');

export default function SoftwareEngineering() {
  const proof = getCaseStudiesBySlugs(['enterprise-analytics-performance', 'real-estate-property-platform', 'vehicle-insurance-platform']);
  return (
    <>
      <Seo
        title="Software Engineering: Custom Software, Web and Mobile App Development"
        description="Custom software development, web application and mobile app development, enterprise software and SaaS product development by PriFab, based in India."
        path={PATH}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Software Engineering',
            serviceType: 'Custom software development',
            description: 'Design, development and support of web and mobile applications, enterprise platforms, SaaS products, APIs and integrations.',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: SITE_URL },
            url: `${SITE_URL}${PATH}`,
          },
          faqJsonLd(SOFTWARE_FAQS),
        ]}
      />

      <PageHero
        photo={PHOTOS.heroSoftware}
        pillar="software-engineering"
        eyebrow="Software Engineering"
        title="Software engineering built around your business"
        breadcrumbs={crumbs}
        lede={<p>From web and mobile applications to enterprise platforms, PriFab designs, develops and supports software that helps businesses operate and grow.</p>}
      >
        <ButtonLink to="#enquiry" track="software-hero" arrow>
          Discuss a software project
        </ButtonLink>
        <ButtonLink to="#capabilities" variant="secondary" track="software-hero">
          See what we build
        </ButtonLink>
      </PageHero>

      <section id="capabilities" className="section scroll-mt-20" aria-labelledby="capabilities-h">
        <div className="shell">
          <SectionHeading eyebrow="What we build" title={<span id="capabilities-h">Complete software capability</span>} intro="New systems, extensions to the ones you run, and long-term support. Where we have a dedicated page, the card links to it." />
          <ul className="mt-12 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {SOFTWARE_CATEGORIES.map((c) => (
              <li key={c.title} className="bg-white">
                {c.href ? (
                  <Link to={c.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-paper">
                    <h3 className="text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-700">{c.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{c.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-brand-700">
                      View {c.title}
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ) : (
                  <div className="flex h-full flex-col p-6">
                    <h3 className="text-lg font-semibold leading-snug text-ink-900">{c.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{c.body}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-ink-600">
            Also:{' '}
            <Link to="/services/ecommerce-development" className="font-medium text-brand-700 underline underline-offset-2">
              e-commerce development
            </Link>{' '}
            for storefronts, shopping apps and checkout.
          </p>
        </div>
      </section>

      <section id="technologies" className="section scroll-mt-20 border-y border-line bg-paper" aria-labelledby="se-tech-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Technology expertise" title={<span id="se-tech-h">Technologies across our documented projects</span>} intro="Grouped by engineering use, and limited to technologies used in the projects in our case studies." />
            <div className="mt-6">
              <ButtonLink to="/technologies" variant="arrow">
                Full technology list
              </ButtonLink>
            </div>
          </div>
          <dl className="lg:col-span-8">
            {documentedGroups.map((g) => (
              <div key={g.key} className="grid gap-2 border-t border-ink-900/15 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt>
                  <span className="font-semibold text-ink-900">{g.title}</span>
                  <span className="mt-1 block text-sm text-ink-500">{g.description}</span>
                </dt>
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

      <section className="section" aria-labelledby="se-proof-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Case studies" title={<span id="se-proof-h">Engineering work by PriFab engineers</span>} />
            <ButtonLink to="/case-studies" variant="arrow">
              All case studies
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {proof.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section scroll-mt-20 bg-ink-900 text-white" aria-labelledby="se-process-h">
        <div className="shell">
          <SectionHeading tone="light" eyebrow="How we deliver" title={<span id="se-process-h">From requirements to long-term support</span>} />
          <div className="mt-12">
            <StepList steps={DELIVERY_STAGES} tone="light" />
          </div>
        </div>
      </section>

      <WhyGrid
        id="se-why-h"
        title="One team from first workshop to maintenance"
        items={[
          { title: 'End-to-end delivery', body: 'Design, development, testing, deployment and support, agreed in writing up front.', icon: Workflow },
          { title: 'Documented engineering work', body: 'Our case studies state each engineer’s role, from front-end lead to backend developer.', icon: FileSearch },
          { title: 'We run our own products', body: 'VanSales and the Asset Management Platform are built and maintained by PriFab.', icon: Package },
          { title: 'Working software, early', body: 'Regular demonstrations, so you see progress and can change priorities.', icon: MonitorCheck },
        ]}
      />

      <section className="section" aria-labelledby="se-faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="se-faq-h">Software engineering FAQs</span>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={SOFTWARE_FAQS} />
          </div>
        </div>
      </section>

      <EnquirySection
        eyebrow="Discuss a software project"
        title="Tell us what you need built"
        intro="Describe the software, the users and the systems involved. Someone technical will reply by email."
        next={['We review your requirements and reply by email.', 'A call to go through scope, constraints and priorities.', 'A written proposal with scope, milestones and team.']}
      >
        <ServiceEnquiryForm
          formId="se"
          service="software-engineering"
          ariaLabel="Software project enquiry"
          projectLegend="Your project"
          fields={SOFTWARE_FORM_FIELDS}
          country="optional"
          submitLabel="Send project enquiry"
          successTitle="Thanks. We have your project enquiry."
          successBody="We will review your requirements and reply by email to arrange a conversation."
          mailSubject="Software project enquiry"
        />
      </EnquirySection>

      <CtaBand
        location="software-final"
        title="Need developers in your own team instead?"
        body="If you have the product direction and need more engineering capacity, add screened developers to your team."
        primary={{ label: 'Hire developers', to: '/hire-developers' }}
        secondary={{ label: 'Staff Augmentation', to: '/services/staff-augmentation' }}
      />
    </>
  );
}
