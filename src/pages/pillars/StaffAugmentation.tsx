import Seo from '../../components/Seo';
import PageHero from '../../components/ui/PageHero';
import { PHOTOS } from '../../data/images';
import ButtonLink from '../../components/ui/ButtonLink';
import SectionHeading from '../../components/ui/SectionHeading';
import StepList from '../../components/ui/StepList';
import { faqJsonLd } from '../../lib/faq';
import FaqList from '../../components/ui/FaqList';
import CaseStudyCard from '../../components/pillars/CaseStudyCard';
import EnquirySection from '../../components/pillars/EnquirySection';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { getCaseStudiesBySlugs } from '../../data/caseStudies';
import { SA_CAPABILITIES, SA_COLLABORATION, SA_FAQS, SA_FORM_FIELDS, SA_MODELS, SA_PROCESS, SA_WHY } from '../../data/staffAugmentation';
import { SITE_URL } from '../../lib/site';

const PATH = '/services/staff-augmentation';
const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Staff Augmentation', href: PATH },
];

export default function StaffAugmentation() {
  const proof = getCaseStudiesBySlugs(['enterprise-analytics-performance', 'real-estate-property-platform', 'vehicle-insurance-platform']);
  return (
    <>
      <Seo
        title="IT Staff Augmentation and Dedicated Development Teams"
        description="IT staff augmentation from India: screened React, Node.js, Python and React Native developers, dedicated development teams and offshore engineering workstreams."
        path={PATH}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Staff Augmentation',
            serviceType: 'IT staff augmentation',
            description: 'Individual developers, dedicated development teams and defined engineering workstreams, sourced to each requirement and supported through onboarding.',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: SITE_URL },
            areaServed: ['US', 'GB', 'AE', 'IN'],
            url: `${SITE_URL}${PATH}`,
          },
          faqJsonLd(SA_FAQS),
        ]}
      />

      <PageHero
        photo={PHOTOS.heroStaff}
        pillar="staff-augmentation"
        eyebrow="Staff Augmentation"
        title="Scale your engineering team. Without slowing down."
        breadcrumbs={crumbs}
        lede={
          <p>
            Extend your technology capabilities with carefully screened developers and flexible engineering support. PriFab helps businesses find, evaluate and onboard the technical resources they need.
          </p>
        }
        aside={
          <div className="rounded bg-ink-900 p-7 text-white">
            <p className="font-semibold">An engineering capacity partner, not a CV service</p>
            <ul className="mt-5 divide-y divide-line-dark">
              {['Sourced to your requirement', 'Technically screened before you see a profile', 'Interviews coordinated, final decision yours', 'Supported after onboarding, under written terms'].map((p) => (
                <li key={p} className="py-3 text-[0.95rem] text-ink-300">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink to="/hire-developers" track="staff-hero" arrow>
          Hire developers
        </ButtonLink>
        <ButtonLink to="#hire" variant="secondary" track="staff-hero">
          Discuss your hiring requirements
        </ButtonLink>
      </PageHero>

      <section id="models" aria-labelledby="models-h" className="section scroll-mt-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Engagement models"
            title={<span id="models-h">Choose the model that fits the work</span>}
            intro="Roles, responsibilities and notice terms are agreed in writing before work starts. Engagements can move from one model to another as your needs change."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SA_MODELS.map((m) => (
              <article key={m.id} id={m.id} className="flex scroll-mt-24 flex-col rounded border border-line bg-white p-6">
                <h3 className="text-xl font-semibold leading-snug text-ink-900">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{m.summary}</p>
                <dl className="mt-5 space-y-3 border-t border-line pt-4 text-[0.95rem]">
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Good fit when</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{m.fit}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-ink-900">Who directs the work</dt>
                    <dd className="mt-1 leading-relaxed text-ink-600">{m.control}</dd>
                  </div>
                </dl>
                {m.link && (
                  <div className="mt-auto pt-5">
                    <ButtonLink to={m.link.to} variant="arrow" track={`engagement-${m.id}`}>
                      {m.link.label}
                    </ButtonLink>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-paper" aria-labelledby="capabilities-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Technical capabilities"
              title={<span id="capabilities-h">Skills we source and assess for</span>}
              intro="We source for each requirement rather than offering a fixed bench, so availability is confirmed once we understand what you need."
            />
            <ButtonLink to="/hire-developers" variant="arrow" track="staff-roles">
              Hire developers
            </ButtonLink>
          </div>
          <dl className="mt-12 grid border-t border-ink-900/15 md:grid-cols-2 md:gap-x-12">
            {SA_CAPABILITIES.map((r) => (
              <div key={r.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-lg font-medium text-ink-900">{r.title}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-ink-600">{r.skills}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our delivery approach"
              title={<span id="approach-h">Demand-led fulfilment from our engineers and approved partners</span>}
            />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-ink-700 lg:col-span-7">
            <p>
              PriFab fulfils each requirement through its own engineering resources and an established network of approved technology and resource partners. That lets us look for the right person for your role instead of fitting your role to whoever is free.
            </p>
            <p>Whichever route a developer comes through, PriFab assesses them before sharing a profile, coordinates the interviews and stays involved for the length of the engagement.</p>
          </div>
        </div>
      </section>

      <section id="process" className="section scroll-mt-20 bg-ink-900 text-white" aria-labelledby="sa-process-h">
        <div className="shell">
          <SectionHeading tone="light" eyebrow="How it works" title={<span id="sa-process-h">From requirement to onboarded developer</span>} />
          <div className="mt-12">
            <StepList steps={SA_PROCESS} tone="light" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sa-why-h">
        <div className="shell">
          <SectionHeading eyebrow="Why PriFab" title={<span id="sa-why-h">What you get from working with us</span>} />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SA_WHY.map((w) => (
              <div key={w.title} className="border-t border-ink-900/15 pt-5">
                <h3 className="text-lg font-semibold text-ink-900">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="collab-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Remote collaboration" title={<span id="collab-h">How day-to-day work happens</span>} />
          </div>
          <dl className="lg:col-span-8">
            {SA_COLLABORATION.map((c) => (
              <div key={c.label} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <dt className="meta pt-1">{c.label}</dt>
                <dd className="text-lg leading-relaxed text-ink-800">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="sa-proof-h">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Evidence" title={<span id="sa-proof-h">What our engineers have done in client teams</span>} />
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

      <section className="section" aria-labelledby="sa-faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="sa-faq-h">Staff augmentation FAQs</span>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={SA_FAQS} />
          </div>
        </div>
      </section>

      <EnquirySection
        id="hire"
        eyebrow="Hiring enquiry"
        title="Tell us who you need"
        intro="Share the role and we will reply by email with questions, and with suitable profiles where we can match the requirement."
        next={['We review the requirement and reply by email.', 'A call to confirm skills, seniority and ways of working.', 'Relevant profiles, then interviews with your team.']}
      >
        <ServiceEnquiryForm
          formId="hf"
          trackAs="hiring"
          service="staff-augmentation"
          ariaLabel="Staff augmentation enquiry"
          projectLegend="The role"
          fields={SA_FORM_FIELDS}
          country="required"
          submitLabel="Send hiring enquiry"
          successTitle="Thanks. We have your request."
          successBody="We will review the requirement and reply by email, usually with a few questions about the role."
          mailSubject="Staff augmentation enquiry"
        />
      </EnquirySection>
    </>
  );
}
