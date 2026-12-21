#!/usr/bin/env node
/*
 * Blog administration and public blog checks (Playwright, mocked Supabase).
 *
 * Usage (two builds: one with a placeholder Supabase project, one without):
 *   VITE_SUPABASE_URL=https://example.supabase.co VITE_SUPABASE_ANON_KEY=placeholder npm run build
 *   npx vite preview --port 4173 &
 *   QA_NOENV_BASE=http://localhost:4174 node scripts/blog-qa.mjs   # second server: a build with no Supabase settings
 *
 * Env: QA_BASE (default http://localhost:4173), QA_NOENV_BASE (optional),
 * CHROME_PATH, QA_OUT (default qa-output/blog).
 * Every Supabase request is answered by an in-memory mock below. Nothing is
 * sent to a real database, and no real credentials are used.
 */
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:4173';
const NOENV = process.env.QA_NOENV_BASE || '';
const OUT = process.env.QA_OUT || 'qa-output/blog';
mkdirSync(OUT, { recursive: true });

const launch = { args: ['--no-sandbox'] };
if (process.env.CHROME_PATH) launch.executablePath = process.env.CHROME_PATH;
const browser = await chromium.launch(launch);

const results = [];
function test(name, pass, detail) {
  results.push({ name, pass: Boolean(pass), detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass || detail === undefined ? '' : `\n      ${JSON.stringify(detail).slice(0, 400)}`}`);
}

/* ------------------------------------------------------------ Supabase mock */
const STORAGE_KEY = 'sb-example-auth-token';
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const now = Math.floor(Date.now() / 1000);
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'qa-admin@example.com', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: user.id, role: 'authenticated', aud: 'authenticated', email: user.email, exp: now + 3600, iat: now })}.c2ln`;
const session = { access_token: jwt, refresh_token: 'qa-refresh', token_type: 'bearer', expires_in: 3600, expires_at: now + 3600, user };
const SEEDED_CONSENT = JSON.stringify({ version: 1, decision: 'reject_optional', choices: { analytics: false, marketing: false }, timestamp: new Date().toISOString() });

const baseRows = () => [
  { id: 'p1', title: 'Published article', slug: 'published-article', excerpt: 'Live summary.', content: '<h2>Live</h2><p>Live body.</p>', category: 'Technology', author: 'PriFab IT Solutions', image: null, featured: false, published: true, created_at: '2026-11-01T10:00:00Z', updated_at: null },
  { id: 'd1', title: 'Secret draft', slug: 'secret-draft', excerpt: 'Draft summary.', content: '<p>Draft body.</p><script>window.__xss=1</script><img src=x onerror="window.__xss=2">', category: 'DevOps', author: 'PriFab IT Solutions', image: null, featured: false, published: false, created_at: '2026-11-05T10:00:00Z', updated_at: null },
];

/**
 * Minimal PostgREST emulation for blog_posts. `fail` injects the next write
 * failure: 'network' | 'rls' | 'duplicate' | 'silent-rls' | 'jwt'.
 */
function createMock({ rows = baseRows(), isAdmin = true, listDelayMs = 0, listFails = false } = {}) {
  const db = { rows, writes: [], reads: [], fail: null, slugCheckTaken: null };
  const filterRows = (url) => {
    const sp = new URL(url).searchParams;
    let out = [...db.rows];
    for (const [k, v] of sp) {
      if (['select', 'order', 'limit', 'offset'].includes(k)) continue;
      const [op, ...rest] = v.split('.');
      const val = rest.join('.');
      if (op === 'eq') out = out.filter((r) => String(r[k]) === val);
      if (op === 'neq') out = out.filter((r) => String(r[k]) !== val);
    }
    if (sp.get('limit')) out = out.slice(0, Number(sp.get('limit')));
    return out;
  };
  async function attach(ctx) {
    await ctx.addInitScript((v) => {
      try {
        if (!localStorage.getItem('prifab-cookie-consent')) localStorage.setItem('prifab-cookie-consent', v);
      } catch {
        /* no storage */
      }
    }, SEEDED_CONSENT);
    await ctx.route('**/example.supabase.co/**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
    await ctx.route('**/cdn.example.com/**', (route) => route.fulfill({ status: 404, body: '' }));
    await ctx.route('**/auth/v1/user**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) }));
    await ctx.route('**/rest/v1/rpc/is_admin**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(isAdmin) }));
    await ctx.route('**/rest/v1/blog_posts**', async (route) => {
      const req = route.request();
      const method = req.method();
      const url = req.url();
      if (method === 'GET') {
        db.reads.push(url);
        const sp = new URL(url).searchParams;
        if (sp.get('select') === 'id' && sp.get('slug') && db.slugCheckTaken !== null) {
          return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(db.slugCheckTaken ? [{ id: 'other' }] : []) });
        }
        if (listFails) return route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 'XX000', message: 'internal' }) });
        if (listDelayMs) await new Promise((r) => setTimeout(r, listDelayMs));
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(filterRows(url)) });
      }
      const body = req.postDataJSON?.() ?? null;
      db.writes.push({ method, url, body });
      const fail = db.fail;
      db.fail = null;
      if (fail === 'network') return route.abort('failed');
      if (fail === 'rls') return route.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify({ code: '42501', message: 'new row violates row-level security policy for table "blog_posts"' }) });
      if (fail === 'duplicate') return route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ code: '23505', message: 'duplicate key value violates unique constraint "blog_posts_slug_key"' }) });
      if (fail === 'jwt') return route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ code: 'PGRST301', message: 'JWT expired' }) });
      if (fail === 'silent-rls') return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      if (method === 'POST') {
        const inserted = (Array.isArray(body) ? body : [body]).map((r, i) => ({ id: `n${db.rows.length + i + 1}`, featured: false, created_at: new Date().toISOString(), updated_at: null, ...r }));
        db.rows.unshift(...inserted);
        return route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify(inserted) });
      }
      const targets = filterRows(url);
      if (method === 'PATCH') {
        for (const t of targets) Object.assign(t, body);
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(targets) });
      }
      if (method === 'DELETE') {
        db.rows = db.rows.filter((r) => !targets.includes(r));
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(targets.map((t) => ({ id: t.id }))) });
      }
      return route.fulfill({ status: 405, body: '' });
    });
  }
  return { db, attach };
}

async function openAdmin(mockOptions = {}, { signedIn = true, width = 1280, waitUntil = 'networkidle' } = {}) {
  const mock = createMock(mockOptions);
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  await mock.attach(ctx);
  if (signedIn) await ctx.addInitScript(([k, v]) => { if (!sessionStorage.getItem('qa-seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('qa-seeded', '1'); } }, [STORAGE_KEY, JSON.stringify(session)]);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '/admin', { waitUntil });
  if (waitUntil !== 'networkidle') await page.waitForSelector('button:has-text("Blog (")', { timeout: 10000 }).catch(() => {});
  if (signedIn && mockOptions.isAdmin !== false) {
    await page.click('button:has-text("Blog (")').catch(() => {});
    await page.waitForTimeout(300);
  }
  return { ctx, page, db: mock.db, errors };
}

const blogTab = (page) => page.locator('#admin-blog');
const row = (page, title) => page.locator('#admin-blog li', { hasText: title }).first();
const notice = (page) => page.locator('[role=status]:has-text("“"), [role=alert]').first();
async function fillNew(page, { title = 'Planning an ERP rollout', excerpt = 'How to plan it.', content = '<p>First paragraph.</p>' } = {}) {
  await page.click('button:has-text("New article")');
  await page.fill('#post-title', title);
  await page.fill('#post-excerpt', excerpt);
  await setContent(page, content);
}
async function setContent(page, html) {
  // Works for the HTML text area and for the visual editor's HTML mode.
  if (await page.locator('textarea#post-content').count()) return page.fill('textarea#post-content', html);
  await page.click('button:has-text("Edit HTML")');
  await page.fill('textarea#post-content-html', html);
  await page.click('button:has-text("Visual editor")');
}
const lsBlogKeys = (page) => page.evaluate(() => Object.keys(localStorage).filter((k) => /blog/i.test(k)));

/* ------------------------------------------------------------- Publishing */
{
  const { ctx, page, db } = await openAdmin();
  test('Dashboard: blog tab lists drafts and published with status labels', (await row(page, 'Secret draft').locator('text=Draft').count()) > 0 && (await row(page, 'Published article').locator('text=Published').count()) > 0);
  test('Dashboard: All / Drafts / Published counts', (await page.locator('button[aria-pressed]:has-text("All (2)")').count()) === 1 && (await page.locator('button:has-text("Drafts (1)")').count()) === 1 && (await page.locator('button:has-text("Published (1)")').count()) === 1);
  await page.click('button:has-text("Drafts (1)")');
  const draftsOnly = (await page.locator('li:has-text("Published article")').count()) === 0 && (await page.locator('li:has-text("Secret draft")').count()) === 1;
  await page.click('button:has-text("All (2)")');
  await page.fill('input[type=search]', 'secret');
  const searchOk = (await page.locator('li:has-text("Published article")').count()) === 0 && (await page.locator('li:has-text("Secret draft")').count()) === 1;
  await page.fill('input[type=search]', '');
  test('Dashboard: Drafts filter and title search', draftsOnly && searchOk);
  const labels = await page.$$eval('#admin-blog li button', (bs) => bs.map((b) => b.getAttribute('aria-label') || b.textContent.trim()));
  test('Dashboard: every row action has an accessible name naming the article', labels.length >= 8 && labels.every((l) => /(Edit|Preview|Publish|Unpublish|Delete) “/.test(l)), labels);

  // Create draft
  await fillNew(page, { title: 'Planning an ERP Rollout: 2027 Guide' });
  const autoSlug = await page.inputValue('#post-slug');
  test('Slug: generated from the title for a new article', autoSlug === 'planning-an-erp-rollout-2027-guide', autoSlug);
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  const post = db.writes.find((w) => w.method === 'POST');
  test('Create draft: insert sends published=false and company byline', post && post.body[0].published === false && post.body[0].author === 'PriFab IT Solutions', post?.body);
  test('Create draft: success message says it is not visible', (await page.locator('[role=status]:has-text("not visible on the website")').count()) === 1);
  test('Create draft: new article listed as Draft', (await row(page, 'Planning an ERP Rollout: 2027 Guide').locator('text=Draft').count()) > 0);

  // Edit draft: stays a draft, slug unchanged after title edit
  db.writes.length = 0;
  await row(page, 'Planning an ERP Rollout').locator('button:has-text("Edit")').click();
  await page.fill('#post-title', 'Planning an ERP rollout (revised)');
  const keptSlug = await page.inputValue('#post-slug');
  test('Slug: existing slug unchanged after editing the title', keptSlug === 'planning-an-erp-rollout-2027-guide', keptSlug);
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  const patch1 = db.writes.find((w) => w.method === 'PATCH');
  test('Edit draft: update does not touch published (stays draft)', patch1 && !('published' in patch1.body) && patch1.body.slug === 'planning-an-erp-rollout-2027-guide' && typeof patch1.body.updated_at === 'string', patch1?.body);

  // Publish draft from the editor (explicit confirm)
  db.writes.length = 0;
  await row(page, 'Planning an ERP rollout (revised)').locator('button:has-text("Edit")').click();
  await page.click('form button:has-text("Publish")');
  const confirmShown = (await page.locator('[role=alertdialog]:has-text("Publish this article?")').count()) === 1;
  await page.click('[role=alertdialog] button:has-text("Publish now")');
  await page.waitForTimeout(400);
  const patch2 = db.writes.find((w) => w.method === 'PATCH');
  test('Publish draft: requires confirmation and sends published=true', confirmShown && patch2?.body.published === true, patch2?.body);
  test('Publish draft: success message gives the live address', (await page.locator('[role=status]:has-text("/blog/planning-an-erp-rollout-2027-guide")').count()) === 1);

  // Edit published: status unchanged, single "Save changes" button
  db.writes.length = 0;
  await row(page, 'Published article').locator('button:has-text("Edit")').click();
  const noDraftButton = (await page.locator('form button:has-text("Save draft")').count()) === 0;
  await page.fill('#post-excerpt', 'Updated live summary.');
  await page.click('button:has-text("Save changes")');
  await page.waitForTimeout(400);
  const patch3 = db.writes.find((w) => w.method === 'PATCH');
  test('Edit published: no Save draft button; update keeps published status', noDraftButton && patch3 && !('published' in patch3.body), patch3?.body);

  // Unpublish from list
  db.writes.length = 0;
  await row(page, 'Published article').locator('button:has-text("Unpublish")').click();
  await page.click('[role=alertdialog] button:has-text("Unpublish")');
  await page.waitForTimeout(400);
  const patch4 = db.writes.find((w) => w.method === 'PATCH');
  test('Unpublish: confirmation then published=false; row shows Draft', patch4?.body.published === false && (await row(page, 'Published article').locator('text=Draft').count()) > 0, patch4?.body);

  // Delete with confirmation
  db.writes.length = 0;
  await row(page, 'Secret draft').locator('button:has-text("Delete")').click();
  await page.click('[role=alertdialog] button:has-text("Cancel")');
  const cancelled = db.writes.length === 0 && (await row(page, 'Secret draft').count()) === 1;
  await row(page, 'Secret draft').locator('button:has-text("Delete")').click();
  await page.click('[role=alertdialog] button:has-text("Delete permanently")');
  await page.waitForTimeout(400);
  test('Delete: cancel does nothing; confirm deletes and removes the row', cancelled && db.writes.some((w) => w.method === 'DELETE') && (await page.locator('li:has-text("Secret draft")').count()) === 0);
  test('No blog data written to localStorage', (await lsBlogKeys(page)).length === 0, await lsBlogKeys(page));
  await page.screenshot({ path: `${OUT}/admin-blog-list.png` });
  await ctx.close();
}

/* ------------------------------------------------------- Public visibility */
{
  const mock = createMock();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await mock.attach(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/blog', { waitUntil: 'networkidle' });
  const text = await page.locator('main').innerText();
  test('Public listing: only published articles; query filters published=eq.true', text.includes('Published article') && !text.includes('Secret draft') && mock.db.reads.some((u) => /published=eq\.true/.test(u)));
  await page.goto(BASE + '/blog/secret-draft', { waitUntil: 'networkidle' });
  test('Public article: a draft slug shows "Article not found" (noindex)', (await page.locator('h1:has-text("Article not found")').count()) === 1 && (await page.locator('text=Draft body').count()) === 0 && (await page.getAttribute('meta[name=robots]', 'content')) === 'noindex, nofollow');
  await page.goto(BASE + '/blog/published-article', { waitUntil: 'networkidle' });
  test('Public article: published article renders through the shared layout', (await page.locator('article h1:has-text("Published article")').count()) === 1 && (await page.locator('.article-body h2:has-text("Live")').count()) === 1);
  await ctx.close();
}

/* ------------------------------------------------------------------ Saving */
{
  const { ctx, page, db, errors } = await openAdmin();
  // Validation: nothing sent
  await page.click('button:has-text("New article")');
  await page.click('button:has-text("Save draft")');
  test('Validation: empty form shows field errors and sends nothing', (await page.locator('.field-error').count()) >= 3 && db.writes.length === 0);
  await page.fill('#post-title', 'Network test');
  await page.fill('#post-slug', 'Bad Slug!');
  await page.locator('#post-slug').blur();
  test('Slug: manual edit allowed; invalid characters cleaned on leaving a new article’s slug', (await page.inputValue('#post-slug')) === 'bad-slug');
  await page.fill('#post-title', 'Network test changed');
  test('Slug: once edited manually, the title no longer overwrites it', (await page.inputValue('#post-slug')) === 'bad-slug');
  await page.fill('#post-slug', 'network-test');
  await page.fill('#post-excerpt', 'Summary.');
  await setContent(page, '<p>Keep this text.</p>');

  // Network failure, contents kept, retry succeeds
  db.fail = 'network';
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(500);
  const netMsg = await page.locator('form [role=alert]').innerText().catch(() => '');
  test('Network failure: clear "not saved" message, no success, form contents kept', /was not saved/.test(netMsg) && /connection/i.test(netMsg) && (await page.inputValue('#post-title')) === 'Network test changed' && (await page.locator('[role=status]:has-text("saved")').count()) === 0, netMsg);
  test('Network failure: no localStorage fallback', (await lsBlogKeys(page)).length === 0);
  await page.click('form [role=alert] button:has-text("Try again")');
  await page.waitForTimeout(500);
  test('Network failure: Try again saves once the connection works', (await page.locator('[role=status]:has-text("Draft “Network test changed” saved")').count()) === 1);

  // RLS refusal on insert
  await fillNew(page, { title: 'RLS test' });
  db.fail = 'rls';
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  const rlsMsg = await page.locator('form [role=alert]').innerText().catch(() => '');
  test('Permission (RLS) error: explained, no retry button, editor stays open', /permission/i.test(rlsMsg) && (await page.locator('form [role=alert] button:has-text("Try again")').count()) === 0 && (await page.locator('#post-title').count()) === 1, rlsMsg);

  // Duplicate slug found by the pre-check
  db.slugCheckTaken = true;
  const writesBefore = db.writes.length;
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  test('Duplicate slug (pre-check): field error, nothing written', /already uses this URL slug/.test(await page.locator('#post-slug-error').innerText().catch(() => '')) && db.writes.length === writesBefore);
  // Duplicate slug caught by the database constraint
  db.slugCheckTaken = false;
  db.fail = 'duplicate';
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  test('Duplicate slug (database 23505): clear message and slug field error', /already uses this URL slug/.test(await page.locator('form [role=alert]').innerText().catch(() => '')) && (await page.locator('#post-slug-error').count()) === 1);
  db.slugCheckTaken = null;

  // Expired session
  db.fail = 'jwt';
  await page.fill('#post-slug', 'rls-test-2');
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(400);
  test('Expired session: asks to sign in again, offers retry, keeps text', /sign-in has expired/.test(await page.locator('form [role=alert]').innerText().catch(() => '')) && (await page.locator('form [role=alert] button:has-text("Try again")').count()) === 1);
  // Cancel with unsaved changes -> warning
  await page.click('form button:has-text("Cancel")');
  const warn = (await page.locator('[role=alertdialog]:has-text("Discard unsaved changes?")').count()) === 1;
  await page.click('[role=alertdialog] button:has-text("Keep editing")');
  const stillOpen = (await page.locator('#post-title').count()) === 1;
  await page.click('form button:has-text("Cancel")');
  await page.click('[role=alertdialog] button:has-text("Discard changes")');
  test('Unsaved changes: warning on Cancel; Keep editing keeps the form; Discard closes', warn && stillOpen && (await page.locator('#post-title').count()) === 0);

  // RLS update that silently changes no rows
  await row(page, 'Published article').locator('button:has-text("Edit")').click();
  await page.fill('#post-excerpt', 'Change that will be refused');
  db.fail = 'silent-rls';
  await page.click('button:has-text("Save changes")');
  await page.waitForTimeout(400);
  test('Update refused silently by RLS (0 rows): reported as not saved', /was not saved/.test(await page.locator('form [role=alert]').innerText().catch(() => '')) && (await page.locator('#post-title').count()) === 1);
  await page.keyboard.press('Escape');

  test('No uncaught page errors during save tests', errors.length === 0, errors);
  await ctx.close();
}

/* ----------------------------------------------------- Slug change warning */
{
  const { ctx, page, db } = await openAdmin();
  await row(page, 'Published article').locator('button:has-text("Edit")').click();
  await page.fill('#post-slug', 'published-article-new');
  const warning = await page.locator('[role=status]:has-text("Links to the old address")').count();
  await page.click('button:has-text("Save changes")');
  await page.waitForTimeout(300);
  const blocked = db.writes.length === 0 && /Tick the box/.test(await page.locator('#post-slug-error').innerText().catch(() => ''));
  await page.check('text=I understand the old link will stop working.');
  await page.click('button:has-text("Save changes")');
  await page.waitForTimeout(400);
  const patch = db.writes.find((w) => w.method === 'PATCH');
  test('Slug change on a published article: warning, must be confirmed, then saved', warning === 1 && blocked && patch?.body.slug === 'published-article-new', { warning, blocked, body: patch?.body });
  await ctx.close();
}

/* ------------------------------------------------------- Preview and a11y */
{
  const { ctx, page, db } = await openAdmin();
  await row(page, 'Secret draft').locator('button:has-text("Preview")').click();
  const banner = await page.locator('[role=dialog][aria-label="Article preview"]').innerText();
  const xss = await page.evaluate(() => window.__xss);
  test('Preview (draft): public layout, "not published" banner, script and onerror stripped, nothing written', /not published/.test(banner) && (await page.locator('[role=dialog] article h1:has-text("Secret draft")').count()) === 1 && (await page.locator('[role=dialog] .article-body script').count()) === 0 && xss === undefined && db.writes.length === 0, { xss });
  test('Preview: byline is the company and date says "Not yet published"', /PriFab IT Solutions/.test(banner) && /Not yet published/.test(banner));
  await page.screenshot({ path: `${OUT}/admin-preview-draft.png` });
  await page.keyboard.press('Escape');
  await page.click('button:has-text("New article")');
  await page.fill('#post-title', 'Unsaved preview');
  await setContent(page, '<h2>Section</h2><p>Unsaved text.</p>');
  await page.click('form button:has-text("Preview")');
  test('Preview (unsaved editor content): shows current text without saving', (await page.locator('[role=dialog] .article-body h2:has-text("Section")').count()) === 1 && db.writes.length === 0);
  await page.keyboard.press('Escape');
  await page.screenshot({ path: `${OUT}/admin-editor.png` });
  const axe = await new AxeBuilder({ page }).include('form').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  test('Accessibility: editor form has no axe WCAG A/AA violations', axe.violations.length === 0, axe.violations.map((v) => `${v.id}: ${v.nodes.length}`));
  await page.click('form button:has-text("Cancel")');
  await page.click('[role=alertdialog] button:has-text("Discard changes")');
  const axeList = await new AxeBuilder({ page }).include('#admin-blog').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  test('Accessibility: article list has no axe WCAG A/AA violations', axeList.violations.length === 0, axeList.violations.map((v) => `${v.id}: ${v.nodes.length}`));
  await ctx.close();
}
/* --------------------------------------------------------- Visual editor */
{
  const { ctx, page, db } = await openAdmin();
  await page.click('button:has-text("New article")');
  await page.fill('#post-title', 'Editor test');
  await page.fill('#post-excerpt', 'Summary.');
  const ed = page.locator('#post-content');
  await ed.click();
  await page.keyboard.type('Section title');
  await page.click('[role=toolbar] button[aria-label="Heading"]');
  const headingPressed = await page.getAttribute('[role=toolbar] button[aria-label="Heading"]', 'aria-pressed');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Plain then ');
  await page.click('[role=toolbar] button[aria-label="Bold"]');
  await page.keyboard.type('bold');
  await page.click('[role=toolbar] button[aria-label="Bold"]');
  await page.keyboard.type(' and ');
  await page.click('[role=toolbar] button[aria-label="Italic"]');
  await page.keyboard.type('italic');
  await page.click('[role=toolbar] button[aria-label="Italic"]');
  await page.keyboard.press('Enter');
  await page.click('[role=toolbar] button[aria-label="Bulleted list"]');
  await page.keyboard.type('First point');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Second point');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await page.click('[role=toolbar] button[aria-label="Numbered list"]');
  await page.keyboard.type('Step one');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await page.click('[role=toolbar] button[aria-label="Quote"]');
  await page.keyboard.type('A quotation');
  await page.keyboard.press('Enter');
  await page.click('[role=toolbar] button[aria-label="Paragraph"]');
  // Link via panel (no selection: link text field)
  await page.click('[role=toolbar] button[aria-label="Add link"]');
  await page.fill('#insert-link-url', 'javascript:alert(1)');
  await page.click('[role=group][aria-label="Add link"] button:has-text("Add link")');
  const badLink = (await page.locator('#insert-link-error').count()) === 1;
  await page.fill('#insert-link-url', 'https://example.com/guide');
  await page.fill('#insert-link-text', 'our guide');
  await page.click('[role=group][aria-label="Add link"] button:has-text("Add link")');
  // Image via panel: alt text required
  await page.click('[role=toolbar] button[aria-label="Add image"]');
  await page.fill('#insert-image-url', 'https://cdn.example.com/chart.png');
  await page.click('[role=group][aria-label="Add image"] button:has-text("Add image")');
  const altRequired = (await page.locator('#insert-image-error').count()) === 1;
  await page.fill('#insert-image-alt', 'Monthly sales chart');
  await page.fill('#insert-image-caption', 'Figure 1');
  await page.click('[role=group][aria-label="Add image"] button:has-text("Add image")');
  // Paste from a word processor: styles, scripts and h1 cleaned
  await ed.evaluate((el) => {
    el.focus();
    const sel = document.getSelection();
    sel.selectAllChildren(el);
    sel.collapseToEnd();
    const dt = new DataTransfer();
    dt.setData('text/html', '<b style="font-weight:normal" id="docs-internal-guid-1"><h1 style="color:red">Pasted heading</h1><p style="font-family:Arial"><span style="font-size:20px">Pasted <a href="javascript:alert(1)">bad link</a> text</span></p><script>window.__xss=3</script><img src=x onerror="window.__xss=4"></b>');
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  await page.waitForTimeout(200);
  await page.click('button:has-text("Save draft")');
  await page.waitForTimeout(500);
  const html = db.writes.find((w) => w.method === 'POST')?.body?.[0]?.content || '';
  const has = (re) => re.test(html);
  test('Editor: heading button toggles and reports pressed state', headingPressed === 'true');
  test('Editor: produces h2, bold, italic, bulleted and numbered lists, quote', has(/<h2>Section title<\/h2>/) && has(/<b>bold<\/b>|<strong>bold<\/strong>/) && has(/<i>italic<\/i>|<em>italic<\/em>/) && has(/<ul><li>First point<\/li><li>Second point<\/li><\/ul>/) && has(/<ol><li>Step one<\/li><\/ol>/) && has(/<blockquote>A quotation<\/blockquote>/), html);
  test('Editor: link dialog rejects javascript: links and inserts a real link', badLink && has(/<a href="https:\/\/example\.com\/guide">our guide<\/a>/), html);
  test('Editor: image dialog requires alt text; inserts figure with caption', altRequired && has(/<figure><img src="https:\/\/cdn\.example\.com\/chart\.png" alt="Monthly sales chart"><figcaption>Figure 1<\/figcaption><\/figure>/), html);
  test('Editor paste: styles, scripts, onerror and javascript: links removed; h1 becomes h2', has(/<h2>Pasted heading<\/h2>/) && !has(/style=|<script|onerror|javascript:|<h1|<span/i) && (await page.evaluate(() => window.__xss)) === undefined, html);
  await ctx.close();
}
{
  // HTML mode round trip and loading existing HTML
  const { ctx, page } = await openAdmin();
  await row(page, 'Published article').locator('button:has-text("Edit")').click();
  const loadedVisual = (await page.locator('#post-content h2:has-text("Live")').count()) === 1;
  await page.click('button:has-text("Edit HTML")');
  const htmlValue = await page.inputValue('#post-content-html');
  await page.fill('#post-content-html', htmlValue + '<h3>Added in HTML</h3>');
  await page.click('button:has-text("Visual editor")');
  test('Editor: existing article loads visually; Edit HTML and back keeps changes', loadedVisual && /<h2>Live<\/h2>/.test(htmlValue) && (await page.locator('#post-content h3:has-text("Added in HTML")').count()) === 1);
  await page.click('form button:has-text("Cancel")');
  const warned = (await page.locator('[role=alertdialog]:has-text("Discard unsaved changes?")').count()) === 1;
  await page.click('[role=alertdialog] button:has-text("Discard changes")');
  await row(page, 'Published article').locator('button:has-text("Edit")').click();
  await page.click('#post-content');
  await page.click('#post-title');
  await page.click('form button:has-text("Cancel")');
  test('Editor: unsaved-changes warning after an edit, none after only clicking in the editor', warned && (await page.locator('[role=alertdialog]').count()) === 0 && (await page.locator('#post-title').count()) === 0);
  await ctx.close();
}
{
  // Mobile layout of the editor
  const { ctx, page } = await openAdmin({}, { width: 390 });
  await page.click('button:has-text("New article")');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  await page.screenshot({ path: `${OUT}/admin-editor-390.png`, fullPage: false });
  test('Mobile (390 px): editor opens without horizontal overflow', !overflow);
  await ctx.close();
}

/* --------------------------------------------------------------------- SEO */
{
  const mock = createMock();
  mock.db.rows[0].updated_at = '2026-11-20T08:00:00Z';
  mock.db.rows[0].image = 'https://cdn.example.com/cover.jpg';
  mock.db.rows[0].excerpt = 'A clear summary of the live article that explains what readers will learn. '.repeat(3);
  const ctx = await browser.newContext();
  await mock.attach(ctx);
  const page = await ctx.newPage();
  await page.goto(BASE + '/blog/published-article', { waitUntil: 'networkidle' });
  const meta = await page.evaluate(() => {
    const m = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;
    return {
      title: document.title,
      description: m('meta[name=description]'),
      canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href'),
      robots: m('meta[name=robots]'),
      ogType: m('meta[property="og:type"]'),
      ogTitle: m('meta[property="og:title"]'),
      ogImage: m('meta[property="og:image"]'),
      ogW: m('meta[property="og:image:width"]'),
      published: m('meta[property="article:published_time"]'),
      modified: m('meta[property="article:modified_time"]'),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((x) => JSON.parse(x.textContent)).find((x) => x['@type'] === 'BlogPosting'),
    };
  });
  test('SEO: article title, description (≤158 chars, word boundary), canonical, robots', meta.title === 'Published article | PriFab IT Solutions' && meta.description.length <= 158 && meta.description.endsWith('…') && meta.canonical === 'https://prifabit.com/blog/published-article' && meta.robots === 'index, follow', meta);
  test('SEO: Open Graph article type, title, image (no fixed size for article images), published/modified times', meta.ogType === 'article' && meta.ogTitle === meta.title && meta.ogImage === 'https://cdn.example.com/cover.jpg' && meta.ogW === null && meta.published === '2026-11-01T10:00:00Z' && meta.modified === '2026-11-20T08:00:00Z', meta);
  test('SEO: BlogPosting structured data with description, dates, image, url and company author', meta.ld && meta.ld.headline === 'Published article' && meta.ld.description === meta.description && meta.ld.dateModified === '2026-11-20T08:00:00Z' && meta.ld.image === 'https://cdn.example.com/cover.jpg' && meta.ld.url === 'https://prifabit.com/blog/published-article' && meta.ld.author['@type'] === 'Organization', meta.ld);
  await ctx.close();
}
{
  // Beta host: pages are served for beta.prifabit.com from the local preview.
  const ctx = await browser.newContext();
  await ctx.route('http://beta.prifabit.com/**', async (route) => {
    const local = route.request().url().replace('http://beta.prifabit.com', BASE);
    const res = await route.fetch({ url: local });
    await route.fulfill({ response: res });
  });
  await ctx.route('**/example.supabase.co/**', (route) => route.fulfill({ status: 503, body: '{}' }));
  const page = await ctx.newPage();
  await page.goto('http://beta.prifabit.com/services', { waitUntil: 'networkidle' });
  const betaRobots = await page.getAttribute('meta[name=robots]', 'content');
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' });
  const localRobots = await page.getAttribute('meta[name=robots]', 'content');
  test('Beta host: pages carry noindex, nofollow; other hosts keep index, follow', betaRobots === 'noindex, nofollow' && localRobots === 'index, follow', { betaRobots, localRobots });
  await ctx.close();
}

/* ------------------------------------------------------------------ Admin */
{
  const { ctx, page } = await openAdmin({ listDelayMs: 3000 }, { waitUntil: 'domcontentloaded' });
  test('Admin: article list shows a loading state', (await page.locator('text=Loading articles…').count()) === 1);
  await ctx.close();
}
{
  const { ctx, page } = await openAdmin({ listFails: true });
  await page.waitForTimeout(300);
  const msg = await blogTab(page).locator('[role=alert]').innerText().catch(() => '');
  test('Admin: list load failure shows error with Try again (no local copy shown)', /could not be loaded/.test(msg) && /Try again/.test(msg), msg);
  await ctx.close();
}
{
  const { ctx, page } = await openAdmin({}, { signedIn: false });
  await page.waitForTimeout(800);
  test('Admin: unauthenticated visitor is sent to the login page', page.url().endsWith('/admin/login'));
  await ctx.close();
}
{
  const { ctx, page } = await openAdmin({ isAdmin: false });
  await page.waitForTimeout(800);
  test('Admin: signed-in non-admin is denied (no dashboard)', (await page.locator('text=No admin access').count()) === 1 && (await page.locator('text=Blog articles').count()) === 0);
  await ctx.close();
}
{
  // Supabase client fails to load (chunk blocked): error boundary, not a blank page.
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**/assets/supabase-*.js', (r) => r.abort('failed'));
  const page = await ctx.newPage();
  await page.goto(BASE + '/admin/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  test('Admin: Supabase code failing to load shows "could not be loaded", not a blank page', (await page.locator('h1:has-text("Website administration could not be loaded")').count()) === 1);
  await page.screenshot({ path: `${OUT}/admin-load-failed.png` });
  await ctx.close();
}
if (NOENV) {
  for (const path of ['/admin', '/admin/login']) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(NOENV + path, { waitUntil: 'networkidle' });
    const html = await page.content();
    test(`Missing Supabase configuration: ${path} shows "not available yet" panel, no error, no settings exposed`, (await page.locator('h1:has-text("Website administration is not available yet")').count()) === 1 && errs.length === 0 && !/VITE_|supabase\.co|anon/i.test(await page.locator('main').innerText()), { errs, hasPanel: html.includes('not available yet') });
    if (path === '/admin') await page.screenshot({ path: `${OUT}/admin-not-configured.png` });
    await ctx.close();
  }
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(NOENV + '/blog', { waitUntil: 'networkidle' });
  test('Missing Supabase configuration: public /blog still shows its unavailable state', (await page.locator('text=Articles could not be loaded').count()) === 1);
  await ctx.close();
} else {
  test('Missing Supabase configuration (skipped: QA_NOENV_BASE not set)', true);
}

await browser.close();
const failed = results.filter((r) => !r.pass);
writeFileSync(`${OUT}/blog-qa-results.json`, JSON.stringify({ base: BASE, noenv: NOENV || null, date: new Date().toISOString(), total: results.length, failed: failed.length, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
