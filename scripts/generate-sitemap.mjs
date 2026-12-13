// Generates public/sitemap.xml from the route list and the case study,
// service and blog data files. Runs automatically before `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://prifabit.com';
const today = new Date().toISOString().slice(0, 10);

const read = (p) => readFileSync(join(root, p), 'utf8');
const slugsFrom = (source, pattern) => [...source.matchAll(pattern)].map((m) => m[1]);

const caseSlugs = slugsFrom(read('src/data/caseStudies.ts'), /^\s{4}slug: '([a-z0-9-]+)'/gm);
const serviceHrefs = slugsFrom(read('src/data/services.ts'), /href: '(\/services\/[a-z0-9-]+)'/g);
// Blog posts live in Supabase and are not known at build time, so only /blog is listed.

const pages = [
  ['/', '1.0', 'weekly'],
  ['/services', '0.9', 'monthly'],
  ['/solutions', '0.8', 'monthly'],
  ['/products', '0.8', 'monthly'],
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

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(([path, priority, freq]) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`;

writeFileSync(join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${pages.length} URLs (${caseSlugs.length} case studies, ${serviceHrefs.length} services)`);
