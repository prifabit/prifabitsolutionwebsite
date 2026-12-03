#!/usr/bin/env node
/*
 * PriFab V3.2.3: Supabase STAGING permission, enquiry, rate-limit and
 * concurrency checks over the public REST API, as the website's anon key,
 * a signed-in non-admin and an allow-listed admin.
 *
 * PREPARED, NOT YET RUN. No staging credentials exist in this repository and
 * none may be added. A human operator runs this against STAGING only, after
 * applying the hardening migration there (docs/SUPABASE_STAGING_VALIDATION_PLAN.md).
 *
 * Required environment (put them in your shell, never in a committed file):
 *   SUPABASE_URL          https://<staging-ref>.supabase.co
 *   SUPABASE_ANON_KEY     staging anon (public) key
 *   ADMIN_EMAIL / ADMIN_PASSWORD   an account listed in public.admin_users on staging
 *   USER_EMAIL / USER_PASSWORD     a signed-in account that is NOT an admin
 *   PRODUCTION_REF        the production project ref; the script refuses to run if the URL contains it
 *   STAGING_CONFIRM=yes   explicit confirmation that SUPABASE_URL is staging
 * Optional:
 *   RESULTS_FILE          where to write the JSON results (default ./staging-results-<time>.json)
 *
 * Order matters: every request comes from the operator's own IP, so the script
 * deletes its test rows between groups to stay under the per-IP limit (5 per
 * 10 minutes) except where that limit is the thing being tested.
 *
 * Test rows use addresses ending in @staging-test.invalid and messages that
 * start with "[STAGING TEST]". The script deletes them with the admin account
 * as it goes; supabase/staging/03_cleanup_test_rows.sql removes any leftovers.
 * The service-role key is never used.
 */
import { writeFileSync } from 'node:fs';

const env = (k) => (process.env[k] || '').trim();
const URL_ = env('SUPABASE_URL').replace(/\/+$/, '');
const ANON = env('SUPABASE_ANON_KEY');
const missing = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'ADMIN_EMAIL', 'ADMIN_PASSWORD', 'USER_EMAIL', 'USER_PASSWORD', 'PRODUCTION_REF'].filter((k) => !env(k));
if (missing.length) {
  console.error(`Missing environment: ${missing.join(', ')}`);
  process.exit(2);
}
if (env('STAGING_CONFIRM') !== 'yes') {
  console.error('Refusing to run: set STAGING_CONFIRM=yes after checking that SUPABASE_URL is the STAGING project.');
  process.exit(2);
}
if (URL_.includes(env('PRODUCTION_REF'))) {
  console.error('Refusing to run: SUPABASE_URL contains PRODUCTION_REF. These checks write test rows and must never run on production.');
  process.exit(2);
}

const RUN = Date.now().toString(36);
const TEST_DOMAIN = 'staging-test.invalid';
const MSG = (n) => `[STAGING TEST] V3.2.3 validation run ${RUN}, item ${n}. Please ignore.`;
const results = [];
const check = (id, name, pass, detail) => {
  results.push({ id, name, pass: Boolean(pass), detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${id}  ${name}${detail !== undefined ? `  :: ${JSON.stringify(detail).slice(0, 220)}` : ''}`);
};

async function rest(method, path, { token, body, prefer, headers = {} } = {}) {
  const res = await fetch(`${URL_}/rest/v1/${path}`, {
    method,
    headers: { apikey: ANON, Authorization: `Bearer ${token || ANON}`, 'Content-Type': 'application/json', ...(prefer ? { Prefer: prefer } : {}), ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = text;
  }
  return { status: res.status, json };
}
async function signIn(email, password) {
  const res = await fetch(`${URL_}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.access_token) throw new Error(`Sign-in failed for ${email}: HTTP ${res.status}`);
  return json.access_token;
}
const enquiry = (n, extra = {}) => ({ name: 'Staging Test', email: `run${RUN}-${n}@${TEST_DOMAIN}`, company: 'PriFab staging check', phone: '+00 0000 000000', service: 'staging-test', message: MSG(n), ...extra });
const insert = (body, opts = {}) => rest('POST', 'contact_submissions', { body, prefer: 'return=minimal', ...opts });
const denied = (r) => r.status === 401 || r.status === 403 || (r.status === 200 && Array.isArray(r.json) && r.json.length === 0);
const code = (r) => (r.json && typeof r.json === 'object' ? r.json.code || r.json.message : undefined);

const admin = await signIn(env('ADMIN_EMAIL'), env('ADMIN_PASSWORD'));
const user = await signIn(env('USER_EMAIL'), env('USER_PASSWORD'));
const testRows = async () => (await rest('GET', `contact_submissions?select=id,email,status,created_at,source_ip,service&email=like.*%40${TEST_DOMAIN}&order=created_at.asc`, { token: admin })).json || [];
const cleanup = async () => rest('DELETE', `contact_submissions?email=like.*%40${TEST_DOMAIN}&message=like.%5BSTAGING%20TEST%5D*`, { token: admin, prefer: 'return=representation' });
await cleanup();

// A. Signed out (the website's anon key)
let r = await rest('GET', 'contact_submissions?select=id&limit=5');
check('A1', 'Anon cannot read enquiries', denied(r), { status: r.status, rows: Array.isArray(r.json) ? r.json.length : r.json });
r = await rest('GET', 'admin_users?select=user_id');
check('A2', 'Anon cannot read the admin allow-list', denied(r), { status: r.status, code: code(r) });
r = await rest('GET', 'admins?select=*&limit=1');
check('A3', 'Anon cannot read the legacy admins table', denied(r), { status: r.status, code: code(r) });
r = await rest('POST', 'rpc/is_admin', { body: {} });
check('A4', 'is_admin() is false for anon', r.status === 200 && r.json === false, r);
r = await rest('GET', 'blog_posts?select=id&published=eq.false');
check('A5', 'Anon cannot see unpublished blog posts', denied(r), { status: r.status });
r = await insert(enquiry(1, { email: `  RUN${RUN}-1@STAGING-TEST.INVALID `, status: 'replied', created_at: '2000-01-01T00:00:00Z', source_ip: '6.6.6.6' }));
check('A6', 'Anon can submit an enquiry (caller-chosen status, time and IP are overridden; see C2)', r.status === 201, r);
r = await insert(enquiry(2, { email: 'not-an-email' }));
check('A7', 'Invalid email is rejected by the database', r.status === 400 && code(r) === '23514', { status: r.status, code: code(r) });
r = await insert(enquiry(3, { message: 'short' }));
check('A8', 'Message under 10 characters is rejected', r.status === 400 && code(r) === '23514', { status: r.status, code: code(r) });
r = await insert(enquiry(4, { message: `[STAGING TEST] ${'x'.repeat(5000)}` }));
check('A9', 'Message over 5000 characters is rejected', r.status === 400 && code(r) === '23514', { status: r.status, code: code(r) });

// B. Signed in, not an admin
r = await rest('POST', 'rpc/is_admin', { token: user, body: {} });
check('B1', 'is_admin() is false for a signed-in non-admin', r.status === 200 && r.json === false, r);
r = await rest('GET', 'contact_submissions?select=id&limit=5', { token: user });
check('B2', 'Non-admin cannot read enquiries', denied(r), { status: r.status, rows: Array.isArray(r.json) ? r.json.length : r.json });
r = await rest('PATCH', `contact_submissions?email=like.*%40${TEST_DOMAIN}`, { token: user, body: { status: 'replied' }, prefer: 'return=representation' });
check('B3', 'Non-admin cannot update enquiries', denied(r), { status: r.status, rows: Array.isArray(r.json) ? r.json.length : r.json });
r = await rest('DELETE', `contact_submissions?email=like.*%40${TEST_DOMAIN}`, { token: user, prefer: 'return=representation' });
check('B4', 'Non-admin cannot delete enquiries', denied(r), { status: r.status, rows: Array.isArray(r.json) ? r.json.length : r.json });
r = await rest('POST', 'blog_posts', { token: user, body: { title: '[STAGING TEST]', slug: `staging-test-${RUN}`, excerpt: 'x', content: 'x', author: 'x', category: 'x', published: false } });
check('B5', 'Non-admin cannot create blog posts', r.status === 401 || r.status === 403, { status: r.status, code: code(r) });
r = await rest('GET', 'admin_users?select=user_id', { token: user });
check('B6', 'Non-admin cannot read the admin allow-list', denied(r), { status: r.status, code: code(r) });
r = await insert(enquiry(5), { token: user });
check('B7', 'Non-admin can submit an enquiry under the public rules', r.status === 201, r);

// C. Admin
r = await rest('POST', 'rpc/is_admin', { token: admin, body: {} });
check('C1', 'is_admin() is true for an allow-listed admin', r.status === 200 && r.json === true, r);
let rows = await testRows();
const recent = (t) => Date.now() - Date.parse(t) < 15 * 60 * 1000;
check('C2', 'Admin reads the test enquiries; status forced to new, time server-set, IP not taken from the payload, email trimmed and lowercased', rows.length === 2 && rows.some((x) => x.email === `run${RUN}-1@${TEST_DOMAIN}`) && rows.every((x) => x.status === 'new' && recent(x.created_at) && x.source_ip !== '6.6.6.6' && x.email === x.email.toLowerCase()), rows);
check('C3', 'source_ip is filled in (needed for the per-IP limit)', rows.length > 0 && rows.every((x) => x.source_ip), rows.map((x) => x.source_ip));
r = rows[0] ? await rest('PATCH', `contact_submissions?id=eq.${rows[0].id}`, { token: admin, body: { status: 'replied' }, prefer: 'return=representation' }) : { status: 'no test row to update', json: null };
check('C4', 'Admin can update an enquiry', r.status === 200 && r.json?.[0]?.status === 'replied', { status: r.status });
r = await cleanup();
check('C5', 'Admin can delete enquiries', r.status === 200 && Array.isArray(r.json) && r.json.length === 2, { status: r.status, deleted: Array.isArray(r.json) ? r.json.length : r.json });

// D. Rate limits (sequential)
const statuses = [];
for (let i = 0; i < 4; i++) statuses.push(await insert(enquiry('email-limit', { email: `same-${RUN}@${TEST_DOMAIN}`, message: MSG(`email-limit-${i}`) })));
check('D1', 'Fourth enquiry from one email within an hour is rejected (rate_limited_email)', statuses.slice(0, 3).every((x) => x.status === 201) && statuses[3].status === 400 && /rate_limited_email/.test(JSON.stringify(statuses[3].json)), statuses.map((x) => `${x.status}:${code(x) || ''}`));
await cleanup();
statuses.length = 0;
for (let i = 0; i < 6; i++) statuses.push(await insert(enquiry(`ip-limit-${i}`)));
const ipActive = rows.length > 0 && rows.every((x) => x.source_ip);
check('D2', ipActive ? 'Sixth enquiry from one IP within 10 minutes is rejected (rate_limited_ip)' : 'Per-IP limit cannot apply: source_ip is empty (see C3)', ipActive ? statuses.slice(0, 5).every((x) => x.status === 201) && statuses[5].status === 400 && /rate_limited_ip/.test(JSON.stringify(statuses[5].json)) : false, statuses.map((x) => `${x.status}:${code(x) || ''}`));
await cleanup();

// E. Concurrency: 20 simultaneous requests
let par = await Promise.all(Array.from({ length: 20 }, (_, i) => insert(enquiry(`par-email-${i}`, { email: `parallel-${RUN}@${TEST_DOMAIN}` }))));
rows = await testRows();
check('E1', '20 simultaneous enquiries from one email: exactly 3 stored', rows.length === 3, { stored: rows.length, statuses: par.map((x) => x.status) });
await cleanup();
par = await Promise.all(Array.from({ length: 20 }, (_, i) => insert(enquiry(`par-ip-${i}`))));
rows = await testRows();
check('E2', ipActive ? '20 simultaneous enquiries from one IP: exactly 5 stored' : '20 simultaneous enquiries from one IP (per-IP limit inactive, see C3)', ipActive ? rows.length === 5 : false, { stored: rows.length });
await cleanup();

// F. IP header trust
await insert(enquiry('xff'), { headers: { 'X-Forwarded-For': '6.6.6.6' } });
await insert(enquiry('cf'), { headers: { 'CF-Connecting-IP': '7.7.7.7' } });
rows = await testRows();
check('F1', 'A client-supplied X-Forwarded-For value is not used as source_ip', rows.length >= 1 && !rows.some((x) => x.source_ip === '6.6.6.6'), rows.map((x) => x.source_ip));
check('F2', 'A client-supplied CF-Connecting-IP value is not used as source_ip (if this fails, the per-IP limit can be bypassed: see the plan, section 6)', rows.length >= 1 && !rows.some((x) => x.source_ip === '7.7.7.7'), rows.map((x) => x.source_ip));
await cleanup();

const failed = results.filter((x) => !x.pass);
const file = env('RESULTS_FILE') || `staging-results-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
writeFileSync(file, JSON.stringify({ run: RUN, url_host: new URL(URL_).host, date: new Date().toISOString(), passed: results.length - failed.length, total: results.length, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} passed. Results written to ${file} (no keys or passwords are written).`);
process.exit(failed.length ? 1 : 0);
