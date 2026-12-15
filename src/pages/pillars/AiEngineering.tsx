import Seo from '../../components/Seo';
import WhyGrid from '../../components/visual/WhyGrid';
import { BrainCircuit, Code2, Plug, ShieldCheck } from 'lucide-react';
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
import { AI_FAQS, AI_FORM_FIELDS, AI_GOVERNANCE, AI_OFFERINGS, AI_PROCESS, AI_TECH, AI_USE_CASES } from '../../data/aiEngineering';
import { SITE_URL } from '../../lib/site';

const PATH = '/services/ai-engineering';
const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'AI Engineering', href: PATH },
];

export default function AiEngineering() {
  const proof = getCaseStudiesBySlugs(['multi-model-ai-chatbot-platform', 'ai-healthcare-assistant', 'ai-stock-analysis-assistant', 'ai-shopping-platform']);
  return (
    <>
      <Seo
        title="AI Engineering: RAG Chatbots, AI Agents and Workflow Automation"
        description="AI development company in India: RAG chatbot development, knowledge assistants, AI agent development, LLM applications and AI workflow automation."
        path={PATH}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'AI Engineering',
            serviceType: 'AI application development',
            description: 'RAG chatbots, enterprise knowledge assistants, AI agents, LLM applications, document intelligence and AI workflow automation integrated with existing business systems.',
            provider: { '@type': 'Organization', name: 'PriFab IT Solutions', url: SITE_URL },
            url: `${SITE_URL}${PATH}`,
          },
          faqJsonLd(AI_FAQS),
        ]}
      />

      <PageHero
        photo={PHOTOS.heroAi}
        pillar="ai-engineering"
        eyebrow="AI Engineering"
        title="AI engineering that solves real business problems"
        breadcrumbs={crumbs}
        lede={<p>From intelligent assistants to AI-powered automation, PriFab helps businesses turn practical AI opportunities into secure, useful software.</p>}
        aside={
          <div className="rounded border border-line bg-white p-6">
            <p className="font-semibold text-ink-900">Where our AI experience comes from</p>
            <dl className="mt-4 space-y-4 text-[0.95rem] leading-relaxed">
              <div>
                <dt className="font-medium text-ink-900">Client delivery experience</dt>
                <dd className="text-ink-600">An AI shopping assistant with recommendations and automated purchasing, and an AI-enabled storefront. Individual engineer contributions, delivered through a technology partner.</dd>
              </div>
              <div>
                <dt className="font-medium text-ink-900">Solutions we propose</dt>
                <dd className="text-ink-600">The assistants, agents and automation on this page are designed and built with each client. They are not packaged PriFab products.</dd>
              </div>
            </dl>
          </div>
        }
      >
        <ButtonLink to="#enquiry" track="ai-hero" arrow>
          Discuss an AI project
        </ButtonLink>
        <ButtonLink to="#use-cases" variant="secondary" track="ai-hero">
          See example use cases
        </ButtonLink>
      </PageHero>

      <section id="offerings" className="section scroll-mt-20" aria-labelledby="offerings-h">
        <div className="shell">
          <SectionHeading
            eyebrow="What we build"
            title={<span id="offerings-h">AI services, from assistants to agents</span>}
            intro="Each engagement starts with a specific job for the AI to do, inside software your teams already use."
          />
          <ul className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {AI_OFFERINGS.map((o) => (
              <li key={o.title} className="border-t border-line py-6">
                <h3 className="text-lg font-semibold text-ink-900">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{o.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="use-cases" className="section scroll-mt-20 border-y border-line bg-paper" aria-labelledby="use-cases-h">
        <div className="shell">
          <SectionHeading
            eyebrow="What we deliver"
            title={<span id="use-cases-h">Examples of AI solutions we can build with you</span>}
            intro="Typical outcomes, described plainly. Each one is scoped against your data and systems before we commit to it."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AI_USE_CASES.map((u) => (
              <article key={u.title} className="flex flex-col rounded border border-line bg-white p-6">
                <h3 className="text-lg font-semibold leading-snug text-ink-900">{u.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{u.body}</p>
                <p className="mt-auto pt-5 text-sm text-ink-500">
                  <span className="font-medium text-ink-700">Typically connects to:</span> {u.systems}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="section scroll-mt-20" aria-labelledby="governance-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Responsible delivery" title={<span id="governance-h">Security, data access and human approval</span>} />
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {AI_GOVERNANCE.map((g) => (
              <div key={g.title} className="border-t border-line py-6">
                <dt className="text-lg font-semibold text-ink-900">{g.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-600">{g.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="process" className="section scroll-mt-20 bg-ink-900 text-white" aria-labelledby="process-h">
        <div className="shell">
          <SectionHeading tone="light" eyebrow="Delivery process" title={<span id="process-h">From use case to production</span>} />
          <div className="mt-12">
            <StepList steps={AI_PROCESS} tone="light" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ai-tech-h">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Technologies" title={<span id="ai-tech-h">Grouped by how we use them</span>} />
          </div>
          <dl className="lg:col-span-8">
            {AI_TECH.map((t) => (
              <div key={t.group} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-semibold text-ink-900">{t.group}</dt>
                <dd className="leading-relaxed text-ink-600">{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="ai-proof-h">
        <div className="shell">
          <SectionHeading eyebrow="Case studies" title={<span id="ai-proof-h">AI work by PriFab engineers</span>} />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {proof.map((c) => (
              <CaseStudyCard key={c.slug} study={c} />
            ))}
          </div>
        </div>
      </section>

      <WhyGrid
        id="ai-why-h"
        title="AI built by software engineers"
        items={[
          { title: 'Built inside your systems', body: 'Assistants and agents connected to the documents, databases and applications you already use.', icon: Plug },
          { title: 'Controlled by design', body: 'Permissions, approval steps and logging are agreed before anything goes live.', icon: ShieldCheck },
          { title: 'Engineering, not demos', body: 'The same engineers build the surrounding application, APIs and deployment.', icon: Code2 },
          { title: 'Hands-on AI experience', body: 'A PriFab engineer led the AI shopping chatbot module on a client project, through a technology partner.', icon: BrainCircuit },
        ]}
      />

      <section className="section" aria-labelledby="ai-faq-h">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title={<span id="ai-faq-h">AI engineering FAQs</span>} />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={AI_FAQS} />
          </div>
        </div>
      </section>

      <EnquirySection
        eyebrow="Discuss an AI project"
        title="Tell us what you want AI to do"
        intro="Describe the task, the people who will use it and the systems involved. Someone technical will reply by email."
        next={['We review your use case and reply by email.', 'A call to understand your data, systems and constraints.', 'A written proposal, usually starting with a prototype.']}
      >
        <ServiceEnquiryForm
          formId="ai"
          service="ai-engineering"
          ariaLabel="AI project enquiry"
          projectLegend="Your AI project"
          fields={AI_FORM_FIELDS}
          country="required"
          submitLabel="Send AI project enquiry"
          successTitle="Thanks. We have your AI project enquiry."
          successBody="We will review the use case and reply by email, usually with a few questions about your data and systems."
          mailSubject="AI project enquiry"
        />
      </EnquirySection>

      <CtaBand
        location="ai-final"
        title="Need engineers for your own AI roadmap?"
        body="If your team is building AI features and needs more capacity, we can add developers with AI/ML and integration experience to your team."
        primary={{ label: 'Hire developers', to: '/hire-developers' }}
        secondary={{ label: 'Explore Data Services', to: '/services/data-services' }}
      />
    </>
  );
}
