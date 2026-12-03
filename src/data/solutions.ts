// Business solution areas. Each one describes a problem PriFab addresses,
// links to the services that deliver it, and to any PriFab product that
// covers it. No client claims, metrics or outcomes are made here.

export interface Solution {
  id: string;
  name: string;
  problem: string;
  approach: string;
  examples: string[];
  services: string[]; // service slugs
  products?: string[]; // product ids
  cta: { label: string; to: string };
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'business-automation',
    name: 'Business process automation',
    problem: 'Approvals, data entry and hand-offs that run on spreadsheets, email and manual re-keying.',
    approach: 'We map the process, then replace the manual steps with workflows, integrations and simple internal tools.',
    examples: ['Approval and request workflows', 'Document and data capture', 'Integration between existing systems', 'Scheduled reports and alerts'],
    services: ['custom-software-development', 'digital-transformation'],
    cta: { label: 'Discuss a process to automate', to: '/contact?service=digital-transformation' },
  },
  {
    id: 'enterprise-workflow',
    name: 'Enterprise and workflow applications',
    problem: 'Line-of-business systems that are hard to change, slow, or no longer fit how teams work.',
    approach: 'Role-based applications, dashboards and portals designed around your workflows and connected to the systems you keep.',
    examples: ['Operations and back-office systems', 'Analytics dashboards', 'Customer and partner portals', 'Modernisation of legacy applications'],
    services: ['enterprise-application-development', 'cloud-devops-modernisation'],
    cta: { label: 'Plan an enterprise application', to: '/contact?service=enterprise-application-development' },
  },
  {
    id: 'digital-platforms',
    name: 'SaaS and digital platforms',
    problem: 'A new product, marketplace or customer-facing platform that has to launch and then keep improving.',
    approach: 'Product discovery, UX, web and mobile engineering, and the cloud foundations to run and scale the platform.',
    examples: ['SaaS products and MVPs', 'Marketplaces and listing platforms', 'E-commerce storefronts', 'Customer mobile apps'],
    services: ['ui-ux-product-engineering', 'web-application-development', 'mobile-app-development', 'ecommerce-development'],
    cta: { label: 'Talk through your product idea', to: '/contact?service=ui-ux-product-engineering' },
  },
  {
    id: 'sales-distribution',
    name: 'Sales, distribution and retail execution',
    problem: 'Field sales, van sales and merchandising teams without real-time visibility of stock, orders and store execution.',
    approach: 'PriFab VanSales and the Merchandising Solution, configured for your routes, catalogue and stores, or a custom build where those do not fit.',
    examples: ['Van and route sales', 'Inventory visibility', 'Shelf and planogram compliance', 'Field team tracking'],
    services: ['mobile-app-development', 'custom-software-development'],
    products: ['vansales', 'merchandising'],
    cta: { label: 'Request a VanSales demo', to: '/contact?service=product-vansales' },
  },
  {
    id: 'hr-operations',
    name: 'HR and internal operations',
    problem: 'Attendance, leave, payroll and employee records spread across separate tools.',
    approach: 'PriFab HRMS for the core HR processes, extended or integrated where your organisation needs it.',
    examples: ['Onboarding', 'Attendance and leave', 'Payroll', 'Performance reviews'],
    services: ['custom-software-development'],
    products: ['hrms'],
    cta: { label: 'Ask about HRMS', to: '/contact?service=products' },
  },
  {
    id: 'data-ai',
    name: 'Data and AI-enabled solutions',
    problem: 'Data that exists but is hard to use, and AI ideas that need a practical, governed route into production.',
    approach: 'Data pipelines, reporting, data annotation and AI features built into the products your teams already use.',
    examples: ['Reporting and analytics', 'Data pipelines', 'AI assistants and recommendations', 'Training data preparation'],
    services: ['ai-and-machine-learning', 'data-engineering-and-annotation'],
    cta: { label: 'Discuss a data or AI project', to: '/contact?service=ai-and-machine-learning' },
  },
  {
    id: 'education',
    name: 'Education management',
    problem: 'Admissions, fees and parent communication handled on paper or in disconnected systems.',
    approach: 'PriFab Admission and Fees Management, with bot support for common enquiries.',
    examples: ['Online admissions', 'Fee collection and reminders', 'Student records', 'Parent communication'],
    services: ['web-application-development'],
    products: ['admission-fees'],
    cta: { label: 'Ask about admissions software', to: '/contact?service=products' },
  },
];
