/*
 * URL path guard (V3.2.3).
 *
 * React Router 6 matches the URL path with a regular expression that takes
 * quadratic time on long runs of slashes (advisory GHSA-x8j4-g9rr-8j87,
 * fixed only in React Router 7; see docs/V3.2.3_REMEDIATION_REPORT.md).
 * No page on this site has a double slash or a very long path, so the path is
 * normalised before the router sees it:
 * - runs of slashes are collapsed to one (a linear-time replacement)
 * - a path longer than MAX_PATH_LENGTH goes to the not-found page
 * Query strings and fragments are kept; the router does not match on them.
 */
export const MAX_PATH_LENGTH = 512;
export const TOO_LONG_PATH = '/not-found';

export function normalisePath(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, '/');
  return collapsed.length > MAX_PATH_LENGTH ? TOO_LONG_PATH : collapsed;
}

/** Apply normalisePath to the current URL without adding a history entry. */
export function normaliseCurrentUrl() {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  const safe = normalisePath(pathname);
  if (safe !== pathname) window.history.replaceState(window.history.state, '', `${safe}${search}${hash}`);
}
