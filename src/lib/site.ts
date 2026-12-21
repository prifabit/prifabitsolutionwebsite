// Central company information. Everything here is taken from the existing
// prifabit.com codebase. Items marked CONFIRM are listed in the
// outstanding-approvals register and must be checked by PriFab before launch.

export const SITE_URL = 'https://prifabit.com';
export const COMPANY_NAME = 'PriFab IT Solutions';

export const CONTACT = {
  email: 'info@prifabit.com', // CONFIRM: existing site also shows contact@prifabit.com
  careersEmail: 'hr@prifabit.com',
  phone: '+91 78800 97779',
  phoneHref: 'tel:+917880097779',
  whatsappHref: 'https://wa.me/917880097779',
  hours: 'Monday to Friday, 10:00 to 19:00 IST',
} as const;

// CONFIRM: LinkedIn company URL is taken from the existing seed data and
// structured data; it has not been verified against a live page.
export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/prifab-it-solutions',
} as const;

export interface Office {
  label: string;
  city: string;
  address: string;
  phone?: string;
  phoneHref?: string;
}

// Offices as listed on the existing contact page.
// CONFIRM: Dubai and UK addresses need confirmation before launch
// (the UK entry has no building number or postcode).
export const OFFICES: Office[] = [
  {
    label: 'Corporate office',
    city: 'Indore, India',
    address: 'Office 202-B, Radhika Premier, Mahalaxmi Nagar Main Road, Indore 452010',
    phone: '+91 731 2999008',
    phoneHref: 'tel:+917312999008',
  },
  {
    label: 'Registered office',
    city: 'Nanded, India',
    address: 'G-01, Freedom Fighter Nagar, Near Water Tank, Nanded, Maharashtra 431603',
    phone: '+91 78800 97779',
    phoneHref: 'tel:+917880097779',
  },
  {
    label: 'Dubai',
    city: 'Dubai, UAE',
    address: 'Office 1304, The One Tower, Barsha Heights, Dubai, United Arab Emirates',
  },
  {
    label: 'United Kingdom',
    city: 'Coventry, UK',
    // Street address withheld until a full, verified address is supplied.
    address: 'Coventry, United Kingdom. Contact by phone or email.',
    phone: '+44 7799 517086',
    phoneHref: 'tel:+447799517086',
  },
];

export interface NavLinkItem {
  label: string;
  href: string;
  /** Short helper text shown under the label in desktop menus. */
  note?: string;
}

export interface NavGroup {
  heading?: string;
  links: NavLinkItem[];
}

export interface NavItem {
  /** Stable key, used for element ids (`${key}-menu`). */
  key: string;
  label: string;
  /** Landing page for the section; shown as the "All …" link in the menu. */
  href: string;
  groups?: NavGroup[];
  /** Label for the section landing link at the foot of the menu. */
  allLabel?: string;
  /** Wide, multi-column panel (Services). Other menus are single-column dropdowns. */
  mega?: boolean;
  /** Paths (prefixes) that mark this section as active. */
  match: string[];
}

/*
 * Primary navigation (V3.2). Five sections plus the "Book a consultation" CTA.
 * Information architecture benchmarked against orangebitsindia.com (menu
 * depth and grouping only; no labels, layout or styling copied). Every link
 * points to an existing page or section: no placeholder pages. Labels are
 * written here, not imported from src/data, so the header does not pull the
 * service and solution data into the main bundle.
 */
export const PRIMARY_NAV: NavItem[] = [
  {
    key: 'services',
    label: 'Services',
    href: '/services',
    allLabel: 'All services',
    mega: true,
    match: ['/services', '/staff-augmentation', '/hire-developers'],
    groups: [
      {
        heading: 'Build software',
        links: [
          { label: 'Custom software development', href: '/services/custom-software-development' },
          { label: 'Web application development', href: '/services/web-application-development' },
          { label: 'Mobile app development', href: '/services/mobile-app-development' },
          { label: 'Enterprise software development', href: '/services/enterprise-application-development' },
          { label: 'E-commerce development', href: '/services/ecommerce-development' },
          { label: 'UI/UX and product engineering', href: '/services/ui-ux-product-engineering' },
        ],
      },
      {
        heading: 'Modernise and automate',
        links: [
          { label: 'AI and data solutions', href: '/services/ai-and-machine-learning' },
          { label: 'Digital transformation', href: '/services/digital-transformation' },
          { label: 'Cloud and application modernisation', href: '/services/cloud-devops-modernisation' },
        ],
      },
      {
        heading: 'Support and extend',
        links: [
          { label: 'Application maintenance and support', href: '/services/application-maintenance-support' },
          { label: 'Engineering support', href: '/staff-augmentation', note: 'Engineering capacity for your own team' },
          { label: 'Hire a developer', href: '/hire-developers', note: 'Developers, dedicated teams or a project' },
        ],
      },
    ],
  },
  {
    key: 'solutions',
    label: 'Solutions',
    href: '/solutions',
    allLabel: 'All solutions',
    match: ['/solutions'],
    groups: [
      {
        links: [
          { label: 'Sales, distribution and retail execution', href: '/solutions#sales-distribution', note: 'With VanSales and Merchandising' },
          { label: 'Business process automation', href: '/solutions#business-automation' },
          { label: 'Enterprise and workflow applications', href: '/solutions#enterprise-workflow' },
          { label: 'SaaS and digital platforms', href: '/solutions#digital-platforms' },
          { label: 'HR and internal operations', href: '/solutions#hr-operations' },
          { label: 'Data and AI-enabled solutions', href: '/solutions#data-ai' },
          { label: 'Education management', href: '/solutions#education' },
        ],
      },
    ],
  },
  {
    key: 'products',
    label: 'Products',
    href: '/products',
    allLabel: 'All products',
    match: ['/products'],
    groups: [
      {
        links: [
          { label: 'VanSales', href: '/products#vansales', note: 'Field and van sales, stock and routes' },
          { label: 'Merchandising Solution', href: '/products#merchandising', note: 'Retail execution and shelf compliance' },
          { label: 'PriFab ATS', href: '/products/prifab-ats', note: 'IT staffing and recruitment management' },
          { label: 'Business management tools', href: '/products#more-products', note: 'HRMS, CRM, billing, admissions' },
        ],
      },
      {
        heading: 'See a product in use',
        links: [
          { label: 'Request a VanSales demo', href: '/contact?service=product-vansales' },
          { label: 'Request a Merchandising demo', href: '/contact?service=product-merchandising' },
          { label: 'Request a PriFab ATS demo', href: '/products/prifab-ats#demo' },
        ],
      },
    ],
  },
  { key: 'industries', label: 'Industries', href: '/industries', match: ['/industries'] },
  {
    key: 'company',
    label: 'Company',
    href: '/about',
    allLabel: 'About PriFab',
    match: ['/about', '/case-studies', '/technologies', '/careers', '/blog', '/contact'],
    groups: [
      {
        links: [
          { label: 'About us', href: '/about' },
          { label: 'How we deliver', href: '/#approach' },
          { label: 'Case studies', href: '/case-studies' },
          { label: 'Technology expertise', href: '/technologies' },
          { label: 'Careers', href: '/careers' },
          { label: 'Insights', href: '/blog' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
  },
];

/** The site-wide call to action, used in the header and mobile menu. */
export const PRIMARY_CTA = { label: 'Book a consultation', href: '/contact?service=consultation' };

/*
 * Standard calls to action (V3.2 brief, section 7). Use these labels and
 * destinations wherever the action appears, so wording stays consistent.
 */
export const CTAS = {
  consultation: PRIMARY_CTA,
  vansalesDemo: { label: 'Request a VanSales demo', href: '/contact?service=product-vansales' },
  merchandisingDemo: { label: 'Request a Merchandising demo', href: '/contact?service=product-merchandising' },
  /** The PriFab ATS demo form is on the product page itself. */
  atsDemo: { label: 'Request a PriFab ATS demo', href: '/products/prifab-ats#demo' },
  contact: { label: 'Contact PriFab', href: '/contact' },
  softwareProject: { label: 'Discuss a software project', href: '/contact?service=custom-software-development' },
} as const;
