import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';
import { COMPANY_AUTHOR, fetchPublishedPost, type PublicPost } from '../lib/blog';
import ArticleView from '../components/blog/ArticleView';
import { BRAND } from '../config/brand';
import { SITE_URL } from '../lib/site';

type LoadState = 'loading' | 'ready' | 'missing' | 'unavailable';

/** Shortens at a word boundary for meta descriptions. */
const truncate = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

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

  const description = truncate((post.excerpt || stripHtml(post.content)).replace(/\s+/g, ' ').trim(), 158);
  const path = `/blog/${post.slug}`;
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Insights', href: '/blog' },
    { label: post.title, href: path },
  ];

  return (
    <>
      <Seo
        title={post.title}
        description={description}
        path={path}
        type="article"
        image={post.image}
        breadcrumbs={crumbs}
        article={{ publishedTime: post.date, modifiedTime: post.updated, section: post.category }}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description,
            datePublished: post.date,
            ...(post.updated ? { dateModified: post.updated } : {}),
            author: post.bylineIsPerson ? { '@type': 'Person', name: post.byline } : { '@type': 'Organization', name: COMPANY_AUTHOR, url: SITE_URL },
            publisher: { '@type': 'Organization', name: 'PriFab IT Solutions', logo: { '@type': 'ImageObject', url: BRAND.schemaLogo } },
            ...(post.image ? { image: post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}` } : {}),
            articleSection: post.category,
            url: `${SITE_URL}${path}`,
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${path}` },
          },
        ]}
      />
      <ArticleView
        post={post}
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <button type="button" onClick={share} className="inline-flex items-center gap-1.5 text-ink-800 hover:text-brand-700">
            {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Share2 aria-hidden="true" className="h-4 w-4" />}
            {copied ? 'Link copied' : 'Share'}
          </button>
        }
      />

      <CtaBand location="blog-post" />
    </>
  );
}
