import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { COOKIE_CONSENT } from '../../config/cookieConsent';

interface Props {
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onOpenSettings: () => void;
}

/**
 * First-visit cookie banner. Not modal: the page stays usable, and closing
 * nothing here stores nothing. "Accept all" and "Reject optional" have the
 * same style, size and width; neither is pre-selected.
 */
export default function CookieConsentBanner({ onAcceptAll, onRejectOptional, onOpenSettings }: Props) {
  const ref = useRef<HTMLElement>(null);

  // Reserve space under the page so the banner never permanently hides the footer.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const apply = () => {
      document.body.style.paddingBottom = `${el.offsetHeight}px`;
    };
    apply();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null;
    ro?.observe(el);
    return () => {
      ro?.disconnect();
      document.body.style.paddingBottom = '';
    };
  }, []);

  const btn = '!px-4 !py-2 sm:!py-2.5 justify-center text-[0.9375rem]';
  return (
    <section
      ref={ref}
      id="cookie-banner"
      aria-labelledby="cc-banner-title"
      aria-describedby="cc-banner-text"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white shadow-[0_-16px_40px_-24px_rgba(15,30,36,0.35)]"
    >
      <div className="shell py-3 sm:py-5 lg:flex lg:items-center lg:gap-10">
        <div className="min-w-0 lg:flex-1">
          <p id="cc-banner-title" className="font-semibold text-ink-900">
            Your privacy matters to us.
          </p>
          <p id="cc-banner-text" className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-600 sm:mt-1.5">
            We use essential cookies to make this website work. With your permission, we may also use analytics cookies to understand website usage and improve your experience. You can accept all cookies, reject optional cookies or customise your preferences.{' '}
            <Link to={COOKIE_CONSENT.policyPath} className="font-medium text-brand-700 underline underline-offset-2">
              Cookie Policy
            </Link>
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:max-w-xl sm:grid-cols-3 lg:mt-0 lg:shrink-0">
          <button type="button" className={`btn-primary ${btn}`} onClick={onAcceptAll}>
            Accept all
          </button>
          <button type="button" className={`btn-primary ${btn}`} onClick={onRejectOptional}>
            Reject optional
          </button>
          <button type="button" className={`btn-secondary col-span-2 sm:col-span-1 ${btn}`} onClick={onOpenSettings} aria-haspopup="dialog">
            Cookie settings
          </button>
        </div>
      </div>
    </section>
  );
}
