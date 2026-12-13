import { Link } from 'react-router-dom';
import Seo from '../../components/Seo';
import WhyGrid from '../../components/visual/WhyGrid';
import { BrainCircuit, ClipboardCheck, FlaskConical, ListChecks } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import { PHOTOS } from '../../data/images';
import ButtonLink from '../../components/ui/ButtonLink';
import SectionHeading from '../../components/ui/SectionHeading';
import StepList from '../../components/ui/StepList';
import { faqJsonLd } from '../../lib/faq';
import FaqList from '../../components/ui/FaqList';
import CtaBand from '../../components/ui/CtaBand';
import EnquirySection from '../../components/pillars/EnquirySection';
import ServiceEnquiryForm from '../../components/forms/ServiceEnquiryForm';
import { ANNOTATION_TYPES, DATA_FAQS, DATA_FORM_FIELDS, DATA_PROCESS, DATA_SEGMENTS, QUALITY_PRACTICES } from '../../data/dataServices';
import { SITE_URL } from '../../lib/site';

const PATH = '/services/data-services';
const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Data Services', href: PATH },
];

export default function DataServices() {
  return (
    <>
      <Seo
        title="Data Annotation Services: Image, Video, Text and Audio Annotation"
        description="Data annotation services for AI: image annotation, video annotation, text annotation, audio transcription and document data, with guideline-based quality review."
        path={PATH}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Data Services',
            serviceType: 'Data annotation and AI training data preparation',
            description: 'Image, video, text, audio and document annotation for machine learning, with annotation guidelines, quality review and rework cycles.',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: SITE_URL },
            url: `${SITE_URL}${PATH}`,
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Annotation services',
              itemListElement: ANNOTATION_TYPES.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.title } })),
            },
          },
          faqJsonLd(DATA_FAQS),
        ]}
      />

      <PageHero
        photo={PHOTOS.heroData}
        pillar="data-services"
        eyebrow="Data Services"
        title="Quality data. Better AI outcomes."
        breadcrumbs={crumbs}
        lede={<p>Structured, accurately annotated and quality-checked data to support machine learning, computer vision, language AI and intelligent business applications.</p>}
        aside={
          <div className="rounded border border-line bg-white p-6">
            <p className="font-semibold text-ink-900">How a data project starts</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">
              With your guidelines and a sample of the data. We agree labels, edge cases, tooling and output format, then annotate a pilot batch for you to review before scaling up.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-600">Quality targets are agreed per project. We do not quote accuracy figures in advance.</p>
          </div>
        }
      >
        <ButtonLink to="#enquiry" track="data-hero" arrow>
          Discuss a data project
        </ButtonLink>
        <ButtonLink to="#annotation" variant="secondary" track="data-hero">
          See annotation services
        </ButtonLink>
      </PageHero>

      <section id="annotation" className="section scroll-mt-20" aria-labelledby="annotation-h">
        <div className="shell">
          <SectionHeading eyebrow="Annotation services" title={<span id="annotation-h">Annotation across five data types</span>} intro="Labelled to your guidelines and delivered in the format your training pipeline expects." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ANNOTATION_TYPES.map((t) => (
              <article key={t.id} id={`annotation-${t.id}`} className="flex flex-col rounded border border-line p-6">
                <h3 className="text-lg font-semibold text-ink-900">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{t.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-3 text-[0.95rem] text-ink-700">
                      <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-400" />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded border border-line bg-paper p-6">
              <div>
                <h3 className="text-lg font-semibold text-ink-900">Data for your own AI project?</h3>
                <p className="mt-2 leading-relaxed text-ink-600">If you are building a model or an AI feature, our AI Engineering team can help with the application around the data.</p>
              </div>
              <div className="pt-5">
                <ButtonLink to="/services/ai-engineering" variant="arrow">
                  AI Engineering
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="quality" className="section scroll-mt-20 border-y border-line bg-paper" aria-labelledby="quality-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Data quality" title={<span id="quality-h">How quality is managed</span>} intro="Quality comes from clear guidelines, review and honest feedback loops." />
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {QUALITY_PRACTICES.map((q) => (
              <div key={q.title} className="border-t border-ink-900/15 py-6">
                <dt className="text-lg font-semibold text-ink-900">{q.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-600">{q.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="workflow" className="section scroll-mt-20" aria-labelledby="workflow-h">
        <div className="shell">
          <SectionHeading eyebrow="Delivery workflow" title={<span id="workflow-h">From requirements to delivered data</span>} />
          <div className="mt-12">
            <StepList steps={DATA_PROCESS} />
          </div>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="segments-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Who it is for" title={<span id="segments-h">Teams that need labelled data</span>} />
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {DATA_SEGMENTS.map((s) => (
                <li key={s} className="border-t border-line py-4 text-lg text-ink-800">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-ink-600">
              Also need pipelines or reporting around your data? Our engineers have worked on embedded analytics and data-heavy dashboards; see the{' '}
              <Link to="/case-studies/enterprise-analytics-performance" className="font-medium text-brand-700 underline underline-offset-2">
                enterprise analytics case study
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <WhyGrid
        id="data-why-h"
        title="A careful start, then steady delivery"
        items={[
          { title: 'Pilot batch first', body: 'We annotate a sample to your guidelines and you review it before we scale up.', icon: FlaskConical },
          { title: 'Your guidelines and formats', body: 'Labels, edge cases, tools and export formats are agreed per project.', icon: ListChecks },
          { title: 'Review and rework', body: 'Every batch is reviewed, and corrections are made before it is delivered.', icon: ClipboardCheck },
          { title: 'We also build AI', body: 'The same company builds AI applications, so we understand how your training data will be used.', icon: BrainCircuit },
        ]}
      />

      <section className="section border-t border-line bg-paper" aria-labelledby="data-faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="data-faq-h">Data services FAQs</span>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={DATA_FAQS} />
          </div>
        </div>
      </section>

      <EnquirySection
        eyebrow="Discuss a data project"
        title="Tell us about your data"
        intro="Share the data type, volume, labels and timeline. A sample and your guidelines help us respond with specific questions."
        next={['We review the requirement and reply by email.', 'We look at your guidelines and a data sample together.', 'A written proposal, starting with a pilot batch.']}
      >
        <ServiceEnquiryForm
          formId="data"
          service="data-services"
          ariaLabel="Data services enquiry"
          projectLegend="Your data project"
          fields={DATA_FORM_FIELDS}
          country="optional"
          submitLabel="Send data project enquiry"
          successTitle="Thanks. We have your data project enquiry."
          successBody="We will review the requirement and reply by email, usually asking for your guidelines and a small data sample."
          mailSubject="Data services enquiry"
        />
      </EnquirySection>

      <CtaBand location="data-final" title="Building the AI that uses this data?" body="PriFab also designs and builds AI assistants, agents and automation that work with your systems." primary={{ label: 'Discuss an AI project', to: '/services/ai-engineering#enquiry' }} secondary={{ label: 'Explore all services', to: '/services' }} />
    </>
  );
}
