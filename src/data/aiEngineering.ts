// AI Engineering pillar (/services/ai-engineering). Owner brief, December 2026.
// Rules: practical AI, not vague consulting. Distinguish client delivery
// experience (the two AI case studies, both individual engineer contributions
// through a technology partner) from solutions PriFab proposes and builds
// with a client. PriFab has no internal AI prototypes or deployed AI products
// on record, so none are claimed. Register: section L.

import type { EnquiryField } from '../components/forms/ServiceEnquiryForm';
import type { Faq } from '../components/ui/FaqList';
import type { Step } from '../components/ui/StepList';

export const AI_OFFERINGS: { title: string; body: string }[] = [
  { title: 'RAG chatbot development', body: 'Chat assistants that retrieve answers from approved sources and show where each answer came from.' },
  { title: 'Enterprise knowledge assistants', body: 'Internal assistants over policies, manuals, contracts and tickets, respecting who is allowed to see what.' },
  { title: 'AI agents and agentic workflows', body: 'Agents that carry out multi-step tasks in approved systems, with limits on what they can change.' },
  { title: 'AI-powered process automation', body: 'Classification, routing, drafting and data entry steps taken out of repetitive back-office work.' },
  { title: 'LLM application development', body: 'Production applications built on large language models, with prompt management, evaluation and monitoring.' },
  { title: 'AI in ERP, CRM and business apps', body: 'AI features added to the systems your teams already use, through their APIs, rather than a separate tool.' },
  { title: 'Document intelligence', body: 'Extracting structured fields from invoices, forms, contracts and reports for review and downstream systems.' },
  { title: 'AI search and retrieval', body: 'Search that understands meaning as well as keywords, across documents, products or records.' },
  { title: 'Generative AI integrations', body: 'Summaries, drafts and recommendations inside existing products, with fallbacks when the model is unsure.' },
  { title: 'AI-assisted decision support', body: 'Assistants that gather and summarise the information a person needs, leaving the decision with them.' },
];

/** Examples of what a delivered solution looks like. Proposed solutions, not past projects. */
export const AI_USE_CASES: { title: string; body: string; systems: string }[] = [
  {
    title: 'Internal assistant for company documents',
    body: 'Staff ask questions in plain language and get answers drawn from approved policies, manuals and procedures, with links to the source.',
    systems: 'Document stores, intranet, identity provider',
  },
  {
    title: 'Customer support assistant',
    body: 'Answers routine customer questions from approved knowledge sources and hands the conversation to a person when it should.',
    systems: 'Help centre content, ticketing, website or app chat',
  },
  {
    title: 'Workflow automation',
    body: 'Reads incoming requests, classifies them, fills in the routine fields and routes them, so people handle exceptions rather than data entry.',
    systems: 'Email, forms, ERP or CRM',
  },
  {
    title: 'Document processing',
    body: 'Extracts structured information from documents such as invoices or applications, with low-confidence fields flagged for review.',
    systems: 'Scanned or digital documents, finance or operations systems',
  },
  {
    title: 'Agents in business systems',
    body: 'Agents that look up records, prepare updates or place orders in approved systems, under controlled permissions and with approval steps.',
    systems: 'Internal APIs, ERP, e-commerce or order systems',
  },
];

export const AI_GOVERNANCE: { title: string; body: string }[] = [
  { title: 'Data access', body: 'The assistant sees only the sources you approve, and answers respect the permissions users already have.' },
  { title: 'Human approval', body: 'Actions that change records, spend money or contact customers can require a person to approve them first.' },
  { title: 'Security and privacy', body: 'We agree where data is processed and stored, which model providers are acceptable and what is logged, before building.' },
  { title: 'Integration', body: 'AI features connect to your existing systems through their APIs, so they fit current workflows and access controls.' },
  { title: 'Evaluation', body: 'Answers and actions are tested against agreed examples before launch and monitored afterwards.' },
];

export const AI_PROCESS: Step[] = [
  { title: 'Use-case review', body: 'Agree the task or decision the AI should support, who uses it and how success will be judged.' },
  { title: 'Data and feasibility', body: 'Review the sources, systems and constraints, and confirm the approach is workable before committing to a build.' },
  { title: 'Prototype', body: 'Build a working prototype against your own data and test it with real users and agreed examples.' },
  { title: 'Production build', body: 'Integrate with your systems, add permissions, approvals, logging and fallbacks, and launch.' },
  { title: 'Monitor and improve', body: 'Track quality, cost and usage, and improve prompts, retrieval and workflows as needs change.' },
];

/** Grouped by use. "Documented" items appear in PriFab's published case studies. */
export const AI_TECH: { group: string; items: string; documented: boolean }[] = [
  { group: 'Used in documented AI projects', items: 'AI/NLP recommendation logic, event-driven agent workflows, React.js and TypeScript chat interfaces, backend APIs for pricing, inventory and orders', documented: true },
  { group: 'Application and integration layer', items: 'Python, FastAPI, Node.js, REST and GraphQL APIs, React and React Native front ends', documented: true },
  { group: 'Typical building blocks we propose', items: 'Large language model APIs, embeddings and vector search, retrieval pipelines, document parsing and OCR, evaluation and monitoring', documented: false },
];

export const AI_FAQS: Faq[] = [
  {
    q: 'Has PriFab built AI solutions before?',
    a: 'Yes, as part of client delivery. A PriFab engineer led the module for an AI shopping assistant with product recommendations and automated purchasing, and another built the front end of an AI-enabled storefront, both through a technology partner. The other use cases on this page are solutions we scope and build with you, not existing PriFab products.',
  },
  {
    q: 'Can an AI assistant use our internal documents securely?',
    a: 'That is the usual design. The assistant is limited to the sources you approve, respects existing user permissions, and the hosting, model provider and logging are agreed with you before the build starts.',
  },
  {
    q: 'Will an AI agent act without anyone checking?',
    a: 'Only if you decide it should. We define which actions an agent may take and which need a person to approve them, and every action is logged.',
  },
  {
    q: 'Can you add AI to our existing ERP, CRM or application?',
    a: 'Usually, through the system’s APIs. We review what the system exposes during the feasibility step and tell you what is and is not practical.',
  },
  {
    q: 'How does an AI project start?',
    a: 'With a short use-case review. If the case holds up, we propose a prototype against your own data before any larger commitment.',
  },
];

export const AI_FORM_FIELDS: EnquiryField[] = [
  {
    id: 'useCase',
    label: 'AI use case',
    type: 'select',
    required: true,
    options: ['Knowledge assistant or RAG chatbot', 'Customer support assistant', 'AI agent or agentic workflow', 'Process automation', 'Document intelligence', 'AI search', 'AI in an existing application', 'Not sure yet'],
  },
  {
    id: 'stage',
    label: 'Project stage',
    type: 'select',
    required: true,
    options: ['Exploring ideas', 'Use case defined', 'Prototype exists', 'Ready to build for production', 'Improving an existing AI feature'],
  },
  { id: 'integrations', label: 'Required integrations', type: 'text', hint: 'For example SharePoint, Salesforce, SAP, a helpdesk or your own APIs.', maxLength: 300 },
  { id: 'timeline', label: 'Timeline', type: 'select', required: true, options: ['As soon as possible', 'Within 3 months', '3–6 months', 'Later than 6 months', 'Not sure yet'] },
  { id: 'details', label: 'Describe the problem you want AI to solve', type: 'textarea', required: true, rows: 5, maxLength: 3000, placeholder: 'Who will use it, what it should do, which data or systems are involved.' },
];
