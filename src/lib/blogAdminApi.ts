/*
 * Blog administration data access. Every function reports what actually
 * happened in Supabase: there is no localStorage fallback, and an update or
 * delete that changed no rows (for example because Row Level Security
 * refused it) is reported as an error, not a success.
 *
 * Status changes are explicit: only publish()/unpublish() and the `publish`
 * argument of create/update ever write the `published` column.
 */
import { supabase } from './supabase';
import { COMPANY_BYLINE, classifySaveError, type DraftFields, type SaveError } from './blogAdmin';

export interface AdminPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  image: string | null;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string | null;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: SaveError };

const COLUMNS = 'id, title, slug, excerpt, content, category, author, image, featured, published, created_at, updated_at';

function fieldsToRow(fields: DraftFields) {
  return {
    title: fields.title.trim(),
    slug: fields.slug.trim(),
    excerpt: fields.excerpt.trim(),
    content: fields.content,
    category: fields.category,
    image: fields.image.trim() || null,
  };
}

async function attempt<T>(action: string, run: () => Promise<{ data: unknown; error: unknown }>, check?: (data: unknown) => T | null): Promise<ApiResult<T>> {
  try {
    const { data, error } = await run();
    if (error) return { ok: false, error: classifySaveError(error, action) };
    if (check) {
      const value = check(data);
      if (value === null) return { ok: false, error: classifySaveError({ code: 'no-rows' }, action) };
      return { ok: true, data: value };
    }
    return { ok: true, data: data as T };
  } catch (err) {
    return { ok: false, error: classifySaveError(err, action) };
  }
}

const firstRow = (data: unknown) => (Array.isArray(data) && data.length > 0 ? (data[0] as AdminPost) : null);

export function listPosts(): Promise<ApiResult<AdminPost[]>> {
  return attempt('loaded', async () => {
    const { data, error } = await supabase.from('blog_posts').select(COLUMNS).order('created_at', { ascending: false });
    return { data: data ?? [], error };
  });
}

/** true when another article already uses the slug. */
export function isSlugTaken(slug: string, exceptId?: string): Promise<ApiResult<boolean>> {
  return attempt('checked', async () => {
    let query = supabase.from('blog_posts').select('id').eq('slug', slug).limit(1);
    if (exceptId) query = query.neq('id', exceptId);
    const { data, error } = await query;
    return { data: Array.isArray(data) && data.length > 0, error };
  });
}

/** New article. publish = false saves a draft. The byline stays the company until authors are approved. */
export function createPost(fields: DraftFields, publish: boolean): Promise<ApiResult<AdminPost>> {
  return attempt(
    publish ? 'published' : 'saved',
    async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .insert([{ ...fieldsToRow(fields), author: COMPANY_BYLINE, published: publish }])
        .select(COLUMNS);
      return { data, error };
    },
    firstRow,
  );
}

/**
 * Saves edits. `publish` is omitted for a plain save, so the article keeps its
 * current status; true publishes a draft in the same step. The author is not
 * changed.
 */
export function updatePost(id: string, fields: DraftFields, publish?: true): Promise<ApiResult<AdminPost>> {
  const change = { ...fieldsToRow(fields), updated_at: new Date().toISOString(), ...(publish ? { published: true } : {}) };
  return attempt(
    publish ? 'published' : 'saved',
    async () => {
      const { data, error } = await supabase.from('blog_posts').update(change).eq('id', id).select(COLUMNS);
      return { data, error };
    },
    firstRow,
  );
}

export function setPublished(id: string, published: boolean): Promise<ApiResult<AdminPost>> {
  return attempt(
    published ? 'published' : 'unpublished',
    async () => {
      const { data, error } = await supabase.from('blog_posts').update({ published, updated_at: new Date().toISOString() }).eq('id', id).select(COLUMNS);
      return { data, error };
    },
    firstRow,
  );
}

export function deletePost(id: string): Promise<ApiResult<{ id: string }>> {
  return attempt(
    'deleted',
    async () => {
      const { data, error } = await supabase.from('blog_posts').delete().eq('id', id).select('id');
      return { data, error };
    },
    (data) => (Array.isArray(data) && data.length > 0 ? (data[0] as { id: string }) : null),
  );
}
