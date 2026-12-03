#!/usr/bin/env node
/*
 * PriFab website QA: routes, responsive overflow, console errors, SEO tags,
 * internal links, accessibility (axe-core) and form/navigation interactions.
 *
 * Usage:
 *   npm run build && npx vite preview --port 4173 &
 *   CHROME_PATH=/path/to/chrome node scripts/qa.mjs
 *
 * Env: QA_BASE (default http://localhost:4173), CHROME_PATH (default: the
 * Playwright-managed Chromium), QA_OUT (default ./qa-output).
 * Supabase requests are intercepted; nothing is written to a real database.
 */
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:4173';
const OUT = process.env.QA_OUT || 'qa-output';
mkdirSync(`${OUT}/screenshots`, { recursive: true });

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const routes = [...sitemap.matchAll(/<loc>https:\/\/prifabit\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
const extraRoutes = ['/admin/login', '/this-page-does-not-exist', '/case-studies?industry=automotive'];

const WIDTHS = [360, 390, 430, 768, 1024, 1280, 1440, 1920];
const SHOT_WIDTHS = { 390: 'mobile', 1440: 'desktop' };
const KEY_PAGES = ['/', '/services', '/solutions', '/services/ui-ux-product-engineering', '/staff-augmentation', '/hire-developers', '/case-studies', '/case-studies/enterprise-analytics-performance', '/case-studies/trade-management-dashboard', '/about', '/industries', '/technologies', '/products', '/careers', '/blog', '/contact', '/privacy-policy', '/this-page-does-not-exist'];
const IGNORE_CONSOLE = /example\.supabase\.co|Failed to load resource|ERR_NAME_NOT_RESOLVED|ERR_TUNNEL|ERR_CONNECTION|Error fetching|Error loading|fonts\.g|google-analytics|googletagmanager|is_admin\(\) check unavailable/i;

const launch = { args: ['--no-sandbox'] };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(launch);

const report = { base: BASE, date: new Date().toISOString(), pages: [], seo: [], a11y: [], links: [], interactions: [], summary: {} };
const shotName = (r) => (r === '/' ? 'home' : r.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, ''));

async function blockSupabase(ctx) {
  await ctx.route('**/example.supabase.co/**', (route) => route.fulfill({ status: 503, body: '{}' }));
}

// 1. Every route at every width ------------------------------------------
// QA_ONLY=interactions skips sections 1-3 (for fast re-runs while fixing).
const ONLY_INTERACTIONS = process.env.QA_ONLY === 'interactions';
for (const width of ONLY_INTERACTIONS ? [] : WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  for (const r of [...routes, ...extraRoutes]) {
    errors.length = 0;
    await page.goto(BASE + r, { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(150);
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      description: [...document.querySelectorAll('meta[name="description"]')].pop()?.getAttribute('content') || '',
      descriptionTags: document.querySelectorAll('meta[name="description"]').length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') || '',
      ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content') || '',
      jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try { const j = JSON.parse(s.textContent || ''); return Array.isArray(j) ? j.map((x) => x['@type']) : j['@type']; } catch { return 'INVALID'; }
      }).flat(),
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
      imgNoAlt: [...document.querySelectorAll('img:not([alt])')].length,
      smallTargets: [...document.querySelectorAll('a, button, input, select, textarea')].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && (b.width < 24 || b.height < 24) && getComputedStyle(el).position !== 'absolute' && !el.closest('p, li, dd, address, nav[aria-label="Breadcrumb"]');
      }).length,
    }));
    const consoleErrors = errors.filter((e) => !IGNORE_CONSOLE.test(e));
    report.pages.push({ width, route: r, overflow: info.overflow, h1: info.h1, imgNoAlt: info.imgNoAlt, smallTargets: info.smallTargets, consoleErrors });
    if (width === 1440) {
      report.seo.push({ route: r, title: info.title, description: info.description, descriptionTags: info.descriptionTags, canonical: info.canonical, robots: info.robots, ogImage: info.ogImage, jsonLd: info.jsonLd });
      info.links.filter((h) => h && h.startsWith('/')).forEach((h) => report.links.push(h.split('#')[0]));
    }
    if (SHOT_WIDTHS[width] && KEY_PAGES.includes(r)) {
      await page.screenshot({ path: `${OUT}/screenshots/${SHOT_WIDTHS[width]}-${shotName(r)}.png`, fullPage: true });
    }
  }
  await ctx.close();
}

// 2. Internal links resolve ----------------------------------------------
{
  const ctx = await browser.newContext();
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  const unique = ONLY_INTERACTIONS ? [] : [...new Set(report.links)].sort();
  report.links = [];
  for (const href of unique) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' }).catch(() => {});
    const is404 = await page.evaluate(() => document.title.startsWith('Page not found'));
    report.links.push({ href, ok: !is404 || href === '/this-page-does-not-exist' });
  }
  await ctx.close();
}

// 3. Accessibility (axe-core, WCAG 2.2 A/AA rules) ------------------------
for (const [label, width] of ONLY_INTERACTIONS ? [] : [['desktop', 1440], ['mobile', 390]]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  for (const r of KEY_PAGES) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(200);
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    report.a11y.push({
      viewport: label,
      route: r,
      violations: res.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') })),
    });
  }
  await ctx.close();
}

// 4. Interactions ---------------------------------------------------------
const test = (name, pass, detail) => report.interactions.push({ name, pass: Boolean(pass), detail });
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  let captured = null;
  let mode = 'fail';
  await page.route('**/rest/v1/contact_submissions**', async (route) => {
    captured = route.request().postDataJSON();
    if (mode === 'ok') await route.fulfill({ status: 201, body: '' });
    else await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'simulated failure' }) });
  });

  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.click('form button[type=submit]');
  const errs = await page.locator('.field-error').allTextContents();
  const describedBy = await page.getAttribute('#cf-email', 'aria-describedby');
  test('Contact: empty submit shows inline errors linked to fields', errs.length >= 4 && describedBy === 'cf-email-err', errs);

  await page.fill('#cf-name', 'QA Person');
  await page.fill('#cf-email', 'not-an-email');
  await page.click('form button[type=submit]');
  test('Contact: invalid email rejected', (await page.locator('#cf-email-err').count()) === 1);

  await page.fill('#cf-email', 'qa@example.com');
  await page.selectOption('#cf-service', 'custom-software-development');
  await page.fill('#cf-message', 'We need help building an internal dashboard for operations.');
  await page.waitForTimeout(2600);
  await page.click('form button[type=submit]');
  await page.waitForSelector('[role=alert]', { timeout: 5000 }).catch(() => {});
  const alertText = (await page.locator('[role=alert]').first().textContent().catch(() => '')) || '';
  test('Contact: backend failure shows error with email fallback', /could not send/i.test(alertText) && (await page.locator('[role=alert] a[href^="mailto:"]').count()) > 0, alertText.slice(0, 120));

  mode = 'ok';
  await page.click('form button[type=submit]');
  await page.waitForSelector('text=Your enquiry has been received', { timeout: 5000 }).catch(() => {});
  test('Contact: success state and correct payload', (await page.locator('text=Your enquiry has been received').count()) > 0 && captured?.email === 'qa@example.com' && captured?.status === 'new', captured);

  captured = null;
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.fill('#cf-name', 'Bot');
  await page.fill('#cf-email', 'bot@example.com');
  await page.selectOption('#cf-service', 'custom-software-development');
  await page.fill('#cf-message', 'Spam spam spam spam spam');
  await page.click('form button[type=submit]');
  await page.waitForTimeout(800);
  test('Contact: submission within 2.5s of load is dropped (bot signal)', captured === null);

  await page.goto(BASE + '/contact?service=mobile-app-development', { waitUntil: 'networkidle' });
  test('Contact: ?service= preselects option', (await page.inputValue('#cf-service')) === 'mobile-app-development');

  captured = null;
  await page.goto(BASE + '/staff-augmentation#hire', { waitUntil: 'networkidle' });
  await page.click('#hire button[type=submit]');
  test('Hiring: empty submit shows validation', (await page.locator('#hire .field-error').count()) >= 5);
  await page.fill('#hf-name', 'Hiring Manager');
  await page.fill('#hf-email', 'cto@example.co.uk');
  await page.fill('#hf-company', 'Example Ltd');
  await page.selectOption('#hf-technology', { index: 2 });
  await page.selectOption('#hf-headcount', { index: 2 });
  await page.selectOption('#hf-duration', { index: 2 });
  await page.fill('#hf-requirements', 'Two senior React Native engineers for a fintech app, UK hours.');
  await page.waitForTimeout(2600);
  await page.click('#hire button[type=submit]');
  await page.waitForSelector('text=We have your request', { timeout: 5000 }).catch(() => {});
  test('Hiring: success and structured payload', (await page.locator('text=We have your request').count()) > 0 && captured?.service === 'staff-augmentation' && /Number of developers:/.test(captured?.message || ''), captured?.service);

  await page.goto(BASE + '/case-studies', { waitUntil: 'networkidle' });
  const all = await page.locator('main article').count();
  await page.click('button:has-text("Financial Services")');
  await page.waitForTimeout(200);
  const fin = await page.locator('main article').count();
  test('Case studies: 13 listed, filter narrows and updates URL', all === 13 && fin === 2 && page.url().includes('industry=financial-services'), { all, fin });

  await page.goto(BASE + '/case-studies/trade-management-dashboard', { waitUntil: 'networkidle' });
  test('Case study: discontinued status shown on pension fund dashboard', (await page.locator('text=discontinued by the client').count()) > 0);
  await page.goto(BASE + '/case-studies/enterprise-analytics-performance', { waitUntil: 'networkidle' });
  test('Case study: 40s to 5s result shown', (await page.locator('text=40s → 5s').count()) > 0);

  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('header button[aria-controls=services-menu]');
  const open = await page.locator('#services-menu').isVisible();
  await page.keyboard.press('Escape');
  test('Header: services menu opens and closes with Escape', open && (await page.locator('#services-menu').count()) === 0);

  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(() => document.activeElement?.textContent || '');
  test('Keyboard: first Tab reaches skip link', /skip/i.test(skip), skip);

  // Hero carousel ---------------------------------------------------------
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const visibleSlide = () =>
    page.evaluate(() => [...document.querySelectorAll('[aria-roledescription="slide"]')].findIndex((el) => el.getAttribute('aria-hidden') !== 'true'));
  const slideCount = await page.locator('[aria-roledescription="slide"]').count();
  const firstH2 = await page.locator('[aria-roledescription="slide"]').first().locator('h2').textContent();
  test('Carousel: 4 slides, first slide visible on load', slideCount === 4 && (await visibleSlide()) === 0 && /Web and mobile applications/.test(firstH2 || ''), { slideCount, firstH2 });
  // The page H1 is visible, large, outside the carousel and says what PriFab does.
  const h1 = await page.evaluate(() => {
    const all = [...document.querySelectorAll('h1')];
    const el = all[0];
    if (!el) return { count: 0 };
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return { count: all.length, text: el.textContent, size: parseFloat(cs.fontSize), visible: r.width > 100 && r.height > 20 && cs.visibility !== 'hidden' && cs.clip === 'auto', inCarousel: Boolean(el.closest('[aria-roledescription="carousel"]')), top: r.top };
  });
  test('Home: one visible H1 at display size, outside the carousel', h1.count === 1 && h1.visible && !h1.inCarousel && h1.size >= 36 && /software/i.test(h1.text || '') && h1.top < 600, h1);
  const slideH = await page.$$eval('[aria-roledescription="slide"]', (ss) => ss.map((x) => x.querySelector('h2')?.textContent?.trim()));
  test('Carousel: each slide has its own distinct h2', slideH.length === 4 && new Set(slideH).size === 4 && slideH.every(Boolean), slideH);
  const stages = await page.$$eval('section[aria-labelledby="approach-h"] ol > li', (ls) => ls.filter((l) => /^Stage \d/.test(l.textContent?.trim() || '')).length);
  test('Home: seven delivery stages in the approach grid', stages === 7, stages);
  const hiddenTabbable = await page.evaluate(() =>
    [...document.querySelectorAll('[aria-roledescription="slide"][aria-hidden="true"]')].every((el) => el.hasAttribute('inert')),
  );
  test('Carousel: hidden slides are inert (links not tabbable)', hiddenTabbable);
  await page.click('button[aria-label="Next slide"]');
  const afterNext = await visibleSlide();
  await page.click('button[aria-label="Previous slide"]');
  const afterPrev = await visibleSlide();
  await page.click('button[aria-label="Previous slide"]');
  const wrapped = await visibleSlide();
  test('Carousel: next, previous and wrap-around', afterNext === 1 && afterPrev === 0 && wrapped === 3, { afterNext, afterPrev, wrapped });
  await page.click('button:has-text("Show slide 2")');
  const picked = await visibleSlide();
  await page.keyboard.press('ArrowRight');
  const keyRight = await visibleSlide();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  const keyLeft = await visibleSlide();
  test('Carousel: slide picker and arrow keys', picked === 1 && keyRight === 2 && keyLeft === 0, { picked, keyRight, keyLeft });
  const current = await page.locator('button[aria-current="true"]').count();
  test('Carousel: active picker marked aria-current', current === 1);
  // Autoplay: with the pointer away and focus outside, it advances after ~7 s.
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.mouse.move(5, 890);
  await page.waitForTimeout(7600);
  const autoAdvanced = await visibleSlide();
  await page.hover('[aria-roledescription="carousel"] h2 >> visible=true');
  const beforeHoverWait = await visibleSlide();
  await page.waitForTimeout(7600);
  const afterHoverWait = await visibleSlide();
  test('Carousel: autoplay advances, and pauses while hovered', autoAdvanced === 1 && beforeHoverWait === afterHoverWait, { autoAdvanced, beforeHoverWait, afterHoverWait });
  await page.mouse.move(5, 890);
  await page.click('button[aria-label="Pause automatic slide changes"]');
  await page.mouse.move(5, 890);
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
  const pausedAt = await visibleSlide();
  await page.waitForTimeout(7600);
  test('Carousel: pause button stops autoplay', (await visibleSlide()) === pausedAt && (await page.locator('button[aria-label="Resume automatic slide changes"]').count()) === 1);
  // Every hero CTA resolves to a real page (and anchor where given).
  const ctas = await page.$$eval('[aria-roledescription="slide"] a[href]', (as) => as.map((a) => a.getAttribute('href')));
  const ctaResults = [];
  for (const href of ctas) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' });
    const notFound = await page.evaluate(() => document.title.startsWith('Page not found'));
    const hash = href.includes('#') ? href.split('#')[1] : null;
    const anchorOk = hash ? (await page.locator(`#${hash}`).count()) > 0 : true;
    ctaResults.push({ href, ok: !notFound && anchorOk });
  }
  test(`Carousel: all ${ctas.length} slide CTAs resolve (pages and anchors)`, ctas.length === 8 && ctaResults.every((r) => r.ok), ctaResults.filter((r) => !r.ok));
  await ctx.close();
}
{
  // Reduced motion: no autoplay and no pause button.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.mouse.move(5, 890);
  await page.waitForTimeout(7600);
  const idx = await page.evaluate(() => [...document.querySelectorAll('[aria-roledescription="slide"]')].findIndex((el) => el.getAttribute('aria-hidden') !== 'true'));
  test('Carousel: reduced motion disables autoplay', idx === 0 && (await page.locator('button[aria-label^="Pause"]').count()) === 0, { idx });
  await ctx.close();
}
{
  // Products, solutions and product-specific CTAs.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const homeProducts = await page.locator('#products-h').count();
  const vansalesCta = await page.locator('a[href="/contact?service=product-vansales"]').first().textContent();
  test('Home: products section with VanSales demo CTA', homeProducts === 1 && /VanSales demo/.test(vansalesCta || ''), vansalesCta);
  await page.goto(BASE + '/contact?service=product-vansales', { waitUntil: 'networkidle' });
  test('Contact: product demo preset selected', (await page.inputValue('#cf-service')) === 'product-vansales');
  await page.goto(BASE + '/products', { waitUntil: 'networkidle' });
  const ids = await page.$$eval('main article[id]', (as) => as.map((a) => a.id));
  test('Products: VanSales and Merchandising Solution present with anchors', ids.includes('vansales') && ids.includes('merchandising') && (await page.locator('text=Merchandising Solution').count()) > 0, ids);
  const showcase = await page.evaluate(() =>
    ['vansales', 'merchandising'].map((id) => {
      const a = document.getElementById(id);
      return {
        id,
        illustrative: /Illustrative interface/.test(a?.querySelector('figcaption')?.textContent || ''),
        previewHidden: a?.querySelector('figure > [aria-hidden="true"]') !== null,
        workflowSteps: a?.querySelectorAll(`#${id}-workflow ol > li`).length || 0,
        demo: [...(a?.querySelectorAll('a[href^="/contact?service=product-"]') || [])].some((l) => /demo/i.test(l.textContent || '')),
      };
    }),
  );
  test('Products: lead showcases have labelled illustrative preview, workflow and demo CTA', showcase.every((x) => x.illustrative && x.previewHidden && x.workflowSteps >= 4 && x.demo), showcase);
  test('Products: VanSales demo CTA wording', (await page.locator('#vansales a:has-text("Request a VanSales demo")').count()) >= 1);
  await page.goto(BASE + '/solutions', { waitUntil: 'networkidle' });
  const solutionIds = await page.$$eval('main section[id]', (ss) => ss.map((x) => x.id));
  const EXPECTED_SOLUTIONS = ['business-automation', 'enterprise-workflow', 'digital-platforms', 'sales-distribution', 'hr-operations', 'data-ai', 'education'];
  test('Solutions: 7 solution areas with anchors', EXPECTED_SOLUTIONS.every((id) => solutionIds.includes(id)) && solutionIds.filter((id) => EXPECTED_SOLUTIONS.includes(id)).length === 7, solutionIds);
  const overviewLinks = await page.$$eval('section[aria-labelledby="areas-h"] a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')));
  test('Solutions: overview links to all 7 areas', overviewLinks.length === 7 && EXPECTED_SOLUTIONS.every((id) => overviewLinks.includes(`#${id}`)), overviewLinks);
  const salesLinks = await page.$$eval('#sales-distribution a[href]', (as) => as.map((a) => a.getAttribute('href')));
  test('Solutions: sales and distribution links to VanSales and Merchandising', ['/products#vansales', '/products#merchandising', '/contact?service=product-vansales', '/contact?service=product-merchandising'].every((h) => salesLinks.includes(h)), salesLinks);
  // Services: engineering support is one principal service, not three separate cards.
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
  const serviceCards = await page.$$eval('main article[id]', (as) => as.map((a) => a.id));
  const supportCard = (await page.locator('main article#staff-augmentation').textContent()) || '';
  test(
    'Services: 10 principal services; engineering support holds the three engagement models',
    serviceCards.length === 10 && !serviceCards.includes('it-outsourcing') && !serviceCards.includes('dedicated-development-teams') && serviceCards.includes('staff-augmentation') && /Individual engineering support/i.test(supportCard) && /workstream/i.test(supportCard) && /dedicated development team/i.test(supportCard),
    { serviceCards },
  );
  await ctx.close();
}
{
  // Blog: only Supabase posts with published = true; seeded fictional authors filtered.
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/blog', { waitUntil: 'networkidle' });
  test('Blog: backend unavailable shows unavailable state, no legacy posts', (await page.locator('text=Articles could not be loaded').count()) === 1 && (await page.locator('main article').count()) === 0);
  let blogQuery = '';
  await page.route('**/rest/v1/blog_posts**', (route) => {
    const url = route.request().url();
    blogQuery = url;
    const slugFilter = new URL(url).searchParams.get('slug');
    const rows = [
        { id: 1, slug: 'digital-transformation-guide-2024', title: 'Seeded example', excerpt: 'x', content: '<p>x</p>', category: 'Technology', author: 'Sarah Johnson', published: true, featured: true, created_at: '2024-01-15T00:00:00Z' },
        { id: 2, slug: 'approved-post', title: 'Approved company article', excerpt: 'An approved article.', content: '<h2>Heading</h2><p>Body</p><script>window.__xss=1</script>', category: 'Engineering', author: 'Someone Unapproved', published: true, featured: false, created_at: '2026-11-20T00:00:00Z' },
    ];
    // Emulate PostgREST's slug=eq.<slug> filter for single-post requests.
    const body = slugFilter ? rows.filter((r) => `eq.${r.slug}` === slugFilter) : rows;
    route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await page.goto(BASE + '/blog', { waitUntil: 'networkidle' });
  const titles = await page.locator('main article h2, main article h3').allTextContents();
  test('Blog: query filters published=true; seeded example post hidden', /published=eq\.true/.test(blogQuery) && titles.some((t) => /Approved company article/.test(t)) && !titles.some((t) => /Seeded example/.test(t)), { titles, blogQuery: blogQuery.split('?')[1] });
  await page.goto(BASE + '/blog/approved-post', { waitUntil: 'networkidle' });
  const byline = await page.locator('main').textContent();
  const ld = await page.$$eval('script[type="application/ld+json"]', (ss) => ss.map((x) => x.textContent).join(' '));
  test('Blog post: unapproved author shown as company, JSON-LD author is Organization, script stripped', !/Someone Unapproved/.test(byline || '') && /PriFab IT Solutions/.test(byline || '') && /"author":\{"@type":"Organization"/.test(ld) && (await page.evaluate(() => window.__xss)) === undefined && (await page.locator('.article-body h2').count()) === 1);
  await page.goto(BASE + '/blog/digital-transformation-guide-2024', { waitUntil: 'networkidle' });
  test('Blog post: seeded example slug returns not found state', (await page.locator('text=Seeded example').count()) === 0);
  const ls = await page.evaluate(() => Object.keys(localStorage).filter((k) => /blog/i.test(k)));
  test('Blog: nothing written to localStorage', ls.length === 0, ls);
  await ctx.close();
}

// 5. Admin authentication (Supabase auth and RPC mocked) -------------------
{
  const STORAGE_KEY = 'sb-example-auth-token';
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'qa-admin@example.com', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
  const jwt = (exp) => `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: user.id, role: 'authenticated', aud: 'authenticated', email: user.email, exp, iat: now })}.c2ln`;
  const session = (exp = now + 3600) => ({ access_token: jwt(exp), refresh_token: 'qa-refresh', token_type: 'bearer', expires_in: exp - now, expires_at: exp, user });

  async function adminContext({ stored, rpc, token = 'fail', logout = true }) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await blockSupabase(ctx);
    const calls = { rpc: 0, token: 0, logout: 0 };
    await ctx.route('**/rest/v1/rpc/is_admin**', (route) => {
      calls.rpc++;
      if (rpc === 'network') return route.abort('failed');
      if (rpc === 'error') return route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'boom', code: 'XX000' }) });
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(rpc) });
    });
    await ctx.route('**/auth/v1/token**', (route) => {
      calls.token++;
      if (token === 'ok') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(session()) });
      return route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: 'invalid_grant', error_description: 'Invalid login credentials', code: 'invalid_credentials', msg: 'Invalid login credentials' }) });
    });
    await ctx.route('**/auth/v1/logout**', (route) => {
      calls.logout++;
      return logout ? route.fulfill({ status: 204, body: '' }) : route.abort('failed');
    });
    await ctx.route('**/auth/v1/user**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) }));
    if (stored) await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('qa-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('qa-seeded', '1'); } }, [STORAGE_KEY, JSON.stringify(stored)]);
    const page = await ctx.newPage();
    return { ctx, page, calls };
  }
  const dashboardShown = (page) => page.locator('text=Admin Dashboard').count().then((n) => n > 0);
  const settle = (page) => page.waitForTimeout(1200);

  {
    const { ctx, page, calls } = await adminContext({ stored: session(), rpc: true });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    test('Admin: valid admin (is_admin = true) sees dashboard', (await dashboardShown(page)) && calls.rpc >= 1, calls);
    await ctx.close();
  }
  {
    const { ctx, page } = await adminContext({ stored: session(), rpc: false });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    test('Admin: signed-in non-admin (is_admin = false) is denied', !(await dashboardShown(page)) && (await page.locator('text=No admin access').count()) === 1);
    await page.click('button:has-text("Sign out")');
    await page.waitForURL('**/admin/login', { timeout: 5000 }).catch(() => {});
    const keyAfter = await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY);
    test('Admin: sign out clears session and returns to login', page.url().endsWith('/admin/login') && keyAfter === null && !(await dashboardShown(page)), { url: page.url(), keyAfter: Boolean(keyAfter) });
    await ctx.close();
  }
  {
    const { ctx, page } = await adminContext({ stored: null, rpc: true });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    test('Admin: unauthenticated visitor redirected to login', page.url().endsWith('/admin/login') && !(await dashboardShown(page)));
    await ctx.close();
  }
  for (const [label, rpc] of [['RPC error (500)', 'error'], ['network failure', 'network'], ['unexpected RPC value (null)', null], ['unexpected RPC value ("true" string)', 'true']]) {
    const { ctx, page } = await adminContext({ stored: session(), rpc });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    const shownError = (await page.locator('text=Could not verify access').count()) === 1;
    const stillSignedIn = (await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY)) !== null;
    test(`Admin: ${label} fails closed with error state, no sign-out`, !(await dashboardShown(page)) && shownError && stillSignedIn, { shownError, stillSignedIn });
    await ctx.close();
  }
  {
    // Expired session whose refresh is rejected.
    const { ctx, page, calls } = await adminContext({ stored: session(now - 3600), rpc: true, token: 'fail' });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    test('Admin: expired session (refresh rejected) goes to login, no dashboard', page.url().endsWith('/admin/login') && !(await dashboardShown(page)), { url: page.url(), calls });
    await ctx.close();
  }
  {
    // Existing non-admin session must not be treated as admin on /admin/login.
    const { ctx, page } = await adminContext({ stored: session(), rpc: false });
    await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle' });
    await settle(page);
    test('Admin login: existing non-admin session does not grant access', !(await dashboardShown(page)) && (await page.locator('text=No admin access').count()) === 1);
    await ctx.close();
  }
  {
    // Failed login, then typing: no access, error clears.
    const { ctx, page, calls } = await adminContext({ stored: null, rpc: true, token: 'fail' });
    await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle' });
    await page.fill('#admin-email', 'someone@example.com');
    await page.fill('#admin-password', 'wrong-password');
    await page.click('form button[type=submit]');
    await page.waitForSelector('#admin-login-error', { timeout: 5000 }).catch(() => {});
    const errShown = (await page.locator('#admin-login-error').count()) === 1;
    await page.type('#admin-password', 'x');
    await settle(page);
    test('Admin login: failed login then typing does not grant access; error clears', errShown && (await page.locator('#admin-login-error').count()) === 0 && !(await dashboardShown(page)) && page.url().endsWith('/admin/login') && calls.rpc === 0, { errShown, calls });
    await ctx.close();
  }
  {
    // Successful password login for a non-admin account: role check still decides.
    const { ctx, page } = await adminContext({ stored: null, rpc: false, token: 'ok' });
    await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle' });
    await page.fill('#admin-email', 'qa-admin@example.com');
    await page.fill('#admin-password', 'correct-password');
    await page.click('form button[type=submit]');
    await page.waitForURL('**/admin', { timeout: 5000 }).catch(() => {});
    await settle(page);
    test('Admin login: valid credentials but not admin is denied', !(await dashboardShown(page)) && (await page.locator('text=No admin access').count()) === 1);
    await ctx.close();
  }
  {
    // Successful login for an admin account.
    const { ctx, page } = await adminContext({ stored: null, rpc: true, token: 'ok' });
    await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle' });
    await page.fill('#admin-email', 'qa-admin@example.com');
    await page.fill('#admin-password', 'correct-password');
    await page.click('form button[type=submit]');
    await page.waitForURL('**/admin', { timeout: 5000 }).catch(() => {});
    await settle(page);
    test('Admin login: valid admin credentials reach dashboard', await dashboardShown(page));
    await ctx.close();
  }
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  const visible = await page.locator('#mobile-menu').isVisible();
  await page.screenshot({ path: `${OUT}/screenshots/mobile-menu-open.png` });
  await page.click('#mobile-menu >> text=Solutions');
  await page.waitForTimeout(300);
  test('Mobile: menu opens, navigates and closes', visible && page.url().endsWith('/solutions') && (await page.locator('#mobile-menu').count()) === 0);
  await ctx.close();
}
// 6. V3.2: navigation, brand slot, standard CTAs and the prerendered home page
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  const consoleMsgs = [];
  page.on('console', (m) => consoleMsgs.push(`${m.type()}: ${m.text()}`));
  page.on('pageerror', (e) => consoleMsgs.push(`pageerror: ${e.message}`));
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const hydrationIssues = consoleMsgs.filter((m) => /hydrat|did not match|Minified React error|pageerror/i.test(m));
  test('Home: prerendered page hydrates without errors', hydrationIssues.length === 0 && (await page.locator('h1').count()) === 1, hydrationIssues);

  // Every desktop menu opens and every link in it resolves.
  const MENUS = ['services', 'solutions', 'products', 'company'];
  const navHrefs = new Set();
  const opened = [];
  for (const key of MENUS) {
    await page.click(`header button[aria-controls=${key}-menu]`);
    opened.push(await page.locator(`#${key}-menu`).isVisible());
    for (const h of await page.$$eval(`#${key}-menu a[href]`, (as) => as.map((a) => a.getAttribute('href')))) navHrefs.add(h);
    await page.keyboard.press('Escape');
  }
  test('Header: Services, Solutions, Products and Company menus open', opened.every(Boolean), opened);

  // Keyboard: ArrowDown on a trigger opens and focuses the first link; Escape closes and returns focus.
  await page.focus('header button[aria-controls=services-menu]');
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(150); // focus moves on the next animation frame
  const firstFocused = await page.evaluate(() => document.activeElement === document.querySelector('#services-menu a'));
  await page.keyboard.press('Escape');
  const focusBack = await page.evaluate(() => document.activeElement?.getAttribute('aria-controls'));
  test('Header: ArrowDown focuses first menu link, Escape returns focus to trigger', firstFocused && focusBack === 'services-menu' && (await page.locator('#services-menu').count()) === 0, { firstFocused, focusBack });

  // Brand slot and header CTA.
  const logo = await page.getAttribute('header [data-brand-logo]', 'data-brand-logo');
  const ctaHref = await page.getAttribute('header a:has-text("Book a consultation")', 'href');
  test('Header: brand slot present and links home', ['asset', 'wordmark'].includes(logo || '') && (await page.locator('header a[aria-label="PriFab IT Solutions home"] [data-brand-logo]').count()) === 1, logo);
  test('Header: Book a consultation goes to consultation enquiry', ctaHref === '/contact?service=consultation', ctaHref);
  await page.click('header a:has-text("Book a consultation")');
  await page.waitForURL('**/contact?service=consultation');
  test('Contact: consultation preset selected', (await page.inputValue('#cf-service')) === 'consultation');

  const navResults = [];
  for (const href of navHrefs) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' });
    const notFound = await page.evaluate(() => document.title.startsWith('Page not found'));
    const hash = href.includes('#') ? href.split('#')[1] : null;
    const anchorOk = hash ? (await page.locator(`#${hash}`).count()) > 0 : true;
    navResults.push({ href, ok: !notFound && anchorOk });
  }
  test(`Header: all ${navHrefs.size} menu links resolve (pages and anchors)`, navHrefs.size >= 25 && navResults.every((r) => r.ok), navResults.filter((r) => !r.ok));

  // Header height is the same on every page (logo slot is fixed).
  const heights = [];
  for (const r of ['/', '/services', '/products', '/contact', '/blog']) {
    await page.goto(BASE + r, { waitUntil: 'networkidle' });
    heights.push(await page.evaluate(() => Math.round(document.querySelector('header')?.getBoundingClientRect().height || 0)));
  }
  test('Header: height stable across pages', new Set(heights).size === 1 && heights[0] > 0, heights);

  // Standard CTA labels and destinations.
  await page.goto(BASE + '/products', { waitUntil: 'networkidle' });
  const merchHref = await page.getAttribute('main a:has-text("Request a Merchandising demo")', 'href');
  const vsHref = await page.getAttribute('main a:has-text("Request a VanSales demo")', 'href');
  test('CTAs: product demo labels and destinations', vsHref === '/contact?service=product-vansales' && merchHref === '/contact?service=product-merchandising', { vsHref, merchHref });
  test('Products: hero product-family visual is labelled illustrative and hidden from assistive tech', (await page.locator('main figure figcaption:has-text("not product screenshots")').count()) === 1 && (await page.locator('main figure > div[aria-hidden="true"]').count()) >= 1);
  await page.click('main a:has-text("Request a Merchandising demo")');
  await page.waitForURL('**/contact?service=product-merchandising');
  test('Contact: Merchandising demo preset selected', (await page.inputValue('#cf-service')) === 'product-merchandising');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const projHref = await page.getAttribute('main a:has-text("Discuss a software project")', 'href');
  const footerCta = await page.getAttribute('footer a:has-text("Book a consultation")', 'href');
  test('CTAs: Discuss a software project and footer consultation links', projHref === '/contact?service=custom-software-development' && footerCta === '/contact?service=consultation', { projHref, footerCta });
  await page.goto(BASE + '/contact?service=custom-software-development', { waitUntil: 'networkidle' });
  test('Contact: software project preset selected', (await page.inputValue('#cf-service')) === 'custom-software-development');
  await page.goto(BASE + '/this-page-does-not-exist', { waitUntil: 'networkidle' });
  test('CTAs: not-found page offers Contact PriFab', (await page.locator('main a[href="/contact"]:has-text("Contact PriFab")').count()) === 1);
  await ctx.close();
}
{
  // Prerendered HTML for "/" and the SPA shell for other routes (raw server responses).
  const get = (p) => fetch(BASE + p, { headers: { Accept: 'text/html' } }).then((r) => r.text());
  const home = await get('/');
  const rootHome = home.match(/<div id="root">([\s\S]*?)<\/div>\s*<\/body>/)?.[1] || home.split('<div id="root">')[1] || '';
  const titleTags = (home.match(/<title[\s>]/g) || []).length;
  const descTags = (home.match(/<meta[^>]+name="description"/g) || []).length;
  test('Prerender: "/" HTML has the H1, one title and one description', /<h1[\s>]/.test(home) && /Custom software and digital solutions/.test(home) && titleTags === 1 && descTags === 1 && rootHome.length > 1000, { titleTags, descTags });
  const shellRoutes = ['/services', '/products', '/contact'];
  const shells = await Promise.all(shellRoutes.map(get));
  test('Prerender: other routes are served the empty SPA shell', shells.every((h) => /<div id="root"><\/div>/.test(h) && !/<h1[\s>]/.test(h)), shellRoutes);
}
{
  // Mobile: accordion sections expand and their links navigate.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  const toggle = page.locator('#mobile-menu button[aria-controls=m-services]');
  const collapsed = (await toggle.getAttribute('aria-expanded')) === 'false' && (await page.locator('#m-services').count()) === 0;
  await toggle.click();
  const expanded = (await toggle.getAttribute('aria-expanded')) === 'true' && (await page.locator('#m-services').isVisible());
  await page.click('#m-services a[href="/services/mobile-app-development"]');
  await page.waitForTimeout(300);
  test('Mobile: accordion expands a section and its links navigate', collapsed && expanded && page.url().endsWith('/services/mobile-app-development') && (await page.locator('#mobile-menu').count()) === 0, { collapsed, expanded, url: page.url() });
  const logo = await page.getAttribute('header [data-brand-logo]', 'data-brand-logo');
  test('Mobile: brand slot present', ['asset', 'wordmark'].includes(logo || ''), logo);
  await ctx.close();
}
// 7. Hire a Developer (/hire-developers): page, navigation, links and enquiry form
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  let captured = null;
  let mode = 'fail';
  await page.route('**/rest/v1/contact_submissions**', async (route) => {
    captured = route.request().postDataJSON();
    if (mode === 'ok') await route.fulfill({ status: 201, body: '' });
    else await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'simulated failure' }) });
  });

  // Navigation: in the Services mega-menu under "Support and extend", not a top-level header item.
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  // With the menus closed, the only header CTA is Book a consultation and no Hire link is visible in the header.
  const headerCtas = await page.$$eval('header a.btn-primary', (as) => as.map((a) => [a.textContent?.trim(), a.getAttribute('href')]));
  const headerHire = await page.locator('header a[href="/hire-developers"]').count();
  test('Hire: Book a consultation remains the only header CTA', headerCtas.length === 1 && headerCtas[0][0] === 'Book a consultation' && headerCtas[0][1] === '/contact?service=consultation' && headerHire === 0, { headerCtas, headerHire });
  await page.click('header button[aria-controls=services-menu]');
  const inSupportGroup = await page.evaluate(() => {
    const link = document.querySelector('#services-menu a[href="/hire-developers"]');
    const group = link?.closest('ul')?.parentElement;
    return Boolean(link) && /Support and extend/.test(group?.querySelector('p')?.textContent || '') && /Hire a developer/.test(link?.textContent || '');
  });
  const topLevel = await page.$$eval('header nav[aria-label="Main"] > ul > li > a, header nav[aria-label="Main"] > ul > li > button', (els) => els.map((e) => e.textContent?.trim()));
  test('Hire: in Services mega-menu under Support and extend, not a top-level header item', inSupportGroup && !topLevel.some((t) => /hire/i.test(t || '')), { inSupportGroup, topLevel });
  await page.click('#services-menu a[href="/hire-developers"]');
  await page.waitForURL('**/hire-developers');
  await page.waitForSelector('#options article', { timeout: 5000 }).catch(() => {});
  test('Hire: mega-menu link opens the page', (await page.locator('h1').count()) === 1 && /Hire developers/.test((await page.locator('h1').textContent()) || ''));

  // Page content.
  const options = await page.$$eval('#options article h3', (hs) => hs.map((h) => h.textContent?.trim()));
  test('Hire: three engagement options', JSON.stringify(options) === JSON.stringify(['Hire Individual Developers', 'Dedicated Development Teams', 'Project-Based Engagement']), options);
  const techText = (await page.locator('#technologies').textContent()) || '';
  const TECH = ['React', 'Next.js', 'Node.js', 'NestJS', 'Angular', 'Vue.js', 'React Native', 'PHP', 'Laravel', 'PostgreSQL'];
  test('Hire: all ten named technologies shown', TECH.every((t) => techText.includes(t)), TECH.filter((t) => !techText.includes(t)));
  const sections = await page.evaluate(() => ['process', 'enquiry', 'options', 'technologies'].every((id) => document.getElementById(id)) && /Developer selection/.test(document.body.textContent || '') && /Onboarding/.test(document.body.textContent || '') && /Communication/.test(document.body.textContent || '') && /Delivery approach/.test(document.body.textContent || ''));
  test('Hire: process, selection, onboarding, communication and delivery sections present', sections);
  const banned = (await page.locator('main').textContent())?.match(/guarantee|certified|within (24|48) hours|risk-free|replacement/gi) || [];
  test('Hire: no guarantee, certification or replacement claims', banned.length === 0, banned);

  // SEO.
  const seo = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
    description: document.querySelector('meta[name=description]')?.getAttribute('content') || '',
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || ''),
  }));
  let service = null;
  try { service = seo.ld.map((t) => JSON.parse(t)).find((j) => j['@type'] === 'Service'); } catch { service = null; }
  test('Hire: SEO title, description, canonical and Service structured data', /Hire Developers/.test(seo.title) && seo.canonical === 'https://prifabit.com/hire-developers' && seo.description.length >= 70 && seo.description.length <= 165 && service?.name === 'Hire a Developer' && service?.hasOfferCatalog?.itemListElement?.length === 3 && seo.ld.some((t) => /BreadcrumbList/.test(t)), { title: seo.title, canonical: seo.canonical, len: seo.description.length });

  // Engagement option CTA preselects the form.
  await page.click('#team a:has-text("Request a dedicated team")');
  await page.waitForTimeout(400);
  test('Hire: engagement option CTA preselects the form', page.url().includes('engagement=team') && (await page.inputValue('#hd-engagement')) === 'Dedicated development team');

  // Form validation.
  await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
  const form = page.locator('form[aria-label="Hire a developer enquiry"]');
  await form.locator('button[type=submit]').click();
  const errIds = await page.$$eval('form[aria-label="Hire a developer enquiry"] .field-error', (es) => es.map((e) => e.id));
  const roleDesc = await page.getAttribute('#hd-role', 'aria-describedby');
  test('Hire form: empty submit shows inline errors for every required field', ['hd-engagement-err', 'hd-role-err', 'hd-skills-err', 'hd-headcount-err', 'hd-experience-err', 'hd-duration-err', 'hd-name-err', 'hd-email-err', 'hd-company-err'].every((id) => errIds.includes(id)) && roleDesc === 'hd-role-err', errIds);
  const fields = ['engagement', 'role', 'skills', 'headcount', 'experience', 'duration', 'startDate', 'budget', 'name', 'email', 'company', 'phone'];
  const present = await page.evaluate((names) => names.filter((n) => document.querySelector(`form[aria-label="Hire a developer enquiry"] [name="${n}"]`)), fields);
  test('Hire form: role, skills, number, experience, duration, start date, budget and contact fields present', present.length === fields.length, fields.filter((f) => !present.includes(f)));

  // Fill and submit: backend failure, then success with the structured payload.
  await page.selectOption('#hd-engagement', 'Individual developers');
  await page.selectOption('#hd-role', 'Full stack developer');
  await form.locator('label:has-text("React") >> nth=0').click();
  await form.locator('label:has-text("Node.js")').click();
  await page.fill('#hd-otherSkills', 'TypeScript');
  await page.selectOption('#hd-headcount', '2–3');
  await page.selectOption('#hd-experience', 'Senior');
  await page.selectOption('#hd-duration', '6–12 months');
  await page.fill('#hd-startDate', '2027-02-01');
  await page.fill('#hd-budget', 'To be discussed');
  await page.fill('#hd-name', 'QA Person');
  await page.fill('#hd-email', 'qa@example.com');
  await page.fill('#hd-company', 'QA Company');
  await page.fill('#hd-phone', '+44 20 0000 0000');
  await page.waitForTimeout(2600);
  await form.locator('button[type=submit]').click();
  await page.waitForSelector('[role=alert]', { timeout: 5000 }).catch(() => {});
  const alertText = (await page.locator('[role=alert]').first().textContent().catch(() => '')) || '';
  test('Hire form: backend failure shows error with email fallback', /could not send/i.test(alertText) && (await page.locator('[role=alert] a[href^="mailto:"]').count()) > 0, alertText.slice(0, 100));
  mode = 'ok';
  await form.locator('button[type=submit]').click();
  await page.waitForSelector('text=We have your hiring request', { timeout: 5000 }).catch(() => {});
  const msg = captured?.message || '';
  test(
    'Hire form: success, stored through the existing enquiry table with structured details',
    (await page.locator('text=We have your hiring request').count()) > 0 &&
      captured?.service === 'hire-developers' && captured?.status === 'new' && captured?.phone === '+44 20 0000 0000' && captured?.company === 'QA Company' &&
      /Engagement option: Individual developers/.test(msg) && /Role: Full stack developer/.test(msg) && /Skills: React, Node\.js, TypeScript/.test(msg) &&
      /Number of developers: 2–3/.test(msg) && /Experience: Senior/.test(msg) && /Duration: 6–12 months/.test(msg) && /Expected start date: 2027-02-01/.test(msg) && /Budget: To be discussed/.test(msg),
    { service: captured?.service, message: msg.slice(0, 300) },
  );

  // Bot signal: submitted within 2.5 s of load is dropped.
  captured = null;
  await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
  await page.selectOption('#hd-engagement', 'Not sure yet');
  await page.selectOption('#hd-role', 'Other');
  await page.fill('#hd-otherSkills', 'Anything');
  await page.selectOption('#hd-headcount', '1');
  await page.selectOption('#hd-experience', 'Not sure yet');
  await page.selectOption('#hd-duration', 'Not sure yet');
  await page.fill('#hd-name', 'Bot');
  await page.fill('#hd-email', 'bot@example.com');
  await page.fill('#hd-company', 'Bot Co');
  await page.locator('form[aria-label="Hire a developer enquiry"] button[type=submit]').click();
  await page.waitForTimeout(800);
  test('Hire form: submission within 2.5s of load is dropped (bot signal)', captured === null);

  // Links from Services, the homepage and the engineering support page.
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
  const servicesLink = await page.locator('#support a[href="/hire-developers"]').count();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const homeLinks = await page.locator('main a[href="/hire-developers"]').count();
  await page.goto(BASE + '/staff-augmentation', { waitUntil: 'networkidle' });
  const staffLink = await page.locator('main a[href="/hire-developers"]').count();
  const footerLink = await page.locator('footer a[href="/hire-developers"]').count();
  test('Hire: linked from Services (Support and extend), homepage, engineering support page and footer', servicesLink >= 1 && homeLinks >= 2 && staffLink >= 1 && footerLink === 1, { servicesLink, homeLinks, staffLink, footerLink });
  await ctx.close();
}
{
  // Mobile: the page and the menu entry.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  await page.click('#mobile-menu button[aria-controls=m-services]');
  await page.click('#m-services a[href="/hire-developers"]');
  await page.waitForTimeout(300);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  test('Hire (mobile): menu link opens the page with no horizontal overflow', page.url().endsWith('/hire-developers') && overflow <= 0 && (await page.locator('h1').count()) === 1, { overflow });
  await ctx.close();
}
await browser.close();

// Summary -----------------------------------------------------------------
const titles = report.seo.filter((s) => !/admin|does-not-exist|\?/.test(s.route)).map((s) => s.title);
report.summary = {
  pageChecks: report.pages.length,
  overflow: report.pages.filter((p) => p.overflow > 0).map((p) => `${p.width} ${p.route} +${p.overflow}px`),
  consoleErrors: report.pages.filter((p) => p.consoleErrors.length).map((p) => `${p.width} ${p.route}: ${p.consoleErrors[0]}`),
  h1NotOne: [...new Set(report.pages.filter((p) => p.h1 !== 1).map((p) => p.route))],
  imgNoAlt: [...new Set(report.pages.filter((p) => p.imgNoAlt).map((p) => p.route))],
  duplicateTitles: titles.filter((t, i) => titles.indexOf(t) !== i),
  missingDescription: report.seo.filter((s) => !s.description).map((s) => s.route),
  multipleDescriptionTags: report.seo.filter((s) => s.descriptionTags !== 1).map((s) => `${s.route} (${s.descriptionTags})`),
  descriptionLength: report.seo.filter((s) => s.description && (s.description.length < 70 || s.description.length > 165)).map((s) => `${s.route} (${s.description.length})`),
  missingCanonical: report.seo.filter((s) => !s.canonical && !/admin|does-not-exist/.test(s.route)).map((s) => s.route),
  invalidJsonLd: report.seo.filter((s) => s.jsonLd.includes('INVALID')).map((s) => s.route),
  brokenLinks: report.links.filter((l) => !l.ok).map((l) => l.href),
  linksChecked: report.links.length,
  a11yViolations: report.a11y.flatMap((a) => a.violations.map((v) => `${a.viewport} ${a.route}: ${v.id} (${v.impact}, ${v.nodes}) ${v.sample}`)),
  interactionsPassed: `${report.interactions.filter((t) => t.pass).length}/${report.interactions.length}`,
  interactionsFailed: report.interactions.filter((t) => !t.pass).map((t) => t.name),
};
writeFileSync(`${OUT}/qa-report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));
