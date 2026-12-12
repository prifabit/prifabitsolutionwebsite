import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import BrandLogo from './brand/BrandLogo';
import CookieSettingsLink from './privacy/CookieSettingsLink';
import { CONTACT, CTAS, OFFICES, SOCIAL } from '../lib/site';

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Custom software development', href: '/services/custom-software-development' },
      { label: 'Web application development', href: '/services/web-application-development' },
      { label: 'Mobile app development', href: '/services/mobile-app-development' },
      { label: 'Enterprise software', href: '/services/enterprise-application-development' },
      { label: 'AI and data solutions', href: '/services/ai-and-machine-learning' },
      { label: 'Engineering support', href: '/staff-augmentation' },
      { label: 'Hire a developer', href: '/hire-developers' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Solutions and products',
    links: [
      { label: 'Sales and distribution', href: '/solutions#sales-distribution' },
      { label: 'Business process automation', href: '/solutions#business-automation' },
      { label: 'All solutions', href: '/solutions' },
      { label: 'VanSales', href: '/products#vansales' },
      { label: 'Merchandising Solution', href: '/products#merchandising' },
      { label: 'Asset Management Platform', href: '/products#asset-platform' },
      { label: 'All products', href: '/products' },
      { label: 'Industries', href: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'How we deliver', href: '/about#approach' },
      { label: 'Case studies', href: '/case-studies' },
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
    <footer className="border-t border-line-dark bg-ink-900 text-ink-300">
      <div className="shell grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-block" aria-label="PriFab IT Solutions home">
            <BrandLogo tone="dark" size="footer" />
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            PriFab IT Solutions builds custom and enterprise software, digital products and its own business applications, with flexible engineering support. Based in India, working with international clients.
          </p>
          <dl className="mt-8 space-y-3 text-sm">
            <div>
              <dt className="meta !text-ink-400">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${CONTACT.email}`} className="text-white hover:text-brand-300">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="meta !text-ink-400">Phone</dt>
              <dd className="mt-1">
                <a href={CONTACT.phoneHref} className="text-white hover:text-brand-300">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="meta !text-ink-400">{indore.label}</dt>
              <dd className="mt-1 max-w-xs leading-relaxed">{indore.address}</dd>
            </div>
          </dl>
          <a
            href={SOCIAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm text-white hover:text-brand-300"
          >
            <Linkedin aria-hidden="true" className="h-4 w-4" />
            PriFab on LinkedIn
          </a>
          <div className="mt-8">
            <Link to={CTAS.consultation.href} className="btn-brand !py-2.5">
              {CTAS.consultation.label}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="meta !text-ink-400">{col.title}</h2>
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

      <div className="border-t border-line-dark">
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
