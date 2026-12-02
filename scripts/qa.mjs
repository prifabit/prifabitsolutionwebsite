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
const KEY_PAGES = ['/', '/services', '/services/dedicated-development-teams', '/staff-augmentation', '/case-studies', '/case-studies/enterprise-analytics-performance', '/case-studies/trade-management-dashboard', '/about', '/industries', '/technologies', '/products', '/careers', '/blog', '/contact', '/privacy-policy', '/this-page-does-not-exist'];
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
for (const width of WIDTHS) {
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
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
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
      report.seo.push({ route: r, title: info.title, description: info.description, canonical: info.canonical, robots: info.robots, ogImage: info.ogImage, jsonLd: info.jsonLd });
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
  const unique = [...new Set(report.links)].sort();
  report.links = [];
  for (const href of unique) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' }).catch(() => {});
    const is404 = await page.evaluate(() => document.title.startsWith('Page not found'));
    report.links.push({ href, ok: !is404 || href === '/this-page-does-not-exist' });
  }
  await ctx.close();
}

// 3. Accessibility (axe-core, WCAG 2.2 A/AA rules) ------------------------
for (const [label, width] of [['desktop', 1440], ['mobile', 390]]) {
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

  await page.goto(BASE + '/blog/web-performance-optimization-guide', { waitUntil: 'networkidle' });
  test('Blog: article renders sanitised content', (await page.locator('.article-body h2').count()) > 0 && (await page.locator('.article-body script').count()) === 0);
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  const visible = await page.locator('#mobile-menu').isVisible();
  await page.screenshot({ path: `${OUT}/screenshots/mobile-menu-open.png` });
  await page.click('#mobile-menu >> text=Case Studies');
  await page.waitForTimeout(300);
  test('Mobile: menu opens, navigates and closes', visible && page.url().endsWith('/case-studies') && (await page.locator('#mobile-menu').count()) === 0);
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
