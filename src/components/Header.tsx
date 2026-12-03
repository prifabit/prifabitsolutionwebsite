import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV } from '../lib/site';
import { trackCta } from '../lib/analytics';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close the services dropdown on outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setServicesOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  const isSection = (href: string) =>
    location.pathname === href || (href !== '/' && location.pathname.startsWith(`${href}/`)) ||
    (href === '/services' && location.pathname === '/staff-augmentation') ||
    (href === '/about' && location.pathname.startsWith('/case-studies'));

  const linkCls = (active: boolean) =>
    `relative py-2 text-[0.9375rem] transition-colors ${
      active ? 'text-ink-900 after:absolute after:-bottom-[1px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-500' : 'text-ink-600 hover:text-ink-900'
    }`;

  return (
    <header className={`sticky top-0 z-50 border-b bg-white transition-shadow ${scrolled ? 'border-line shadow-[0_1px_0_rgba(15,30,36,0.04)]' : 'border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink-900 focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center" aria-label="PriFab IT Solutions home">
          <img
            src="/prifab-logo.png"
            srcSet="/prifab-logo.png 1x, /prifab-logo@2x.png 2x"
            alt="PriFab IT Solutions"
            width={145}
            height={40}
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {PRIMARY_NAV.map((item) =>
              item.children ? (
                <li key={item.href} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    className={`${linkCls(isSection(item.href))} inline-flex items-center gap-1`}
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((o) => !o)}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {servicesOpen && (
                    <div id="services-menu" className="absolute left-1/2 top-full mt-3 w-[22rem] -translate-x-1/2 animate-rise border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgba(15,30,36,0.35)]">
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              to={child.href}
                              className={`flex items-baseline justify-between gap-4 px-3 py-2.5 text-[0.9375rem] hover:bg-paper ${
                                child.href === '/services' ? 'mt-1 border-t border-line pt-3 font-medium text-brand-700' : 'text-ink-800'
                              }`}
                            >
                              <span>{child.label}</span>
                              {child.note && <span className="text-[0.6875rem] text-ink-400">{child.note}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <NavLink to={item.href} className={() => linkCls(isSection(item.href))}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex" onClick={() => trackCta('Discuss your project', 'header')}>
            Discuss your project
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink-900 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="shell py-6">
            <ul className="divide-y divide-line">
              <li>
                <Link to="/" className="block py-4 text-xl text-ink-900">
                  Home
                </Link>
              </li>
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="block py-4 text-xl text-ink-900">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="-mt-1 mb-4 grid grid-cols-1 gap-1 pl-4 sm:grid-cols-2">
                      {item.children
                        .filter((c) => c.href !== '/services')
                        .map((child) => (
                          <li key={child.href}>
                            <Link to={child.href} className="block py-2 text-[0.95rem] text-ink-600">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link to="/contact" className="btn-primary w-full" onClick={() => trackCta('Discuss your project', 'mobile-menu')}>
                Discuss your project
              </Link>
              <Link to="/products" className="btn-secondary w-full">
                See our products
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
