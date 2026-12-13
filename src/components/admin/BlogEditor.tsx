import { useEffect, useMemo, useRef, useState } from 'react';
import Modal from '../common/Modal';
import ConfirmDialog from './ConfirmDialog';
import ImageUrlField from './ImageUrlField';
import ArticleContentField from './ArticleContentField';
import { BLOG_CATEGORIES, COMPANY_BYLINE, LIMITS, slugify, validatePost, type DraftFields, type FieldErrors, type SaveError } from '../../lib/blogAdmin';
import { createPost, isSlugTaken, updatePost, type AdminPost } from '../../lib/blogAdminApi';
import { sanitizeHtml } from '../../lib/sanitize';

type Action = 'draft' | 'publish' | 'save';

interface Props {
  /** null for a new article. */
  post: AdminPost | null;
  onSaved: (post: AdminPost, message: string) => void;
  onClose: () => void;
  onPreview: (fields: DraftFields, post: AdminPost | null) => void;
}

const EMPTY: DraftFields = { title: '', slug: '', excerpt: '', content: '', category: BLOG_CATEGORIES[0], image: '' };

const fromPost = (p: AdminPost): DraftFields => ({ title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content, category: p.category, image: p.image ?? '' });

const ORDER: (keyof DraftFields)[] = ['title', 'slug', 'category', 'image', 'excerpt', 'content'];

export default function BlogEditor({ post, onSaved, onClose, onPreview }: Props) {
  const initial = useMemo(() => (post ? fromPost(post) : EMPTY), [post]);
  const [fields, setFields] = useState<DraftFields>(initial);
  // New articles: the slug follows the title until the administrator edits it.
  // Existing articles: never changed automatically.
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [slugAck, setSlugAck] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [busy, setBusy] = useState<Action | null>(null);
  const [saveError, setSaveError] = useState<{ error: SaveError; action: Action } | null>(null);
  const [confirm, setConfirm] = useState<'publish' | 'discard' | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const isPublished = post?.published === true;
  const dirty = JSON.stringify(fields) !== JSON.stringify(initial);
  const slugChanged = Boolean(post) && fields.slug.trim() !== post?.slug;

  // Warn before leaving the page with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const set = (name: keyof DraftFields, value: string) => {
    setFields((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'title' && !slugTouched) next.slug = slugify(value);
      return next;
    });
    if (errors[name] || (name === 'title' && errors.slug)) setErrors((e) => ({ ...e, [name]: undefined, ...(name === 'title' && !slugTouched ? { slug: undefined } : {}) }));
  };

  const requestClose = () => (dirty && !busy ? setConfirm('discard') : onClose());

  const focusFirstError = (errs: FieldErrors) => {
    const first = ORDER.find((k) => errs[k]);
    if (first) document.getElementById(`post-${first}`)?.focus();
  };

  async function save(action: Action) {
    setConfirm(null);
    setSaveError(null);
    // Sanitise and drop the empty paragraphs the editor leaves behind.
    const clean = { ...fields, content: sanitizeHtml(fields.content).replace(/<p>(?:\s|<br>|&nbsp;)*<\/p>/g, '').trim() };
    const errs = validatePost(clean);
    if (slugChanged && isPublished && !slugAck && !errs.slug) errs.slug = 'Tick the box below to confirm you want to change the address of this published article.';
    if (Object.values(errs).some(Boolean)) {
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setBusy(action);
    try {
      if (!post || slugChanged) {
        const taken = await isSlugTaken(clean.slug.trim(), post?.id);
        if (taken.ok && taken.data) {
          const dup = { slug: 'Another article already uses this URL slug. Choose a different one.' };
          setErrors(dup);
          focusFirstError(dup);
          return;
        }
        // If the check itself fails, the save below still reports a duplicate (unique constraint).
      }
      const result = post ? await updatePost(post.id, clean, action === 'publish' ? true : undefined) : await createPost(clean, action === 'publish');
      if (!result.ok) {
        if (result.error.kind === 'duplicate-slug') setErrors({ slug: 'Another article already uses this URL slug. Choose a different one.' });
        setSaveError({ error: result.error, action });
        requestAnimationFrame(() => errorRef.current?.focus());
        return;
      }
      const path = `/blog/${result.data.slug}`;
      const message =
        action === 'publish'
          ? `“${result.data.title}” is published and live at ${path}.`
          : result.data.published
            ? `Changes to “${result.data.title}” are saved and live on the website.`
            : post
              ? `Draft “${result.data.title}” updated. It is not visible on the website.`
              : `Draft “${result.data.title}” saved. It is not visible on the website.`;
      onSaved(result.data, message);
    } finally {
      setBusy(null);
    }
  }

  const fieldProps = (name: keyof DraftFields) => ({
    id: `post-${name}`,
    name,
    value: fields[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': [errors[name] ? `post-${name}-error` : '', `post-${name}-hint`].filter(Boolean).join(' ') || undefined,
  });
  const fieldError = (name: keyof DraftFields) =>
    errors[name] ? (
      <p id={`post-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  const statusText = !post ? 'New article (not saved yet)' : isPublished ? 'Published: visible on the website' : 'Draft: not visible on the website';

  return (
    <Modal title={post ? 'Edit article' : 'New article'} onClose={requestClose} maxWidth="max-w-4xl">
      <p className="-mt-3 mb-6 text-sm text-ink-600">
        Status: <strong className={isPublished ? 'text-green-800' : 'text-ink-900'}>{statusText}</strong>
      </p>
      <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-6" aria-busy={busy ? true : undefined}>
        <div>
          <label htmlFor="post-title" className="field-label">Title *</label>
          <input {...fieldProps('title')} type="text" className="field" maxLength={LIMITS.title + 20} onChange={(e) => set('title', e.target.value)} />
          <p id="post-title-hint" className="field-hint">Shown as the article heading and the browser tab title.</p>
          {fieldError('title')}
        </div>

        <div>
          <label htmlFor="post-slug" className="field-label">URL slug *</label>
          <div className="flex items-stretch">
            <span className="flex items-center rounded-l border border-r-0 border-ink-300 bg-paper px-3 text-sm text-ink-500">/blog/</span>
            <input {...fieldProps('slug')} type="text" className="field rounded-l-none" onChange={(e) => { setSlugTouched(true); set('slug', e.target.value); }} onBlur={() => !post && set('slug', slugify(fields.slug))} />
          </div>
          <p id="post-slug-hint" className="field-hint">
            {post ? 'The web address of this article. It does not change when you edit the title.' : 'Created from the title. You can edit it. Use lowercase letters, numbers and hyphens.'}
          </p>
          {fieldError('slug')}
          {slugChanged && (
            <div className="mt-3 rounded border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900" role="status">
              <p>
                You are changing this article’s address from <strong>/blog/{post?.slug}</strong> to <strong>/blog/{fields.slug || '…'}</strong>. Links to the old address, including shared and search engine links, will stop working. The website does not redirect old article addresses.
              </p>
              {isPublished && (
                <label className="mt-2 flex items-start gap-2">
                  <input type="checkbox" className="mt-1" checked={slugAck} onChange={(e) => setSlugAck(e.target.checked)} />
                  <span>I understand the old link will stop working.</span>
                </label>
              )}
              <button type="button" className="mt-2 font-medium underline" onClick={() => { set('slug', post?.slug ?? ''); setSlugAck(false); }}>
                Keep the original address
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="post-category" className="field-label">Category *</label>
            <select {...fieldProps('category')} className="field" onChange={(e) => set('category', e.target.value)}>
              {!BLOG_CATEGORIES.includes(fields.category as (typeof BLOG_CATEGORIES)[number]) && fields.category && <option value={fields.category}>{fields.category}</option>}
              {BLOG_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <p id="post-category-hint" className="field-hint">Visitors can filter articles by category.</p>
            {fieldError('category')}
          </div>
          <div>
            <p className="field-label">Byline</p>
            <p className="rounded border border-line bg-paper px-3.5 py-3 text-[0.95rem] text-ink-800">{post && post.author !== COMPANY_BYLINE ? `${COMPANY_BYLINE} (stored author: ${post.author})` : COMPANY_BYLINE}</p>
            <p className="field-hint">Articles are published under the company name. Named authors are shown only after the owner approves them; your developer adds approved names.</p>
          </div>
        </div>

        <ImageUrlField value={fields.image} error={errors.image} onChange={(v) => set('image', v)} />

        <div>
          <label htmlFor="post-excerpt" className="field-label">Summary *</label>
          <textarea {...fieldProps('excerpt')} rows={3} className="field" onChange={(e) => set('excerpt', e.target.value)} />
          <p id="post-excerpt-hint" className="field-hint">
            Two or three sentences shown on the Insights page and used as the search engine description. {fields.excerpt.trim().length} characters; about {LIMITS.excerptIdeal} or fewer reads best in search results.
          </p>
          {fieldError('excerpt')}
        </div>

        <ArticleContentField value={fields.content} error={errors.content} onChange={(v) => set('content', v)} />

        {saveError && (
          <div ref={errorRef} tabIndex={-1} role="alert" className="rounded border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <p>{saveError.error.message}</p>
            {saveError.error.retryable && (
              <button type="button" className="mt-3 font-semibold underline" onClick={() => save(saveError.action)}>
                Try again
              </button>
            )}
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-secondary" onClick={requestClose} disabled={Boolean(busy)}>Cancel</button>
            <button type="button" className="btn-secondary" onClick={() => onPreview({ ...fields }, post)} disabled={Boolean(busy)}>Preview</button>
          </div>
          <div className="flex flex-wrap gap-3">
            {isPublished ? (
              <button type="button" className="btn-primary" onClick={() => save('save')} disabled={Boolean(busy)}>
                {busy === 'save' ? 'Saving…' : 'Save changes'}
              </button>
            ) : (
              <>
                <button type="button" className="btn-secondary" onClick={() => save('draft')} disabled={Boolean(busy)}>
                  {busy === 'draft' ? 'Saving…' : 'Save draft'}
                </button>
                <button type="button" className="btn-primary" onClick={() => setConfirm('publish')} disabled={Boolean(busy)}>
                  {busy === 'publish' ? 'Publishing…' : 'Publish'}
                </button>
              </>
            )}
          </div>
        </div>
        <p className="text-sm text-ink-500">
          {isPublished ? 'This article is live. Saved changes appear on the website straight away. To take it offline, use Unpublish in the article list.' : 'Save draft keeps the article private. Publish makes it visible on the Insights page.'}
        </p>
      </form>

      {confirm === 'publish' && (
        <ConfirmDialog title="Publish this article?" confirmLabel="Publish now" onConfirm={() => save('publish')} onCancel={() => setConfirm(null)}>
          “{fields.title.trim() || 'Untitled'}” will appear on the Insights page and at /blog/{fields.slug.trim() || '…'} straight away. You can unpublish it later.
        </ConfirmDialog>
      )}
      {confirm === 'discard' && (
        <ConfirmDialog title="Discard unsaved changes?" confirmLabel="Discard changes" cancelLabel="Keep editing" tone="danger" onConfirm={onClose} onCancel={() => setConfirm(null)}>
          Your changes to this article have not been saved.
        </ConfirmDialog>
      )}
    </Modal>
  );
}
