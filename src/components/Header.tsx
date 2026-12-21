import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from './brand/BrandLogo';
import { HIRE_CTA, PRIMARY_CTA, PRIMARY_NAV, type NavItem } from '../lib/site';
import { trackCta } from '../lib/analytics';

/*
 * Site header (four-pillar repositioning): logo, seven sections, "Hire
 * developers" (from 1280 px) and the primary CTA "Discuss your project".
 * - Services opens a wide panel with the four pillars in order; Products and
 *   About Us open single-column dropdowns. Menus open on click or Enter/Space,
 *   ArrowDown opens and moves focus to the first link, Escape closes and
 *   returns focus to the button, and moving focus or clicking outside closes.
 * - Below 1024 px a full-height menu with one expandable list per section.
 */

function isActive(item: NavItem, pathname: string) {
  return item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

function MenuLinks({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <>
      {item.groups?.map((g, gi) => (
        <div key={g.heading ?? gi} className={item.mega ? '' : gi > 0 ? 'mt-2 border-t border-line pt-2' : ''}>
          {g.heading &&
            (g.href ? (
              <Link to={g.href} onClick={onNavigate} className="mb-1 flex items-center justify-between gap-2 rounded border-b border-line px-3 pb-2.5 pt-1 font-semibold text-ink-900 hover:text-brand-700">
                {g.heading}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            ) : (
              <p className={`px-3 pb-1 text-xs font-semibold text-ink-500 ${item.mega ? 'pt-0' : 'pt-2'}`}>{g.heading}</p>
            ))}
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <Link to={l.href} onClick={onNavigate} className="block rounded px-3 py-2 hover:bg-paper focus-visible:bg-paper">
                  <span className="block text-[0.9375rem] text-ink-900">{l.label}</span>
                  {l.note && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-500">{l.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Close menus on navigation (including hash changes such as /#approach).
  useEffect(() => {
    setMobileOpen(false);
    setOpen(null);
  }, [location.pathname, location.hash, location.search]);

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

  // Close the open desktop menu on outside click; Escape closes either menu.
  useEffect(() => {
    if (!open && !mobileOpen) return;
    const onClick = (e: MouseEvent) => {
      if (open && navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (open) {
        const key = open;
        setOpen(null);
        triggerRefs.current[key]?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, mobileOpen]);

  const closeIfFocusLeaves = (key: string) => (e: FocusEvent<HTMLLIElement>) => {
    if (open === key && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  };

  const onTriggerKey = (key: string) => (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    setOpen(key);
    // Focus the first link once the panel has rendered.
    window.requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(`#${key}-menu a`)?.focus());
  };

  const linkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[0.9375rem] transition-colors ${
      active ? 'text-ink-900 after:absolute after:-bottom-[1px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-500' : 'text-ink-600 hover:text-ink-900'
    }`;

  const closeAll = () => setOpen(null);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white transition-shadow ${scrolled || open ? 'border-line shadow-[0_1px_0_rgba(15,30,36,0.04)]' : 'border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink-900 focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center py-1 pr-2" aria-label="PriFab IT Solutions home">
          <BrandLogo tone="light" size="header" />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-6">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item, location.pathname);
              if (!item.groups) {
                return (
                  <li key={item.key} className={item.wideOnly ? 'hidden xl:block' : undefined}>
                    <NavLink to={item.href} className={() => linkCls(active)}>
                      {item.label}
                    </NavLink>
                  </li>
                );
              }
              const isOpen = open === item.key;
              return (
                <li key={item.key} className={item.mega ? '' : 'relative'} onBlur={closeIfFocusLeaves(item.key)}>
                  <button
                    type="button"
                    ref={(el) => {
                      triggerRefs.current[item.key] = el;
                    }}
                    className={linkCls(active || isOpen)}
                    aria-expanded={isOpen}
                    aria-controls={`${item.key}-menu`}
                    onClick={() => setOpen((o) => (o === item.key ? null : item.key))}
                    onKeyDown={onTriggerKey(item.key)}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen &&
                    (item.mega ? (
                      <div id={`${item.key}-menu`} className="absolute inset-x-0 top-full border-y border-line bg-white shadow-[0_24px_48px_-28px_rgba(15,30,36,0.35)] motion-safe:animate-rise">
                        <div className="shell grid grid-cols-12 gap-8 py-8">
                          <div className="col-span-9 grid grid-cols-4 gap-5">
                            <MenuLinks item={item} onNavigate={closeAll} />
                          </div>
                          <div className="col-span-3 flex flex-col rounded border border-line bg-paper p-6">
                            <p className="font-semibold text-ink-900">Not sure which service fits?</p>
                            <p className="mt-2 text-sm leading-relaxed text-ink-600">Tell us what you need to build, automate or staff. We will suggest the right engagement, or a mix of services.</p>
                            <div className="mt-auto space-y-4 pt-5">
                              <Link to={PRIMARY_CTA.href} onClick={() => trackCta(PRIMARY_CTA.label, 'services-menu')} className="btn-primary w-full !py-2.5">
                                {PRIMARY_CTA.label}
                              </Link>
                              <Link to={item.href} onClick={closeAll} className="link-arrow text-sm">
                                {item.allLabel}
                                <ArrowRight aria-hidden="true" className="h-4 w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        id={`${item.key}-menu`}
                        className="absolute left-1/2 top-full mt-3 w-[23rem] -translate-x-1/2 border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgba(15,30,36,0.35)] motion-safe:animate-rise"
                      >
                        <MenuLinks item={item} onNavigate={closeAll} />
                        {item.allLabel && (
                          <Link
                            to={item.href}
                            onClick={closeAll}
                            className="mt-2 flex items-center justify-between border-t border-line px-3 pb-1.5 pt-3 text-[0.9375rem] font-medium text-brand-700 hover:text-brand-800"
                          >
                            {item.allLabel}
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                        )}
                      </div>
                    ))}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to={HIRE_CTA.href} className="btn-secondary hidden !px-4 !py-2.5 xl:inline-flex" onClick={() => trackCta(HIRE_CTA.label, 'header')}>
            {HIRE_CTA.label}
          </Link>
          <Link to={PRIMARY_CTA.href} className="btn-primary hidden !py-2.5 sm:inline-flex lg:!px-4" onClick={() => trackCta(PRIMARY_CTA.label, 'header')}>
            {PRIMARY_CTA.label}
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink-900 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="shell py-4">
            <ul className="divide-y divide-line">
              <li>
                <Link to="/" className="block py-4 text-xl text-ink-900">
                  Home
                </Link>
              </li>
              {PRIMARY_NAV.map((item) => {
                const expanded = mobileSection === item.key;
                return (
                  <li key={item.key}>
                    <div className="flex items-center justify-between">
                      <Link to={item.href} className="block flex-1 py-4 text-xl text-ink-900">
                        {item.label}
                      </Link>
                      {item.groups && (
                        <button
                          type="button"
                          className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink-600"
                          aria-expanded={expanded}
                          aria-controls={`m-${item.key}`}
                          aria-label={`${expanded ? 'Hide' : 'Show'} ${item.label.toLowerCase()} links`}
                          onClick={() => setMobileSection((s) => (s === item.key ? null : item.key))}
                        >
                          <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {item.groups && expanded && (
                      <div id={`m-${item.key}`} className="mb-4 space-y-4 pl-4">
                        {item.groups.map((g, gi) => (
                          <div key={g.heading ?? gi}>
                            {g.heading &&
                              (g.href ? (
                                <Link to={g.href} className="block py-2 font-semibold text-ink-900">
                                  {g.heading}
                                </Link>
                              ) : (
                                <p className="pb-1 text-xs font-semibold text-ink-500">{g.heading}</p>
                              ))}
                            <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                              {g.links.map((l) => (
                                <li key={l.href}>
                                  <Link to={l.href} className="block py-2.5 text-[0.95rem] text-ink-700">
                                    {l.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 grid gap-3 pb-6">
              <Link to={PRIMARY_CTA.href} className="btn-primary w-full" onClick={() => trackCta(PRIMARY_CTA.label, 'mobile-menu')}>
                {PRIMARY_CTA.label}
              </Link>
              <Link to={HIRE_CTA.href} className="btn-secondary w-full" onClick={() => trackCta(HIRE_CTA.label, 'mobile-menu')}>
                {HIRE_CTA.label}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
