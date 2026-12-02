import ReactGA from 'react-ga4';

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
let initialised = false;

/**
 * Initialise GA4 once. Automatic page_view is disabled because the router
 * sends a page view on every navigation (see AnalyticsWrapper in App.tsx);
 * the previous setup loaded gtag twice and double-counted the first view.
 */
export function initAnalytics() {
  if (initialised || !MEASUREMENT_ID) return;
  ReactGA.initialize(MEASUREMENT_ID, {
    gtagOptions: { send_page_view: false, anonymize_ip: true },
  });
  initialised = true;
}

export function trackPageView(path: string, title: string) {
  if (!initialised) return;
  ReactGA.send({ hitType: 'pageview', page: path, title });
}

type EventParams = Record<string, string | number | boolean | undefined>;

/** Send a GA4 event. Safe to call when analytics is not configured. */
export function trackEvent(name: string, params: EventParams = {}) {
  if (!initialised) return;
  ReactGA.event(name, params);
}

/** Convenience wrapper for call-to-action clicks. */
export function trackCta(label: string, location: string) {
  trackEvent('cta_click', { cta_label: label, cta_location: location });
}
