import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';
import { COMPANY_AUTHOR, fetchPublishedPost, type PublicPost } from '../lib/blog';
import { sanitizeHtml } from '../lib/sanitize';
import { BRAND } from '../config/brand';

type LoadState = 'loading' | 'ready' | 'missing' | 'unavailable';

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export default function BlogPost() {
  const { slug = '' } = useParams();
  const [post, setPost] = useState<PublicPost | null>(null);
  const [state, setState] = useState<LoadState>('loading');
  const [copied, setCopied] = useState(false);

  // Published Supabase posts only. No localStorage or built-in fallback.
  useEffect(() => {
    let active = true;
    setState('loading');
    fetchPublishedPost(slug).then((r) => {
      if (!active) return;
      if (!r.ok) return setState('unavailable');
      setPost(r.data);
      setState(r.data ? 'ready' : 'missing');
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post?.title, url });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (state === 'loading') {
    return (
      <div className="shell flex min-h-[60vh] items-center" role="status">
        <p className="text-ink-500">Loading article…</p>
      </div>
    );
  }

  if (state === 'missing' || state === 'unavailable' || !post) {
    const unavailable = state === 'unavailable';
    return (
      <>
        <Seo title={unavailable ? 'Article unavailable' : 'Article not found'} description="The article you are looking for could not be found." path={`/blog/${slug}`} noindex />
        <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
          <p className="eyebrow">Insights</p>
          <h1 className="mt-4 font-display text-display-lg">{unavailable ? 'Article unavailable' : 'Article not found'}</h1>
          <p className="lede mt-4">{unavailable ? 'The article library could not be reached. Please try again later.' : 'The article may have been moved or removed.'}</p>
          <Link to="/blog" className="btn-primary mt-8">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Insights
          </Link>
        </div>
      </>
    );
  }

  const description = (post.excerpt || stripHtml(post.content)).slice(0, 158);
  const path = `/blog/${slug}`;
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/blog' },
    { label: post.title, href: path },
  ];
  const date = new Date(post.date);
  const dateLabel = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <Seo
        title={post.title}
        description={description}
        path={path}
        type="article"
        image={post.image}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.date,
            author: post.bylineIsPerson ? { '@type': 'Person', name: post.byline } : { '@type': 'Organization', name: COMPANY_AUTHOR },
            publisher: { '@type': 'Organization', name: 'PriFab IT Solutions', logo: { '@type': 'ImageObject', url: BRAND.schemaLogo } },
            image: post.image,
            mainEntityOfPage: `https://prifabit.com${path}`,
          },
        ]}
      />
      <article>
        <header className="border-b border-line bg-paper">
          <div className="shell max-w-4xl pb-12 pt-10 sm:pt-14">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow">{post.category}</p>
            <h1 className="mt-4 font-display text-display-lg text-balance">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-600">
              <span>{post.byline}</span>
              {dateLabel && <time dateTime={post.date}>{dateLabel}</time>}
              <span>{post.readTime}</span>
              <button type="button" onClick={share} className="inline-flex items-center gap-1.5 text-ink-800 hover:text-brand-700">
                {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Share2 aria-hidden="true" className="h-4 w-4" />}
                {copied ? 'Link copied' : 'Share'}
              </button>
            </div>
          </div>
        </header>
        {post.image && (
          <div className="shell max-w-5xl pt-10">
            <img src={post.image} alt="" className="aspect-[2/1] w-full rounded object-cover" />
          </div>
        )}
        <div className="shell max-w-3xl py-14">
          {/* Content comes from the admin-managed blog (Supabase), sanitised before rendering. */}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }} />
        </div>
      </article>

      <CtaBand location="blog-post" />
    </>
  );
}
