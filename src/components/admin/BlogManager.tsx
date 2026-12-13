import { useCallback, useEffect, useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Search, Trash2, Upload, Download } from 'lucide-react';
import BlogEditor from './BlogEditor';
import BlogPreview from './BlogPreview';
import ConfirmDialog from './ConfirmDialog';
import { statusOf, type DraftFields, type SaveError } from '../../lib/blogAdmin';
import { deletePost, listPosts, setPublished, type AdminPost } from '../../lib/blogAdminApi';

type Filter = 'all' | 'draft' | 'published';
type Notice = { tone: 'success' | 'error'; text: string; retry?: () => void } | null;
type Pending = { kind: 'delete' | 'publish' | 'unpublish'; post: AdminPost } | null;

const LEGACY_LOCAL_KEY = 'adminBlogPosts';

const shortDate = (value: string | null) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

/** Blog tab of the admin dashboard: list, filters, status changes, editor and preview. */
export default function BlogManager({ onCountChange }: { onCountChange?: (count: number) => void }) {
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [load, setLoad] = useState<{ state: 'loading' } | { state: 'ready' } | { state: 'error'; error: SaveError }>({ state: 'loading' });
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState<Notice>(null);
  const [editing, setEditing] = useState<{ post: AdminPost | null } | null>(null);
  const [preview, setPreview] = useState<{ fields: DraftFields; post: AdminPost | null } | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [working, setWorking] = useState(false);

  const refresh = useCallback(async () => {
    setLoad({ state: 'loading' });
    const result = await listPosts();
    if (result.ok) {
      setPosts(result.data);
      setLoad({ state: 'ready' });
    } else {
      setLoad({ state: 'error', error: result.error });
    }
  }, []);

  useEffect(() => {
    // Older versions copied posts into localStorage; that copy is never used, so remove it.
    try {
      localStorage.removeItem(LEGACY_LOCAL_KEY);
    } catch {
      /* storage unavailable */
    }
    refresh();
  }, [refresh]);

  useEffect(() => onCountChange?.(posts.length), [posts.length, onCountChange]);

  const counts = useMemo(() => ({ all: posts.length, draft: posts.filter((p) => !p.published).length, published: posts.filter((p) => p.published).length }), [posts]);
  const visible = posts.filter((p) => (filter === 'all' || statusOf(p.published) === filter) && p.title.toLowerCase().includes(query.trim().toLowerCase()));

  const replace = (row: AdminPost) => setPosts((list) => (list.some((p) => p.id === row.id) ? list.map((p) => (p.id === row.id ? row : p)) : [row, ...list]));

  async function runPending(action: Pending) {
    if (!action) return;
    setWorking(true);
    const { kind, post } = action;
    const result = kind === 'delete' ? await deletePost(post.id) : await setPublished(post.id, kind === 'publish');
    setWorking(false);
    setPending(null);
    if (!result.ok) {
      setNotice({ tone: 'error', text: result.error.message, retry: result.error.retryable ? () => runPending(action) : undefined });
      return;
    }
    if (kind === 'delete') {
      setPosts((list) => list.filter((p) => p.id !== post.id));
      setNotice({ tone: 'success', text: `“${post.title}” was deleted.` });
    } else {
      replace(result.data as AdminPost);
      setNotice({ tone: 'success', text: kind === 'publish' ? `“${post.title}” is published and live at /blog/${post.slug}.` : `“${post.title}” is unpublished. It is now a draft and no longer visible on the website.` });
    }
  }

  const tabs: { key: Filter; label: string }[] = [
    { key: 'all', label: `All (${counts.all})` },
    { key: 'draft', label: `Drafts (${counts.draft})` },
    { key: 'published', label: `Published (${counts.published})` },
  ];

  return (
    <div className="p-6" id="admin-blog">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">Blog articles</h2>
        <button type="button" className="btn-primary py-2.5" onClick={() => { setNotice(null); setEditing({ post: null }); }} disabled={load.state === 'error'}>
          <Plus aria-hidden="true" className="h-4 w-4" /> New article
        </button>
      </div>

      {notice && (
        <div role={notice.tone === 'error' ? 'alert' : 'status'} className={`mb-5 flex flex-wrap items-start justify-between gap-3 rounded border p-3 text-sm ${notice.tone === 'error' ? 'border-red-200 bg-red-50 text-red-900' : 'border-green-200 bg-green-50 text-green-900'}`}>
          <p>{notice.text}</p>
          <div className="flex gap-3">
            {notice.retry && <button type="button" className="font-semibold underline" onClick={notice.retry}>Try again</button>}
            <button type="button" className="underline" onClick={() => setNotice(null)}>Dismiss</button>
          </div>
        </div>
      )}

      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Show articles" className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button key={t.key} type="button" aria-pressed={filter === t.key} onClick={() => setFilter(t.key)} className={`rounded px-3.5 py-2 text-sm ${filter === t.key ? 'bg-ink-900 text-white' : 'bg-paper text-ink-700 hover:bg-line'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search articles by title</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input type="search" className="field py-2 pl-9" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      {load.state === 'loading' && <p role="status" className="text-ink-500">Loading articles…</p>}
      {load.state === 'error' && (
        <div role="alert" className="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <p>{load.error.message.replace('The article was not loaded.', 'The article list could not be loaded.')}</p>
          <button type="button" className="mt-3 font-semibold underline" onClick={refresh}>Try again</button>
        </div>
      )}
      {load.state === 'ready' && visible.length === 0 && (
        <p className="text-ink-500">{posts.length === 0 ? 'No articles yet. Use “New article” to write the first one.' : 'No articles match this filter or search.'}</p>
      )}

      {load.state === 'ready' && visible.length > 0 && (
        <ul className="space-y-3">
          {visible.map((post) => (
            <li key={post.id} className="rounded border border-line p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded px-2 py-0.5 text-xs font-semibold ${post.published ? 'bg-green-100 text-green-900' : 'bg-amber-100 text-amber-900'}`}>{post.published ? 'Published' : 'Draft'}</span>
                    <h3 className="font-semibold text-ink-900">{post.title}</h3>
                  </div>
                  <p className="mt-1 text-sm text-ink-600">
                    {post.category} · /blog/{post.slug} · Created {shortDate(post.created_at)}
                    {post.updated_at && shortDate(post.updated_at) !== shortDate(post.created_at) ? ` · Updated ${shortDate(post.updated_at)}` : ''}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-500">{post.excerpt}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2 text-sm">
                  <button type="button" className="admin-action" onClick={() => { setNotice(null); setEditing({ post }); }} aria-label={`Edit “${post.title}”`}>
                    <Pencil aria-hidden="true" className="h-4 w-4" /> Edit
                  </button>
                  <button type="button" className="admin-action" onClick={() => setPreview({ fields: { title: post.title, slug: post.slug, excerpt: post.excerpt, content: post.content, category: post.category, image: post.image ?? '' }, post })} aria-label={`Preview “${post.title}”`}>
                    <Eye aria-hidden="true" className="h-4 w-4" /> Preview
                  </button>
                  <button type="button" className="admin-action" onClick={() => setPending({ kind: post.published ? 'unpublish' : 'publish', post })} aria-label={`${post.published ? 'Unpublish' : 'Publish'} “${post.title}”`}>
                    {post.published ? <Download aria-hidden="true" className="h-4 w-4" /> : <Upload aria-hidden="true" className="h-4 w-4" />} {post.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button type="button" className="admin-action text-red-700 hover:border-red-300 hover:bg-red-50" onClick={() => setPending({ kind: 'delete', post })} aria-label={`Delete “${post.title}”`}>
                    <Trash2 aria-hidden="true" className="h-4 w-4" /> Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <BlogEditor
          post={editing.post}
          onClose={() => setEditing(null)}
          onPreview={(fields, post) => setPreview({ fields, post })}
          onSaved={(row, message) => {
            replace(row);
            setEditing(null);
            setNotice({ tone: 'success', text: message });
          }}
        />
      )}
      {preview && <BlogPreview fields={preview.fields} post={preview.post} onClose={() => setPreview(null)} />}
      {pending && (
        <ConfirmDialog
          title={pending.kind === 'delete' ? 'Delete this article?' : pending.kind === 'publish' ? 'Publish this article?' : 'Unpublish this article?'}
          confirmLabel={pending.kind === 'delete' ? 'Delete permanently' : pending.kind === 'publish' ? 'Publish now' : 'Unpublish'}
          tone={pending.kind === 'delete' ? 'danger' : 'default'}
          busy={working}
          onConfirm={() => runPending(pending)}
          onCancel={() => setPending(null)}
        >
          {pending.kind === 'delete'
            ? `“${pending.post.title}” will be removed permanently${pending.post.published ? ' and taken off the website' : ''}. This cannot be undone. To hide it but keep it, use Unpublish instead.`
            : pending.kind === 'publish'
              ? `“${pending.post.title}” will appear on the Insights page and at /blog/${pending.post.slug} straight away.`
              : `“${pending.post.title}” will be removed from the website and kept as a draft. Its address /blog/${pending.post.slug} will show “Article not found” until you publish it again.`}
        </ConfirmDialog>
      )}
    </div>
  );
}
