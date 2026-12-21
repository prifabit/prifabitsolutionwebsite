#!/usr/bin/env node
/*
 * Agent-readiness files, written after scripts/prerender.mjs (December 2026).
 *
 * 1. dist/llms.txt: the llms.txt summary of the site (https://llmstxt.org):
 *    a "# " title, a "> " summary, then sections of Markdown links.
 * 2. dist/index.md: a Markdown version of the prerendered homepage. The host
 *    serves it for "/" when a client sends Accept: text/markdown
 *    (public/.htaccess) and links it from the homepage's Link header.
 * 3. dist/mcp/site-data.json: the facts the read-only MCP server
 *    (public/mcp/index.php) answers from.
 * 4. dist/.htaccess and dist/_redirects: the list of real routes, so that
 *    every other URL gets a 404 status instead of a 200.
 *
 * Everything comes from the same data files as the pages (exported by
 * src/entry-server.tsx), so the agent files cannot drift from the site.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const DIST = resolve('dist');
const data = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const { COMPANY_NAME, SITE_URL, CONTACT, OFFICES, SOCIAL, PILLARS, SERVICES, PRODUCTS, CASE_STUDIES, ATTRIBUTION_LABELS } = data;

const url = (path) => `${SITE_URL}${path}`;
const SUMMARY =
  'PriFab IT Solutions is an India-based technology and engineering company. It offers four services (AI engineering, staff augmentation, software engineering and data services) to clients in India and internationally, and builds its own business software, such as VanSales and the Merchandising Solution.';

// ---------------------------------------------------------------- llms.txt
const pillarHrefs = new Set(PILLARS.map((p) => p.href));
const specialist = SERVICES.filter((s) => s.href.startsWith('/services/') && !pillarHrefs.has(s.href));
const llms = [
  `# ${COMPANY_NAME}`,
  '',
  `> ${SUMMARY}`,
  '',
  `Contact: ${CONTACT.email}, ${CONTACT.phone} (${CONTACT.hours}). Enquiries: ${url('/contact')}. A Markdown version of the homepage is at ${url('/index.md')}.`,
  '',
  '## Services',
  '',
  `- [All services](${url('/services')}): the four service pillars and specialist services`,
  ...PILLARS.map((p) => `- [${p.name}](${url(p.href)}): ${p.summary}`),
  ...specialist.map((s) => `- [${s.name}](${url(s.href)}): ${s.summary}`),
  `- [Hire developers](${url('/hire-developers')}): individual developers, dedicated development teams and project-based engagements`,
  '',
  '## Products',
  '',
  `- [Products](${url('/products')}): PriFab's own business software`,
  ...PRODUCTS.map((p) => `- [${p.name}](${url(p.page ?? '/products')}): ${p.tagline}. ${p.description}`),
  '',
  '## Case studies',
  '',
  `- [All case studies](${url('/case-studies')})`,
  ...CASE_STUDIES.map((c) => `- [${c.title}](${url(`/case-studies/${c.slug}`)}): ${c.industry}. ${c.summary}`),
  '',
  '## Company',
  '',
  `- [About PriFab](${url('/about')})`,
  `- [Contact](${url('/contact')}): enquiry form, email, phone and office addresses`,
  `- [Solutions](${url('/solutions')}): business problems PriFab helps with`,
  `- [Industries](${url('/industries')})`,
  `- [Technologies](${url('/technologies')})`,
  `- [Careers](${url('/careers')})`,
  `- [Blog](${url('/blog')})`,
  '',
  '## Legal',
  '',
  `- [Terms](${url('/terms')})`,
  `- [Privacy policy](${url('/privacy-policy')})`,
  `- [Cookie policy](${url('/cookie-policy')})`,
  '',
  '## Optional',
  '',
  `- [MCP server card](${url('/.well-known/mcp/server-card.json')}): read-only MCP server at ${url('/mcp')} with company, service, product, case study and contact tools`,
  `- [Sitemap](${url('/sitemap.xml')})`,
  '',
].join('\n');
writeFileSync(`${DIST}/llms.txt`, llms);

// ---------------------------------------------------------------- index.md
const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const absolute = (href) => (href.startsWith('/') ? url(href) : href);

/** A small HTML to Markdown converter for the prerendered homepage markup. */
function toMarkdown(html) {
  let md = html
    .replace(/<(script|style|svg|noscript|button|form)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<img\b[^>]*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${'#'.repeat(Number(n))} ${t}\n\n`)
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, t) => {
      const text = t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      return text ? `\n[${text}](${absolute(decode(href))})\n` : '';
    })
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/(p|div|section|ul|ol|li|header|footer|article|dl|dt|dd|figure|blockquote)>/gi, '\n')
    .replace(/<(p|div|section|ul|ol|header|footer|article|dl|dt|dd|figure|blockquote)\b[^>]*>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(strong|b)>/gi, '**')
    .replace(/<[^>]+>/g, '');
  md = decode(md)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, i, lines) => line !== '' || lines[i - 1] !== '')
    .filter((line) => line !== '-' && line !== '****');
  // Drop repeated lines (the hero carousel repeats its controls per slide).
  const seen = new Set();
  return md
    .filter((line) => {
      if (!/^\[.*\]\(.*\)$/.test(line) || line.startsWith('#')) return true;
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const home = readFileSync(`${DIST}/index.html`, 'utf8');
const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
if (!main) throw new Error('Prerendered homepage has no <main>');
const description = home.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] ?? SUMMARY;
// The homepage's <h1> sits below the hero carousel; put it first in Markdown.
let body = toMarkdown(main[1]);
const h1 = body.match(/^# .+$/m)?.[0];
if (!h1) throw new Error('Prerendered homepage has no <h1>');
body = body.replace(`${h1}\n`, '').trim();
const markdown = [
  `---\ntitle: ${COMPANY_NAME}\nurl: ${url('/')}\ndescription: ${decode(description)}\n---`,
  h1,
  `> ${SUMMARY}`,
  body,
  '## Contact',
  `- Email: [${CONTACT.email}](mailto:${CONTACT.email})\n- Phone: [${CONTACT.phone}](${CONTACT.phoneHref})\n- Hours: ${CONTACT.hours}\n- Enquiry form: [${url('/contact')}](${url('/contact')})`,
  '## Offices',
  OFFICES.map((o) => `- ${o.label}, ${o.city}: ${o.address}${o.phone ? ` (${o.phone})` : ''}`).join('\n'),
  '## Legal',
  `- [About](${url('/about')})\n- [Terms](${url('/terms')})\n- [Privacy policy](${url('/privacy-policy')})\n- [Cookie policy](${url('/cookie-policy')})`,
  '',
].join('\n\n');
writeFileSync(`${DIST}/index.md`, markdown);

// Advertise the Markdown version and llms.txt in the homepage head as well.
const alternates = `<link rel="alternate" type="text/markdown" href="/index.md" title="Markdown version">\n    <link rel="help" type="text/plain" href="/llms.txt" title="llms.txt">\n  </head>`;
writeFileSync(`${DIST}/index.html`, home.replace('</head>', alternates));

// ---------------------------------------------------------------- MCP data
mkdirSync(`${DIST}/mcp`, { recursive: true });
const siteData = {
  company: {
    name: COMPANY_NAME,
    url: url('/'),
    summary: SUMMARY,
    email: CONTACT.email,
    careersEmail: CONTACT.careersEmail,
    phone: CONTACT.phone,
    whatsapp: CONTACT.whatsappHref,
    hours: CONTACT.hours,
    enquiryForm: url('/contact'),
    offices: OFFICES.map(({ label, city, address, phone }) => ({ label, city, address, phone })),
    profiles: Object.values(SOCIAL),
    pages: { about: url('/about'), contact: url('/contact'), terms: url('/terms'), privacy: url('/privacy-policy'), llms: url('/llms.txt') },
  },
  services: [
    ...PILLARS.map((p) => ({ id: p.id, name: p.name, url: url(p.href), summary: p.summary, capabilities: p.capabilities })),
    ...specialist.map((s) => ({ id: s.slug, name: s.name, url: url(s.href), summary: s.summary, pillar: s.pillar, technologies: s.technologies })),
  ],
  products: PRODUCTS.map((p) => ({ id: p.id, name: p.name, tagline: p.tagline, description: p.description, audience: p.audience, features: p.features, url: url(p.page ?? '/products') })),
  caseStudies: CASE_STUDIES.map((c) => ({
    slug: c.slug,
    title: c.title,
    industry: c.industry,
    solutionType: c.solutionType,
    attribution: ATTRIBUTION_LABELS[c.attribution],
    summary: c.summary,
    url: url(`/case-studies/${c.slug}`),
  })),
};
writeFileSync(`${DIST}/mcp/site-data.json`, JSON.stringify(siteData, null, 2));

// ---------------------------------------------------------------- real 404s
// Static routes from src/App.tsx (including the two redirect routes and the
// admin pages), plus the slugs the data files define. Blog article slugs live
// in the database, so any well-formed /blog/<slug> is passed to the app.
const STATIC_ROUTES = [
  'about', 'services', 'staff-augmentation', 'insights', 'hire-developers', 'solutions', 'products', 'industries',
  'technologies', 'case-studies', 'careers', 'blog', 'contact', 'privacy-policy', 'cookie-policy', 'terms', 'admin', 'admin/login',
];
const routes = [
  ...STATIC_ROUTES,
  ...PILLARS.map((p) => p.href.slice(1)),
  ...SERVICES.map((s) => s.href.slice(1)),
  // Products with a page of their own (e.g. products/prifab-ats).
  ...PRODUCTS.filter((p) => p.page).map((p) => p.page.slice(1)),
  ...CASE_STUDIES.map((c) => `case-studies/${c.slug}`),
];
const unique = [...new Set(routes)].sort();
const escape = (r) => r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pattern = `^(${unique.map(escape).join('|')}|blog/[a-z0-9]+(-[a-z0-9]+)*)/?$`;

const MARKER = '# @@SPA_ROUTES@@';
const htaccess = readFileSync(`${DIST}/.htaccess`, 'utf8');
if (!htaccess.includes(MARKER)) throw new Error(`dist/.htaccess has no ${MARKER} line`);
writeFileSync(`${DIST}/.htaccess`, htaccess.replace(MARKER, `RewriteRule ${pattern} /app.html [L]`));

const netlify = readFileSync(`${DIST}/_redirects`, 'utf8');
if (!netlify.includes(MARKER)) throw new Error(`dist/_redirects has no ${MARKER} line`);
const routeLines = [...unique.map((r) => `/${r}    /app.html    200`), '/blog/*    /app.html    200', '/*    /app.html    404'];
writeFileSync(`${DIST}/_redirects`, netlify.replace(MARKER, routeLines.join('\n')));

console.log(`Agent files: llms.txt (${llms.length} B), index.md (${markdown.length} B), mcp/site-data.json; ${unique.length} SPA routes, everything else 404`);
