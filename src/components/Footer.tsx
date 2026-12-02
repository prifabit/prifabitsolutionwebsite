import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import { CONTACT, OFFICES, SOCIAL } from '../lib/site';

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Dedicated developers', href: '/staff-augmentation' },
      { label: 'Dedicated teams', href: '/services/dedicated-development-teams' },
      { label: 'Custom software', href: '/services/custom-software-development' },
      { label: 'Mobile applications', href: '/services/mobile-app-development' },
      { label: 'AI and machine learning', href: '/services/ai-and-machine-learning' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Real estate', href: '/industries#real-estate' },
      { label: 'E-commerce and retail', href: '/industries#ecommerce' },
      { label: 'Financial services', href: '/industries#financial-services' },
      { label: 'Automotive', href: '/industries#automotive' },
      { label: 'Healthcare', href: '/industries#healthcare' },
      { label: 'All industries', href: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Case studies', href: '/case-studies' },
      { label: 'About us', href: '/about' },
      { label: 'Products', href: '/products' },
      { label: 'Technologies', href: '/technologies' },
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
          <Link to="/" className="inline-block rounded-[3px] bg-white px-3 py-2" aria-label="PriFab IT Solutions home">
            <img src="/prifab-logo.png" srcSet="/prifab-logo.png 1x, /prifab-logo@2x.png 2x" alt="PriFab IT Solutions" width={130} height={36} className="h-8 w-auto" loading="lazy" />
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            PriFab IT Solutions provides dedicated developers, engineering teams and custom software development for businesses in the UK, US, UAE, Europe and India.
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
          <p>© {year} PriFab IT Solutions. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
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
