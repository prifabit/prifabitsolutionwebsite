import DOMPurify from 'dompurify';

/**
 * Sanitise HTML that comes from Supabase, localStorage or any other editable
 * source before it is rendered with dangerouslySetInnerHTML. Blog content is
 * written in the admin dashboard, so a compromised or mis-configured admin
 * account must not be able to inject scripts into public pages.
 */
// DOMPurify needs a DOM. In the browser it always has one. During the
// build-time homepage render (Node, no DOM) this module is imported but never
// used to render content; sanitizeHtml then fails closed and returns ''.
const purifierReady = typeof window !== 'undefined' && DOMPurify.isSupported;

// Links that open a new tab must not get access to window.opener.
if (purifierReady) {
  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A' && node.getAttribute('target') === '_blank') {
      node.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

export function sanitizeHtml(html: string): string {
  if (!purifierReady) return '';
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

/**
 * Stricter clean-up for content pasted into the article editor (from Word,
 * Google Docs or web pages): keeps structure (headings, lists, links, quotes,
 * images) and drops styles, classes, fonts and layout tags. Public pages
 * still run sanitizeHtml() on whatever is stored.
 */
export function cleanPastedHtml(html: string): string {
  if (!purifierReady) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  // Google Docs wraps pasted content in <b style="font-weight:normal">.
  doc.querySelectorAll('b[style*="font-weight:normal"], b[style*="font-weight: normal"]').forEach((b) => b.replaceWith(...Array.from(b.childNodes)));
  // Top-level headings become section headings (the page already has the title as h1).
  doc.querySelectorAll('h1').forEach((h) => {
    const h2 = doc.createElement('h2');
    h2.append(...Array.from(h.childNodes));
    h.replaceWith(h2);
  });
  return DOMPurify.sanitize(doc.body.innerHTML, {
    ALLOWED_TAGS: ['p', 'br', 'h2', 'h3', 'strong', 'b', 'em', 'i', 'ul', 'ol', 'li', 'a', 'blockquote', 'img', 'figure', 'figcaption'],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title'],
    ALLOW_UNKNOWN_PROTOCOLS: false,
  });
}
