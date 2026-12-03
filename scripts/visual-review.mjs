#!/usr/bin/env node
/*
 * Visual review screenshots for the PriFab website.
 *
 * Usage:
 *   npm run build && npx vite preview --port 4173 &
 *   CHROME_PATH=/path/to/chrome npm run visual-review
 *
 * Writes PNGs to screenshots/visual-review/ (override with VR_OUT):
 *   - Home, Services, Solutions, Products, About, Industries, Hire a
 *     developer, Case studies, Contact, full page at 1440px (desktop), 768px (tablet) and 390px (mobile)
 *   - Hero slides 1-4 at each width
 *   - Desktop menus open (Services mega-menu, Solutions, Products, Company)
 *     at 1440px
 *   - Mobile navigation open, and with the Services section expanded, at 390px
 *   - VanSales and Merchandising showcases, and the Solutions sales and
 *     distribution section, at each width
 *   - V3.2.2 cookie consent (needs a build with VITE_GA_MEASUREMENT_ID set):
 *     banner at 1440, 768 and 390px, preferences dialog, preferences after
 *     Accept all and after Reject optional, the footer Cookie settings link
 *     and the Cookie Policy page
 * The page captures above use a stored "reject optional" choice so the
 * banner does not cover them; the cookie captures start with no choice.
 * Supabase and Google requests are intercepted (gtag.js is replaced by an
 * empty script, so nothing is sent to Google). Reduced motion is on so autoplay and
 * transitions do not change what is captured.
 */
import { chromium } from 'playwright-core';
import { mkdirSync, readdirSync, statSync } from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:4173';
const OUT = process.env.VR_OUT || 'screenshots/visual-review';
mkdirSync(OUT, { recursive: true });

const PAGES = [
  ['home', '/'],
  ['services', '/services'],
  ['solutions', '/solutions'],
  ['products', '/products'],
  ['about', '/about'],
  ['industries', '/industries'],
  ['hire-developers', '/hire-developers'],
  ['case-studies', '/case-studies'],
  ['contact', '/contact'],
];
const WIDTHS = [1440, 768, 390];

const launch = { args: ['--no-sandbox'] };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(launch);

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Scroll through the page so lazy images load before a full-page capture.
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(250);
}

const CONSENT_KEY = 'prifab-cookie-consent';
const REJECTED = JSON.stringify({ version: 1, decision: 'reject_optional', choices: { analytics: false, marketing: false }, timestamp: new Date().toISOString() });
async function newContext(width, { seedConsent }) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  await ctx.route('**/example.supabase.co/**', (route) => route.fulfill({ status: 503, body: '{}' }));
  await ctx.route('**/www.googletagmanager.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/javascript', body: '/* visual review: gtag.js not loaded */' }));
  await ctx.route('**/*google-analytics.com/**', (route) => route.fulfill({ status: 204, body: '' }));
  if (seedConsent) {
    await ctx.addInitScript(([k, v]) => {
      try {
        if (!localStorage.getItem(k)) localStorage.setItem(k, v);
      } catch {
        /* about:blank */
      }
    }, [CONSENT_KEY, REJECTED]);
  }
  return ctx;
}

const written = [];
const shot = async (target, name, opts = {}) => {
  const path = `${OUT}/${name}.png`;
  await target.screenshot({ path, ...opts });
  written.push(path);
};
// Element captures are clipped from a full-page capture taken at scroll 0, so
// the sticky header is not drawn over the middle of a tall section.
const shotEl = async (page, selector, name) => {
  const box = await page.locator(selector).evaluate((el) => {
    window.scrollTo(0, 0);
    const r = el.getBoundingClientRect();
    return { x: 0, y: r.top + window.scrollY, width: document.documentElement.clientWidth, height: r.height };
  });
  await shot(page, name, { fullPage: true, clip: box });
};

for (const width of WIDTHS) {
  const ctx = await newContext(width, { seedConsent: true });
  const page = await ctx.newPage();

  for (const [name, path] of PAGES) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    await settle(page);
    await shot(page, `${name}-${width}`, { fullPage: true });
  }

  // Hero slides, captured as the hero section (H1 + carousel).
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await settle(page);
  for (let i = 1; i <= 4; i++) {
    await page.click(`button:has-text("Show slide ${i}")`);
    await page.waitForTimeout(150);
    await shotEl(page, 'section[aria-labelledby="home-h1"]', `hero-slide-${i}-${width}`);
  }

  // Product showcases and the featured solution area.
  await page.goto(BASE + '/products', { waitUntil: 'networkidle' });
  await settle(page);
  await shotEl(page, '#vansales', `products-vansales-${width}`);
  await shotEl(page, '#merchandising', `products-merchandising-${width}`);
  await page.goto(BASE + '/solutions', { waitUntil: 'networkidle' });
  await settle(page);
  await shotEl(page, '#sales-distribution', `solutions-sales-distribution-${width}`);

  if (width >= 1024) {
    for (const key of ['services', 'solutions', 'products', 'company']) {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await settle(page);
      await page.click(`header button[aria-controls="${key}-menu"]`);
      await page.waitForSelector(`#${key}-menu`);
      await shot(page, `nav-${key}-open-${width}`);
    }
  }
  if (width < 768) {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await settle(page);
    await page.click('button[aria-controls="mobile-menu"]');
    await page.waitForSelector('#mobile-menu');
    await shot(page, `mobile-nav-open-${width}`);
    await page.click('#mobile-menu button[aria-controls="m-services"]');
    await page.waitForSelector('#m-services');
    await shot(page, `mobile-nav-services-${width}`);
  }
  await ctx.close();
}

// Cookie consent (V3.2.2).
for (const width of WIDTHS) {
  const ctx = await newContext(width, { seedConsent: false });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await settle(page);
  if ((await page.locator('#cookie-banner').count()) === 0) {
    console.error('No cookie banner: build with VITE_GA_MEASUREMENT_ID set to capture the consent screens.');
    await ctx.close();
    break;
  }
  await shot(page, `cookie-banner-${width}`);
  if (width === 768) {
    await ctx.close();
    continue;
  }
  await page.click('#cookie-banner button:has-text("Cookie settings")');
  await page.waitForSelector('[role=dialog]');
  await page.waitForTimeout(150);
  await shot(page, `cookie-preferences-${width}`);
  await page.click('[role=dialog] button:has-text("Accept all")');
  await page.waitForTimeout(400);
  await page.click('footer button:has-text("Cookie settings")');
  await page.waitForSelector('[role=dialog]');
  await page.waitForTimeout(150);
  await shot(page, `cookie-preferences-accepted-${width}`);
  await page.click('[role=dialog] button:has-text("Reject optional")');
  await page.waitForTimeout(400);
  await page.click('footer button:has-text("Cookie settings")');
  await page.waitForSelector('[role=dialog]');
  await page.waitForTimeout(150);
  await shot(page, `cookie-preferences-rejected-${width}`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  // Footer link with keyboard focus, so it is easy to find in the capture.
  await page.focus('footer a[href="/privacy-policy"]');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await shotEl(page, 'footer', `cookie-footer-link-${width}`);
  await page.goto(BASE + '/cookie-policy', { waitUntil: 'networkidle' });
  await settle(page);
  await shot(page, `cookie-policy-${width}`, { fullPage: true });
  await ctx.close();
}

await browser.close();
const files = readdirSync(OUT).filter((f) => f.endsWith('.png'));
console.log(`Wrote ${written.length} screenshots to ${OUT}/`);
for (const f of written) console.log(`  ${f}  ${Math.round(statSync(f).size / 1024)} KB`);
if (written.some((f) => !files.includes(f.split('/').pop()))) {
  console.error('Some screenshots are missing.');
  process.exit(1);
}
