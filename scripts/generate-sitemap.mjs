// Generates public/sitemap.xml from the route list and the case study,
// service and blog data files. Runs automatically before `npm run build`.
//
// Published blog articles: when the build has Supabase settings
// (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, the same public values the
// browser uses), the published slugs are read with the anon key, which Row
// Level Security limits to published rows. No service-role key is used. If the
// settings are missing or the request fails, the sitemap is written without
// articles and the build continues. Articles published later appear after the
// next build.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadEnv } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://prifabit.com';
const today = new Date().toISOString().slice(0, 10);

const read = (p) => readFileSync(join(root, p), 'utf8');
const slugsFrom = (source, pattern) => [...source.matchAll(pattern)].map((m) => m[1]);

const caseSlugs = slugsFrom(read('src/data/caseStudies.ts'), /^\s{4}slug: '([a-z0-9-]+)'/gm);
const serviceHrefs = slugsFrom(read('src/data/services.ts'), /href: '(\/services\/[a-z0-9-]+)'/g);

const pages = [
  ['/', '1.0', 'weekly'],
  ['/services', '0.9', 'monthly'],
  ['/solutions', '0.8', 'monthly'],
  ['/products', '0.8', 'monthly'],
  ['/products/prifab-ats', '0.8', 'monthly'],
  // The four service pillars (src/App.tsx). /services/staff-augmentation comes from services.ts.
  ['/services/ai-engineering', '0.9', 'monthly'],
  ['/services/software-engineering', '0.9', 'monthly'],
  ['/services/data-services', '0.9', 'monthly'],
  ['/hire-developers', '0.8', 'monthly'],
  ['/case-studies', '0.9', 'monthly'],
  ['/about', '0.7', 'monthly'],
  ['/industries', '0.7', 'monthly'],
  ['/technologies', '0.6', 'monthly'],
  ['/careers', '0.6', 'weekly'],
  ['/blog', '0.6', 'weekly'],
  ['/contact', '0.8', 'yearly'],
  ['/privacy-policy', '0.2', 'yearly'],
  ['/cookie-policy', '0.2', 'yearly'],
  ['/terms', '0.2', 'yearly'],
  ...serviceHrefs.map((h) => [h, '0.8', 'monthly']),
  ...caseSlugs.map((s) => [`/case-studies/${s}`, '0.7', 'monthly']),
];

// Same exclusions as src/lib/blog.ts (seeded example rows never appear publicly).
const SEEDED_EXAMPLE_SLUGS = new Set(['digital-transformation-guide-2024', 'ai-powered-vansales-revolution', 'smart-admission-ai-chatbots']);
const SEEDED_EXAMPLE_AUTHORS = new Set(['Sarah Johnson', 'Michael Chen', 'Dr. Emily Davis']);
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function publishedArticles() {
  const env = { ...loadEnv(process.env.NODE_ENV === 'development' ? 'development' : 'production', root, 'VITE_'), ...process.env };
  const url = (env.VITE_SUPABASE_URL || '').trim();
  const key = (env.VITE_SUPABASE_ANON_KEY || '').trim();
  if (!url || !key) {
    console.log('sitemap.xml: no Supabase settings in this build, so no blog articles listed.');
    return [];
  }
  let base;
  try {
    base = new URL(url);
  } catch {
    console.warn('sitemap.xml: VITE_SUPABASE_URL is not a valid URL; blog articles skipped.');
    return [];
  }
  if (base.protocol !== 'https:' && base.hostname !== 'localhost' && base.hostname !== '127.0.0.1') {
    console.warn('sitemap.xml: VITE_SUPABASE_URL must use https; blog articles skipped.');
    return [];
  }
  const endpoint = new URL('/rest/v1/blog_posts', base);
  endpoint.search = new URLSearchParams({ select: 'slug,author,created_at,updated_at', published: 'eq.true', order: 'created_at.desc' }).toString();
  try {
    const res = await fetch(endpoint, { headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: 'application/json' }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    if (!Array.isArray(rows)) throw new Error('unexpected response');
    return rows
      .filter((r) => typeof r.slug === 'string' && SLUG.test(r.slug) && !SEEDED_EXAMPLE_SLUGS.has(r.slug) && !SEEDED_EXAMPLE_AUTHORS.has(String(r.author ?? '').trim()))
      .map((r) => ({ path: `/blog/${r.slug}`, lastmod: String(r.updated_at || r.created_at || '').slice(0, 10) || today }));
  } catch (err) {
    console.warn(`sitemap.xml: could not read published articles (${err instanceof Error ? err.message : err}); listed without them.`);
    return [];
  }
}

const articles = await publishedArticles();
const entries = [...pages.map(([path, priority, freq]) => [path, priority, freq, today]), ...articles.map((a) => [a.path, '0.5', 'monthly', a.lastmod])];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(([path, priority, freq, lastmod]) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;

writeFileSync(process.env.SITEMAP_OUT || join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${entries.length} URLs (${caseSlugs.length} case studies, ${serviceHrefs.length} services, ${articles.length} blog articles)`);
