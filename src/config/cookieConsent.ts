/*
 * Cookie consent configuration: the one place that says which cookie
 * categories exist on this website and how consent is stored.
 *
 * Rules (see docs/COOKIE_AND_TRACKING_AUDIT.md):
 * - Only categories backed by a real technology on the site are shown.
 * - Optional categories are off until the visitor turns them on.
 * - Change CONSENT_VERSION whenever a category is added or its purpose
 *   materially changes; stored choices from an older version are discarded
 *   and the visitor is asked again.
 */

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || '';

export type OptionalCategory = 'analytics' | 'marketing';

export interface CategoryConfig {
  id: 'necessary' | OptionalCategory;
  title: string;
  description: string;
  /** Technologies in this category that are actually present. */
  providers: string[];
  /** Shown with a control only when true. */
  active: boolean;
  /** Strictly necessary: always on, no control. */
  required?: boolean;
}

const CATEGORIES: readonly CategoryConfig[] = [
  {
    id: 'necessary',
    title: 'Strictly necessary',
    description:
      'Needed for the website to work and to keep it secure: for example remembering your cookie choices and keeping administrators signed in to the admin area. These cannot be switched off.',
    providers: ['PriFab (this website)'],
    active: true,
    required: true,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description:
      'Help us understand website traffic and visitor behaviour, such as which pages are visited and how visitors find the site, so we can improve it. Provided by Google Analytics 4. Analytics only starts after you allow it.',
    providers: ['Google Analytics 4 (Google)'],
    // Present only when a GA4 measurement ID is configured for this build.
    active: Boolean(GA_MEASUREMENT_ID),
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description: 'Advertising, remarketing or marketing tracking. PriFab does not use any of these technologies on this website, so there is nothing to switch on.',
    providers: [],
    // No advertising, remarketing or marketing-tracking technology is implemented.
    // Do not activate for hypothetical future use (V3.2.2 brief, section 2B).
    active: false,
  },
];

export const COOKIE_CONSENT = {
  /** Bump to re-ask every visitor (for example when a new category is added). */
  version: 1,
  /** localStorage key. Holds the choice only: no identifiers, no personal data. */
  storageKey: 'prifab-cookie-consent',
  /** Stored choices older than this are treated as expired and the visitor is asked again. */
  maxAgeDays: 365,
  gaMeasurementId: GA_MEASUREMENT_ID,
  policyPath: '/cookie-policy',
  categories: CATEGORIES,
};

export const OPTIONAL_CATEGORIES = COOKIE_CONSENT.categories.filter(
  (c): c is CategoryConfig & { id: OptionalCategory } => !c.required,
);
export const ACTIVE_OPTIONAL: OptionalCategory[] = OPTIONAL_CATEGORIES.filter((c) => c.active).map((c) => c.id);

/** The banner is needed only when at least one optional category is in use. */
export const CONSENT_REQUIRED = ACTIVE_OPTIONAL.length > 0;
