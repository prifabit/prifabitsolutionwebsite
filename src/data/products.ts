// PriFab's own software products. Names, descriptions and feature lists come
// from the existing prifabit.com Products page (repository source). Unverified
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
  /** Contact form preset used by "Request a demo". */
  enquiry: string;
  lead?: boolean;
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
    ],
    value: [
      'One view of stock, orders and routes for office and field staff',
      'Sales teams keep working without a connection and sync later',
      'Managers see sales performance without waiting for manual reports',
    ],
    enquiry: 'product-vansales',
    lead: true,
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
    lead: true,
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
