/*
 * Public blog data and publication policy.
 *
 * - Only posts stored in Supabase with published = true are shown.
 * - The 13 legacy built-in articles (dated 2023-24, generic, single author not
 *   yet verified) are NOT shown. They are kept for owner review in
 *   content/legacy-blog/ and are not bundled. To re-publish one, the owner
 *   should approve it and it should be added through the admin dashboard.
 * - Example posts seeded by the first Supabase migration (fictional authors)
 *   are filtered out even if they are still published in the live database.
 * - localStorage is never used as a source for public pages.
 * - A byline is shown only for authors the owner has approved; otherwise the
 *   article is attributed to the company, in the page and in JSON-LD.
 */
import { isEditorialImage } from './sanitize';

/** Authors confirmed by PriFab for public bylines. Add names only with written approval. */
export const APPROVED_AUTHORS: string[] = [];

/** Example rows from supabase/migrations/20250704092917_bright_palace.sql. */
const SEEDED_EXAMPLE_SLUGS = new Set([
  'digital-transformation-guide-2024',
  'ai-powered-vansales-revolution',
  'smart-admission-ai-chatbots',
]);
const SEEDED_EXAMPLE_AUTHORS = new Set(['Sarah Johnson', 'Michael Chen', 'Dr. Emily Davis']);

export const COMPANY_AUTHOR = 'PriFab IT Solutions';

export interface PublicPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  /** Approved person or the company name. */
  byline: string;
  bylineIsPerson: boolean;
  date: string;
  /** Last edit time, when the database has one. */
  updated?: string;
  readTime: string;
  image?: string;
  featured: boolean;
}

export interface BlogRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  author?: string | null;
  image?: string | null;
  featured?: boolean | null;
  published?: boolean | null;
  created_at: string;
  updated_at?: string | null;
  read_time?: string | null;
}

export function isPublishable(row: Pick<BlogRow, 'slug' | 'author' | 'published'>): boolean {
  if (row.published === false) return false;
  if (SEEDED_EXAMPLE_SLUGS.has(row.slug)) return false;
  if (row.author && SEEDED_EXAMPLE_AUTHORS.has(row.author.trim())) return false;
  return true;
}

export function bylineFor(author: string | null | undefined) {
  const name = author?.trim() ?? '';
  const approved = APPROVED_AUTHORS.includes(name);
  return { byline: approved ? name : COMPANY_AUTHOR, bylineIsPerson: approved };
}

function readTime(content = '', fallback?: string | null) {
  if (fallback) return fallback;
  const words = content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

/** Maps a database row to what the article page renders. Also used by the admin preview. */
export function toPost(row: BlogRow): PublicPost {
  return {
    id: String(row.id),
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content ?? '',
    category: row.category,
    ...bylineFor(row.author),
    date: row.created_at,
    updated: row.updated_at ?? undefined,
    readTime: readTime(row.content, row.read_time),
    image: isEditorialImage(row.image) ? row.image : undefined,
    featured: Boolean(row.featured),
  };
}

const PUBLIC_COLUMNS = 'id, slug, title, excerpt, content, category, author, image, featured, published, created_at, updated_at';

export type LoadResult<T> = { ok: true; data: T } | { ok: false };

export async function fetchPublishedPosts(): Promise<LoadResult<PublicPost[]>> {
  try {
    const { supabase } = await import('./supabase');
    const { data, error } = await supabase
      .from('blog_posts')
      .select(PUBLIC_COLUMNS)
      .eq('published', true)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return { ok: true, data: (data as BlogRow[]).filter(isPublishable).map(toPost) };
  } catch (err) {
    console.warn('Blog unavailable:', err instanceof Error ? err.message : err);
    return { ok: false };
  }
}

export async function fetchPublishedPost(slug: string): Promise<LoadResult<PublicPost | null>> {
  try {
    const { supabase } = await import('./supabase');
    const { data, error } = await supabase
      .from('blog_posts')
      .select(PUBLIC_COLUMNS)
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    if (error) throw error;
    if (!data || !isPublishable(data as BlogRow)) return { ok: true, data: null };
    return { ok: true, data: toPost(data as BlogRow) };
  } catch (err) {
    console.warn('Blog unavailable:', err instanceof Error ? err.message : err);
    return { ok: false };
  }
}
