import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBand from '../components/ui/CtaBand';
import ButtonLink from '../components/ui/ButtonLink';
import { fetchPublishedPosts, type PublicPost } from '../lib/blog';
import { trackEvent } from '../lib/analytics';

type State = { status: 'loading' } | { status: 'ready'; posts: PublicPost[] } | { status: 'unavailable' };

const formatDate = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const crumbs = [
  { label: 'Home', href: '/' },
  { label: 'Insights', href: '/blog' },
];

function EmptyState({ unavailable }: { unavailable: boolean }) {
  return (
    <div className="max-w-2xl rounded border border-line bg-paper p-8">
      <h2 className="text-xl font-semibold text-ink-900">{unavailable ? 'Articles could not be loaded' : 'New articles are on the way'}</h2>
      <p className="mt-3 leading-relaxed text-ink-600">
        {unavailable
          ? 'The article library is temporarily unavailable. Please try again later.'
          : 'We are preparing articles on software delivery and the products we build. In the meantime, our case studies describe real engineering work in detail.'}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink to="/case-studies" variant="secondary">
          Read the case studies
        </ButtonLink>
        <ButtonLink to="/products" variant="arrow">
          Explore our products
        </ButtonLink>
      </div>
    </div>
  );
}

export default function Blog() {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [category, setCategory] = useState('All');

  useEffect(() => {
    let active = true;
    fetchPublishedPosts().then((r) => {
      if (active) setState(r.ok ? { status: 'ready', posts: r.data } : { status: 'unavailable' });
    });
    return () => {
      active = false;
    };
  }, []);

  const posts = useMemo(() => (state.status === 'ready' ? state.posts : []), [state]);
  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.category))).sort()], [posts]);
  const list = posts.filter((p) => category === 'All' || p.category === category);

  return (
    <>
      <Seo
        title="Insights on Software Development and Technology"
        description="Articles from PriFab IT Solutions on software development, digital products, business automation and the technology choices behind them."
        path="/blog"
        breadcrumbs={crumbs}
      />
      <PageHero
        eyebrow="Insights"
        title="Notes on building software and digital products"
        breadcrumbs={crumbs}
        lede={<p>Practical writing on software delivery, business applications and the technology our clients ask about.</p>}
      />

      <section className="pb-section">
        {categories.length > 2 && (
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
        )}

        <div className="shell pt-12">
          {state.status === 'loading' && (
            <p role="status" className="text-ink-500">
              Loading articles…
            </p>
          )}
          {state.status === 'unavailable' && <EmptyState unavailable />}
          {state.status === 'ready' && posts.length === 0 && <EmptyState unavailable={false} />}
          {list.length > 0 && (
            <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {list.map((post) => (
                <li key={post.id}>
                  <article>
                    {post.image && (
                      <Link to={`/blog/${post.slug}`} tabIndex={-1} className="block" aria-hidden="true">
                        <img src={post.image} alt="" loading="lazy" className="aspect-[3/2] w-full rounded object-cover" />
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
          )}
        </div>
      </section>

      <CtaBand location="blog" />
    </>
  );
}
