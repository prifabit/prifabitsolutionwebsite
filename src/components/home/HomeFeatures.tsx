import { Link } from 'react-router-dom';
import ButtonLink from '../ui/ButtonLink';
import { CTAS } from '../../lib/site';

/*
 * Homepage sections 4-7: one compact feature band per service pillar, in the
 * owner's order. Each band is one idea with a short list and one action; the
 * detail lives on the pillar page. Copy restates the pillar pages and is
 * logged in docs/CONTENT_VERIFICATION_REGISTER.md, section L.
 */

interface Feature {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  listTitle: string;
  list: string[];
  primary: { label: string; href: string };
  secondary: { label: string; to: string };
  note?: string;
  ordered?: boolean;
}

const FEATURES: Feature[] = [
  {
    id: 'ai',
    eyebrow: 'AI Engineering',
    title: 'Practical AI, connected to your systems and your rules',
    body: 'We design and build AI that does a specific job: answering questions from your documents, automating repetitive steps, or acting in approved systems with a person in control.',
    listTitle: 'What we deliver',
    list: [
      'An internal assistant that answers questions from company documents',
      'A customer support assistant connected to approved knowledge sources',
      'Workflow automation that reduces repetitive manual work',
      'Document processing that extracts structured information',
      'AI agents working in business systems under controlled permissions',
    ],
    primary: CTAS.aiProject,
    secondary: { label: 'AI Engineering', to: '/services/ai-engineering' },
    note: 'Our AI client experience comes from engineers contributing to AI commerce projects through a technology partner. The solutions above are built with each client.',
  },
  {
    id: 'staff',
    eyebrow: 'Staff Augmentation',
    title: 'Extend your team with developers screened for your requirement',
    body: 'PriFab is an engineering capacity partner, not a CV service. We source and assess developers for your role, coordinate interviews and stay involved after onboarding.',
    listTitle: 'How it works',
    ordered: true,
    list: [
      'Understand your requirement',
      'Identify the skills and experience needed',
      'Source and assess suitable developers',
      'Share relevant profiles',
      'Coordinate interviews and selection',
      'Support onboarding and the ongoing engagement',
    ],
    primary: CTAS.hire,
    secondary: { label: 'Staff Augmentation', to: '/services/staff-augmentation' },
    note: 'Developers come from PriFab’s own engineers and approved partners. Availability is confirmed for each requirement.',
  },
  {
    id: 'software',
    eyebrow: 'Software Engineering',
    title: 'Complete software systems, designed, built and supported',
    body: 'From a first workshop to long-term maintenance: web and mobile applications, enterprise platforms, APIs and the integrations that connect them.',
    listTitle: 'Capabilities',
    list: [
      'Custom software and web applications',
      'iOS and Android apps',
      'SaaS and enterprise platforms',
      'APIs, integrations and ERP/CRM extensions',
      'Cloud development and legacy modernisation',
      'Maintenance and technical support',
    ],
    primary: CTAS.softwareProject,
    secondary: { label: 'Software Engineering', to: '/services/software-engineering' },
  },
  {
    id: 'data',
    eyebrow: 'Data Services',
    title: 'Annotated, quality-checked data for AI and machine learning',
    body: 'Annotation to your guidelines, starting with a pilot batch for your review, with quality review and rework before each delivery.',
    listTitle: 'Annotation services',
    list: ['Image annotation: boxes, polygons, keypoints, classification', 'Video annotation: frames, object tracking, events', 'Text annotation: classification, entities, sentiment and intent', 'Audio: transcription, speaker labelling, classification', 'Documents: OCR validation, classification, extraction'],
    primary: CTAS.dataProject,
    secondary: { label: 'Data Services', to: '/services/data-services' },
  },
];

export default function HomeFeatures() {
  return (
    <>
      {FEATURES.map((f, i) => {
        const List = f.ordered ? 'ol' : 'ul';
        return (
          <section key={f.id} id={`feature-${f.id}`} aria-labelledby={`feature-${f.id}-h`} className={`section ${i % 2 === 0 ? 'border-t border-line bg-paper' : 'border-t border-line'}`}>
            <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <p className="eyebrow">{f.eyebrow}</p>
                <h2 id={`feature-${f.id}-h`} className="mt-4 font-display text-display-md text-balance">
                  {f.title}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-600">{f.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ButtonLink to={f.primary.href} variant="primary" track={`home-feature-${f.id}`} arrow>
                    {f.primary.label}
                  </ButtonLink>
                  <ButtonLink to={f.secondary.to} variant="arrow" track={`home-feature-${f.id}`}>
                    {`Explore ${f.secondary.label}`}
                  </ButtonLink>
                </div>
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="rounded border border-line bg-white p-6 sm:p-7">
                  <h3 className="font-semibold text-ink-900">{f.listTitle}</h3>
                  <List className="mt-4 divide-y divide-line">
                    {f.list.map((item, n) => (
                      <li key={item} className="flex gap-3 py-3 text-[0.95rem] leading-relaxed text-ink-700">
                        {f.ordered ? (
                          <span className="w-5 shrink-0 font-semibold text-brand-700">{n + 1}.</span>
                        ) : (
                          <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-400" />
                        )}
                        {item}
                      </li>
                    ))}
                  </List>
                  {f.note && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-500">{f.note}</p>}
                </div>
                {f.id === 'staff' && (
                  <p className="mt-4 text-sm text-ink-600">
                    Looking for a specific stack?{' '}
                    <Link to="/hire-developers#roles" className="font-medium text-brand-700 underline underline-offset-2">
                      React, Node.js, Python, full-stack and React Native developers
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
