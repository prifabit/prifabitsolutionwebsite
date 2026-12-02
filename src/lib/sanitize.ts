import DOMPurify from 'dompurify';

/**
 * Sanitise HTML that comes from Supabase, localStorage or any other editable
 * source before it is rendered with dangerouslySetInnerHTML. Blog content is
 * written in the admin dashboard, so a compromised or mis-configured admin
 * account must not be able to inject scripts into public pages.
 */
// Links that open a new tab must not get access to window.opener.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A' && node.getAttribute('target') === '_blank') {
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe', 'object', 'embed'],
    FORBID_ATTR: ['style', 'onerror', 'onload', 'onclick'],
    ALLOW_UNKNOWN_PROTOCOLS: false,
  });
}

/**
 * Generic stock photography (hot-linked from a stock library) adds weight and
 * no information, so it is not shown on public pages. Images uploaded for a
 * specific post (any other URL) are still displayed.
 */
export function isEditorialImage(url: string | undefined | null): url is string {
  return Boolean(url) && !/images\.pexels\.com|images\.unsplash\.com/i.test(url as string);
}
