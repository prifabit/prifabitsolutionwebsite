import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Share2 } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CtaBand from '../components/ui/CtaBand';
import { BLOG_CONTENT, type Article } from '../data/blogContent';
import { DEFAULT_BLOG_POSTS } from '../lib/blogStorage';
import { isEditorialImage, sanitizeHtml } from '../lib/sanitize';

type LoadState = 'loading' | 'ready' | 'missing';

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export default function BlogPost() {
  const { slug = '' } = useParams();
  const [post, setPost] = useState<Article | null>(null);
  const [state, setState] = useState<LoadState>('loading');
  const [copied, setCopied] = useState(false);

  // Supabase first, then localStorage, then built-in content (existing behaviour).
  useEffect(() => {
    let cancelled = false;
    setState('loading');
    (async () => {
      try {
        const { supabase } = await import('../lib/supabase');
        const { data, error } = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
        if (error && error.code !== 'PGRST116') throw error;
        if (data) {
          if (!cancelled) {
            setPost({
              title: data.title,
              author: data.author,
              date: new Date(data.created_at).toISOString().split('T')[0],
              readTime: data.read_time || '5 min read',
              category: data.category,
              image: data.image,
              content: data.content,
              excerpt: data.excerpt,
              slug: data.slug,
            });
            setState('ready');
          }
          return;
        }
      } catch (error) {
        console.error('Error loading blog post from Supabase:', error);
      }

      try {
        const saved = localStorage.getItem('adminBlogPosts');
        if (saved) {
          const parsed = JSON.parse(saved) as Array<Partial<Article> & { slug?: string }>;
          const found = parsed.find((p) => p.slug === slug);
          if (found && found.content && !cancelled) {
            setPost(found as Article);
            setState('ready');
            return;
          }
        }
      } catch (error) {
        console.error('Error loading blog posts from localStorage:', error);
      }

      const builtIn = BLOG_CONTENT[slug];
      if (!cancelled) {
        if (builtIn) {
          setPost(builtIn);
          setState('ready');
        } else {
          setState('missing');
        }
      }
    })();
    return () => {
      cancelled = true;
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

  if (state === 'missing' || !post) {
    return (
      <>
        <Seo title="Article not found" description="The article you are looking for could not be found." path={`/blog/${slug}`} noindex />
        <div className="shell flex min-h-[60vh] flex-col items-start justify-center py-20">
          <p className="eyebrow">Insights</p>
          <h1 className="mt-4 font-display text-display-lg">Article not found</h1>
          <p className="lede mt-4">The article may have been moved or removed.</p>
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
  const related = DEFAULT_BLOG_POSTS.filter((p) => p.slug !== slug).filter((p) => p.category === post.category).concat(DEFAULT_BLOG_POSTS.filter((p) => p.slug !== slug && p.category !== post.category)).slice(0, 3);
  const date = new Date(post.date);
  const dateLabel = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <Seo
        title={post.title}
        description={description}
        path={path}
        type="article"
        image={isEditorialImage(post.image) ? post.image : undefined}
        breadcrumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            datePublished: post.date,
            author: { '@type': 'Person', name: post.author },
            publisher: { '@type': 'Organization', name: 'PriFab IT Solutions', logo: { '@type': 'ImageObject', url: 'https://prifabit.com/prifab-logo@2x.png' } },
            image: isEditorialImage(post.image) ? post.image : undefined,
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
              <span>{post.author}</span>
              {dateLabel && <time dateTime={post.date}>{dateLabel}</time>}
              <span>{post.readTime}</span>
              <button type="button" onClick={share} className="inline-flex items-center gap-1.5 text-ink-800 hover:text-brand-700">
                {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Share2 aria-hidden="true" className="h-4 w-4" />}
                {copied ? 'Link copied' : 'Share'}
              </button>
            </div>
          </div>
        </header>
        {isEditorialImage(post.image) && (
          <div className="shell max-w-5xl pt-10">
            <img src={post.image} alt="" className="aspect-[2/1] w-full object-cover grayscale-[30%]" />
          </div>
        )}
        <div className="shell max-w-3xl py-14">
          {/* Content comes from the admin-managed blog (Supabase) or built-in articles. */}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }} />
        </div>
      </article>

      <section className="border-t border-line bg-paper py-16" aria-labelledby="more-h">
        <div className="shell">
          <h2 id="more-h" className="font-display text-display-sm">
            More insights
          </h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="border-t border-ink-900/15 pt-5">
                <p className="meta">{r.category}</p>
                <Link to={`/blog/${r.slug}`} className="mt-2 block text-lg font-medium leading-snug hover:text-brand-700">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand location="blog-post" />
    </>
  );
}
