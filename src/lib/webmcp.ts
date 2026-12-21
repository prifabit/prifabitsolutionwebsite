/*
 * WebMCP tools for in-browser AI agents (agent readiness, December 2026).
 *
 * Registered once on page load through the WebMCP API
 * (document.modelContext.registerTool; older builds expose it on navigator).
 * Browsers without WebMCP skip this silently. Every tool is read-only or only
 * opens a page: nothing is submitted or stored for the visitor. The enquiry
 * tool opens the contact form with a topic chosen; the person still fills in
 * and sends the form.
 *
 * Page data is imported only when a tool runs, so the main bundle does not grow.
 */
import { COMPANY_NAME, CONTACT, OFFICES, SITE_URL, SOCIAL } from './site';

interface ToolAnnotations {
  readOnlyHint?: boolean;
  untrustedContentHint?: boolean;
  consequentialHint?: boolean;
}

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: ToolAnnotations;
  execute: (input: Record<string, unknown>) => Promise<string> | string;
}

interface ModelContext {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => unknown;
}

const NO_INPUT = { type: 'object', properties: {}, additionalProperties: false };
const READ_ONLY: ToolAnnotations = { readOnlyHint: true };
const json = (value: unknown) => JSON.stringify(value, null, 2);
const abs = (path: string) => `${SITE_URL}${path}`;

/** Pages an agent may open with open_page (real routes only). */
const PAGES: Record<string, string> = {
  home: '/',
  services: '/services',
  'ai-engineering': '/services/ai-engineering',
  'staff-augmentation': '/services/staff-augmentation',
  'software-engineering': '/services/software-engineering',
  'data-services': '/services/data-services',
  'hire-developers': '/hire-developers',
  solutions: '/solutions',
  products: '/products',
  industries: '/industries',
  technologies: '/technologies',
  'case-studies': '/case-studies',
  about: '/about',
  careers: '/careers',
  blog: '/blog',
  contact: '/contact',
  terms: '/terms',
  'privacy-policy': '/privacy-policy',
  'cookie-policy': '/cookie-policy',
};

/** Contact form topics (values of SERVICE_OPTIONS in components/forms/ContactForm.tsx). */
const ENQUIRY_TOPICS = [
  'consultation',
  'ai-engineering',
  'staff-augmentation',
  'software-engineering',
  'data-services',
  'product-vansales',
  'product-merchandising',
  'products',
  'other',
];

const TOOLS: WebMcpTool[] = [
  {
    name: 'get_company_profile',
    description: `What ${COMPANY_NAME} does and how to contact it: email, phone, office addresses, public profiles and the about, contact and legal pages.`,
    inputSchema: NO_INPUT,
    annotations: READ_ONLY,
    execute: () =>
      json({
        name: COMPANY_NAME,
        url: abs('/'),
        summary:
          'India-based technology and engineering company offering AI engineering, staff augmentation, software engineering and data services, and building its own business software such as VanSales.',
        email: CONTACT.email,
        phone: CONTACT.phone,
        hours: CONTACT.hours,
        enquiryForm: abs('/contact'),
        offices: OFFICES.map(({ label, city, address, phone }) => ({ label, city, address, phone })),
        profiles: Object.values(SOCIAL),
        pages: { about: abs('/about'), contact: abs('/contact'), terms: abs('/terms'), privacy: abs('/privacy-policy') },
      }),
  },
  {
    name: 'list_services',
    description: 'List PriFab services: the four pillars (AI engineering, staff augmentation, software engineering, data services) and the specialist services, with page links.',
    inputSchema: NO_INPUT,
    annotations: READ_ONLY,
    execute: async () => {
      const [{ PILLARS }, { SERVICES }] = await Promise.all([import('../data/pillars'), import('../data/services')]);
      return json([
        ...PILLARS.map((p) => ({ name: p.name, summary: p.summary, capabilities: p.capabilities, url: abs(p.href) })),
        ...SERVICES.filter((s) => s.href.startsWith('/services/')).map((s) => ({ name: s.name, summary: s.summary, url: abs(s.href) })),
      ]);
    },
  },
  {
    name: 'list_products',
    description: "List PriFab's own business software products (such as VanSales and the Merchandising Solution) with who they are for and their features.",
    inputSchema: NO_INPUT,
    annotations: READ_ONLY,
    execute: async () => {
      const { PRODUCTS } = await import('../data/products');
      return json(PRODUCTS.map((p) => ({ name: p.name, tagline: p.tagline, description: p.description, audience: p.audience, features: p.features, url: abs('/products') })));
    },
  },
  {
    name: 'search_case_studies',
    description: 'Search PriFab case studies by keyword (industry, technology or problem). Leave the query empty to list all of them.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', maxLength: 100, description: 'Keyword, for example "retail", "Tableau" or "mobile".' } },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    execute: async (input) => {
      const { CASE_STUDIES } = await import('../data/caseStudies');
      const query = typeof input.query === 'string' ? input.query.trim().toLowerCase().slice(0, 100) : '';
      const matches = CASE_STUDIES.filter((c) => !query || [c.title, c.industry, c.solutionType, c.platform, c.summary].join(' ').toLowerCase().includes(query));
      return json(matches.map((c) => ({ title: c.title, industry: c.industry, solutionType: c.solutionType, summary: c.summary, url: abs(`/case-studies/${c.slug}`) })));
    },
  },
  {
    name: 'open_page',
    description: 'Open a page of the PriFab website in this tab.',
    inputSchema: {
      type: 'object',
      properties: { page: { type: 'string', enum: Object.keys(PAGES), description: 'The page to open.' } },
      required: ['page'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    execute: (input) => {
      const path = PAGES[String(input.page)];
      if (!path) return `Unknown page. Choose one of: ${Object.keys(PAGES).join(', ')}.`;
      window.location.assign(path);
      return `Opening ${abs(path)}`;
    },
  },
  {
    name: 'start_enquiry',
    description:
      'Open the PriFab contact form with a topic chosen, so the person can describe their project or request a product demo. The person fills in and sends the form themselves.',
    inputSchema: {
      type: 'object',
      properties: { topic: { type: 'string', enum: ENQUIRY_TOPICS, description: 'What the enquiry is about.' } },
      required: ['topic'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    execute: (input) => {
      const topic = ENQUIRY_TOPICS.includes(String(input.topic)) ? String(input.topic) : 'consultation';
      window.location.assign(`/contact?service=${encodeURIComponent(topic)}`);
      return `Opening the contact form (${topic}). The person completes and sends it; you can also email ${CONTACT.email}.`;
    },
  },
];

export function registerWebMcpTools() {
  if (typeof window === 'undefined') return;
  const targets = [(document as unknown as { modelContext?: ModelContext }).modelContext, (navigator as unknown as { modelContext?: ModelContext }).modelContext];
  const contexts = [...new Set(targets.filter((c): c is ModelContext => Boolean(c && typeof c.registerTool === 'function')))];
  for (const context of contexts) {
    for (const tool of TOOLS) {
      try {
        // registerTool may return a promise; a rejected registration must not break the page.
        Promise.resolve(context.registerTool(tool)).catch(() => undefined);
      } catch {
        // Already registered or not allowed here: ignore.
      }
    }
  }
}
