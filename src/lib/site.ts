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

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
}

// Order follows the agreed information architecture: Home (logo and mobile
// menu), About, Services, Solutions, Products, Industries, Insights, Contact.
// Case studies, technologies and careers are linked from the footer and pages.
export const PRIMARY_NAV: NavItem[] = [
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Custom software', href: '/services/custom-software-development' },
      { label: 'Enterprise applications', href: '/services/enterprise-application-development' },
      { label: 'Web applications', href: '/services/web-application-development' },
      { label: 'Mobile applications', href: '/services/mobile-app-development' },
      { label: 'UI/UX and product engineering', href: '/services/ui-ux-product-engineering' },
      { label: 'AI and data', href: '/services/ai-and-machine-learning' },
      { label: 'Cloud and modernisation', href: '/services/cloud-devops-modernisation' },
      { label: 'Maintenance and support', href: '/services/application-maintenance-support' },
      { label: 'Engineering support', href: '/staff-augmentation', note: 'Extend your team' },
      { label: 'All services', href: '/services' },
    ],
  },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];
