// Route storage audit: what each sitemap route stores and which hosts it
// contacts, in four consent states (no choice, rejected, accepted, accepted
// then withdrawn). Run against a local preview of a build made with
// VITE_GA_MEASUREMENT_ID=G-QATEST1234:
//
//   CHROME_PATH=/usr/bin/google-chrome node scripts/route-storage-audit.mjs
//
// Supabase is answered locally with an error, so no database is contacted.
// Google's gtag.js is replaced by the same small stand-in the QA suite uses
// (dataLayer protocol, Consent Mode, opt-out flag, one _ga cookie, one
// /g/collect request per hit). The stand-in shows WHEN the site loads Google
// and what it tells it; it does NOT show which cookies Google's real script
// sets or for how long. Confirm those on staging (cookie audit, section 3).
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:4173';
const GA_ID = process.env.QA_GA_ID || 'G-QATEST1234';
const OUT = process.env.AUDIT_OUT || 'qa-output/route-audit.json';
const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

const GTAG_STUB = `(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  var consent = {}; var configs = {};
  function send(id, name, params) {
    if (window['ga-disable-' + id] === true || consent.analytics_storage !== 'granted') return;
    if (!/(^|; )_ga=/.test(document.cookie)) document.cookie = '_ga=GA1.1.0000000000.0000000000; path=/; max-age=34560000; SameSite=Lax';
    fetch('https://www.google-analytics.com/g/collect?en=' + encodeURIComponent(name) + '&dp=' + encodeURIComponent((params && params.page_path) || location.pathname), { method: 'POST', mode: 'no-cors', keepalive: true }).catch(function () {});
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

const launch = { args: ['--no-sandbox'] };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(launch);

async function audit(state) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**/example.supabase.co/**', (r) => r.fulfill({ status: 503, body: '{}' }));
  await ctx.route('**/www.googletagmanager.com/gtag/js**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: GTAG_STUB }));
  await ctx.route('**/www.google-analytics.com/g/collect**', (r) => r.fulfill({ status: 204, body: '' }));
  const hosts = {};
  let counting = state !== 'withdrawn';
  ctx.on('request', (req) => {
    const h = new URL(req.url()).host;
    if (counting && h !== new URL(BASE).host) hosts[h] = (hosts[h] || 0) + 1;
  });
  const page = await ctx.newPage();
  const ls = new Set();
  const ss = new Set();
  await page.goto(BASE + routes[0], { waitUntil: 'networkidle' });
  if (state === 'reject') await page.click('#cookie-banner button:has-text("Reject optional")');
  if (state === 'accept' || state === 'withdrawn') await page.click('#cookie-banner button:has-text("Accept all")');
  await page.waitForTimeout(600);
  if (state === 'withdrawn') {
    await page.click('footer button:has-text("Cookie settings")');
    await page.locator('[role=dialog]').waitFor({ timeout: 3000 });
    if (await page.isChecked('#cc-analytics')) await page.click('label[for="cc-analytics"]');
    await page.click('[role=dialog] button:has-text("Save my preferences")');
    await page.waitForTimeout(400);
    counting = true; // count only what happens after the withdrawal
  }
  for (const route of routes) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const s = await page.evaluate(() => ({ ls: Object.keys(localStorage), ss: Object.keys(sessionStorage) }));
    s.ls.forEach((k) => ls.add(k));
    s.ss.forEach((k) => ss.add(k));
  }
  const now = Date.now() / 1000;
  const cookies = (await ctx.cookies()).map((c) => ({ name: c.name, domain: c.domain, expiresInDays: c.expires > 0 ? Math.round((c.expires - now) / 86400) : 'session' }));
  await ctx.close();
  return { routes: routes.length, localStorage: [...ls].sort(), sessionStorage: [...ss].sort(), cookies, thirdPartyRequests: hosts };
}

const result = { base: BASE, gaId: GA_ID, date: new Date().toISOString(), note: 'gtag.js replaced by a stand-in; cookie names and lifetimes from Google are NOT represented', states: {} };
for (const state of ['no-choice', 'reject', 'accept', 'withdrawn']) result.states[state] = await audit(state);
await browser.close();
mkdirSync(OUT.replace(/\/[^/]+$/, ''), { recursive: true });
writeFileSync(OUT, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.states, null, 1));
