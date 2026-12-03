/*
 * Google Analytics 4, gated by cookie consent.
 *
 * - Nothing from Google is loaded, and no event or page view is sent, until
 *   the visitor allows analytics in the cookie banner or preferences.
 * - Google Consent Mode: every signal (analytics_storage, ad_storage,
 *   ad_user_data, ad_personalization) is set to "denied" by default before
 *   any GA configuration. Only analytics_storage is ever updated to
 *   "granted". The advertising signals stay denied: PriFab has no approved
 *   advertising purpose.
 * - react-ga4 is imported on demand, so it is not in the main bundle and
 *   never runs for visitors who do not consent.
 * - Withdrawing consent sets GA's official opt-out flag
 *   (window['ga-disable-<ID>']), updates analytics_storage to "denied",
 *   deletes existing _ga cookies and stops every further event.
 * - Page views are sent by the router (App.tsx) and de-duplicated here, so
 *   granting consent and an SPA navigation cannot double-count a page.
 */
import { COOKIE_CONSENT } from '../config/cookieConsent';
import { getConsent, subscribeConsent } from './cookieConsent';

type ReactGA = (typeof import('react-ga4'))['default'];

const MEASUREMENT_ID = COOKIE_CONSENT.gaMeasurementId;
const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;
const ALL_DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' } as const;

let ga: ReactGA | null = null;
let loading: Promise<void> | null = null;
let enabled = false;
let started = false;
let lastPagePath: string | null = null;

/** The standard gtag queue function. Must push the `arguments` object. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments as unknown as Record<string, unknown>);
}

function setOptOut(value: boolean) {
  (window as unknown as Record<string, unknown>)[DISABLE_KEY] = value;
}

/** Remove Google Analytics cookies from this host and its parent domains. */
export function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid' || n === '_gat' || n.startsWith('_gat_'));
  if (names.length === 0) return;
  const parts = window.location.hostname.split('.');
  const domains = [''].concat(parts.map((_, i) => `.${parts.slice(i).join('.')}`).filter((d) => d.split('.').length > 2));
  const expired = 'Thu, 01 Jan 1970 00:00:00 GMT';
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=${expired}; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

async function enable() {
  if (!MEASUREMENT_ID) return;
  setOptOut(false);
  gtag('consent', 'update', { analytics_storage: 'granted' });
  if (!loading) {
    loading = (async () => {
      const mod = await import('react-ga4');
      ga = mod.default;
      // react-ga4 keeps window.dataLayer, so the consent commands above stay ahead of 'js' and 'config'.
      ga.initialize(MEASUREMENT_ID, { gtagOptions: { send_page_view: false } });
    })();
  }
  await loading;
  if (!getConsent().choices.analytics) return; // withdrawn while loading
  enabled = true;
  trackPageView(window.location.pathname + window.location.search, document.title);
}

function disable() {
  const wasActive = enabled || loading !== null;
  enabled = false;
  if (!MEASUREMENT_ID) return;
  setOptOut(true);
  if (wasActive) gtag('consent', 'update', { analytics_storage: 'denied' });
  deleteAnalyticsCookies();
}

function apply() {
  if (getConsent().choices.analytics) void enable();
  else disable();
}

/**
 * Start the consent-aware analytics. Call once, in the browser only. Without
 * a measurement ID it does nothing.
 */
export function startAnalytics() {
  if (started || typeof window === 'undefined' || !MEASUREMENT_ID) return;
  started = true;
  // Consent Mode default: everything denied, before any GA command can run.
  gtag('consent', 'default', { ...ALL_DENIED });
  // Opt-out flag on until consent is given (defence in depth).
  setOptOut(true);
  apply();
  subscribeConsent(apply);
}

export function trackPageView(path: string, title: string) {
  if (!enabled || !ga || path === lastPagePath) return;
  lastPagePath = path;
  ga.send({ hitType: 'pageview', page: path, title });
}

type EventParams = Record<string, string | number | boolean | undefined>;

/** Send a GA4 event. Does nothing without analytics consent. */
export function trackEvent(name: string, params: EventParams = {}) {
  if (!enabled || !ga) return;
  ga.event(name, params);
}

/** Convenience wrapper for call-to-action clicks. */
export function trackCta(label: string, location: string) {
  trackEvent('cta_click', { cta_label: label, cta_location: location });
}
