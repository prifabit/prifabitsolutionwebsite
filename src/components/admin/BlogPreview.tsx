import { useEffect, useRef } from 'react';
import ArticleView from '../blog/ArticleView';
import { toPost } from '../../lib/blog';
import { COMPANY_BYLINE, type DraftFields } from '../../lib/blogAdmin';
import type { AdminPost } from '../../lib/blogAdminApi';

interface Props {
  fields: DraftFields;
  post: AdminPost | null;
  onClose: () => void;
}

/**
 * Admin-only preview. Renders the public article layout from the editor's
 * current (possibly unsaved) content in the browser. Nothing is published and
 * no public URL is created, so drafts stay private.
 */
export default function BlogPreview({ fields, post, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const published = post?.published === true;
  const view = toPost({
    id: post?.id ?? 'preview',
    slug: fields.slug,
    title: fields.title || 'Untitled article',
    excerpt: fields.excerpt,
    content: fields.content,
    category: fields.category,
    author: post?.author ?? COMPANY_BYLINE,
    image: fields.image.trim() || null,
    created_at: post?.created_at ?? new Date().toISOString(),
  });

  return (
    <div role="dialog" aria-modal="true" aria-label="Article preview" className="fixed inset-0 z-[65] overflow-y-auto bg-white">
      <div className="sticky top-0 z-10 border-b border-amber-300 bg-amber-50">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3">
          <p className="text-sm text-amber-900">
            <strong>Preview.</strong> {published ? 'This article is published; unsaved changes shown here are not live yet.' : 'This draft is not published. Only you can see this preview.'}
          </p>
          <button ref={closeRef} type="button" className="btn-secondary py-2" onClick={onClose}>
            Close preview
          </button>
        </div>
      </div>
      <ArticleView post={view} dateLabel={published ? undefined : 'Not yet published'} />
    </div>
  );
}
