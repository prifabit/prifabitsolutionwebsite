import type { ReactNode } from 'react';
import type { PublicPost } from '../../lib/blog';
import { sanitizeHtml } from '../../lib/sanitize';

function formatArticleDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

interface Props {
  post: PublicPost;
  /** Breadcrumbs on the public page; omitted in the admin preview. */
  breadcrumbs?: ReactNode;
  /** Extra controls in the byline row (the public Share button). */
  actions?: ReactNode;
  /** Replaces the date label, e.g. "Not yet published" in a draft preview. */
  dateLabel?: string;
}

/**
 * The public article layout. Shared by /blog/:slug and the admin preview so
 * the preview shows exactly what visitors will see. Content is always
 * sanitised here, whatever its source.
 */
export default function ArticleView({ post, breadcrumbs, actions, dateLabel }: Props) {
  const date = dateLabel ?? formatArticleDate(post.date);
  return (
    <article>
      <header className="border-b border-line bg-paper">
        <div className="shell max-w-4xl pb-12 pt-10 sm:pt-14">
          {breadcrumbs}
          <p className="eyebrow">{post.category}</p>
          <h1 className="mt-4 font-display text-display-lg text-balance">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-600">
            <span>{post.byline}</span>
            {date && (dateLabel ? <span>{date}</span> : <time dateTime={post.date}>{date}</time>)}
            <span>{post.readTime}</span>
            {actions}
          </div>
        </div>
      </header>
      {post.image && (
        <div className="shell max-w-5xl pt-10">
          <img src={post.image} alt="" className="aspect-[2/1] w-full rounded object-cover" />
        </div>
      )}
      <div className="shell max-w-3xl py-14">
        {/* Admin-managed HTML from Supabase, sanitised before rendering. */}
        <div className="article-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }} />
      </div>
    </article>
  );
}
