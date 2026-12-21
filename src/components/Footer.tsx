import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from './brand/BrandLogo';
import CookieSettingsLink from './privacy/CookieSettingsLink';
import PillarIcon from './visual/PillarIcon';
import { CONTACT, CTAS, OFFICES, SOCIAL } from '../lib/site';
import { PILLARS } from '../data/pillars';

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'AI Engineering', href: '/services/ai-engineering' },
      { label: 'Staff Augmentation', href: '/services/staff-augmentation' },
      { label: 'Software Engineering', href: '/services/software-engineering' },
      { label: 'Data Services', href: '/services/data-services' },
      { label: 'Hire developers', href: '/hire-developers' },
      { label: 'Dedicated development teams', href: '/services/dedicated-development-teams' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'VanSales', href: '/products#vansales' },
      { label: 'Merchandising Solution', href: '/products#merchandising' },
      { label: 'Asset Management Platform', href: '/products#asset-platform' },
      { label: 'PriFab ATS', href: '/products/prifab-ats' },
      { label: 'All products', href: '/products' },
      { label: 'Solutions by problem', href: '/solutions' },
    ],
  },
  {
    title: 'Case studies',
    links: [
      { label: 'Enterprise analytics', href: '/case-studies/enterprise-analytics-performance' },
      { label: 'UAE property platform', href: '/case-studies/real-estate-property-platform' },
      { label: 'AI shopping assistant', href: '/case-studies/ai-shopping-platform' },
      { label: 'Vehicle insurance platform', href: '/case-studies/vehicle-insurance-platform' },
      { label: 'All case studies', href: '/case-studies' },
      { label: 'Industries', href: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'How we deliver', href: '/about#approach' },
      { label: 'Technology expertise', href: '/technologies' },
      { label: 'Insights', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const indore = OFFICES[0];
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-ink-300">
      <div aria-hidden="true" className="h-1 bg-gradient-to-r from-brand-500 via-leaf-500 to-brand-500" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />

      {/* Service pillars */}
      <div className="shell relative pt-14">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <li key={p.id} className="min-w-0">
              <Link to={p.href} className="group flex h-full items-center gap-4 rounded-card border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-brand-300/60 hover:bg-white/[0.06]">
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-card bg-brand-500 text-ink-900">
                  <PillarIcon pillar={p.id} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">{p.name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-400 line-clamp-2">{p.value}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 flex-none text-ink-400 transition-colors group-hover:text-brand-300" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="shell relative grid gap-12 py-14 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-block" aria-label="PriFab IT Solutions home">
            <BrandLogo tone="dark" size="footer" />
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            PriFab IT Solutions is a technology and engineering partner: AI engineering, staff augmentation, software engineering and data services, plus our own business software. Based in India, working with clients in India and internationally.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-brand-300" />
              <a href={`mailto:${CONTACT.email}`} className="text-white hover:text-brand-300">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-brand-300" />
              <a href={CONTACT.phoneHref} className="text-white hover:text-brand-300">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-brand-300" />
              <span className="max-w-xs leading-relaxed">
                <span className="block text-ink-400">{indore.label}</span>
                {indore.address}
              </span>
            </li>
          </ul>
          <div className="mt-8 flex items-center gap-3">
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="PriFab on LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-brand-300 hover:text-brand-300">
              <Linkedin aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message PriFab on WhatsApp" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-brand-300 hover:text-brand-300">
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link to={CTAS.consultation.href} className="btn-brand btn-lift ml-2 !py-2.5">
              {CTAS.consultation.label}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8 lg:pl-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-semibold text-white">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-[0.95rem] text-ink-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-line-dark">
        <div className="shell flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          {/* The year can differ between the build-time HTML and the visitor's clock. */}
          <p suppressHydrationWarning>© {year} PriFab IT Solutions. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/cookie-policy" className="hover:text-white">
                Cookie Policy
              </Link>
            </li>
            <li>
              <CookieSettingsLink className="text-left hover:text-white" />
            </li>
            <li>
              <Link to="/terms" className="hover:text-white">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/case-studies#attribution" className="hover:text-white">
                Case study attribution
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
