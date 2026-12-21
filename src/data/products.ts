// PriFab's own software products. Names, descriptions and feature lists come
// from the existing prifabit.com Products page (repository source). "Payment
// processing" for VanSales is restored from that page ("Automated payment
// processing"). Problem, workflow and audience text restate the listed
// features and must be confirmed by PriFab (register D2, D5, D7). Unverified
// performance claims from the old site (e.g. "40% sales efficiency") are not
// used. Audience and value lines are plain restatements of the listed
// features; see docs/CONTENT_VERIFICATION_REGISTER.md section D.

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  audience: string;
  features: string[];
  value: string[];
  /** Contact form preset used by the demo CTA. */
  enquiry: string;
  /** Demo CTA label (standard wording, V3.2). Defaults to "Request a {name} demo". */
  demoLabel?: string;
  lead?: boolean;
  /** Products with a page of their own (e.g. /products/prifab-ats). Cards and links go there instead of an anchor on /products. */
  page?: string;
  /** Lead products only: the full showcase on /products. */
  showcase?: {
    problem: string;
    customers: string[];
    capabilityGroups: { title: string; items: string[] }[];
    workflow: { title: string; body: string }[];
  };
}

export const PRODUCTS: Product[] = [
  {
    id: 'vansales',
    name: 'VanSales',
    tagline: 'Mobile sales and distribution management',
    description:
      'A mobile sales solution for van sales and distribution teams, with messaging-bot inventory queries, real-time stock visibility, route planning and sales analytics.',
    audience: 'Distributors, wholesalers and FMCG companies with field and van sales teams',
    features: [
      'Inventory queries through messaging bots',
      'Real-time inventory tracking and alerts',
      'Route planning',
      'Customer relationship management',
      'Sales analytics and reporting',
      'Offline capability with cloud sync',
      'GPS tracking and geofencing',
      'Payment processing',
    ],
    value: [
      'One view of stock, orders and routes for office and field staff',
      'Sales teams keep working without a connection and sync later',
      'Managers see sales performance without waiting for manual reports',
    ],
    enquiry: 'product-vansales',
    demoLabel: 'Request a VanSales demo',
    lead: true,
    showcase: {
      problem:
        'When stock, routes and sales are kept on paper or in separate spreadsheets, van stock and the day\'s sales are reconciled only after the route, and managers see performance late.',
      customers: ['Distributors and wholesalers', 'FMCG companies with van or route sales', 'Field sales teams that often work without a connection'],
      capabilityGroups: [
        { title: 'Stock and inventory', items: ['Inventory queries through messaging bots', 'Real-time inventory tracking and alerts'] },
        { title: 'Routes and field teams', items: ['Route planning', 'GPS tracking and geofencing', 'Offline capability with cloud sync'] },
        { title: 'Customers, sales and payments', items: ['Customer relationship management', 'Payment processing', 'Sales analytics and reporting'] },
      ],
      workflow: [
        { title: 'Plan the route', body: 'Routes are planned before the van leaves, with customer details to hand.' },
        { title: 'Check stock on the van', body: 'Stock is tracked in real time, with alerts, and can be queried through a messaging bot.' },
        { title: 'Visit customers', body: 'Visits and sales are recorded against each customer, with GPS tracking and geofencing.' },
        { title: 'Keep working offline', body: 'The app works without a connection and syncs to the cloud when one is available.' },
        { title: 'Review performance', body: 'Managers see sales analytics and reports without waiting for manual summaries.' },
      ],
    },
  },
  {
    id: 'merchandising',
    name: 'Merchandising Solution',
    tagline: 'Retail execution and visual merchandising',
    description:
      'For retail chains and brands that need to check shelf compliance, manage planograms and run in-store tasks across many locations.',
    audience: 'Consumer brands, retail chains and merchandising agencies',
    features: ['Planogram management', 'Visual compliance monitoring', 'Photo verification', 'Brand consistency tracking', 'Task management', 'Performance dashboard', 'Multi-location support'],
    value: [
      'Photo evidence of shelf execution from every visit',
      'Store tasks assigned, tracked and closed in one place',
      'Compliance and performance visible across locations',
    ],
    enquiry: 'product-merchandising',
    demoLabel: 'Request a Merchandising demo',
    lead: true,
    showcase: {
      problem:
        'Brands and retail chains need to know that products are displayed as agreed in every store, but visit reports, photos and follow-up tasks are often scattered across messages and spreadsheets.',
      customers: ['Consumer brands', 'Retail chains', 'Merchandising agencies that manage many stores'],
      capabilityGroups: [
        { title: 'Planograms and shelf compliance', items: ['Planogram management', 'Visual compliance monitoring', 'Brand consistency tracking'] },
        { title: 'Store visits and tasks', items: ['Photo verification', 'Task management'] },
        { title: 'Oversight across locations', items: ['Performance dashboard', 'Multi-location support'] },
      ],
      workflow: [
        { title: 'Set the standard', body: 'Planograms define how products should be displayed in each store.' },
        { title: 'Assign store tasks', body: 'Visits and in-store tasks are assigned to merchandisers across locations.' },
        { title: 'Capture photo evidence', body: 'Merchandisers photograph the shelf during each visit.' },
        { title: 'Check compliance', body: 'Photos are reviewed against the planogram for visual and brand compliance.' },
        { title: 'Track performance', body: 'Compliance and task completion are visible on a dashboard for every location.' },
      ],
    },
  },
  {
    // Content source: owner-supplied product pack (facts.md), see src/data/prifabAts.ts and register section L.
    id: 'prifab-ats',
    name: 'PriFab ATS',
    tagline: 'IT staffing and recruitment management',
    description:
      'An applicant tracking and recruitment operations platform that connects administrators, managers, sales teams, HR screeners and external staffing vendors in one workflow.',
    audience: 'IT staffing companies, recruitment agencies and staff augmentation businesses',
    features: [
      'Job requirements and approvals',
      'Vendor portal and candidate submissions',
      'Duplicate candidate detection',
      'Screening slots and interview rounds',
      'Client candidate sharing',
      'AI-assisted screening',
      'Recruitment reports and SLA ageing',
    ],
    value: ['Requirements, vendor submissions, interviews and client sharing in one workflow'],
    enquiry: 'product-prifab-ats',
    demoLabel: 'Request a PriFab ATS demo',
    page: '/products/prifab-ats',
  },
  {
    id: 'hrms',
    name: 'HRMS',
    tagline: 'Human resource management',
    description: 'Employee lifecycle management covering onboarding, payroll, attendance, leave and performance.',
    audience: 'Small and mid-sized organisations managing HR processes in-house',
    features: ['Onboarding workflows', 'Payroll management', 'Biometric attendance integration', 'Performance evaluation', 'Leave management', 'Document portal', 'Compliance reporting'],
    value: ['HR records, attendance and payroll in one system'],
    enquiry: 'products',
  },
  {
    id: 'admission-fees',
    name: 'Admission and Fees Management',
    tagline: 'Education institution management',
    description: 'Admissions, fee collection and student information for schools and colleges, with bot-based answers to common enquiries.',
    audience: 'Schools, colleges and training institutes',
    features: ['Online admission portal', 'Automated fee collection and reminders', 'Student information system', 'Parent communication', 'Examination management', 'Bot support for enquiries'],
    value: ['Admissions and fee collection without paper forms'],
    enquiry: 'products',
  },
  {
    id: 'crm',
    name: 'CRM',
    tagline: 'Customer relationship management',
    description: 'Lead, pipeline and customer communication management for sales teams.',
    audience: 'Sales teams that need a simple shared pipeline',
    features: ['Lead management', 'Sales pipeline tracking', 'Customer communication hub', 'Task automation', 'Sales forecasting', 'Mobile access'],
    value: ['Leads, follow-ups and forecasts in one place'],
    enquiry: 'products',
  },
  {
    id: 'billing',
    name: 'Billing Software',
    tagline: 'Invoicing and billing',
    description: 'Invoicing, payment tracking and financial reporting with tax calculation and multi-currency support.',
    audience: 'Businesses that invoice customers in one or more currencies',
    features: ['Invoice generation', 'Payment tracking', 'Customer management', 'Financial reporting', 'Multi-currency support', 'Tax calculation'],
    value: ['Invoices, payments and tax in one record'],
    enquiry: 'products',
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const demoLabel = (p: Product) => p.demoLabel ?? `Request a ${p.name} demo`;
/** Where a product's details live: its own page, or its section on /products. */
export const productHref = (p: Product) => p.page ?? `/products#${p.id}`;
/** Where a product's demo request goes: the form on its own page, or the contact form preset. */
export const productDemoHref = (p: Product) => (p.page ? `${p.page}#demo` : `/contact?service=${p.enquiry}`);
