// PriFab's own software products. Names, descriptions and feature lists come
// from the existing prifabit.com Products page (repository source). "Payment
// processing" for VanSales is restored from that page ("Automated payment
// processing"). Problem, workflow and audience text restate the listed
// features and must be confirmed by PriFab (register D2, D5, D7). Unverified
// performance claims from the old site (e.g. "40% sales efficiency") are not
// used. Audience and value lines are plain restatements of the listed
// features; see docs/CONTENT_VERIFICATION_REGISTER.md section D.

/**
 * A real product screenshot. `src` has no extension or width: files live in
 * public/ as `${src}-${w}.webp`, at 1600 and 960 (desktop) or 780 and 390
 * (mobile) pixels wide. Screenshots must use demo data only.
 */
export interface ProductScreen {
  src: string;
  device?: 'desktop' | 'mobile';
  width: number;
  height: number;
  alt: string;
  caption: string;
}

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
  /** Lead products only: the full showcase on /products. */
  showcase?: {
    problem: string;
    customers: string[];
    capabilityGroups: { title: string; items: string[] }[];
    workflow: { title: string; body: string }[];
    /** Real product screenshot shown beside the positioning (approved by PriFab). */
    hero?: ProductScreen;
    /** Further real screenshots, shown under the capabilities. */
    screens?: ProductScreen[];
  };
}

export const PRODUCTS: Product[] = [
  {
    // VanSales facts come from PriFab's product evidence pack (December 2026),
    // compiled from the VanSales codebase: only features marked "Live" there
    // are listed. Partial or planned items (live FTA e-invoicing, direct ERP
    // connectors, AI shelf analysis, Bluetooth printing, multi-company) are
    // deliberately left out. Register D2, D7, D10.
    id: 'vansales',
    name: 'VanSales',
    tagline: 'Field sales and van distribution management',
    description:
      'A web back office and an offline-capable mobile app for distributors that run delivery vans. VanSales connects warehouse stock, van loads, order capture, VAT invoicing, collections and the end-of-day settlement in one system.',
    audience: 'FMCG distributors and wholesalers with van and field sales teams',
    features: [
      'Orders and VAT invoices, with English and Arabic print layouts',
      'Van stock, load requests and van-to-van transfers',
      'Beat plans and journey plans with GPS and geofence check-in',
      'Collections by cash, cheque, card and bank transfer',
      'Sales returns with photo evidence',
      'End-of-day cash and stock settlement',
      'Offline order capture on Android and iOS, with sync',
      'Operational reports with CSV export',
    ],
    value: [
      'Warehouse stock, van stock and field sales in one system instead of separate spreadsheets',
      'Field executives keep taking orders without a connection, and records sync when it returns',
      'Each day closes with a cash and stock settlement that the back office approves',
    ],
    enquiry: 'product-vansales',
    demoLabel: 'Request a VanSales demo',
    lead: true,
    showcase: {
      problem:
        'When orders are written on paper, van stock is counted by hand and sales sit in separate spreadsheets, nobody can see what is on each van, and cash and stock are reconciled late.',
      customers: ['FMCG distributors and wholesalers', 'Companies running delivery vans from a warehouse', 'Field sales teams that often work without a connection'],
      capabilityGroups: [
        { title: 'Stock and warehouse', items: ['Van stock and load requests', 'Van-to-van transfers and van unload', 'Warehouses, goods received notes and a stock ledger', 'Stock reconciliation'] },
        { title: 'Field sales and routes', items: ['Beat plans and journey plans', 'GPS and geofence check-in at outlets', 'Orders with VAT, offline on Android and iOS', 'Returns with photo evidence'] },
        { title: 'Finance and control', items: ['VAT invoices in English and Arabic', 'Collections, credit notes and receivables', 'End-of-day cash and stock settlement', 'Operational reports with CSV export'] },
      ],
      workflow: [
        { title: 'Load the van', body: 'The warehouse approves a load request and the field executive starts the shift on the mobile app.' },
        { title: 'Follow the beat plan', body: 'The executive works through the day\'s beat plan and checks in at each outlet with GPS and geofence verification.' },
        { title: 'Take orders', body: 'Orders are created online or offline, with VAT calculated and an invoice or receipt preview.' },
        { title: 'Collect and record returns', body: 'Payments and returns with photo evidence are recorded against the customer\'s invoices.' },
        { title: 'Sync and settle', body: 'Offline records sync to the server, and the executive submits closing cash and van stock counts for approval.' },
      ],
      hero: {
        src: '/products/vansales/dashboard',
        width: 1600,
        height: 1000,
        alt: 'VanSales back office dashboard showing revenue, active orders, active vans, a fleet tracking map and recent collections and orders.',
        caption: 'VanSales back office: the Command Center dashboard. Demo data.',
      },
      screens: [
        { src: '/products/vansales/van-stock', device: 'desktop', width: 1600, height: 1000, alt: 'Van Stock Management screen listing products with the current stock on a field executive\'s van, and load request buttons.', caption: 'Van stock for each field executive, with load requests.' },
        { src: '/products/vansales/company-settings', device: 'desktop', width: 1600, height: 1000, alt: 'Company Settings screen with English and Arabic company name and address fields, a Tax Registration Number field and a bilingual invoices switch.', caption: 'Company settings, with English and Arabic invoice details.' },
        { src: '/products/vansales/mobile-dashboard', device: 'mobile', width: 780, height: 1688, alt: 'Mobile app home screen with sync status, an End Your Day button, and today\'s revenue, orders, customers and products.', caption: 'Field app: the day at a glance.' },
        { src: '/products/vansales/mobile-orders', device: 'mobile', width: 780, height: 1688, alt: 'Mobile orders list with order numbers, store names, dates, statuses and totals.', caption: 'Field app: orders and their status.' },
        { src: '/products/vansales/mobile-customers', device: 'mobile', width: 780, height: 1688, alt: 'Mobile customers list with account codes, phone numbers and outstanding balances.', caption: 'Field app: customers and balances.' },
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
