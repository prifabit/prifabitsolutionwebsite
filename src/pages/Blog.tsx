import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { isEditorialImage } from '../lib/sanitize';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBand from '../components/ui/CtaBand';
import { DEFAULT_BLOG_POSTS } from '../lib/blogStorage';
import { trackEvent } from '../lib/analytics';

interface ListPost {
  id: string | number;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
  featured: boolean;
}

const formatDate = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function Blog() {
  const [posts, setPosts] = useState<ListPost[]>(DEFAULT_BLOG_POSTS as ListPost[]);
  const [category, setCategory] = useState('All');

  // Load posts from Supabase; fall back to the localStorage copy, then defaults (existing behaviour).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { supabase } = await import('../lib/supabase');
        const { data, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        if (data && data.length > 0) {
          const formatted: ListPost[] = data.map((post) => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            author: post.author,
            category: post.category,
            image: post.image,
            slug: post.slug,
            date: new Date(post.created_at).toISOString().split('T')[0],
            readTime: post.read_time || '5 min read',
            featured: post.featured || false,
          }));
          if (!cancelled) setPosts(formatted);
          localStorage.setItem('adminBlogPosts', JSON.stringify(formatted));
          return;
        }
      } catch (error) {
        console.error('Error loading blog posts from Supabase:', error);
      }
      try {
        const saved = localStorage.getItem('adminBlogPosts');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0 && !cancelled) setPosts(parsed as ListPost[]);
        }
      } catch (error) {
        console.error('Error parsing saved blog posts:', error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.category))).sort()], [posts]);
  const featured = posts.find((p) => p.featured);
  const list = posts.filter((p) => p !== featured && (category === 'All' || p.category === category));
  const showFeatured = featured && (category === 'All' || featured.category === category);

  return (
    <>
      <Seo
        title="Insights on Software Engineering and Staff Augmentation"
        description="Articles from PriFab on software development, staff augmentation, remote engineering teams, web performance and digital transformation."
        path="/blog"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/blog' },
        ]}
      />
      <PageHero
        eyebrow="Insights"
        title="Notes on building software and engineering teams."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/blog' },
        ]}
        lede={<p>Practical writing on software delivery, remote teams, web performance and the technology choices our clients ask about.</p>}
      />

      <section className="pb-section">
        <div className="border-b border-line">
          <div className="shell">
            <div role="group" aria-label="Filter articles by category" className="-mx-5 flex gap-1 overflow-x-auto px-5 py-3 sm:mx-0 sm:flex-wrap sm:px-0">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`shrink-0 rounded px-3.5 py-2 text-sm transition-colors ${category === c ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-paper hover:text-ink-900'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="shell pt-12">
          {showFeatured && featured && (
            <article className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12">
              {isEditorialImage(featured.image) && (
                <Link to={`/blog/${featured.slug}`} className="block lg:col-span-7" tabIndex={-1} aria-hidden="true">
                  <img src={featured.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover grayscale-[30%]" />
                </Link>
              )}
              <div className="lg:col-span-5">
                <p className="meta">
                  Featured · {featured.category}
                </p>
                <h2 className="mt-3 font-display text-display-md">
                  <Link to={`/blog/${featured.slug}`} className="hover:text-brand-700" onClick={() => trackEvent('article_click', { slug: featured.slug })}>
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-relaxed text-ink-600">{featured.excerpt}</p>
                <p className="mt-5 text-sm text-ink-500">
                  {featured.author} · {formatDate(featured.date)} · {featured.readTime}
                </p>
              </div>
            </article>
          )}

          <ul className="grid gap-x-10 gap-y-12 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {list.map((post) => (
              <li key={post.id}>
                <article>
                  {isEditorialImage(post.image) && (
                    <Link to={`/blog/${post.slug}`} tabIndex={-1} className="block" aria-hidden="true">
                      <img src={post.image} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover grayscale-[30%]" />
                    </Link>
                  )}
                  <p className="meta mt-5">{post.category}</p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-brand-700" onClick={() => trackEvent('article_click', { slug: post.slug })}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-600">{post.excerpt}</p>
                  <p className="mt-4 text-sm text-ink-500">
                    {formatDate(post.date)} · {post.readTime}
                  </p>
                </article>
              </li>
            ))}
          </ul>
          {list.length === 0 && !showFeatured && <p className="text-ink-600">No articles in this category yet.</p>}
        </div>
      </section>

      <CtaBand location="blog" />
    </>
  );
}
