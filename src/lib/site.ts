// Central company information. Everything here is taken from the existing
// prifabit.com codebase. Items marked CONFIRM are listed in the
// outstanding-approvals register and must be checked by PriFab before launch.

export const SITE_URL = 'https://prifabit.com';
export const COMPANY_NAME = 'PriFab IT Solutions';

/**
 * Pre-launch hosts (beta.prifabit.com and any other beta.* host) must not be
 * indexed. Pages there get a noindex robots tag in the browser; the matching
 * X-Robots-Tag response header is set in public/.htaccess. The production
 * domain is never matched.
 */
export function isPreLaunchHost(hostname: string): boolean {
  return /^beta\./i.test(hostname);
}

export const CONTACT = {
  email: 'info@prifabit.com', // CONFIRM: existing site also shows contact@prifabit.com
  careersEmail: 'hr@prifabit.com',
  phone: '+91 78800 97779',
  phoneHref: 'tel:+917880097779',
  whatsappHref: 'https://wa.me/917880097779',
  hours: 'Monday to Friday, 10:00 to 19:00 IST',
} as const;

// LinkedIn company page, supplied by PriFab (December 2026).
export const SOCIAL = {
  linkedin: 'https://in.linkedin.com/company/prifabitsolutions',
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
  /** Makes the group heading a link (the pillar page in the Services menu). */
  href?: string;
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
  /** Shown in the desktop bar only from 1280 px (the header CTA covers it below). */
  wideOnly?: boolean;
}

/*
 * Primary navigation (four-pillar repositioning, December 2026). The Services
 * menu shows the four pillars in the owner's order: AI Engineering, Staff
 * Augmentation, Software Engineering, Data Services. Every link points to an
 * existing page or section: no placeholder pages. Labels are written here, not
 * imported from src/data, so the header does not pull page data into the
 * main bundle.
 */
export const PRIMARY_NAV: NavItem[] = [
  {
    key: 'services',
    label: 'Services',
    href: '/services',
    allLabel: 'All services',
    mega: true,
    match: ['/services', '/hire-developers'],
    groups: [
      {
        heading: 'AI Engineering',
        href: '/services/ai-engineering',
        links: [
          { label: 'RAG chatbots and knowledge assistants', href: '/services/ai-engineering#offerings' },
          { label: 'AI agents and workflow automation', href: '/services/ai-engineering#use-cases' },
          { label: 'Security, data access and approvals', href: '/services/ai-engineering#governance' },
          { label: 'Discuss an AI project', href: '/services/ai-engineering#enquiry' },
        ],
      },
      {
        heading: 'Staff Augmentation',
        href: '/services/staff-augmentation',
        links: [
          { label: 'Hire developers', href: '/hire-developers', note: 'React, Node.js, Python, React Native and more' },
          { label: 'Dedicated development teams', href: '/services/dedicated-development-teams' },
          { label: 'Project and workstream delivery', href: '/services/it-outsourcing' },
        ],
      },
      {
        heading: 'Software Engineering',
        href: '/services/software-engineering',
        links: [
          { label: 'Custom software development', href: '/services/custom-software-development' },
          { label: 'Web application development', href: '/services/web-application-development' },
          { label: 'Mobile app development', href: '/services/mobile-app-development' },
          { label: 'Enterprise software development', href: '/services/enterprise-application-development' },
          { label: 'Cloud and modernisation', href: '/services/cloud-devops-modernisation' },
          { label: 'Maintenance and support', href: '/services/application-maintenance-support' },
        ],
      },
      {
        heading: 'Data Services',
        href: '/services/data-services',
        links: [
          { label: 'Image and video annotation', href: '/services/data-services#annotation' },
          { label: 'Text, audio and document data', href: '/services/data-services#annotation' },
          { label: 'Quality review process', href: '/services/data-services#quality' },
          { label: 'Discuss a data project', href: '/services/data-services#enquiry' },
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
          { label: 'Asset Management Platform', href: '/products#asset-platform', note: 'Asset tagging, custody and scanning' },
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
  { key: 'case-studies', label: 'Case Studies', href: '/case-studies', match: ['/case-studies'] },
  {
    key: 'company',
    label: 'About Us',
    href: '/about',
    allLabel: 'About PriFab',
    match: ['/about', '/technologies', '/careers', '/solutions'],
    groups: [
      {
        links: [
          { label: 'About us', href: '/about' },
          { label: 'How we deliver', href: '/about#approach' },
          { label: 'Technology expertise', href: '/technologies' },
          { label: 'Solutions by business problem', href: '/solutions' },
          { label: 'Careers', href: '/careers' },
        ],
      },
    ],
  },
  { key: 'insights', label: 'Insights', href: '/blog', match: ['/blog', '/insights'] },
  { key: 'contact', label: 'Contact', href: '/contact', match: ['/contact'], wideOnly: true },
];

/** The site-wide call to action, used in the header and mobile menu. */
export const PRIMARY_CTA = { label: 'Discuss your project', href: '/contact?service=consultation' };

/** Secondary header action (Staff Augmentation conversion page). */
export const HIRE_CTA = { label: 'Hire developers', href: '/hire-developers' };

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
  hire: HIRE_CTA,
  aiProject: { label: 'Discuss an AI project', href: '/services/ai-engineering#enquiry' },
  dataProject: { label: 'Discuss a data project', href: '/services/data-services#enquiry' },
  softwareProject: { label: 'Discuss a software project', href: '/services/software-engineering#enquiry' },
} as const;
