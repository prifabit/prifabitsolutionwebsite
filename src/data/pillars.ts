// The four service pillars, in the order the owner set (December 2026 brief):
// 1 AI Engineering, 2 Staff Augmentation, 3 Software Engineering, 4 Data Services.
// Used by the homepage, the Services page, the footer and the pillar pages.
// Keep this order everywhere. Claims are logged in
// docs/CONTENT_VERIFICATION_REGISTER.md, section L.

export type PillarId = 'ai-engineering' | 'staff-augmentation' | 'software-engineering' | 'data-services';

export interface Pillar {
  id: PillarId;
  href: string;
  name: string;
  /** One-line value proposition. */
  value: string;
  summary: string;
  capabilities: string[];
  cta: { label: string; href: string };
  /** `service` value stored with enquiries from this pillar's form. */
  enquiry: string;
}

export const PILLARS: Pillar[] = [
  {
    id: 'ai-engineering',
    href: '/services/ai-engineering',
    name: 'AI Engineering',
    value: 'Practical AI built into the systems you already run',
    summary: 'Assistants that answer from your own documents, agents that act under controlled permissions, and automation that removes repetitive work.',
    capabilities: ['RAG chatbots and knowledge assistants', 'AI agents and agentic workflows', 'Document intelligence', 'AI in ERP, CRM and business apps'],
    cta: { label: 'Discuss an AI project', href: '/services/ai-engineering#enquiry' },
    enquiry: 'ai-engineering',
  },
  {
    id: 'staff-augmentation',
    href: '/services/staff-augmentation',
    name: 'Staff Augmentation',
    value: 'Extend your engineering team with screened developers',
    summary: 'Individual developers, dedicated teams or a defined workstream, sourced to your requirement and supported through onboarding and beyond.',
    capabilities: ['Individual developers', 'Dedicated development teams', 'Defined engineering workstreams', 'Long-term engineering support'],
    cta: { label: 'Hire developers', href: '/hire-developers' },
    enquiry: 'staff-augmentation',
  },
  {
    id: 'software-engineering',
    href: '/services/software-engineering',
    name: 'Software Engineering',
    value: 'Design, build and support complete software systems',
    summary: 'Web and mobile applications, enterprise platforms, APIs and integrations, from the first workshop to long-term maintenance.',
    capabilities: ['Custom web and mobile applications', 'Enterprise and SaaS platforms', 'APIs, integrations and ERP/CRM extensions', 'Modernisation and maintenance'],
    cta: { label: 'Discuss a software project', href: '/services/software-engineering#enquiry' },
    enquiry: 'software-engineering',
  },
  {
    id: 'data-services',
    href: '/services/data-services',
    name: 'Data Services',
    value: 'Annotated, quality-checked data for AI and machine learning',
    summary: 'Image, video, text, audio and document annotation to your guidelines, with review and rework cycles before delivery.',
    capabilities: ['Image and video annotation', 'Text and audio annotation', 'Document data and OCR validation', 'Quality review and rework'],
    cta: { label: 'Discuss a data project', href: '/services/data-services#enquiry' },
    enquiry: 'data-services',
  },
];

export const getPillar = (id: PillarId) => PILLARS.find((p) => p.id === id)!;
