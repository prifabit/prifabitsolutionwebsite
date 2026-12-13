/*
 * Pure helpers for blog administration: slugs, validation, image guidance and
 * error classification. No imports, so they can be unit tested with Node
 * directly (scripts/tests/blog-admin.test.mjs).
 *
 * Publication model: the existing `published` column. false = Draft,
 * true = Published. Nothing here decides to publish; the editor's explicit
 * Publish / Unpublish actions do.
 */

export const COMPANY_BYLINE = 'PriFab IT Solutions';

export const BLOG_CATEGORIES = [
  'Technology',
  'Digital Transformation',
  'Cloud Computing',
  'Artificial Intelligence',
  'Cybersecurity',
  'Software Development',
  'Data Analytics',
  'Mobile Development',
  'Web Development',
  'DevOps',
] as const;

export const LIMITS = {
  title: 200,
  slug: 100,
  excerpt: 400,
  /** Search engines show roughly the first 155-160 characters. */
  excerptIdeal: 160,
} as const;

export type PostStatus = 'draft' | 'published';
export const statusOf = (published: boolean | null | undefined): PostStatus => (published === true ? 'published' : 'draft');

/** Lowercase, ASCII letters and digits separated by single hyphens. */
export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, LIMITS.slug)
    .replace(/-+$/g, '');
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Returns a message when the slug is not acceptable, otherwise null. */
export function slugProblem(slug: string): string | null {
  if (!slug) return 'Enter a URL slug, for example "planning-an-erp-rollout".';
  if (slug.length > LIMITS.slug) return `Keep the URL slug to ${LIMITS.slug} characters or fewer.`;
  if (!SLUG_PATTERN.test(slug)) return 'Use only lowercase letters, numbers and single hyphens, with no spaces, for example "planning-an-erp-rollout".';
  return null;
}

/** Visible text of article HTML, for validation, descriptions and reading time. */
export function textFromHtml(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/* ---------------------------------------------------------------- images */

export type ImageCheck =
  | { kind: 'empty' }
  | { kind: 'ok'; url: string }
  | { kind: 'error'; message: string }
  | { kind: 'warning'; message: string; url: string };

const STOCK_HOSTS = /(^|\.)(images\.pexels\.com|images\.unsplash\.com)$/i;

/**
 * Featured image URLs. Accepts https:// links and site paths (/images/...).
 * Mirrors isEditorialImage() in sanitize.ts: stock-library links are hidden on
 * the public site, so they are rejected here with an explanation.
 */
export function checkImageUrl(raw: string): ImageCheck {
  const value = raw.trim();
  if (!value) return { kind: 'empty' };
  if (value.startsWith('/') && !value.startsWith('//')) {
    return /\s/.test(value) ? { kind: 'error', message: 'The image path cannot contain spaces.' } : { kind: 'ok', url: value };
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { kind: 'error', message: 'Enter a full image link starting with https://, or a site path such as /images/article.jpg.' };
  }
  if (url.protocol === 'http:') return { kind: 'error', message: 'Use a secure link that starts with https://. Browsers block http:// images on secure pages.' };
  if (url.protocol !== 'https:') return { kind: 'error', message: 'Only https:// image links are supported.' };
  if (STOCK_HOSTS.test(url.hostname)) {
    return { kind: 'error', message: 'Pexels and Unsplash links are not shown on the public site (generic stock photos are hidden by design). Use an image made for this article.' };
  }
  if (!/\.(avif|webp|jpe?g|png|gif)$/i.test(url.pathname)) {
    return { kind: 'warning', url: value, message: 'This link does not end in .jpg, .png, .webp or .avif. Check that it opens the image itself, not a web page.' };
  }
  return { kind: 'ok', url: value };
}

/* ----------------------------------------------------------- validation */

export interface DraftFields {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
}

export type FieldErrors = Partial<Record<keyof DraftFields, string>>;

export function validatePost(fields: DraftFields): FieldErrors {
  const errors: FieldErrors = {};
  const title = fields.title.trim();
  if (!title) errors.title = 'Enter a title.';
  else if (title.length > LIMITS.title) errors.title = `Keep the title to ${LIMITS.title} characters or fewer.`;

  const slug = slugProblem(fields.slug.trim());
  if (slug) errors.slug = slug;

  const excerpt = fields.excerpt.trim();
  if (!excerpt) errors.excerpt = 'Enter a short summary. It is shown on the Insights page and used as the search description.';
  else if (excerpt.length > LIMITS.excerpt) errors.excerpt = `Keep the summary to ${LIMITS.excerpt} characters or fewer.`;

  if (!textFromHtml(fields.content) && !/<img\b/i.test(fields.content)) errors.content = 'Write the article before saving.';
  if (!fields.category.trim()) errors.category = 'Choose a category.';

  const image = checkImageUrl(fields.image);
  if (image.kind === 'error') errors.image = image.message;
  return errors;
}

/* ------------------------------------------------------------- errors */

export type SaveErrorKind = 'network' | 'permission' | 'session' | 'duplicate-slug' | 'validation' | 'not-found' | 'unavailable' | 'database';

export interface SaveError {
  kind: SaveErrorKind;
  /** Plain-English message for the administrator. Never includes keys or stack traces. */
  message: string;
  retryable: boolean;
}

interface ErrorLike {
  code?: unknown;
  message?: unknown;
  details?: unknown;
  status?: unknown;
}

/**
 * Turns a Supabase/PostgREST error (or a thrown error) into a message an
 * administrator can act on. Codes: 23505 unique violation, 42501 RLS /
 * insufficient privilege, 23502/23514/22001 constraint and length errors,
 * PGRST301/PGRST303 expired or invalid JWT.
 */
export function classifySaveError(err: unknown, action = 'saved'): SaveError {
  const e = (typeof err === 'object' && err !== null ? err : { message: String(err) }) as ErrorLike;
  const code = typeof e.code === 'string' ? e.code : '';
  const status = typeof e.status === 'number' ? e.status : 0;
  const text = [e.message, e.details].filter((x) => typeof x === 'string').join(' ');

  if (code === 'not-configured' || /Missing Supabase environment variables/i.test(text)) {
    return { kind: 'unavailable', message: `The article was not ${action}. Blog administration has not been connected to its database yet.`, retryable: false };
  }
  if (code === '23505' || /duplicate key|blog_posts_slug_key/i.test(text)) {
    return { kind: 'duplicate-slug', message: `The article was not ${action}. Another article already uses this URL slug. Choose a different slug.`, retryable: false };
  }
  if (code === 'PGRST301' || code === 'PGRST303' || /jwt expired|invalid jwt/i.test(text) || status === 401) {
    return { kind: 'session', message: `The article was not ${action}. Your sign-in has expired. Sign in again in another tab, then try again. Your text is still here.`, retryable: true };
  }
  if (code === 'no-rows') {
    return { kind: 'permission', message: `The article was not ${action}. The database did not change it: either your account cannot change blog articles, or the article was deleted elsewhere. Reload the list and check your access.`, retryable: false };
  }
  if (code === '42501' || /row-level security|permission denied/i.test(text) || status === 403) {
    return { kind: 'permission', message: `The article was not ${action}. Your account does not have permission to change blog articles. Ask an administrator to check your access.`, retryable: false };
  }
  if (['23502', '23514', '22001', '22P02'].includes(code)) {
    return { kind: 'validation', message: `The article was not ${action}. The database rejected one of the fields (a required field is empty or too long). Check the form and try again.`, retryable: false };
  }
  if (code === 'gone') {
    return { kind: 'not-found', message: `The article was not ${action}. It no longer exists; it may have been deleted in another window.`, retryable: false };
  }
  if (/failed to fetch|networkerror|network request failed|load failed|fetch failed|timeout|ERR_/i.test(text)) {
    return { kind: 'network', message: `The article was not ${action}. The connection to the database failed. Check your internet connection and try again.`, retryable: true };
  }
  return { kind: 'database', message: `The article was not ${action}. The database returned an error. Try again, and if it keeps happening, contact your developer.`, retryable: true };
}
