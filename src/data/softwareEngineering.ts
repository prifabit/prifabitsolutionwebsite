// Software Engineering pillar (/services/software-engineering). Owner brief,
// December 2026. Categories link to the existing specialist pages where one
// exists; the others are described here only. Register: section L.

import type { EnquiryField } from '../components/forms/ServiceEnquiryForm';
import type { Faq } from '../components/ui/FaqList';

export const SOFTWARE_CATEGORIES: { title: string; body: string; href?: string }[] = [
  { title: 'Custom software development', body: 'Internal platforms, portals and tools designed around how your business works.', href: '/services/custom-software-development' },
  { title: 'Web application development', body: 'Dashboards, portals and customer-facing applications in React, Next.js and Angular.', href: '/services/web-application-development' },
  { title: 'Mobile application development', body: 'iOS and Android apps, cross-platform or native, with payments, offline support and CI/CD.', href: '/services/mobile-app-development' },
  { title: 'SaaS and product development', body: 'Multi-user products taken from first release to a platform that can grow, with product engineering throughout.' },
  { title: 'Enterprise application development', body: 'Systems that fit existing security, governance and release processes in larger organisations.', href: '/services/enterprise-application-development' },
  { title: 'API development and system integrations', body: 'REST and GraphQL APIs, and integrations with payment providers, identity providers and third-party systems.' },
  { title: 'ERP and CRM extensions', body: 'Custom modules, integrations and portals around the ERP or CRM you already run.' },
  { title: 'Workflow automation', body: 'Manual, paper-based or email-driven processes moved into connected software, one workflow at a time.', href: '/services/digital-transformation' },
  { title: 'Cloud application development', body: 'Applications built for AWS or Azure, including serverless services and automated pipelines.', href: '/services/cloud-devops-modernisation' },
  { title: 'Legacy application modernisation', body: 'Step-by-step refactoring of applications that have become hard to change, without a risky full rewrite.', href: '/services/cloud-devops-modernisation' },
  { title: 'Maintenance and technical support', body: 'Bug fixes, dependency and security updates, monitoring and planned enhancements.', href: '/services/application-maintenance-support' },
  { title: 'UI/UX and product engineering', body: 'Discovery, interface design, prototypes and design systems, built by engineers who ship them.', href: '/services/ui-ux-product-engineering' },
];

export const SOFTWARE_FAQS: Faq[] = [
  {
    q: 'Do you take on complete projects or only add developers?',
    a: 'Both. We can plan, build and test a defined project against agreed milestones, or add developers to your own team through Staff Augmentation.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'The technologies used in our documented projects are listed on this page by engineering use: React, TypeScript and React Native on the front end, Node.js, Express.js, FastAPI and GraphQL on the back end, PostgreSQL, and AWS and GitHub Actions for delivery. The full list is on our Technology page.',
  },
  {
    q: 'Can you work on an application another team built?',
    a: 'Yes. Several of our case studies began with an undocumented system handed over by a different team. We start with a code and infrastructure review.',
  },
  {
    q: 'Where is PriFab based?',
    a: 'In India, with offices in Indore and Nanded. We work with clients in India and internationally, agreeing overlap with your working hours.',
  },
];

export const SOFTWARE_FORM_FIELDS: EnquiryField[] = [
  {
    id: 'projectType',
    label: 'Project type',
    type: 'select',
    required: true,
    options: ['New web application', 'New mobile application', 'SaaS or product development', 'Enterprise application', 'APIs or system integration', 'ERP or CRM extension', 'Modernising an existing application', 'Maintenance and support', 'Something else'],
  },
  { id: 'timeline', label: 'Timeline', type: 'select', required: true, options: ['As soon as possible', 'Within 3 months', '3–6 months', 'Later than 6 months', 'Not sure yet'] },
  { id: 'requirements', label: 'Requirements', type: 'textarea', required: true, rows: 5, maxLength: 3000, placeholder: 'What the software should do, who uses it and the systems it must work with.' },
  { id: 'additional', label: 'Additional information', type: 'textarea', rows: 3, maxLength: 1500, placeholder: 'Budget range, existing code, preferred technologies or anything else that helps.' },
];
