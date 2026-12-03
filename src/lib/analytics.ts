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
 * - V3.2.3: a decision made while react-ga4 is still downloading wins over
 *   the earlier one (no initialisation and no Google script after a
 *   withdrawal), and renewing consent on the same page counts that page
 *   once. gtag.js is added at most once per page load.
 */
import { COOKIE_CONSENT } from '../config/cookieConsent';
import { getConsent, subscribeConsent } from './cookieConsent';

type ReactGA = (typeof import('react-ga4'))['default'];

const MEASUREMENT_ID = COOKIE_CONSENT.gaMeasurementId;
const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;
const ALL_DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' } as const;

let ga: ReactGA | null = null;
let modulePromise: Promise<ReactGA> | null = null;
let enabled = false;
let started = false;
let lastPagePath: string | null = null;
/**
 * Increases on every consent decision. An enable() call that was waiting for
 * react-ga4 to download only continues if no later decision was made, so a
 * withdrawal while the library is loading always wins (V3.2.3).
 */
let generation = 0;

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

const currentPath = () => window.location.pathname + window.location.search;
const analyticsAllowed = () => getConsent().choices.analytics;

/** Download react-ga4 once. Downloading it does not load anything from Google. */
function loadModule(): Promise<ReactGA> {
  if (!modulePromise) {
    modulePromise = import('react-ga4').then((m) => m.default);
    // A failed download (offline, blocked) can be retried at the next decision.
    modulePromise.catch(() => {
      modulePromise = null;
    });
  }
  return modulePromise;
}

async function enable(decision: number) {
  if (!MEASUREMENT_ID || enabled) return;
  let mod: ReactGA;
  try {
    mod = await loadModule();
  } catch {
    return;
  }
  // Consent changed while the library was downloading: the later decision wins.
  // Nothing has been sent to Google and no Google script has been added.
  if (decision !== generation || !analyticsAllowed() || enabled) return;
  setOptOut(false);
  gtag('consent', 'update', { analytics_storage: 'granted' });
  if (!ga) {
    // Adds gtag.js once. react-ga4 keeps window.dataLayer, so the consent
    // commands above stay ahead of 'js' and 'config'.
    mod.initialize(MEASUREMENT_ID, { gtagOptions: { send_page_view: false } });
    ga = mod;
  }
  enabled = true;
  // Count the page the visitor is on once: after first consent, and again
  // after consent is renewed (disable() clears lastPagePath).
  trackPageView(currentPath(), document.title);
}

function disable() {
  const gaActive = ga !== null;
  enabled = false;
  lastPagePath = null;
  if (!MEASUREMENT_ID) return;
  setOptOut(true);
  if (gaActive) gtag('consent', 'update', { analytics_storage: 'denied' });
  deleteAnalyticsCookies();
}

function apply() {
  generation += 1;
  if (analyticsAllowed()) void enable(generation);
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
