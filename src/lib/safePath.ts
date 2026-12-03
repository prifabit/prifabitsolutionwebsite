/*
 * URL path guard (V3.2.3, kept in V3.2.4).
 *
 * Added because React Router 6 matched the URL path with a regular expression
 * that takes quadratic time on long runs of slashes (GHSA-x8j4-g9rr-8j87).
 * React Router 7.18.3+ fixes that advisory (V3.2.4 uses 7.18.7, where a
 * 16,000-character path matches in about 1 ms). The guard is kept as defence
 * in depth and for clean URLs: without it, a link such as //hire-developers
 * would show the not-found page under both router versions.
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
