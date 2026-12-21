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

const WIDTHS = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const SHOT_WIDTHS = { 390: 'mobile', 1440: 'desktop' };
const KEY_PAGES = ['/', '/services', '/solutions', '/services/ui-ux-product-engineering', '/services/ai-engineering', '/services/staff-augmentation', '/services/software-engineering', '/services/data-services', '/hire-developers', '/case-studies', '/case-studies/enterprise-analytics-performance', '/case-studies/trade-management-dashboard', '/about', '/industries', '/technologies', '/products', '/products/prifab-ats', '/careers', '/blog', '/contact', '/privacy-policy', '/this-page-does-not-exist'];
const IGNORE_CONSOLE = /example\.supabase\.co|Failed to load resource|ERR_NAME_NOT_RESOLVED|ERR_TUNNEL|ERR_CONNECTION|Error fetching|Error loading|fonts\.g|google-analytics|googletagmanager|is_admin\(\) check unavailable/i;

const launch = { args: ['--no-sandbox'] };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(launch);

const report = { base: BASE, date: new Date().toISOString(), pages: [], seo: [], a11y: [], links: [], interactions: [], summary: {} };
const shotName = (r) => (r === '/' ? 'home' : r.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, ''));

async function blockSupabase(ctx) {
  await ctx.route('**/example.supabase.co/**', (route) => route.fulfill({ status: 503, body: '{}' }));
}

// Sections 1-7 run as a returning visitor who has already rejected optional
// cookies, so the consent banner does not cover what they check. First visits,
// the banner, the preferences dialog and every consent path are tested in
// section 8 with no stored choice.
const SEEDED_CONSENT = JSON.stringify({ version: 1, decision: 'reject_optional', choices: { analytics: false, marketing: false }, timestamp: new Date().toISOString() });
async function newContext(options) {
  const ctx = await browser.newContext(options);
  await ctx.addInitScript((v) => {
    try {
      if (!localStorage.getItem('prifab-cookie-consent')) localStorage.setItem('prifab-cookie-consent', v);
    } catch {
      /* about:blank has no storage */
    }
  }, SEEDED_CONSENT);
  return ctx;
}

// 1. Every route at every width ------------------------------------------
// QA_ONLY=interactions skips sections 1-3 (for fast re-runs while fixing).
// QA_ONLY=consent runs only section 8 (cookie consent).
const ONLY_INTERACTIONS = process.env.QA_ONLY === 'interactions';
const ONLY_CONSENT = process.env.QA_ONLY === 'consent';
const SKIP_PAGES = ONLY_INTERACTIONS || ONLY_CONSENT;
for (const width of SKIP_PAGES ? [] : WIDTHS) {
  const ctx = await newContext({ viewport: { width, height: width < 768 ? 844 : 900 } });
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
      cookieSettings: document.querySelectorAll('footer button[aria-haspopup="dialog"]').length,
      smallTargets: [...document.querySelectorAll('a, button, input, select, textarea')].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && (b.width < 24 || b.height < 24) && getComputedStyle(el).position !== 'absolute' && !el.closest('p, li, dd, address, nav[aria-label="Breadcrumb"]');
      }).length,
    }));
    const consoleErrors = errors.filter((e) => !IGNORE_CONSOLE.test(e));
    report.pages.push({ width, route: r, overflow: info.overflow, h1: info.h1, imgNoAlt: info.imgNoAlt, smallTargets: info.smallTargets, cookieSettings: info.cookieSettings, consoleErrors });
    if (width === 1440) {
      report.seo.push({ route: r, title: info.title, description: info.description, descriptionTags: info.descriptionTags, canonical: info.canonical, robots: info.robots, ogImage: info.ogImage, jsonLd: info.jsonLd });
      info.links.filter((h) => h && h.startsWith('/')).forEach((h) => report.links.push(h.split('#')[0]));
    }
    if (SHOT_WIDTHS[width] && KEY_PAGES.includes(r)) {
      // Scroll through once so scroll-reveal content and lazy images are shown.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((res) => setTimeout(res, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${OUT}/screenshots/${SHOT_WIDTHS[width]}-${shotName(r)}.png`, fullPage: true });
    }
  }
  await ctx.close();
}

// 2. Internal links resolve ----------------------------------------------
{
  const ctx = await newContext();
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  const unique = SKIP_PAGES ? [] : [...new Set(report.links)].sort();
  report.links = [];
  for (const href of unique) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' }).catch(() => {});
    const is404 = await page.evaluate(() => document.title.startsWith('Page not found'));
    report.links.push({ href, ok: !is404 || href === '/this-page-does-not-exist' });
  }
  await ctx.close();
}

// 3. Accessibility (axe-core, WCAG 2.2 A/AA rules) ------------------------
for (const [label, width] of SKIP_PAGES ? [] : [['desktop', 1440], ['mobile', 390]]) {
  const ctx = await newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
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

const test = (name, pass, detail) => report.interactions.push({ name, pass: Boolean(pass), detail });

// 8. V3.2.2: cookie consent and consent-gated Google Analytics 4 -----------
// Run against a build made with VITE_GA_MEASUREMENT_ID set and pass the same
// ID as QA_GA_ID. Google's gtag.js cannot be fetched from the QA environment,
// so it is replaced by a small stand-in that follows the same dataLayer
// protocol: it honours Consent Mode and the ga-disable opt-out flag, sets a
// _ga cookie and sends a /g/collect request for each page view or event. That
// shows when the site loads Google's script and what it asks it to do; the
// real cookie names and lifetimes must still be confirmed on staging.
// Without QA_GA_ID the checks for a build with no analytics run instead.
const GA_ID = process.env.QA_GA_ID || '';
const GOOGLE = /googletagmanager\.com|google-analytics\.com|doubleclick\.net|googleadservices\.com|googlesyndication\.com/;
const GTAG_STUB = `(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  var consent = {};
  var configs = {};
  window.__qaGtag = { loads: (window.__qaGtag ? window.__qaGtag.loads : 0) + 1 };
  function send(id, name, params) {
    if (window['ga-disable-' + id] === true || consent.analytics_storage !== 'granted') return;
    if (!/(^|; )_ga=/.test(document.cookie)) document.cookie = '_ga=GA1.1.0000000000.0000000000; path=/; max-age=63072000; SameSite=Lax';
    var q = 'v=2&tid=' + id + '&en=' + encodeURIComponent(name) + '&dp=' + encodeURIComponent((params && params.page_path) || location.pathname) + '&ads=' + (consent.ad_storage || 'unset');
    fetch('https://www.google-analytics.com/g/collect?' + q, { method: 'POST', mode: 'no-cors', keepalive: true }).catch(function () {});
  }
  function handle(a) {
    if (!a || typeof a.length !== 'number') return;
    if (a[0] === 'consent') { for (var k in a[2] || {}) consent[k] = a[2][k]; }
    else if (a[0] === 'config') { configs[a[1]] = a[2] || {}; if (!(a[2] && a[2].send_page_view === false)) send(a[1], 'page_view', {}); }
    else if (a[0] === 'event') { for (var id in configs) send(id, a[1], a[2] || {}); }
  }
  for (var i = 0; i < dl.length; i++) handle(dl[i]);
  var push = dl.push;
  dl.push = function () { for (var j = 0; j < arguments.length; j++) handle(arguments[j]); return push.apply(dl, arguments); };
})();`;
const CONSENT_KEY = 'prifab-cookie-consent';
const consentAudit = { gaId: GA_ID || null, scenarios: [] };

async function consentContext(viewport = { width: 1440, height: 900 }, opts = {}) {
  const ctx = await browser.newContext({ viewport, ...opts });
  await blockSupabase(ctx);
  const net = { gtagRequests: 0, collect: [], google: [] };
  ctx.on('request', (req) => { if (GOOGLE.test(req.url())) net.google.push(req.url().split('?')[0]); });
  await ctx.route('**/www.googletagmanager.com/gtag/js**', (route) => {
    net.gtagRequests++;
    route.fulfill({ status: 200, contentType: 'text/javascript', body: GTAG_STUB });
  });
  await ctx.route('**/www.google-analytics.com/g/collect**', (route) => {
    const u = new URL(route.request().url());
    net.collect.push({ en: u.searchParams.get('en'), dp: u.searchParams.get('dp'), ads: u.searchParams.get('ads') });
    route.fulfill({ status: 204, body: '' });
  });
  const page = await ctx.newPage();
  return { ctx, page, net };
}
const pageViews = (net) => net.collect.filter((c) => c.en === 'page_view').map((c) => c.dp);
const stored = (page) => page.evaluate((k) => localStorage.getItem(k), CONSENT_KEY);
const storedJson = async (page) => JSON.parse((await stored(page)) || 'null');
const gaCookies = async (ctx) => (await ctx.cookies()).filter((c) => /^_ga|^_gid|^_gat/.test(c.name)).map((c) => c.name);
const dataLayer = (page) => page.evaluate(() => (window.dataLayer || []).map((a) => JSON.parse(JSON.stringify(Array.from(a)))));
const bannerVisible = (page) => page.locator('#cookie-banner').isVisible().catch(() => false);
const dialog = (page) => page.locator('[role=dialog][aria-labelledby="cc-prefs-title"]');
const spaGo = async (page, href) => {
  await page.evaluate((h) => { const a = document.querySelector(`footer a[href="${h}"], header a[href="${h}"]`); if (!a) throw new Error(`no link ${h}`); a.click(); }, href);
  await page.waitForURL(`**${href}`);
  await page.waitForTimeout(500);
};
async function snapshotStorage(page, ctx, label) {
  const s = await page.evaluate(() => ({ localStorage: Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])), sessionStorage: Object.keys(sessionStorage), documentCookie: document.cookie }));
  const cookies = (await ctx.cookies()).map((c) => ({ name: c.name, domain: c.domain, path: c.path, expires: c.expires, httpOnly: c.httpOnly, sameSite: c.sameSite }));
  consentAudit.scenarios.push({ label, url: page.url().replace(BASE, ''), ...s, cookies });
}

if (GA_ID) {
  const ALL_DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  // First visit, then Accept all, SPA navigation, a tracked click, a returning visit and withdrawal.
  {
    const { ctx, page, net } = await consentContext();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const banner = await page.evaluate(() => {
      const b = document.getElementById('cookie-banner');
      const btn = (name) => [...(b?.querySelectorAll('button') || [])].find((x) => x.textContent?.trim() === name);
      const look = (el) => { if (!el) return null; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return { bg: cs.backgroundColor, color: cs.color, size: cs.fontSize, weight: cs.fontWeight, h: Math.round(r.height), w: Math.round(r.width) }; };
      return {
        text: b?.innerText?.replace(/\s+/g, ' ').trim() || '',
        role: b?.getAttribute('role'), modal: b?.getAttribute('aria-modal'),
        labelled: Boolean(b && document.getElementById(b.getAttribute('aria-labelledby') || '')),
        buttons: [...(b?.querySelectorAll('button') || [])].map((x) => x.textContent?.trim()),
        accept: look(btn('Accept all')), reject: look(btn('Reject optional')), settings: look(btn('Cookie settings')),
        policyLink: b?.querySelector('a[href="/cookie-policy"]') !== null,
        bottom: b ? Math.round(window.innerHeight - b.getBoundingClientRect().bottom) : null,
      };
    });
    const WORDING = 'Your privacy matters to us. We use essential cookies to make this website work. With your permission, we may also use analytics cookies to understand website usage and improve your experience. You can accept all cookies, reject optional cookies or customise your preferences.';
    test('Consent: first visit shows the bottom banner with the approved wording and a Cookie Policy link', (await bannerVisible(page)) && banner.text.startsWith(WORDING) && banner.policyLink && banner.bottom === 0 && banner.labelled, banner.text.slice(0, 80));
    test('Consent: banner offers Accept all, Reject optional and Cookie settings', JSON.stringify(banner.buttons) === JSON.stringify(['Accept all', 'Reject optional', 'Cookie settings']), banner.buttons);
    test('Consent: Reject optional is styled exactly like Accept all (not visually subordinate)', JSON.stringify(banner.accept) === JSON.stringify(banner.reject), { accept: banner.accept, reject: banner.reject });
    test('Consent: banner is not a modal; the page stays usable', banner.role !== 'dialog' && banner.modal !== 'true', { role: banner.role, modal: banner.modal });
    const dl0 = await dataLayer(page);
    test('Consent: before a choice, Consent Mode default is all four signals denied and nothing else is queued', dl0.length === 1 && dl0[0][0] === 'consent' && dl0[0][1] === 'default' && JSON.stringify(dl0[0][2]) === JSON.stringify(ALL_DENIED), dl0);
    test('Consent: before a choice, no Google request, no gtag.js, no cookies, nothing stored', net.google.length === 0 && net.gtagRequests === 0 && (await ctx.cookies()).length === 0 && (await stored(page)) === null && (await page.locator('script[src*="googletagmanager"]').count()) === 0 && (await page.evaluate((id) => window[`ga-disable-${id}`], GA_ID)) === true, { google: net.google, cookies: (await ctx.cookies()).length });
    await snapshotStorage(page, ctx, 'First visit, no choice yet');
    // Ignoring the banner and browsing is not consent.
    await spaGo(page, '/about');
    await page.click('header a.btn-primary');
    await page.waitForTimeout(400);
    test('Consent: browsing and clicking with the banner open stores nothing and sends nothing', (await bannerVisible(page)) && (await stored(page)) === null && net.google.length === 0, { stored: await stored(page), google: net.google.length });

    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.click('#cookie-banner button:has-text("Accept all")');
    await page.waitForTimeout(1500);
    const rec = await storedJson(page);
    test('Consent: Accept all hides the banner and stores only version, decision, choices and timestamp', !(await bannerVisible(page)) && JSON.stringify(Object.keys(rec || {}).sort()) === JSON.stringify(['choices', 'decision', 'timestamp', 'version']) && rec.decision === 'accept_all' && rec.version === 1 && rec.choices.analytics === true && rec.choices.marketing === false && !Number.isNaN(Date.parse(rec.timestamp)), rec);
    const dl1 = await dataLayer(page);
    const cmds = dl1.map((a) => (a[0] === 'consent' ? `consent:${a[1]}:${JSON.stringify(a[2])}` : a[0] === 'config' ? `config:${a[1]}:${JSON.stringify(a[2] || {})}` : a[0] === 'event' ? `event:${a[1]}` : a[0]));
    const idx = (prefix) => cmds.findIndex((c) => c.startsWith(prefix));
    const grantedAd = dl1.some((a) => a[0] === 'consent' && Object.entries(a[2] || {}).some(([k, v]) => k !== 'analytics_storage' && v === 'granted'));
    test('Consent: after Accept all, consent is updated before gtag.js is configured, and advertising signals stay denied', idx('consent:default') === 0 && idx('consent:update:{"analytics_storage":"granted"}') === 1 && idx('js') > 1 && idx(`config:${GA_ID}`) > idx('js') && !grantedAd, cmds);
    test('Consent: after Accept all, gtag.js loads once and sends one page view for the current page', net.gtagRequests === 1 && JSON.stringify(pageViews(net)) === JSON.stringify(['/']) && cmds.filter((c) => c.startsWith('config:')).length === 1 && cmds.includes(`config:${GA_ID}:{"send_page_view":false}`), { gtag: net.gtagRequests, pageViews: pageViews(net) });
    test('Consent: collect requests carry ad_storage denied', net.collect.every((c) => c.ads === 'denied'), net.collect);
    test('Consent: analytics cookie appears only after consent', (await gaCookies(ctx)).includes('_ga'), await gaCookies(ctx));
    await snapshotStorage(page, ctx, 'After Accept all (gtag.js stand-in)');
    await spaGo(page, '/services');
    await spaGo(page, '/about');
    await spaGo(page, '/services');
    test('Consent: SPA route changes send exactly one page view each, with no second initialisation', JSON.stringify(pageViews(net)) === JSON.stringify(['/', '/services', '/about', '/services']) && net.gtagRequests === 1 && (await page.locator('script[src*="googletagmanager"]').count()) === 1, { pageViews: pageViews(net), gtag: net.gtagRequests });
    await page.click('header a.btn-primary');
    await page.waitForTimeout(800);
    test('Consent: with consent, a tracked CTA click sends its event', net.collect.some((c) => c.en === 'cta_click'), net.collect.map((c) => c.en));

    // Returning visitor.
    const beforeReload = net.collect.length;
    await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    test('Consent: returning visitor keeps the choice, sees no banner and gets one page view per load', !(await bannerVisible(page)) && (await storedJson(page))?.decision === 'accept_all' && JSON.stringify(net.collect.slice(beforeReload).map((c) => `${c.en}:${c.dp}`)) === JSON.stringify(['page_view:/hire-developers']), net.collect.slice(beforeReload));

    // Withdrawal from the footer.
    const footerBtn = page.locator('footer button:has-text("Cookie settings")');
    await footerBtn.click();
    await dialog(page).waitFor({ timeout: 3000 });
    const statusText = (await page.locator('[data-testid="cc-status"]').textContent()) || '';
    const switchOn = await page.isChecked('#cc-analytics');
    await page.click('#cc-analytics');
    await page.click('[role=dialog] button:has-text("Save my preferences")');
    await page.waitForTimeout(600);
    const after = await storedJson(page);
    const dl2 = await dataLayer(page);
    const lastConsent = dl2.filter((a) => a[0] === 'consent').pop();
    const focusBack = await page.evaluate(() => document.activeElement?.textContent?.trim() === 'Cookie settings' && Boolean(document.activeElement?.closest('footer')));
    test('Consent: footer Cookie settings reopens preferences showing the current choice', switchOn && /analytics cookies allowed/.test(statusText), statusText);
    test('Consent: withdrawing analytics saves the choice, sets the GA opt-out flag, updates consent to denied and deletes _ga cookies', after?.decision === 'custom' && after?.choices.analytics === false && (await page.evaluate((id) => window[`ga-disable-${id}`], GA_ID)) === true && JSON.stringify(lastConsent?.[2]) === '{"analytics_storage":"denied"}' && (await gaCookies(ctx)).length === 0, { after, lastConsent, cookies: await gaCookies(ctx) });
    test('Consent: focus returns to the footer button after saving', focusBack);
    const beforeWithdrawnNav = net.collect.length;
    await spaGo(page, '/services');
    await spaGo(page, '/contact');
    await page.click('header a.btn-primary');
    await page.waitForTimeout(800);
    test('Consent: after withdrawal, navigation and clicks send nothing and no cookie returns', net.collect.length === beforeWithdrawnNav && (await gaCookies(ctx)).length === 0, net.collect.slice(beforeWithdrawnNav));
    await snapshotStorage(page, ctx, 'After withdrawing analytics');
    await page.goto(BASE + '/about', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    test('Consent: after withdrawal, a new page load does not request gtag.js', net.gtagRequests === 2 && net.collect.length === beforeWithdrawnNav && !(await bannerVisible(page)), { gtag: net.gtagRequests });
    await ctx.close();
  }
  // Reject optional.
  {
    const { ctx, page, net } = await consentContext({ width: 390, height: 844 });
    await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
    await page.click('#cookie-banner button:has-text("Reject optional")');
    await page.waitForTimeout(800);
    const rec = await storedJson(page);
    await spaGo(page, '/privacy-policy');
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    test('Consent: Reject optional stores the refusal, hides the banner and keeps analytics off across pages and reloads', rec?.decision === 'reject_optional' && rec.choices.analytics === false && rec.choices.marketing === false && !(await bannerVisible(page)) && net.google.length === 0 && (await ctx.cookies()).length === 0, { rec, google: net.google });
    await snapshotStorage(page, ctx, 'After Reject optional');
    await ctx.close();
  }
  // Custom preferences: analytics on its own; marketing has no control.
  {
    const { ctx, page, net } = await consentContext();
    await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
    await page.click('#cookie-banner button:has-text("Cookie settings")');
    await dialog(page).waitFor({ timeout: 3000 });
    const ui = await page.evaluate(() => ({
      categories: [...document.querySelectorAll('[role=dialog] li[data-category]')].map((li) => ({ id: li.getAttribute('data-category'), inputs: li.querySelectorAll('input').length, badge: li.querySelector('span.rounded-sm')?.textContent?.trim() || null })),
      checked: [...document.querySelectorAll('[role=dialog] input[type=checkbox]')].filter((i) => i.checked).length,
      switchRole: document.getElementById('cc-analytics')?.getAttribute('role'),
      switchLabel: document.querySelector('label[for="cc-analytics"]')?.textContent?.trim(),
      buttons: [...document.querySelectorAll('[role=dialog] button')].map((b) => b.textContent?.trim() || b.getAttribute('aria-label')),
      mentionsGa4: /Google Analytics 4/.test(document.querySelector('[role=dialog] li[data-category=analytics]')?.textContent || ''),
    }));
    test('Consent: preferences list necessary (always active), analytics (switch, off) and marketing (not used, no control)', JSON.stringify(ui.categories) === JSON.stringify([{ id: 'necessary', inputs: 0, badge: 'Always active' }, { id: 'analytics', inputs: 1, badge: null }, { id: 'marketing', inputs: 0, badge: 'Not used' }]) && ui.checked === 0 && ui.switchRole === 'switch' && ui.switchLabel === 'Analytics cookies' && ui.mentionsGa4, ui);
    test('Consent: preferences offer Save my preferences, Accept all and Reject optional', ['Save my preferences', 'Accept all', 'Reject optional'].every((b) => ui.buttons.includes(b)), ui.buttons);
    test('Consent: opening preferences loads nothing', net.google.length === 0 && (await stored(page)) === null);
    await page.click('label[for="cc-analytics"]');
    await page.click('[role=dialog] button:has-text("Save my preferences")');
    await page.waitForTimeout(1500);
    const rec = await storedJson(page);
    const dl = await dataLayer(page);
    test('Consent: custom choice enables analytics alone; marketing stays off and ad signals stay denied', rec?.decision === 'custom' && rec.choices.analytics === true && rec.choices.marketing === false && net.gtagRequests === 1 && JSON.stringify(pageViews(net)) === JSON.stringify(['/services']) && !dl.some((a) => a[0] === 'consent' && Object.entries(a[2] || {}).some(([k, v]) => k !== 'analytics_storage' && v === 'granted')), { rec, pageViews: pageViews(net) });
    // A tampered record cannot grant a category that is not in use.
    await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ version: 1, decision: 'custom', choices: { analytics: false, marketing: true }, timestamp: new Date().toISOString() })), CONSENT_KEY);
    await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
    await page.click('footer button:has-text("Cookie settings")');
    await dialog(page).waitFor({ timeout: 3000 });
    test('Consent: a stored grant for an unused category has no effect', (await page.locator('[role=dialog] li[data-category=marketing] input').count()) === 0 && /analytics cookies not allowed/.test((await page.locator('[data-testid="cc-status"]').textContent()) || ''));
    await ctx.close();
  }
  // Closing without choosing, keyboard use and focus.
  {
    const { ctx, page, net } = await consentContext();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.focus('#cookie-banner button:has-text("Cookie settings")');
    await page.keyboard.press('Enter');
    await dialog(page).waitFor({ timeout: 3000 });
    const opened = await page.evaluate(() => ({ focus: document.activeElement?.id, modal: document.querySelector('[role=dialog]')?.getAttribute('aria-modal'), describedBy: Boolean(document.getElementById(document.querySelector('[role=dialog]')?.getAttribute('aria-describedby') || '')), scrollLocked: document.body.style.overflow === 'hidden' }));
    test('Consent: preferences open as a modal dialog with focus on its heading', opened.focus === 'cc-prefs-title' && opened.modal === 'true' && opened.describedBy && opened.scrollLocked, opened);
    let trapped = true;
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press('Tab');
      if (!(await page.evaluate(() => Boolean(document.activeElement?.closest('[role=dialog]'))))) trapped = false;
    }
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Shift+Tab');
      if (!(await page.evaluate(() => Boolean(document.activeElement?.closest('[role=dialog]'))))) trapped = false;
    }
    test('Consent: Tab and Shift+Tab stay inside the dialog', trapped);
    await page.focus('#cc-analytics');
    await page.keyboard.press('Space');
    const toggled = await page.isChecked('#cc-analytics');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    const afterEsc = await page.evaluate(() => ({ dialog: Boolean(document.querySelector('[role=dialog]')), focus: document.activeElement?.textContent?.trim(), inBanner: Boolean(document.activeElement?.closest('#cookie-banner')), scroll: document.body.style.overflow }));
    test('Consent: switch toggles with Space; Escape closes without saving and returns focus to the banner', toggled && !afterEsc.dialog && afterEsc.focus === 'Cookie settings' && afterEsc.inBanner && afterEsc.scroll !== 'hidden' && (await stored(page)) === null && (await bannerVisible(page)), afterEsc);
    await page.click('#cookie-banner button:has-text("Cookie settings")');
    await page.mouse.click(10, 10);
    await page.waitForTimeout(200);
    const afterBackdrop = await dialog(page).count();
    await page.click('#cookie-banner button:has-text("Cookie settings")');
    await page.click('button[aria-label="Close cookie preferences"]');
    await page.waitForTimeout(200);
    test('Consent: closing with the backdrop or the close button stores nothing (dismissal is not consent)', afterBackdrop === 0 && (await dialog(page).count()) === 0 && (await stored(page)) === null && (await bannerVisible(page)) && net.google.length === 0);
    await page.focus('#cookie-banner button:has-text("Reject optional")');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(400);
    const kb = await page.evaluate(() => ({ focus: document.activeElement?.id || document.activeElement?.tagName, live: document.querySelector('p[role=status]')?.textContent }));
    test('Consent: banner works from the keyboard; focus moves to the main content and the choice is announced', (await storedJson(page))?.decision === 'reject_optional' && kb.focus === 'main' && /rejected/i.test(kb.live || ''), kb);
    await ctx.close();
  }
  // Missing, malformed, outdated, expired and tampered records ask again.
  {
    const day = 86400000;
    const base = { version: 1, decision: 'accept_all', choices: { analytics: true, marketing: false } };
    const cases = [
      ['malformed JSON', '{not json'],
      ['older consent version', JSON.stringify({ ...base, version: 0, timestamp: new Date().toISOString() })],
      ['unknown decision', JSON.stringify({ ...base, decision: 'yes', timestamp: new Date().toISOString() })],
      ['non-boolean choice', JSON.stringify({ ...base, choices: { analytics: 'true', marketing: false }, timestamp: new Date().toISOString() })],
      ['expired (13 months old)', JSON.stringify({ ...base, timestamp: new Date(Date.now() - 396 * day).toISOString() })],
      ['timestamp in the future', JSON.stringify({ ...base, timestamp: new Date(Date.now() + 2 * day).toISOString() })],
      ['missing timestamp', JSON.stringify({ ...base })],
    ];
    const results = [];
    for (const [label, value] of cases) {
      const { ctx, page, net } = await consentContext();
      await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('qa-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('qa-seeded', '1'); } }, [CONSENT_KEY, value]);
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      results.push({ label, banner: await bannerVisible(page), removed: (await stored(page)) === null, google: net.google.length });
      await ctx.close();
    }
    test('Consent: malformed, outdated, expired or tampered records are discarded and the visitor is asked again', results.every((r) => r.banner && r.removed && r.google === 0), results);
  }
  // Two tabs stay in step.
  {
    const { ctx, page, net } = await consentContext();
    const other = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await other.goto(BASE + '/about', { waitUntil: 'networkidle' });
    await page.click('#cookie-banner button:has-text("Reject optional")');
    await other.waitForTimeout(500);
    test('Consent: a choice made in one tab applies in other open tabs', !(await bannerVisible(other)) && net.google.length === 0);
    await ctx.close();
  }
  // Layout: no overflow with the banner, footer reachable, mobile menu above it.
  {
    const overflow = [];
    const sizes = [];
    for (const width of WIDTHS) {
      const { ctx, page } = await consentContext({ width, height: width < 768 ? 844 : 900 });
      for (const r of ['/', '/hire-developers', '/contact', '/cookie-policy']) {
        await page.goto(BASE + r, { waitUntil: 'networkidle' });
        await page.waitForTimeout(150);
        const m = await page.evaluate(() => ({ o: document.documentElement.scrollWidth - window.innerWidth, h: document.getElementById('cookie-banner')?.offsetHeight || 0, vh: window.innerHeight }));
        if (m.o > 0) overflow.push(`${width} ${r} +${m.o}`);
        if (r === '/') sizes.push({ width, banner: m.h, share: Math.round((m.h / m.vh) * 100) });
      }
      if (width === 390 || width === 1440) {
        await page.goto(BASE + '/', { waitUntil: 'networkidle' });
        await page.click('footer button:has-text("Cookie settings")');
        await dialog(page).waitFor({ timeout: 3000 });
        const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        const fits = await page.evaluate(() => { const r = document.querySelector('[role=dialog]').getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight + 1; });
        if (o > 0 || !fits) overflow.push(`${width} dialog overflow ${o} fits ${fits}`);
      }
      await ctx.close();
    }
    test('Consent: no horizontal overflow with the banner or the dialog at any width', overflow.length === 0, overflow);
    test('Consent: banner stays compact (at most 40% of the viewport height)', sizes.every((s) => s.share <= 40), sizes);
    const { ctx, page } = await consentContext({ width: 390, height: 844 });
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(300);
    const footerClear = await page.evaluate(() => {
      const links = [...document.querySelectorAll('footer a, footer button')];
      const last = links[links.length - 1];
      const r = last.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { text: last.textContent?.trim(), clear: last === hit || last.contains(hit) };
    });
    test('Consent (mobile): banner reserves space so the end of the footer is never hidden', footerClear.clear, footerClear);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('button[aria-controls=mobile-menu]');
    await page.waitForTimeout(300);
    const menuOnTop = await page.evaluate(() => {
      const links = [...document.querySelectorAll('#mobile-menu a, #mobile-menu button')].filter((el) => el.getBoundingClientRect().height > 0);
      const lowest = links.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0];
      const menu = document.getElementById('mobile-menu');
      const pts = [[20, window.innerHeight - 20], [window.innerWidth / 2, window.innerHeight - 60]];
      return { menuCoversBottom: pts.every(([x, y]) => menu.contains(document.elementFromPoint(x, y))), toggle: Boolean(document.querySelector('button[aria-controls=mobile-menu]')?.getBoundingClientRect().height), lowest: lowest?.textContent?.trim() };
    });
    test('Consent (mobile): the open mobile menu sits above the banner and its toggle stays reachable', menuOnTop.menuCoversBottom && menuOnTop.toggle, menuOnTop);
    await ctx.close();
  }
  // Accessibility with the banner and with the dialog open.
  {
    const results = [];
    for (const [label, width] of [['desktop', 1440], ['mobile', 390]]) {
      const { ctx, page } = await consentContext({ width, height: 900 }, { reducedMotion: 'reduce' });
      for (const r of ['/', '/hire-developers', '/cookie-policy']) {
        await page.goto(BASE + r, { waitUntil: 'networkidle' });
        await page.waitForTimeout(200);
        const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        results.push(...res.violations.map((v) => `${label} ${r} banner: ${v.id} ${v.nodes[0]?.target?.join(' ')}`));
      }
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.click('#cookie-banner button:has-text("Cookie settings")');
      await dialog(page).waitFor({ timeout: 3000 });
      await page.waitForTimeout(200);
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      results.push(...res.violations.map((v) => `${label} dialog: ${v.id} ${v.nodes[0]?.target?.join(' ')}`));
      await ctx.close();
    }
    test('Consent: axe finds no WCAG 2.2 A/AA violations with the banner or the dialog open', results.length === 0, results);
  }
  // Footer link on every page type, and the Cookie Policy page.
  {
    const { ctx, page, net } = await consentContext();
    await page.addInitScript((k) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ version: 1, decision: 'reject_optional', choices: { analytics: false, marketing: false }, timestamp: new Date().toISOString() })); } catch { /* about:blank */ } }, CONSENT_KEY);
    const opens = [];
    for (const r of ['/', '/services', '/services/custom-software-development', '/hire-developers', '/products', '/case-studies', '/blog', '/contact', '/cookie-policy', '/this-page-does-not-exist']) {
      await page.goto(BASE + r, { waitUntil: 'networkidle' });
      await page.click('footer button:has-text("Cookie settings")');
      const ok = await dialog(page).waitFor({ timeout: 3000 }).then(() => true, () => false);
      opens.push({ r, ok });
      await page.keyboard.press('Escape');
    }
    test('Consent: footer Cookie settings opens the preferences on every page type', opens.every((o) => o.ok), opens.filter((o) => !o.ok));
    await page.goto(BASE + '/cookie-policy', { waitUntil: 'networkidle' });
    const policy = await page.evaluate(() => ({ h1: document.querySelector('h1')?.textContent, text: document.querySelector('main')?.textContent || '', canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') }));
    test('Cookie Policy: page explains necessary storage, GA4 after consent, how to change or withdraw, and a contact', policy.h1 === 'Cookie Policy' && policy.canonical === 'https://prifabit.com/cookie-policy' && ['prifab-cookie-consent', 'Google Analytics 4', '_ga', 'Accept all', 'Reject optional', 'Cookie settings', 'withdraw', '12 months', 'denied', '@'].every((t) => policy.text.includes(t)) && !/compliant with|fully compliant|guarantee/i.test(policy.text), policy.text.slice(0, 120));
    await page.click('main button:has-text("open cookie settings")');
    test('Cookie Policy: in-page button opens the preferences', await dialog(page).waitFor({ timeout: 3000 }).then(() => true, () => false));
    await page.keyboard.press('Escape');
    await page.goto(BASE + '/privacy-policy', { waitUntil: 'networkidle' });
    const privacy = (await page.locator('main').textContent()) || '';
    test('Privacy Policy: links to the Cookie Policy and no longer claims IP anonymisation', (await page.locator('main a[href="/cookie-policy"]').count()) >= 1 && !/IP anonymisation/i.test(privacy) && /only if you allow analytics/i.test(privacy));
    test('Consent: returning visitors with a stored refusal never contact Google', net.google.length === 0, net.google);
    await ctx.close();
  }
  // The prerendered homepage and the main bundle do not include Google's code.
  {
    const html = await (await fetch(BASE + '/')).text();
    const mainSrc = readFileSync('dist/index.html', 'utf8').match(/<script type="module"[^>]*src="\/(assets\/index-[^"]+\.js)"/)?.[1];
    const mainJs = mainSrc ? readFileSync(`dist/${mainSrc}`, 'utf8') : '';
    test('Consent: prerendered homepage HTML has no banner, no gtag and no measurement call; main bundle does not contain gtag.js loader', !/cookie-banner|googletagmanager|gtag\/js/.test(html) && html.includes('Cookie settings') && mainJs.length > 0 && !/googletagmanager/.test(mainJs), { mainSrc });
  }
  // V3.2.3: consent changes while react-ga4 is still downloading, and renewed
  // consent on the same page. The react-ga4 chunk is held by a deferred
  // response until the test releases it, so the timing is deterministic.
  {
    const deferred = () => {
      let resolve;
      const promise = new Promise((r) => (resolve = r));
      return { promise, resolve };
    };
    const holdGaChunk = async (ctx) => {
      const state = { requests: 0, gate: null, seen: null };
      await ctx.route(`${BASE}/assets/*.js`, async (route) => {
        const res = await route.fetch();
        const body = await res.text();
        if (body.includes('googletagmanager.com/gtag/js')) {
          state.requests++;
          if (state.gate) {
            state.seen?.resolve();
            await state.gate.promise;
          }
        }
        await route.fulfill({ response: res, body });
      });
      return state;
    };
    const setAnalytics = async (page, on) => {
      await page.click('footer button:has-text("Cookie settings")');
      await dialog(page).waitFor({ timeout: 3000 });
      if ((await page.isChecked('#cc-analytics')) !== on) await page.click('label[for="cc-analytics"]');
      await page.click('[role=dialog] button:has-text("Save my preferences")');
      await page.waitForTimeout(400);
    };
    const commands = async (page) => (await dataLayer(page)).map((a) => a[0]);
    const grantsAd = (dl) => dl.some((a) => a[0] === 'consent' && Object.entries(a[2] || {}).some(([k, v]) => k !== 'analytics_storage' && v === 'granted'));
    const optOut = (page) => page.evaluate((id) => window[`ga-disable-${id}`], GA_ID);

    const { ctx, page, net } = await consentContext();
    const chunk = await holdGaChunk(ctx);
    // 1. First visit without a choice.
    await page.goto(BASE + '/about', { waitUntil: 'networkidle' });
    const dl0 = await dataLayer(page);
    test('Consent edge (V3.2.3) 1: first visit loads neither react-ga4 nor gtag.js', (await bannerVisible(page)) && chunk.requests === 0 && net.gtagRequests === 0 && dl0.length === 1 && (await optOut(page)) === true, { chunk: chunk.requests, dl0 });
    // 2. Accept analytics; react-ga4 starts downloading and is held.
    chunk.gate = deferred();
    chunk.seen = deferred();
    await page.click('#cookie-banner button:has-text("Accept all")');
    await chunk.seen.promise;
    const whileLoading = await commands(page);
    test('Consent edge 2: after Accept all, react-ga4 is requested; nothing is configured or sent while it downloads', chunk.requests === 1 && !whileLoading.includes('js') && !whileLoading.includes('config') && net.gtagRequests === 0 && net.collect.length === 0, whileLoading);
    // 3-4. Withdraw before the download finishes, then let it finish.
    await setAnalytics(page, false);
    chunk.gate.resolve();
    chunk.gate = null;
    await page.waitForTimeout(1500);
    const dl3 = await dataLayer(page);
    test(
      'Consent edge 3-4: withdrawing before react-ga4 resolves stops initialisation; no Google script is added, the opt-out flag stays on, nothing is sent',
      net.gtagRequests === 0 && (await page.locator('script[src*="googletagmanager"]').count()) === 0 && !dl3.some((a) => a[0] === 'js' || a[0] === 'config') && !dl3.some((a) => a[0] === 'consent' && a[2]?.analytics_storage === 'granted') && (await optOut(page)) === true && net.collect.length === 0 && (await gaCookies(ctx)).length === 0 && (await storedJson(page))?.choices.analytics === false,
      { gtag: net.gtagRequests, dl: dl3.map((a) => a[0]), collect: net.collect.length },
    );
    // 6. Navigate while consent is denied.
    await spaGo(page, '/services');
    await spaGo(page, '/about');
    test('Consent edge 6: navigating while consent is denied sends no page view', net.collect.length === 0 && net.gtagRequests === 0);
    // Consent again: GA4 starts, the current page is counted once.
    await setAnalytics(page, true);
    await page.waitForTimeout(1200);
    const afterFirstGrant = pageViews(net);
    test('Consent edge: allowing analytics after the cancelled start initialises GA4 once and counts the current page once', net.gtagRequests === 1 && JSON.stringify(afterFirstGrant) === JSON.stringify(['/about']) && (await commands(page)).filter((c) => c === 'config').length === 1 && (await optOut(page)) === false, { gtag: net.gtagRequests, pageViews: afterFirstGrant });
    // 5. Withdraw after GA4 has loaded.
    await setAnalytics(page, false);
    const lastConsent = (await dataLayer(page)).filter((a) => a[0] === 'consent').pop();
    test('Consent edge 5: withdrawing after GA4 loaded sets the opt-out flag, sends the denied update and deletes _ga', (await optOut(page)) === true && JSON.stringify(lastConsent?.[2]) === '{"analytics_storage":"denied"}' && (await gaCookies(ctx)).length === 0, lastConsent);
    // 7-8. Re-enable on the same page, without navigating.
    const before = net.collect.length;
    await setAnalytics(page, true);
    await page.waitForTimeout(1200);
    const renewed = net.collect.slice(before).map((c) => `${c.en}:${c.dp}`);
    await page.waitForTimeout(800);
    test(
      'Consent edge 7-8: renewing consent on the same page resumes analytics with exactly one page view for that page and no second initialisation',
      JSON.stringify(renewed) === JSON.stringify(['page_view:/about']) && net.collect.length === before + 1 && net.gtagRequests === 1 && (await page.locator('script[src*="googletagmanager"]').count()) === 1 && (await commands(page)).filter((c) => c === 'config').length === 1 && (await commands(page)).filter((c) => c === 'js').length === 1 && (await optOut(page)) === false,
      { renewed, gtag: net.gtagRequests },
    );
    // Saving the same choice again does not count the page again.
    await setAnalytics(page, true);
    await page.waitForTimeout(600);
    test('Consent edge: saving an unchanged choice does not add a page view', net.collect.length === before + 1, net.collect.slice(before));
    // 9. Navigate again: one page view per route.
    await spaGo(page, '/services');
    await spaGo(page, '/contact');
    test('Consent edge 9: after renewed consent, each route change sends exactly one page view', JSON.stringify(pageViews(net)) === JSON.stringify(['/about', '/about', '/services', '/contact']), pageViews(net));
    // 10. Advertising signals stay denied throughout.
    const dlAll = await dataLayer(page);
    const def = dlAll.find((a) => a[0] === 'consent' && a[1] === 'default');
    test('Consent edge 10: ad_storage, ad_user_data and ad_personalization are denied by default and never granted', JSON.stringify(def?.[2]) === JSON.stringify(ALL_DENIED) && !grantsAd(dlAll) && net.collect.every((c) => c.ads === 'denied'), { default: def?.[2], collect: net.collect.map((c) => c.ads) });
    await ctx.close();
  }
  {
    // Accept, withdraw and accept again, all before react-ga4 has downloaded.
    const deferredGate = () => {
      let resolve;
      const promise = new Promise((r) => (resolve = r));
      return { promise, resolve };
    };
    const { ctx, page, net } = await consentContext();
    const gate = deferredGate();
    const seen = deferredGate();
    let chunkRequests = 0;
    await ctx.route(`${BASE}/assets/*.js`, async (route) => {
      const res = await route.fetch();
      const body = await res.text();
      if (body.includes('googletagmanager.com/gtag/js')) {
        chunkRequests++;
        seen.resolve();
        await gate.promise;
      }
      await route.fulfill({ response: res, body });
    });
    await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
    await page.click('#cookie-banner button:has-text("Accept all")');
    await seen.promise;
    for (const on of [false, true]) {
      await page.click('footer button:has-text("Cookie settings")');
      await dialog(page).waitFor({ timeout: 3000 });
      if ((await page.isChecked('#cc-analytics')) !== on) await page.click('label[for="cc-analytics"]');
      await page.click('[role=dialog] button:has-text("Save my preferences")');
      await page.waitForTimeout(300);
    }
    gate.resolve();
    await page.waitForTimeout(1500);
    const dl = await dataLayer(page);
    test('Consent edge: accept, withdraw and accept again during the download gives one initialisation and one page view', chunkRequests === 1 && net.gtagRequests === 1 && dl.filter((a) => a[0] === 'config').length === 1 && JSON.stringify(pageViews(net)) === JSON.stringify(['/services']), { chunkRequests, gtag: net.gtagRequests, pageViews: pageViews(net) });
    await ctx.close();
  }
  // URL path guard (mitigation for React Router 6 advisory GHSA-x8j4-g9rr-8j87).
  {
    const { ctx, page } = await consentContext();
    await page.goto(`${BASE}//hire-developers///?engagement=team#enquiry`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const collapsed = page.url().replace(BASE, '');
    const hireShown = /Hire developers/.test((await page.locator('h1').textContent().catch(() => '')) || '');
    await page.goto(`${BASE}/services${'/'.repeat(3000)}x`, { waitUntil: 'networkidle' });
    const runUrl = page.url().replace(BASE, '');
    await page.goto(`${BASE}/${'a'.repeat(600)}`, { waitUntil: 'networkidle' });
    const longUrl = page.url().replace(BASE, '');
    const notFound = await page.evaluate(() => document.title.startsWith('Page not found'));
    test('Path guard: repeated slashes are collapsed and over-long paths go to the not-found page before the router matches', collapsed === '/hire-developers/?engagement=team#enquiry' && hireShown && runUrl === '/services/x' && longUrl === '/not-found' && notFound, { collapsed, runUrl, longUrl: longUrl.slice(0, 40) });
    await ctx.close();
  }
} else {
  // Build without a measurement ID: there is nothing optional to consent to.
  const { ctx, page, net } = await consentContext();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const dl = await dataLayer(page);
  test('Consent (no analytics configured): no banner, no dataLayer, no Google request, no cookies', !(await bannerVisible(page)) && dl.length === 0 && net.google.length === 0 && (await ctx.cookies()).length === 0, { dl, google: net.google });
  await page.click('footer button:has-text("Cookie settings")');
  await dialog(page).waitFor({ timeout: 3000 });
  const ui = await page.evaluate(() => ({ inputs: document.querySelectorAll('[role=dialog] input').length, analytics: document.querySelector('[role=dialog] li[data-category=analytics]')?.textContent || '' }));
  test('Consent (no analytics configured): Cookie settings still opens and shows analytics as not used', ui.inputs === 0 && /Not used/.test(ui.analytics) && /not enabled on this website/.test(ui.analytics), ui);
  await snapshotStorage(page, ctx, 'Build without analytics');
  await ctx.close();
}
writeFileSync(`${OUT}/cookie-audit.json`, JSON.stringify(consentAudit, null, 2));
if (ONLY_CONSENT) {
  await browser.close();
  finish();
  process.exit(report.interactions.every((t) => t.pass) ? 0 : 1);
}

// 4. Interactions ---------------------------------------------------------
{
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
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
  await page.goto(BASE + '/services/staff-augmentation#hire', { waitUntil: 'networkidle' });
  await page.click('#hire button[type=submit]');
  test('Hiring: empty submit shows validation', (await page.locator('#hire .field-error').count()) >= 5);
  await page.fill('#hf-name', 'Hiring Manager');
  await page.fill('#hf-email', 'cto@example.co.uk');
  await page.fill('#hf-company', 'Example Ltd');
  await page.fill('#hf-country', 'United Kingdom');
  await page.selectOption('#hf-technology', { index: 2 });
  await page.selectOption('#hf-headcount', { index: 2 });
  await page.selectOption('#hf-experience', { index: 2 });
  await page.selectOption('#hf-duration', { index: 2 });
  await page.fill('#hf-requirements', 'Two senior React Native engineers for a fintech app, UK hours.');
  await page.waitForTimeout(2600);
  await page.click('#hire button[type=submit]');
  await page.waitForSelector('text=We have your request', { timeout: 5000 }).catch(() => {});
  test('Hiring: success and structured payload (country, experience and headcount in the message)', (await page.locator('text=We have your request').count()) > 0 && captured?.service === 'staff-augmentation' && /Number of developers:/.test(captured?.message || '') && /Country: United Kingdom/.test(captured?.message || '') && /Experience level:/.test(captured?.message || ''), captured?.service);

  // PriFab ATS demo form (/products/prifab-ats#demo): validation, failure with email fallback, success payload.
  captured = null;
  mode = 'fail';
  await page.goto(BASE + '/products/prifab-ats#demo', { waitUntil: 'networkidle' });
  await page.click('#demo form button[type=submit]');
  const atsErrIds = await page.$$eval('#demo .field-error', (els) => els.map((e) => e.id));
  const atsDescribed = await page.getAttribute('#ats-country', 'aria-describedby');
  test('ATS demo: empty submit shows 6 inline errors linked to fields', atsErrIds.length === 6 && atsDescribed === 'ats-country-err' && captured === null, atsErrIds);
  await page.fill('#ats-name', 'QA Recruiter');
  await page.fill('#ats-email', 'not-an-email');
  await page.fill('#ats-company', 'Example Staffing Ltd');
  await page.fill('#ats-country', 'United Kingdom');
  await page.selectOption('#ats-users', '6 to 15');
  await page.selectOption('#ats-process', 'Spreadsheets and email');
  await page.click('#demo form button[type=submit]');
  test('ATS demo: invalid business email rejected', (await page.locator('#ats-email-err').count()) === 1 && captured === null);
  await page.fill('#ats-email', 'talent@example.co.uk');
  await page.fill('#ats-message', 'We work with about ten vendors and want to see the vendor portal.');
  await page.waitForTimeout(2600);
  await page.click('#demo form button[type=submit]');
  await page.waitForSelector('#demo [role=alert]', { timeout: 5000 }).catch(() => {});
  const atsAlert = (await page.locator('#demo [role=alert]').first().textContent().catch(() => '')) || '';
  const atsMailto = (await page.getAttribute('#demo [role=alert] a[href^="mailto:"]', 'href').catch(() => '')) || '';
  test('ATS demo: backend failure keeps input and offers email fallback', /could not send/i.test(atsAlert) && /info%40prifabit\.com|info@prifabit\.com/.test(atsMailto) && /United%20Kingdom/.test(atsMailto) && (await page.inputValue('#ats-company')) === 'Example Staffing Ltd', atsAlert.slice(0, 80));
  mode = 'ok';
  await page.click('#demo form button[type=submit]');
  await page.waitForSelector('text=We have your demo request', { timeout: 5000 }).catch(() => {});
  const atsMsg = captured?.message || '';
  test(
    'ATS demo: success state and structured payload through the existing enquiry path',
    (await page.locator('text=We have your demo request').count()) > 0 &&
      captured?.service === 'product-prifab-ats' &&
      captured?.company === 'Example Staffing Ltd' &&
      captured?.status === 'new' &&
      /Country: United Kingdom/.test(atsMsg) &&
      /Recruitment users: 6 to 15/.test(atsMsg) &&
      /Current recruitment process: Spreadsheets and email/.test(atsMsg) &&
      /ten vendors/.test(atsMsg),
    { service: captured?.service, message: atsMsg.slice(0, 160) },
  );


  // Forms (V3.2.3): failure-state preservation, message length, service value, spam signals, field limits, privacy.
  {
    let reads = 0;
    page.on('request', (req) => {
      if (req.url().includes('/rest/v1/contact_submissions') && req.method() !== 'POST') reads += 1;
    });

    mode = 'fail';
    captured = null;
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.fill('#cf-name', '  QA Person  ');
    await page.fill('#cf-email', 'qa.person@example.com');
    await page.fill('#cf-company', 'QA Company');
    await page.fill('#cf-phone', '+44 20 0000 0001');
    await page.selectOption('#cf-service', 'application-maintenance-support');
    await page.fill('#cf-message', 'too short');
    await page.click('form button[type=submit]');
    const shortErr = (await page.locator('#cf-message-err').textContent().catch(() => '')) || '';
    test('Forms (V3.2.3): Contact rejects a 9-character message with an inline error and sends nothing', /at least 10 characters/.test(shortErr) && captured === null, shortErr);

    await page.fill('#cf-message', 'Our existing booking application needs ongoing maintenance.');
    await page.waitForTimeout(2600);
    await page.click('form button[type=submit]');
    await page.waitForSelector('[role=alert]', { timeout: 5000 }).catch(() => {});
    const kept = await page.evaluate(() => Object.fromEntries(['cf-name', 'cf-email', 'cf-company', 'cf-phone', 'cf-service', 'cf-message'].map((id) => [id, document.getElementById(id)?.value])));
    const contactMailto = decodeURIComponent((await page.getAttribute('[role=alert] a[href^="mailto:"]', 'href').catch(() => '')) || '');
    test(
      'Forms (V3.2.3): Contact keeps every answer after a failed submission, and the email fallback carries them',
      kept['cf-name'] === '  QA Person  ' && kept['cf-email'] === 'qa.person@example.com' && kept['cf-company'] === 'QA Company' && kept['cf-phone'] === '+44 20 0000 0001' && kept['cf-service'] === 'application-maintenance-support' && /booking application/.test(kept['cf-message'] || '') &&
        /subject=Website enquiry: Maintenance and support for an existing application/.test(contactMailto) && /Name:\s+QA Person/.test(contactMailto) && ['Email: qa.person@example.com', 'Company: QA Company', 'Phone: +44 20 0000 0001', 'booking application'].every((t) => contactMailto.includes(t)),
      { kept, mailto: contactMailto.slice(0, 160) },
    );
    test(
      'Forms (V3.2.3): Contact payload has the chosen service value, trimmed fields, phone and status new',
      captured?.service === 'application-maintenance-support' && captured?.name === 'QA Person' && captured?.phone === '+44 20 0000 0001' && captured?.company === 'QA Company' && captured?.status === 'new' && Object.keys(captured || {}).sort().join() === 'company,email,message,name,phone,service,status',
      captured,
    );

    mode = 'ok';
    captured = null;
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.fill('#cf-name', 'No Phone');
    await page.fill('#cf-email', 'nophone@example.com');
    await page.selectOption('#cf-service', 'other');
    await page.fill('#cf-message', '1234567890');
    await page.waitForTimeout(2600);
    await page.click('form button[type=submit]');
    await page.waitForSelector('text=Your enquiry has been received', { timeout: 5000 }).catch(() => {});
    test('Forms (V3.2.3): Contact accepts exactly 10 characters; optional phone and company are sent as null', (await page.locator('text=Your enquiry has been received').count()) > 0 && captured?.phone === null && captured?.company === null && captured?.message === '1234567890', captured);

    captured = null;
    await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
    await page.fill('#cf-name', 'Bot');
    await page.fill('#cf-email', 'bot@example.com');
    await page.selectOption('#cf-service', 'other');
    await page.fill('#cf-message', 'Automated message from a bot.');
    await page.locator('#cf-website').fill('https://spam.example', { force: true });
    await page.waitForTimeout(2600);
    await page.click('form button[type=submit]');
    await page.waitForTimeout(800);
    test('Forms (V3.2.3): Contact with the hidden honeypot filled sends nothing and shows no success', captured === null && (await page.locator('text=Your enquiry has been received').count()) === 0);

    const contactLimits = await page.evaluate(() => ({
      ...Object.fromEntries(['cf-name', 'cf-email', 'cf-company', 'cf-phone', 'cf-message'].map((id) => [id, document.getElementById(id)?.maxLength])),
      longestService: Math.max(...[...document.querySelectorAll('#cf-service option')].map((o) => o.value.length)),
    }));
    await page.goto(BASE + '/services/staff-augmentation#hire', { waitUntil: 'networkidle' });
    const hiringLimits = await page.evaluate(() => Object.fromEntries(['hf-name', 'hf-email', 'hf-company', 'hf-requirements'].map((id) => [id, document.getElementById(id)?.maxLength])));
    test(
      'Forms (V3.2.3): field limits match the database (name, email, company 200; phone 50; message 5000; service value 100), so nothing is cut off silently',
      contactLimits['cf-name'] === 200 && contactLimits['cf-email'] === 200 && contactLimits['cf-company'] === 200 && contactLimits['cf-phone'] === 50 && contactLimits['cf-message'] === 5000 && contactLimits.longestService <= 100 &&
        hiringLimits['hf-name'] === 200 && hiringLimits['hf-email'] === 200 && hiringLimits['hf-company'] === 200 && hiringLimits['hf-requirements'] > 0 && hiringLimits['hf-requirements'] <= 4800,
      { contactLimits, hiringLimits },
    );

    mode = 'fail';
    captured = null;
    await page.fill('#hf-name', 'Hiring Manager');
    await page.fill('#hf-email', 'cto@example.co.uk');
    await page.fill('#hf-company', 'Example Ltd');
    await page.fill('#hf-country', 'United Arab Emirates');
    await page.selectOption('#hf-technology', 'DevOps');
    await page.selectOption('#hf-experience', 'Senior');
    await page.selectOption('#hf-headcount', '1');
    await page.selectOption('#hf-duration', '3–6 months');
    await page.fill('#hf-requirements', 'One DevOps engineer for a cloud migration, Gulf hours.');
    await page.waitForTimeout(2600);
    await page.click('#hire button[type=submit]');
    await page.waitForSelector('#hire [role=alert]', { timeout: 5000 }).catch(() => {});
    const hiringAlert = (await page.locator('#hire [role=alert]').first().textContent().catch(() => '')) || '';
    const hiringMailto = decodeURIComponent((await page.getAttribute('#hire [role=alert] a[href^="mailto:"]', 'href').catch(() => '')) || '');
    const hiringKept = await page.evaluate(() => Object.fromEntries(['hf-name', 'hf-email', 'hf-company', 'hf-technology', 'hf-headcount', 'hf-duration', 'hf-requirements'].map((id) => [id, document.getElementById(id)?.value])));
    test(
      'Forms (V3.2.3): Hiring form failure shows the error, keeps every answer and pre-fills the email fallback',
      /could not send/i.test(hiringAlert) && hiringKept['hf-technology'] === 'DevOps' && hiringKept['hf-headcount'] === '1' && hiringKept['hf-duration'] === '3–6 months' && /cloud migration/.test(hiringKept['hf-requirements'] || '') &&
        /subject=Staff augmentation enquiry/.test(hiringMailto) && ['Name: Hiring Manager', 'Email: cto@example.co.uk', 'Company: Example Ltd', 'Country: United Arab Emirates', 'Required technology: DevOps', 'Number of developers: 1', 'Engagement duration: 3–6 months', 'cloud migration'].every((t) => hiringMailto.includes(t)) &&
        captured?.service === 'staff-augmentation',
      { hiringKept, mailto: hiringMailto.slice(0, 160) },
    );

    // Timing signal: the page's clock is frozen, so the form sees a submission 0 ms after it rendered
    // (as a bot would produce), however long the browser itself takes. Deterministic on slow machines.
    // Playwright's clock applies to a whole browser context, so this uses its own context.
    const fastCtx = await newContext({ viewport: { width: 1440, height: 900 } });
    await blockSupabase(fastCtx);
    const fastPage = await fastCtx.newPage();
    let fastCaptured = null;
    await fastPage.route('**/rest/v1/contact_submissions**', (route) => {
      fastCaptured = route.request().postDataJSON();
      return route.fulfill({ status: 201, body: '' });
    });
    await fastPage.clock.setFixedTime(new Date());
    await fastPage.goto(BASE + '/services/staff-augmentation#hire', { waitUntil: 'networkidle' });
    const fillBot = async (pg) => {
      await pg.fill('#hf-name', 'Bot');
      await pg.fill('#hf-email', 'bot@example.com');
      await pg.fill('#hf-company', 'Bot Ltd');
      await pg.fill('#hf-country', 'Nowhere');
      await pg.selectOption('#hf-technology', 'DevOps');
      await pg.selectOption('#hf-experience', 'Senior');
      await pg.selectOption('#hf-headcount', '1');
      await pg.selectOption('#hf-duration', '3–6 months');
      await pg.fill('#hf-requirements', 'Automated message from a bot.');
    };
    await fillBot(fastPage);
    await fastPage.click('#hire button[type=submit]');
    await fastPage.waitForTimeout(800);
    const fastDropped = fastCaptured === null && (await fastPage.locator('#hire .field-error').count()) === 0 && (await fastPage.locator('text=We have your request').count()) === 0;
    await fastCtx.close();

    captured = null;
    await page.goto(BASE + '/services/staff-augmentation#hire', { waitUntil: 'networkidle' });
    await fillBot(page);
    await page.locator('#hf-website').fill('https://spam.example', { force: true });
    await page.waitForTimeout(2600);
    await page.click('#hire button[type=submit]');
    await page.waitForTimeout(800);
    test('Forms (V3.2.3): Hiring form drops submissions made within 2.5 s or with the honeypot filled', fastDropped && captured === null && (await page.locator('text=We have your request').count()) === 0, { fastDropped, captured });

    test('Forms (V3.2.3): public form pages only ever insert enquiries; they never read, update or delete them', reads === 0, reads);
    mode = 'ok';
  }

  await page.goto(BASE + '/case-studies', { waitUntil: 'networkidle' });
  const all = await page.locator('main article').count();
  await page.click('button:has-text("Financial Services")');
  await page.waitForTimeout(200);
  const fin = await page.locator('main article').count();
  test('Case studies: 20 listed, filter narrows and updates URL', all === 20 && fin === 5 && page.url().includes('industry=financial-services'), { all, fin });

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

  // Hero carousel (visual redesign, December 2026): four photographic
  // slides, one per pillar, in the owner's order, with the owner's headlines
  // and service-specific CTAs. Only slide 1's photo is in the prerendered
  // HTML and preloaded.
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.mouse.move(5, 5);
  await page.waitForTimeout(1200);
  const hero = await page.evaluate(() => {
    const s = document.querySelector('section[aria-labelledby="home-h1"]');
    const slides = [...(s?.querySelectorAll('[aria-roledescription="slide"]') || [])];
    return {
      carousels: s?.getAttribute('aria-roledescription'),
      labels: slides.map((x) => x.getAttribute('aria-label')),
      headlines: slides.map((x) => x.querySelector('h2')?.textContent?.trim()),
      ctas: slides.map((x) => x.querySelector('a.btn-brand')?.getAttribute('href')),
      ctaText: slides.map((x) => x.querySelector('a.btn-brand')?.textContent?.trim()),
      hiddenInactive: slides.slice(1).every((x) => x.getAttribute('aria-hidden') === 'true' && x.hasAttribute('inert')),
      imgs: slides.map((x) => x.querySelector('img')?.getAttribute('src') || null),
      dots: s?.querySelectorAll('[data-hero-dot]').length,
      controls: ['[data-hero-prev]', '[data-hero-next]', '[data-hero-toggle]'].every((q) => s?.querySelector(q)?.getAttribute('aria-label')),
    };
  });
  test(
    'Hero: four slides in pillar order with the owner headlines and service CTAs',
    hero.carousels === 'carousel' &&
      JSON.stringify(hero.headlines) === JSON.stringify(['Build Intelligent Solutions. Transform What’s Possible.', 'Scale Your Engineering Team. Accelerate Delivery.', 'Turn Your Ideas Into Powerful Software.', 'Prepare Better Data. Power Better AI.']) &&
      JSON.stringify(hero.ctaText) === JSON.stringify(['Explore AI Engineering', 'Hire Developers', 'Explore Software Engineering', 'Explore Data Services']) &&
      JSON.stringify(hero.ctas) === JSON.stringify(['/services/ai-engineering', '/hire-developers', '/services/software-engineering', '/services/data-services']),
    hero,
  );
  test('Hero: four different photos once loaded, inactive slides hidden from assistive tech, labelled controls and dots', new Set(hero.imgs.filter(Boolean)).size === 4 && hero.hiddenInactive && hero.dots === 4 && hero.controls, hero);
  const homeHtml = await (await fetch(BASE + '/')).text();
  const appHtml = await (await fetch(BASE + '/app.html')).text();
  test(
    'Hero: prerendered HTML has only slide 1’s photo, preloaded on the homepage only',
    homeHtml.includes('/images/hero-ai-') && !homeHtml.includes('/images/hero-staff-') && /rel="preload" as="image"[^>]*hero-ai-/.test(homeHtml) && !/as="image"/.test(appHtml),
  );
  // Autoplay advances on its own (about 6.5 s), then pauses while hovered.
  const active = () => page.getAttribute('[data-hero-carousel]', 'data-active');
  await page.waitForFunction(() => document.querySelector('[data-hero-carousel]')?.getAttribute('data-active') === '1', null, { timeout: 9000 }).catch(() => {});
  const auto1 = await active();
  await page.mouse.move(700, 400);
  await page.waitForTimeout(8000);
  const hovered = await active();
  test('Hero: autoplay advances, and pauses while the pointer is over the hero', auto1 === '1' && hovered === '1', { auto1, hovered });
  // Manual controls: next, previous, dots, keyboard; any manual step stops autoplay.
  const steps = {};
  const start = Number(await active());
  await page.click('[data-hero-next]');
  steps.next = Number(await active());
  steps.autoOff = await page.getAttribute('[data-hero-carousel]', 'data-autoplay');
  await page.click('[data-hero-prev]');
  await page.click('[data-hero-prev]');
  steps.prev = Number(await active());
  await page.click('[data-hero-dot="3"]');
  steps.dot = Number(await active());
  steps.current = await page.getAttribute('[data-hero-dot="3"]', 'aria-current');
  await page.focus('[data-hero-next]');
  await page.keyboard.press('ArrowRight');
  steps.key = Number(await active());
  await page.keyboard.press('ArrowLeft');
  steps.keyBack = Number(await active());
  test(
    'Hero: next, previous, dots and arrow keys work (with wrap-around) and stop autoplay',
    steps.next === (start + 1) % 4 && steps.autoOff === 'off' && steps.prev === (start + 3) % 4 && steps.dot === 3 && steps.current === 'true' && steps.key === 0 && steps.keyBack === 3,
    { start, ...steps },
  );
  await page.click('[data-hero-toggle]');
  const toggled = await page.getAttribute('[data-hero-carousel]', 'data-autoplay');
  const toggleLabel = await page.getAttribute('[data-hero-toggle]', 'aria-label');
  test('Hero: play/pause button resumes autoplay and updates its label', toggled === 'on' && /^Pause/.test(toggleLabel || ''), { toggled, toggleLabel });
  // Only the visible slide's links are focusable.
  const focusable = await page.evaluate(() => [...document.querySelectorAll('[aria-roledescription="slide"] a')].filter((a) => !a.closest('[inert]')).length);
  test('Hero: links of hidden slides are not focusable', focusable === 2, focusable);
  const h1 = await page.evaluate(() => {
    const all = [...document.querySelectorAll('h1')];
    const el = all[0];
    if (!el) return { count: 0 };
    const r = el.getBoundingClientRect();
    return { count: all.length, text: el.textContent, inHero: !!el.closest('[data-hero-carousel]'), srOnly: el.classList.contains('sr-only') && r.width <= 1 };
  });
  // The visible eyebrow repeated the logo directly above it, so the H1 is visually hidden; each slide's headline is the visible message.
  test('Home: one H1 in the hero naming PriFab and its services, visually hidden', h1.count === 1 && h1.inHero && h1.srOnly && /PriFab IT Solutions/.test(h1.text || '') && /AI engineering, staff augmentation, software engineering and data services/.test(h1.text || ''), h1);
  const homeSections = await page.$$eval('main section[aria-labelledby]', (ss) => ss.map((x) => x.getAttribute('aria-labelledby')));
  test(
    'Home: four-pillar section order (hero, at a glance, pillars, AI, staff, software, data, industries, work, products, why, technology, engagement, FAQ, contact)',
    JSON.stringify(homeSections.filter((x) => x !== 'insights-h')) === JSON.stringify(['home-h1', 'trust-h', 'services-h', 'feature-ai-h', 'feature-staff-h', 'feature-software-h', 'feature-data-h', 'industries-h', 'proof-h', 'work-h', 'products-h', 'why-h', 'tech-h', 'process-h', 'faq-h', 'contact-h']),
    homeSections,
  );
  const copy = await page.evaluate(() => {
    const t = document.querySelector('main')?.textContent || '';
    const dup = 'Annotation to your guidelines, starting with a pilot batch for your review';
    return {
      dataDup: t.split(dup).length - 1,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.getAttribute('content'),
      og: document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
      staffCtas: [...document.querySelectorAll('section[aria-labelledby="feature-staff-h"] a')].map((a) => a.textContent?.trim()),
      learnMore: /\bLearn more\b/i.test(t),
    };
  });
  test(
    'Home: Data Services sentence appears once, four-service title and description, Staff Augmentation hiring CTAs, no "Learn more"',
    copy.dataDup === 1 && copy.title === 'PriFab IT Solutions | AI Engineering, Staff Augmentation, Software Engineering & Data Services' && /custom software/.test(copy.desc || '') && copy.og === copy.title && copy.staffCtas.includes('Hire Developers') && copy.staffCtas.includes('Request Developer Profiles') && !copy.learnMore,
    copy,
  );
  const proof = await page.evaluate(() => {
    const s = document.querySelector('section[aria-labelledby="proof-h"]');
    const t = s?.textContent || '';
    return {
      metric: /40s → 5s/.test(t) && /about 40 seconds to about 5 seconds/.test(t) && /Front-End Lead/.test(t),
      attribution: /Individual engineer contribution/.test(t),
      context: /individual specialists working within client teams to projects delivered through technology partners/.test(t),
      noBreakdown: !/How each project reached us/.test(t) && !/Individual PriFab engineer in a client team/.test(t),
      quotes: document.querySelectorAll('blockquote').length,
    };
  });
  test('Home: evidence section shows the documented 40s → 5s outcome with its attribution and engagement context, no acquisition breakdown, no testimonials', proof.metric && proof.attribution && proof.context && proof.noBreakdown && proof.quotes === 0, proof);
  const pillarOrder = await page.$$eval('section[aria-labelledby="services-h"] h3', (hs) => hs.map((h) => h.textContent?.trim()));
  test('Home: the four service pillars in the agreed order', JSON.stringify(pillarOrder) === JSON.stringify(['AI Engineering', 'Staff Augmentation', 'Software Engineering', 'Data Services']), pillarOrder);
  const homeWork = await page.$$eval('section[aria-labelledby="work-h"] article', (as) => as.map((a) => ({ href: a.querySelector('a')?.getAttribute('href'), attribution: /Client identity withheld|technology partner/.test(a.textContent || '') })));
  test('Home: four case studies, each with an attribution note', homeWork.length === 4 && homeWork.every((w) => w.attribution) && homeWork.some((w) => w.href === '/case-studies/ai-shopping-platform'), homeWork);
  const faq = await page.evaluate(() => {
    const items = [...document.querySelectorAll('section[aria-labelledby="faq-h"] details')];
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((x) => { try { return JSON.parse(x.textContent || ''); } catch { return null; } }).flat();
    const faqLd = ld.find((x) => x && x['@type'] === 'FAQPage');
    return { items: items.length, ld: faqLd ? faqLd.mainEntity.length : 0 };
  });
  test('Home: FAQ items match the FAQPage structured data', faq.items >= 4 && faq.items === faq.ld, faq);
  const strayShopping = await page.evaluate(() => /trainers|Watching the price|You might also like/i.test(document.body.textContent || ''));
  test('Home: no sample shopper sentences from case study illustrations', !strayShopping, strayShopping);
  // Every hero CTA resolves to a real page.
  const ctas = await page.$$eval('section[aria-labelledby="home-h1"] a[href]', (as) => as.map((a) => a.getAttribute('href')));
  const ctaResults = [];
  for (const href of ctas) {
    await page.goto(BASE + href, { waitUntil: 'networkidle' });
    ctaResults.push({ href, ok: !(await page.evaluate(() => document.title.startsWith('Page not found'))) });
  }
  test(`Hero: all ${ctas.length} hero links resolve`, ctas.length === 8 && ctaResults.every((r) => r.ok), ctaResults.filter((r) => !r.ok));
  // How we deliver moved to /about#approach: seven stages, reachable from the footer and menu.
  await page.goto(BASE + '/about#approach', { waitUntil: 'networkidle' });
  const stages = await page.$$eval('section#approach ol > li', (ls) => ls.filter((l) => /^Stage \d/.test(l.textContent?.trim() || '')).length);
  test('About: seven delivery stages at #approach', stages === 7, stages);
  await ctx.close();
}
{
  // Reduced motion: no autoplay, no movement; the controls still work.
  const ctx = await newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.mouse.move(5, 5);
  await page.waitForTimeout(8000);
  const still = await page.getAttribute('[data-hero-carousel]', 'data-active');
  const auto = await page.getAttribute('[data-hero-carousel]', 'data-autoplay');
  await page.click('[data-hero-next]');
  const moved = await page.getAttribute('[data-hero-carousel]', 'data-active');
  const revealHidden = await page.locator('.reveal-pending').count();
  test('Hero: reduced motion, no autoplay, manual controls still work, no scroll-reveal hiding', still === '0' && auto === 'off' && moved === '1' && revealHidden === 0, { still, auto, moved, revealHidden });
  await ctx.close();
}
{
  // Touch: a horizontal swipe changes slide; a vertical one does not.
  const ctx = await newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const swipe = async (dx, dy) => {
    await page.evaluate(([dx, dy]) => {
      const el = document.querySelector('[data-hero-carousel]');
      const t = (x, y) => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
      el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [t(300, 400)], changedTouches: [t(300, 400)] }));
      el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [t(300 + dx, 400 + dy)] }));
    }, [dx, dy]);
    await page.waitForTimeout(150);
    return page.getAttribute('[data-hero-carousel]', 'data-active');
  };
  const left = await swipe(-120, 10);
  const vertical = await swipe(10, -150);
  const right = await swipe(140, 5);
  const heroBox = await page.locator('[data-hero-carousel]').boundingBox();
  const ctaBox = await page.locator('[data-slide="0"] a.btn-brand').boundingBox();
  test('Hero (mobile): swipe left and right change slide, vertical scroll does not; hero is not over-tall and the CTA is on screen', left === '1' && vertical === '1' && right === '0' && heroBox.height <= 640 && ctaBox && ctaBox.y + ctaBox.height < 844, { left, vertical, right, h: heroBox.height, cta: ctaBox });
  await ctx.close();
}
{
  // Homepage carousels and tabs beyond the hero (user-controlled only).
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const prevDisabled = await page.isDisabled('[data-case-prev]');
  const left0 = await page.$eval('[data-case-carousel] ul', (u) => u.scrollLeft);
  await page.click('[data-case-next]');
  await page.waitForTimeout(900);
  const left1 = await page.$eval('[data-case-carousel] ul', (u) => u.scrollLeft);
  const prevEnabled = !(await page.isDisabled('[data-case-prev]'));
  test('Home: case study carousel starts at the first card and the next button scrolls it', prevDisabled && left0 === 0 && left1 > 100 && prevEnabled, { prevDisabled, left0, left1, prevEnabled });
  await page.focus('[role="tab"][aria-selected="true"]');
  await page.keyboard.press('ArrowRight');
  const tabs = await page.evaluate(() => ({
    selected: document.querySelector('[role="tab"][aria-selected="true"]')?.textContent,
    focused: document.activeElement?.getAttribute('role'),
    visiblePanels: [...document.querySelectorAll('[role="tabpanel"]')].filter((p) => p.getBoundingClientRect().height > 0).length,
  }));
  test('Home: product tabs switch with arrow keys, one panel visible', tabs.selected === 'Merchandising Solution' && tabs.focused === 'tab' && tabs.visiblePanels === 1, tabs);
  const imgs = await page.evaluate(() => [...document.querySelectorAll('main img')].map((i) => ({ src: i.getAttribute('src'), alt: i.hasAttribute('alt'), sized: !!i.getAttribute('width') && !!i.getAttribute('height'), lazy: i.getAttribute('loading') })));
  const eager = imgs.filter((i) => i.lazy === 'eager').map((i) => i.src);
  test('Home: every image has alt, width and height; only the first hero photo loads eagerly', imgs.every((i) => i.alt && i.sized) && eager.length === 1 && /hero-ai/.test(eager[0]), { n: imgs.length, eager, bad: imgs.filter((i) => !i.alt || !i.sized) });
  test('Home: no testimonial section while no client-approved testimonials exist', (await page.locator('#testimonials-h').count()) === 0);
  const cls = await page.evaluate(
    () =>
      new Promise((res) => {
        let v = 0;
        new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) v += e.value; })).observe({ type: 'layout-shift', buffered: true });
        setTimeout(() => res(v), 500);
      }),
  );
  test('Home: cumulative layout shift below 0.1', cls < 0.1, cls);
  await ctx.close();
}
{
  // Products, solutions and product-specific CTAs.
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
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
        // Real screenshots (VanSales, register D10): every image has alt text, set dimensions and a demo-data caption.
        realScreens: [...(a?.querySelectorAll('figure img') || [])].map((img) => ({ alt: (img.getAttribute('alt') || '').length > 20, sized: !!img.getAttribute('width') && !!img.getAttribute('height') })),
        demoData: /Demo data/i.test(a?.querySelector('figcaption')?.textContent || ''),
        workflowSteps: a?.querySelectorAll(`#${id}-workflow ol > li`).length || 0,
        demo: [...(a?.querySelectorAll('a[href^="/contact?service=product-"]') || [])].some((l) => /demo/i.test(l.textContent || '')),
      };
    }),
  );
  const realOk = (x) => x.realScreens.length > 0 && x.realScreens.every((r) => r.alt && r.sized) && x.demoData;
  test('Products: lead showcases have a real screenshot or a labelled illustrative preview, workflow and demo CTA', showcase.every((x) => (realOk(x) || (x.illustrative && x.previewHidden)) && x.workflowSteps >= 4 && x.demo), showcase);
  test('Products: VanSales shows real screenshots (6, demo data, alt text, dimensions)', realOk(showcase[0]) && showcase[0].realScreens.length === 6, showcase[0]);
  const vsImgs = await page.$$eval('#vansales figure img', (imgs) => imgs.map((i) => i.currentSrc || i.src));
  const vsStatus = await Promise.all(vsImgs.map((u) => page.request.get(u).then((r) => r.status())));
  test('Products: VanSales screenshot files load', vsStatus.length === 6 && vsStatus.every((st) => st === 200), vsStatus);
  const ap = await page.evaluate(() => {
    const a = document.getElementById('asset-platform');
    const imgs = [...(a?.querySelectorAll('figure img') || [])];
    return { present: !!a, count: imgs.length, ok: imgs.every((i) => (i.getAttribute('alt') || '').length > 20 && i.getAttribute('width') && i.getAttribute('height')), demoData: /Demo data/i.test(a?.querySelector('figcaption')?.textContent || ''), steps: a?.querySelectorAll('#asset-platform-workflow ol > li').length || 0, srcs: imgs.map((i) => i.currentSrc || i.src) };
  });
  const apStatus = await Promise.all(ap.srcs.map((u) => page.request.get(u).then((r) => r.status())));
  test('Products: Asset Management Platform showcase with 4 real screenshots that load (register D11)', ap.present && ap.count === 4 && ap.ok && ap.demoData && ap.steps === 5 && apStatus.every((st) => st === 200), { ...ap, apStatus });
  const apText = (await page.locator('#asset-platform').textContent()) || '';
  test('Products: Asset Management Platform claims no AI, notifications or ERP (register D11)', !/\bAI\b|artificial intelligence|machine learning|notification|ERP|SAP/i.test(apText));
  const vsText = (await page.locator('#vansales').textContent()) || '';
  test('Products: VanSales claims no messaging bot or payment processing (register D10)', !/messaging bot|payment processing/i.test(vsText));
  test('Products: VanSales demo CTA wording', (await page.locator('#vansales a:has-text("Request a VanSales demo")').count()) >= 1);
  const cardLinks = await page.$$eval('section[aria-labelledby="product-overview-h"] article', (as) => as.map((a) => [a.querySelector('h3')?.textContent, [...a.querySelectorAll('a')].map((l) => l.getAttribute('href'))]));
  test(
    'Products: reusable product cards for the lead products and PriFab ATS with correct links',
    cardLinks.length === 4 &&
      cardLinks.some(([n, l]) => n === 'PriFab ATS' && l.includes('/products/prifab-ats') && l.includes('/products/prifab-ats#demo')) &&
      cardLinks.some(([n, l]) => n === 'VanSales' && l.includes('/products#vansales') && l.includes('/contact?service=product-vansales')),
    cardLinks,
  );
  await page.click('section[aria-labelledby="product-overview-h"] a[href="/products/prifab-ats"]');
  await page.waitForURL('**/products/prifab-ats');
  await page.waitForSelector('h1');
  const ats = await page.evaluate(() => {
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((x) => { try { return JSON.parse(x.textContent || ''); } catch { return null; } });
    const app = ld.find((x) => x && x['@type'] === 'SoftwareApplication');
    return {
      h1: document.querySelector('h1')?.textContent,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.getAttribute('content'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      og: document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
      app: app ? { name: app.name, category: app.applicationCategory, url: app.url, offers: 'offers' in app, screenshots: (app.screenshot || []).length } : null,
      faq: ld.some((x) => x && x['@type'] === 'FAQPage'),
      sections: ['problems', 'features', 'workflow', 'portals', 'ai', 'screens', 'mobile', 'benefits', 'faqs', 'demo'].filter((id) => document.getElementById(id)),
      heroImg: (() => { const i = document.querySelector('main section img'); return i ? { ok: i.complete && i.naturalWidth > 0, alt: i.alt.length } : null; })(),
    };
  });
  test('ATS page: h1, exact SEO title and description, canonical and OG image', ats.h1 === 'PriFab ATS' && ats.title === 'PriFab ATS – Applicant Tracking & IT Staffing Software' && ats.desc === 'Manage IT recruitment, staffing vendors, candidate submissions, interviews and AI-assisted screening with PriFab ATS. Request a personalised demo.' && ats.canonical === 'https://prifabit.com/products/prifab-ats' && /og-prifab-ats\.jpg$/.test(ats.og || ''), ats);
  test('ATS page: SoftwareApplication and FAQPage JSON-LD (no invented offer)', ats.app?.name === 'PriFab ATS' && ats.app.category === 'BusinessApplication' && ats.app.url === 'https://prifabit.com/products/prifab-ats' && !ats.app.offers && ats.app.screenshots === 8 && ats.faq, ats.app);
  test('ATS page: all ten content sections after the hero are present', ats.sections.length === 10, ats.sections);
  test('ATS page: hero screenshot loads with alt text', ats.heroImg?.ok && ats.heroImg.alt > 20, ats.heroImg);
  const counts = await page.evaluate(() => ({ features: document.querySelectorAll('#features article').length, steps: document.querySelectorAll('#workflow ol > li').length, portals: [...document.querySelectorAll('#portals h3')].map((h) => h.textContent), ai: document.querySelectorAll('#ai li').length, faqs: document.querySelectorAll('#faqs details').length }));
  test('ATS page: 6 feature groups, 5 workflow steps, 5 portals, 4 AI capabilities, FAQs', counts.features === 6 && counts.steps === 5 && counts.portals.join('|') === 'Admin portal|Manager portal|Sales portal|HR portal|Vendor portal' && counts.ai === 4 && counts.faqs >= 6, counts);
  // Every screenshot tab loads its image; arrow keys move between tabs.
  const tabCount = await page.locator('#screens [role=tab]').count();
  const shots = [];
  for (let i = 0; i < tabCount; i++) {
    await page.locator('#screens [role=tab]').nth(i).click();
    await page.waitForFunction(() => { const im = document.querySelector('#ats-screen-panel img'); return im && im.complete && im.naturalWidth > 0; }, null, { timeout: 5000 }).catch(() => {});
    shots.push(await page.evaluate(() => { const im = document.querySelector('#ats-screen-panel img'); return { src: im?.currentSrc.split('/').pop(), ok: Boolean(im && im.complete && im.naturalWidth > 0), sel: document.querySelector('#screens [role=tab][aria-selected=true]')?.textContent }; }));
  }
  test('ATS page: all 8 screenshots load from the gallery tabs', tabCount === 8 && shots.every((x) => x.ok), shots);
  await page.locator('#screens [role=tab]').first().focus();
  await page.keyboard.press('ArrowRight');
  test('ATS page: arrow keys move between screenshot tabs', (await page.evaluate(() => document.activeElement?.getAttribute('aria-selected') === 'true' && document.activeElement?.textContent)) === 'Requirements');
  const screenText = (await page.locator('main').textContent()) || '';
  const banned = ['multi-tenant SaaS', 'offline mode', 'WhatsApp Business API integration', 'Google Calendar sync', 'single sign-on', 'two-factor', 'OpenAI', 'Gemini', 'DeepSeek', 'testimonial'].filter((w) => screenText.toLowerCase().includes(w.toLowerCase()));
  test('ATS page: no unsupported claims or AI provider names in visible copy', banned.length === 0, banned);
  test('ATS page: demo section shows info@prifabit.com and +91 78800 97779', (await page.locator('#demo a[href="mailto:info@prifabit.com"]').count()) === 1 && (await page.locator('#demo a[href="tel:+917880097779"]').count()) === 1);
  await page.goto(BASE + '/solutions', { waitUntil: 'networkidle' });
  const solutionIds = await page.$$eval('main section[id]', (ss) => ss.map((x) => x.id));
  const EXPECTED_SOLUTIONS = ['business-automation', 'enterprise-workflow', 'digital-platforms', 'sales-distribution', 'hr-operations', 'data-ai', 'education'];
  test('Solutions: 7 solution areas with anchors', EXPECTED_SOLUTIONS.every((id) => solutionIds.includes(id)) && solutionIds.filter((id) => EXPECTED_SOLUTIONS.includes(id)).length === 7, solutionIds);
  const overviewLinks = await page.$$eval('section[aria-labelledby="areas-h"] a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')));
  test('Solutions: overview links to all 7 areas', overviewLinks.length === 7 && EXPECTED_SOLUTIONS.every((id) => overviewLinks.includes(`#${id}`)), overviewLinks);
  const salesLinks = await page.$$eval('#sales-distribution a[href]', (as) => as.map((a) => a.getAttribute('href')));
  test('Solutions: sales and distribution links to VanSales and Merchandising', ['/products#vansales', '/products#merchandising', '/contact?service=product-vansales', '/contact?service=product-merchandising'].every((h) => salesLinks.includes(h)), salesLinks);
  // Services: the four pillars in order, each linking to its page; staff augmentation lists its specialist pages.
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
  const pillarSections = await page.$$eval('main section[id]', (ss) => ss.map((x) => x.id));
  const staffLinks = await page.$$eval('section#staff-augmentation a[href]', (as) => as.map((a) => a.getAttribute('href')));
  test(
    'Services: four pillars in the agreed order; Staff Augmentation links to Hire developers, dedicated teams and workstream delivery',
    JSON.stringify(pillarSections) === JSON.stringify(['ai-engineering', 'staff-augmentation', 'software-engineering', 'data-services']) && ['/services/staff-augmentation', '/hire-developers', '/services/dedicated-development-teams', '/services/it-outsourcing'].every((h) => staffLinks.includes(h)),
    { pillarSections, staffLinks },
  );
  await ctx.close();
}
{
  // Blog: only Supabase posts with published = true; seeded fictional authors filtered.
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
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
    const ctx = await newContext({ viewport: { width: 1280, height: 900 } });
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
    // A Hire a Developer enquiry, as stored by the form, in the Enquiries tab (read mocked; nothing written).
    const { ctx, page } = await adminContext({ stored: session(), rpc: true });
    const row = { id: 'qa-1', name: 'QA Person', email: 'qa@example.com', company: 'QA Company', phone: '+44 20 0000 0000', service: 'hire-developers', status: 'new', created_at: '2026-12-03T10:00:00Z', message: 'Engagement option: Individual developers\nRole: Full stack developer\nSkills: React, Node.js, TypeScript\nNumber of developers: 2–3\nExperience: Senior\nDuration: 6–12 months\nExpected start date: 2027-02-01\nBudget: To be discussed' };
    let method = '';
    await ctx.route('**/rest/v1/contact_submissions**', (route) => {
      method = route.request().method();
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([row]) });
    });
    await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    await settle(page);
    const item = (await page.locator('li:has-text("QA Person")').first().innerText().catch(() => '')) || '';
    test('Admin: Enquiries tab shows a Hire a Developer enquiry with phone, service and every answer', method === 'GET' && (await page.locator('button:has-text("Enquiries (1)")').count()) === 1 && ['QA Company', 'qa@example.com', '+44 20 0000 0000', 'hire-developers', 'Engagement option: Individual developers', 'Budget: To be discussed', 'Expected start date: 2027-02-01'].every((t) => item.includes(t)), item.slice(0, 300));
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
  const ctx = await newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  const visible = await page.locator('#mobile-menu').isVisible();
  await page.screenshot({ path: `${OUT}/screenshots/mobile-menu-open.png` });
  await page.click('#mobile-menu >> text=Industries');
  await page.waitForTimeout(300);
  test('Mobile: menu opens, navigates and closes', visible && page.url().endsWith('/industries') && (await page.locator('#mobile-menu').count()) === 0);
  await ctx.close();
}
// 6. V3.2: navigation, brand slot, standard CTAs and the prerendered home page
{
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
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
  const MENUS = ['services', 'products', 'company'];
  const navHrefs = new Set();
  const opened = [];
  for (const key of MENUS) {
    await page.click(`header button[aria-controls=${key}-menu]`);
    opened.push(await page.locator(`#${key}-menu`).isVisible());
    for (const h of await page.$$eval(`#${key}-menu a[href]`, (as) => as.map((a) => a.getAttribute('href')))) navHrefs.add(h);
    await page.keyboard.press('Escape');
  }
  test('Header: Services, Products and About Us menus open', opened.every(Boolean), opened);
  // Top-level items (four-pillar brief): Services, Products, Industries, Case Studies, About Us, Insights, Contact.
  const topLevel = await page.$$eval('header nav[aria-label="Main"] > ul > li', (ls) => ls.map((l) => l.querySelector('a, button')?.textContent?.trim()));
  test('Header: top-level navigation items', JSON.stringify(topLevel) === JSON.stringify(['Services', 'Products', 'Industries', 'Case Studies', 'About Us', 'Insights', 'Contact']), topLevel);
  await page.click('header button[aria-controls=services-menu]');
  const pillarHeads = await page.$$eval('#services-menu a.font-semibold', (as) => as.map((a) => a.textContent?.trim()));
  await page.keyboard.press('Escape');
  test('Header: Services menu shows the four pillars in the agreed order', JSON.stringify(pillarHeads) === JSON.stringify(['AI Engineering', 'Staff Augmentation', 'Software Engineering', 'Data Services']), pillarHeads);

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
  const ctaHref = await page.getAttribute('header a:has-text("Discuss your project")', 'href');
  const hireHref = await page.getAttribute('header a:has-text("Hire developers")', 'href');
  test('Header: brand slot present and links home', ['asset', 'wordmark'].includes(logo || '') && (await page.locator('header a[aria-label="PriFab IT Solutions home"] [data-brand-logo]').count()) === 1, logo);
  test('Header: Discuss your project goes to the consultation enquiry; Hire developers to its page', ctaHref === '/contact?service=consultation' && hireHref === '/hire-developers', { ctaHref, hireHref });
  await page.click('header a:has-text("Discuss your project")');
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
  test(`Header: all ${navHrefs.size} menu links resolve (pages and anchors)`, navHrefs.size >= 24 && navResults.every((r) => r.ok), navResults.filter((r) => !r.ok));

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
  const footerCta = await page.getAttribute('footer a:has-text("Discuss your project")', 'href');
  test('CTAs: Discuss a software project and footer consultation links', projHref === '/services/software-engineering#enquiry' && footerCta === '/contact?service=consultation', { projHref, footerCta });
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
  test('Prerender: "/" HTML has the H1, one title and one description', /<h1[\s>]/.test(home) && /staff augmentation, software engineering and data services/.test(home) && /Build Intelligent Solutions/.test(home) && titleTags === 1 && descTags === 1 && rootHome.length > 1000, { titleTags, descTags });
  const shellRoutes = ['/services', '/products', '/contact'];
  const shells = await Promise.all(shellRoutes.map(get));
  test('Prerender: other routes are served the empty SPA shell', shells.every((h) => /<div id="root"><\/div>/.test(h) && !/<h1[\s>]/.test(h)), shellRoutes);
}
{
  // Mobile: accordion sections expand and their links navigate.
  const ctx = await newContext({ viewport: { width: 390, height: 844 } });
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
  const ctx = await newContext({ viewport: { width: 1440, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  let captured = null;
  let mode = 'fail';
  await page.route('**/rest/v1/contact_submissions**', async (route) => {
    captured = route.request().postDataJSON();
    if (mode === 'ok') await route.fulfill({ status: 201, body: '' });
    else await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'simulated failure' }) });
  });

  // Navigation (four-pillar brief): "Discuss your project" is the primary header CTA and
  // "Hire developers" the secondary one; the page also sits under Staff Augmentation in the Services menu.
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const headerCtas = await page.$$eval('header a.btn-primary', (as) => as.map((a) => [a.textContent?.trim(), a.getAttribute('href')]));
  const headerHire = await page.$$eval('header a.btn-secondary[href="/hire-developers"]', (as) => as.map((a) => a.textContent?.trim()));
  test('Hire: Discuss your project is the primary header CTA and Hire developers the secondary one', headerCtas.length === 1 && headerCtas[0][0] === 'Discuss your project' && headerCtas[0][1] === '/contact?service=consultation' && JSON.stringify(headerHire) === JSON.stringify(['Hire developers']), { headerCtas, headerHire });
  await page.click('header button[aria-controls=services-menu]');
  const inStaffGroup = await page.evaluate(() => {
    const link = document.querySelector('#services-menu a[href="/hire-developers"]');
    const group = link?.closest('ul')?.parentElement;
    return Boolean(link) && /Staff Augmentation/.test(group?.querySelector('a.font-semibold')?.textContent || '') && /Hire developers/.test(link?.textContent || '');
  });
  test('Hire: in the Services mega-menu under Staff Augmentation', inStaffGroup, { inStaffGroup });
  await page.click('#services-menu a[href="/hire-developers"]');
  await page.waitForURL('**/hire-developers');
  await page.waitForSelector('#options article', { timeout: 5000 }).catch(() => {});
  test('Hire: mega-menu link opens the page', (await page.locator('h1').count()) === 1 && /Hire developers/.test((await page.locator('h1').textContent()) || ''));

  // Page content.
  const options = await page.$$eval('#options article h3', (hs) => hs.map((h) => h.textContent?.trim()));
  test('Hire: three engagement options', JSON.stringify(options) === JSON.stringify(['Hire Individual Developers', 'Dedicated Development Teams', 'Project-Based Engagement']), options);
  const techText = (await page.locator('#technologies').textContent()) || '';
  const TECH = ['React', 'Angular', 'Next.js', 'NestJS', 'Node.js', 'Python', '.NET', 'Salesforce', 'AI/ML', 'ServiceNow', 'Oracle', 'SAP', 'Data Engineering', 'DevOps', 'Laravel', 'PHP', 'Magento', 'Shopify', 'React Native', 'Flutter', 'Android', 'iOS'];
  test('Hire: all 22 named technologies shown', TECH.every((t) => techText.includes(t)), TECH.filter((t) => !techText.includes(t)));
  const sections = await page.evaluate(() => ['process', 'enquiry', 'options', 'technologies'].every((id) => document.getElementById(id)) && /Developer selection/.test(document.body.textContent || '') && /Onboarding/.test(document.body.textContent || '') && /Communication/.test(document.body.textContent || '') && /Delivery approach/.test(document.body.textContent || ''));
  test('Hire: process, selection, onboarding, communication and delivery sections present', sections);
  const banned = (await page.locator('main').textContent())?.match(/guarantee|certified|within (24|48) hours|risk-free|replacement/gi) || [];
  test('Hire: no guarantee, certification or replacement claims', banned.length === 0, banned);
  const mainText = (await page.locator('main').textContent()) || '';
  test('Hire (V3.2.2): no promise of developer availability; availability confirmed after the discovery call', !/Mid-level and senior developers working with|core technologies in PriFab|suitable profiles|developers available|immediately available|ready to start/i.test(mainText) && /Availability depends on the role/.test(mainText) && /confirm whether we can provide developers/.test(mainText), mainText.match(/availab[^.]*\./gi));

  // SEO.
  const seo = await page.evaluate(() => ({
    title: document.title,
    canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
    description: document.querySelector('meta[name=description]')?.getAttribute('content') || '',
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || ''),
  }));
  let service = null;
  try { service = seo.ld.map((t) => JSON.parse(t)).find((j) => j['@type'] === 'Service'); } catch { service = null; }
  test('Hire: SEO title, description, canonical and Service structured data', /Hire React, Node\.js, Python and React Native Developers/.test(seo.title) && seo.canonical === 'https://prifabit.com/hire-developers' && seo.description.length >= 70 && seo.description.length <= 165 && service?.name === 'Hire a Developer' && service?.hasOfferCatalog?.itemListElement?.length === 3 && seo.ld.some((t) => /BreadcrumbList/.test(t)), { title: seo.title, canonical: seo.canonical, len: seo.description.length });

  // The Staff Augmentation page (partner overview) and this page (hiring intent) target different searches.
  await page.goto(BASE + '/staff-augmentation', { waitUntil: 'networkidle' });
  const staffSeo = await page.evaluate(() => ({ url: location.pathname, title: document.title, description: document.querySelector('meta[name=description]')?.getAttribute('content') || '', canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') }));
  test(
    'Hire: Staff Augmentation (moved to /services/staff-augmentation) and Hire developers keep separate canonicals, titles and descriptions',
    staffSeo.url === '/services/staff-augmentation' && staffSeo.canonical === 'https://prifabit.com/services/staff-augmentation' && staffSeo.title !== seo.title && staffSeo.description !== seo.description && /staff augmentation/i.test(staffSeo.description) && /Hire React developers/i.test(seo.description),
    { staff: staffSeo, hire: { title: seo.title, description: seo.description } },
  );
  await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
  await page.waitForSelector('#options article', { timeout: 5000 }).catch(() => {});

  // Engagement option CTA preselects the form.
  await page.click('#team a:has-text("Request a dedicated team")');
  await page.waitForTimeout(400);
  test('Hire: engagement option CTA preselects the form', page.url().includes('engagement=team') && (await page.inputValue('#hd-engagement')) === 'Dedicated development team');
  const preselects = [];
  for (const [id, cta, value] of [['individual', 'Request individual developers', 'Individual developers'], ['team', 'Request a dedicated team', 'Dedicated development team'], ['project', 'Discuss a project', 'Project-based engagement']]) {
    await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
    await page.click(`#${id} a:has-text("${cta}")`);
    await page.waitForTimeout(400);
    const fromCta = await page.inputValue('#hd-engagement');
    await page.goto(`${BASE}/hire-developers?engagement=${id}#enquiry`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#hd-engagement', { timeout: 5000 }).catch(() => {});
    preselects.push({ id, fromCta, fromUrl: await page.inputValue('#hd-engagement'), expected: value });
  }
  await page.goto(`${BASE}/hire-developers?engagement=bogus#enquiry`, { waitUntil: 'networkidle' });
  await page.waitForSelector('#hd-engagement', { timeout: 5000 }).catch(() => {});
  const bogus = await page.inputValue('#hd-engagement');
  test('Hire: all three engagement options preselect the form, from their buttons and from the URL; unknown values are ignored', preselects.every((p) => p.fromCta === p.expected && p.fromUrl === p.expected) && bogus === '', { preselects, bogus });

  // Form validation.
  await page.goto(BASE + '/hire-developers', { waitUntil: 'networkidle' });
  const form = page.locator('form[aria-label="Hire a developer enquiry"]');
  await form.locator('button[type=submit]').click();
  const errIds = await page.$$eval('form[aria-label="Hire a developer enquiry"] .field-error', (es) => es.map((e) => e.id));
  const roleDesc = await page.getAttribute('#hd-role', 'aria-describedby');
  test('Hire form: empty submit shows inline errors for every required field', ['hd-engagement-err', 'hd-role-err', 'hd-skills-err', 'hd-headcount-err', 'hd-experience-err', 'hd-duration-err', 'hd-name-err', 'hd-email-err', 'hd-company-err', 'hd-country-err'].every((id) => errIds.includes(id)) && roleDesc === 'hd-role-err', errIds);
  const fields = ['engagement', 'role', 'skills', 'headcount', 'experience', 'duration', 'startDate', 'budget', 'name', 'email', 'company', 'country', 'phone'];
  const present = await page.evaluate((names) => names.filter((n) => document.querySelector(`form[aria-label="Hire a developer enquiry"] [name="${n}"]`)), fields);
  test('Hire form: role, skills, number, experience, duration, start date, budget and contact fields present', present.length === fields.length, fields.filter((f) => !present.includes(f)));

  // Fill and submit: backend failure, then success with the structured payload.
  await page.selectOption('#hd-engagement', 'Individual developers');
  await page.selectOption('#hd-role', 'Full stack developer');
  await form.locator('label:has-text("React") >> nth=0').click();
  await form.locator('label:has-text("Node.js")').click();
  const vue = form.locator('input[type=checkbox][value="Flutter"]');
  await form.locator('label:has-text("Flutter")').click();
  const vueOn = await vue.isChecked();
  await form.locator('label:has-text("Flutter")').click();
  test('Hire form: technology checkboxes toggle on and off', vueOn && !(await vue.isChecked()) && (await form.locator('input[type=checkbox]:checked').count()) === 2);
  await page.fill('#hd-otherSkills', 'TypeScript');
  await page.selectOption('#hd-headcount', '2–3');
  await page.selectOption('#hd-experience', 'Senior');
  await page.selectOption('#hd-duration', '6–12 months');
  await page.fill('#hd-startDate', '2027-02-01');
  await page.fill('#hd-budget', 'To be discussed');
  await page.fill('#hd-name', 'QA Person');
  await page.fill('#hd-email', 'qa@example.com');
  await page.fill('#hd-company', 'QA Company');
  await page.fill('#hd-country', 'United States');
  await page.fill('#hd-phone', '+44 20 0000 0000');
  await page.waitForTimeout(2600);
  await form.locator('button[type=submit]').click();
  await page.waitForSelector('[role=alert]', { timeout: 5000 }).catch(() => {});
  const alertText = (await page.locator('[role=alert]').first().textContent().catch(() => '')) || '';
  test('Hire form: backend failure shows error with email fallback', /could not send/i.test(alertText) && (await page.locator('[role=alert] a[href^="mailto:"]').count()) > 0, alertText.slice(0, 100));
  const mailto = decodeURIComponent((await page.getAttribute('[role=alert] a[href^="mailto:"]', 'href').catch(() => '')) || '');
  test(
    'Hire form: email fallback is pre-filled with every answer',
    /subject=Hire a developer: Full stack developer/.test(mailto) && ['Name: QA Person', 'Email: qa@example.com', 'Company: QA Company', 'Phone: +44 20 0000 0000', 'Country: United States', 'Engagement option: Individual developers', 'Role: Full stack developer', 'Skills: React, Node.js, TypeScript', 'Number of developers: 2–3', 'Experience: Senior', 'Duration: 6–12 months', 'Expected start date: 2027-02-01', 'Budget: To be discussed'].every((t) => mailto.includes(t)),
    mailto.slice(0, 200),
  );
  const keptAfterFailure = await page.evaluate(() => ({ role: document.querySelector('#hd-role')?.value, other: document.querySelector('#hd-otherSkills')?.value, phone: document.querySelector('#hd-phone')?.value }));
  test('Hire form: answers are kept after a failed submission', keptAfterFailure.role === 'Full stack developer' && keptAfterFailure.other === 'TypeScript' && keptAfterFailure.phone === '+44 20 0000 0000', keptAfterFailure);
  mode = 'ok';
  await form.locator('button[type=submit]').click();
  await page.waitForSelector('text=We have your hiring request', { timeout: 5000 }).catch(() => {});
  const msg = captured?.message || '';
  test(
    'Hire form: success, stored through the existing enquiry table with structured details',
    (await page.locator('text=We have your hiring request').count()) > 0 &&
      captured?.service === 'hire-developers' && captured?.status === 'new' && captured?.phone === '+44 20 0000 0000' && captured?.company === 'QA Company' &&
      /Country: United States/.test(msg) && /Engagement option: Individual developers/.test(msg) && /Role: Full stack developer/.test(msg) && /Skills: React, Node\.js, TypeScript/.test(msg) &&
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
  await page.fill('#hd-country', 'Nowhere');
  await page.locator('form[aria-label="Hire a developer enquiry"] button[type=submit]').click();
  await page.waitForTimeout(800);
  test('Hire form: submission within 2.5s of load is dropped (bot signal)', captured === null);

  // Links from Services, the homepage and the Staff Augmentation page.
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
  const servicesLink = await page.locator('#staff-augmentation a[href="/hire-developers"]').count();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const homeLinks = await page.locator('main a[href="/hire-developers"]').count();
  await page.goto(BASE + '/services/staff-augmentation', { waitUntil: 'networkidle' });
  const staffLink = await page.locator('main a[href="/hire-developers"]').count();
  const footerLink = await page.locator('footer a[href="/hire-developers"]').count();
  test('Hire: linked from Services (Staff Augmentation), homepage, Staff Augmentation page and footer', servicesLink >= 1 && homeLinks >= 2 && staffLink >= 1 && footerLink === 1, { servicesLink, homeLinks, staffLink, footerLink });
  await ctx.close();
}
{
  // Mobile: the page and the menu entry.
  const ctx = await newContext({ viewport: { width: 390, height: 844 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls=mobile-menu]');
  await page.click('#mobile-menu button[aria-controls=m-services]');
  await page.click('#m-services a[href="/hire-developers"]');
  await page.waitForTimeout(300);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  test('Hire (mobile): menu link opens the page with no horizontal overflow', page.url().endsWith('/hire-developers') && overflow <= 0 && (await page.locator('h1').count()) === 1, { overflow });
  // The footer clips overflow, so the page-level check cannot see cards running past the edge.
  for (const w of [360, 390]) {
    await page.setViewportSize({ width: w, height: 844 });
    const rights = await page.evaluate(() => [...document.querySelectorAll('footer ul')[0].children].map((li) => Math.round(li.getBoundingClientRect().right)));
    test(`Footer (mobile ${w}px): service cards fit inside the screen`, rights.length === 4 && rights.every((r) => r <= w), rights);
  }
  await ctx.close();
}
// 9. V3.2.4: routing under React Router 7 (runs in every mode except QA_ONLY=consent)
{
  const ctx = await newContext({ viewport: { width: 1280, height: 900 } });
  await blockSupabase(ctx);
  const page = await ctx.newPage();
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message.slice(0, 160)));
  const settle = async () => {
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
  };
  const look = () =>
    page.evaluate(() => ({
      url: location.pathname + location.search + location.hash,
      h1: document.querySelector('h1')?.textContent?.trim() || '',
      title: document.title,
      canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') || '',
    }));
  const isNotFound = (s) => /^Page not found/.test(s.title);

  // Every sitemap route, loaded directly, renders its own page with its own canonical URL.
  const wrong = [];
  for (const route of routes) {
    await page.goto(BASE + route);
    await settle();
    const s = await look();
    if (isNotFound(s) || !s.h1 || s.canonical !== `https://prifabit.com${route === '/' ? '/' : route}`) wrong.push({ route, ...s });
  }
  test(`Routing (V3.2.4): all ${routes.length} sitemap routes load directly with their own page and canonical URL`, wrong.length === 0, wrong.slice(0, 5));

  // Refreshing nested routes keeps the page, the query string and the fragment.
  const caseStudy = routes.find((r) => r.startsWith('/case-studies/'));
  const reloads = [];
  for (const u of ['/services/custom-software-development', caseStudy, '/hire-developers?engagement=team#enquiry']) {
    await page.goto(BASE + u);
    await settle();
    const before = await look();
    await page.reload();
    await settle();
    const after = await look();
    reloads.push({ u, same: before.url === after.url && before.h1 === after.h1 && after.url === u && !isNotFound(after) });
  }
  const engagementAfterReload = await page.inputValue('#hd-engagement').catch(() => null);
  test('Routing (V3.2.4): refreshing nested URLs keeps the page, query string and fragment', reloads.every((r) => r.same) && engagementAfterReload === 'Dedicated development team', { reloads, engagementAfterReload });

  // Back and forward through in-app links stay in one document and restore each page.
  await page.goto(BASE + '/');
  await settle();
  await page.evaluate(() => { window.__qaSameDocument = true; });
  const trail = [];
  const mark = async (step) => trail.push({ step, url: (await look()).url, same: await page.evaluate(() => window.__qaSameDocument === true) });
  await page.click('footer a[href="/services"]'); await settle(); await mark('Services');
  await page.click('main a[href="/services/custom-software-development"]'); await settle(); await mark('service');
  await page.click('footer a[href="/contact"]'); await settle(); await mark('Contact');
  await page.goBack(); await settle(); await mark('back');
  await page.goBack(); await settle(); await mark('back');
  await page.goForward(); await settle(); await mark('forward');
  const expectedTrail = ['/services', '/services/custom-software-development', '/contact', '/services/custom-software-development', '/services', '/services/custom-software-development'];
  test('Routing (V3.2.4): back and forward after in-app navigation restore each page without a reload', JSON.stringify(trail.map((t) => t.url)) === JSON.stringify(expectedTrail) && trail.every((t) => t.same), trail);

  // An in-app link with a query string and a fragment preselects the form and scrolls to it.
  await page.goto(BASE + '/hire-developers');
  await settle();
  await page.click('a[href="/hire-developers?engagement=team#enquiry"]');
  await settle();
  await page.waitForTimeout(700);
  const qh = { ...(await look()), engagement: await page.inputValue('#hd-engagement').catch(() => null), inView: await page.evaluate(() => { const r = document.getElementById('enquiry')?.getBoundingClientRect(); return r ? r.top < innerHeight && r.bottom > 0 : false; }) };
  test('Routing (V3.2.4): in-app link with query and fragment keeps both, preselects the form and scrolls to it', qh.url === '/hire-developers?engagement=team#enquiry' && qh.engagement === 'Dedicated development team' && qh.inView, qh);

  // Trailing slash and letter case match as before (React Router matching is case-insensitive).
  const variants = [];
  for (const [u, h1From] of [['/about/', '/about'], ['/About', '/about'], ['/hire-developers/', '/hire-developers']]) {
    await page.goto(BASE + h1From); await settle();
    const ref = (await look()).h1;
    await page.goto(BASE + u); await settle();
    const s = await look();
    variants.push({ u, ok: s.h1 === ref && !isNotFound(s) });
  }
  test('Routing (V3.2.4): trailing-slash and upper-case variants render the same page as before', variants.every((v) => v.ok), variants);

  // Redirects: moved URLs replace themselves (keeping the fragment); signed-out admin goes to sign-in.
  await page.goto(BASE + '/contact'); await settle();
  await page.goto(BASE + '/staff-augmentation#hire'); await settle();
  const redirected = (await look()).url;
  await page.goBack(); await settle();
  const afterBack = (await look()).url;
  const moved = [];
  for (const [from, to] of [['/services/ai-and-machine-learning', '/services/ai-engineering'], ['/services/data-engineering-and-annotation', '/services/data-services'], ['/insights', '/blog']]) {
    await page.goto(BASE + from); await settle();
    moved.push({ from, to, got: (await look()).url });
  }
  await page.goto(BASE + '/admin'); await settle();
  const admin = (await look()).url;
  test('Routing (four pillars): moved URLs redirect (keeping the fragment) and signed-out /admin goes to sign-in', redirected === '/services/staff-augmentation#hire' && afterBack === '/contact' && moved.every((m) => m.got === m.to) && admin === '/admin/login', { redirected, afterBack, moved, admin });

  // Unknown, malformed and encoded paths show the not-found page without a script error.
  const bad = [];
  for (const u of ['/unknown/deep/path', '/services/not-a-real-service', '/case-studies/not-a-real-case', '/services%2Fx', '/services/%E0%A4%A', '/%5Cevil.example']) {
    await page.goto(BASE + u); await settle();
    const s = await look();
    bad.push({ u, notFound: isNotFound(s), stayed: new URL(page.url()).origin === new URL(BASE).origin });
  }
  test('Routing (V3.2.4): unknown, malformed and encoded paths show the not-found page and stay on the site', bad.every((b) => b.notFound && b.stayed), bad);

  // Path guard, independent of the analytics build.
  await page.goto(BASE + '//hire-developers'); await settle();
  const g1 = (await look()).url;
  await page.goto(BASE + '/' + 'a'.repeat(600)); await settle();
  const g2 = await look();
  await page.goto(BASE + '/services' + '/'.repeat(3000) + 'custom-software-development'); await settle();
  const g3 = (await look()).url;
  test('Routing (V3.2.4): path guard still collapses repeated slashes and sends over-long paths to the not-found page', g1 === '/hire-developers' && g2.url === '/not-found' && isNotFound(g2) && g3 === '/services/custom-software-development', { g1, g2: g2.url, g3 });

  test('Routing (V3.2.4): no uncaught script error during the routing checks', pageErrors.length === 0, pageErrors);
  await ctx.close();

  // Navigating to a page whose code is still downloading shows the loading indicator, as in V3.2.3.
  const slowCtx = await newContext({ viewport: { width: 1280, height: 900 } });
  await blockSupabase(slowCtx);
  await slowCtx.route(/\/assets\/Technologies-[^/]+\.js$/, async (route) => {
    await new Promise((r) => setTimeout(r, 1500));
    await route.continue();
  });
  const slow = await slowCtx.newPage();
  await slow.goto(BASE + '/about', { waitUntil: 'networkidle' });
  await slow.click('footer a[href="/technologies"]');
  await slow.waitForTimeout(400);
  const during = { url: new URL(slow.url()).pathname, indicator: await slow.locator('main [role=status]').first().isVisible().catch(() => false), oldPageVisible: await slow.locator('main h1', { hasText: 'An IT services and software company' }).isVisible().catch(() => false) };
  await slow.waitForTimeout(2200);
  const done = { h1: ((await slow.locator('main h1').first().textContent().catch(() => '')) || '').trim(), indicator: await slow.locator('main [role=status]').first().isVisible().catch(() => false) };
  test('Routing (V3.2.4): while the next page downloads, the loading indicator replaces the old page (V3.2.3 behaviour kept)', during.url === '/technologies' && during.indicator && !during.oldPageVisible && /Technology/.test(done.h1) && !done.indicator, { during, done });
  await slowCtx.close();

  // Forms: a double click on Send submits once.
  const formCtx = await newContext({ viewport: { width: 1280, height: 900 } });
  await blockSupabase(formCtx);
  const fp = await formCtx.newPage();
  let posts = 0;
  await fp.route('**/rest/v1/contact_submissions**', async (route) => {
    posts += 1;
    await new Promise((r) => setTimeout(r, 1000));
    await route.fulfill({ status: 201, body: '' });
  });
  await fp.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await fp.fill('#cf-name', 'QA Person');
  await fp.fill('#cf-email', 'qa@example.com');
  await fp.selectOption('#cf-service', 'other');
  await fp.fill('#cf-message', 'Checking that a double click sends one enquiry.');
  await fp.waitForTimeout(2600);
  await fp.dblclick('form button[type=submit]');
  await fp.waitForSelector('text=Your enquiry has been received', { timeout: 5000 }).catch(() => {});
  test('Forms (V3.2.4): a double click on Send submits the enquiry once', posts === 1 && (await fp.locator('text=Your enquiry has been received').count()) > 0, { posts });
  await formCtx.close();
}
await browser.close();
finish();

// Summary -----------------------------------------------------------------
function finish() {
const titles = report.seo.filter((s) => !/admin|does-not-exist|\?/.test(s.route)).map((s) => s.title);
report.summary = {
  pageChecks: report.pages.length,
  overflow: report.pages.filter((p) => p.overflow > 0).map((p) => `${p.width} ${p.route} +${p.overflow}px`),
  consoleErrors: report.pages.filter((p) => p.consoleErrors.length).map((p) => `${p.width} ${p.route}: ${p.consoleErrors[0]}`),
  h1NotOne: [...new Set(report.pages.filter((p) => p.h1 !== 1).map((p) => p.route))],
  imgNoAlt: [...new Set(report.pages.filter((p) => p.imgNoAlt).map((p) => p.route))],
  missingCookieSettings: [...new Set(report.pages.filter((p) => !p.cookieSettings && !p.route.startsWith('/admin')).map((p) => p.route))],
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
}
