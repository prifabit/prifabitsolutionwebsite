// Verifies supabase/migrations/20261202120000_harden_admin_and_enquiries.sql against the
// earlier migrations, using PGlite (Postgres 17 in WASM) with a minimal emulation of
// Supabase roles (anon, authenticated), auth.users and auth.uid(). Single connection:
// concurrency is NOT exercised here. Run: npm run test:db
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
const M = new URL('../migrations/', import.meta.url).pathname;
const db = new PGlite();
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  :: ' + detail : ''}`); };

// --- Emulate the parts of Supabase the migrations rely on ---
await db.exec(`
  CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN;
  CREATE ROLE owner_role NOLOGIN NOSUPERUSER NOBYPASSRLS;
  GRANT anon, authenticated TO owner_role;
  CREATE SCHEMA auth;
  CREATE TABLE auth.users (id uuid PRIMARY KEY, email text);
  CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  GRANT USAGE ON SCHEMA auth TO anon, authenticated, owner_role;
  GRANT SELECT, REFERENCES ON auth.users TO owner_role;
  GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, owner_role;
  GRANT ALL ON SCHEMA public TO owner_role;
  GRANT USAGE ON SCHEMA public TO anon, authenticated;
  ALTER DEFAULT PRIVILEGES FOR ROLE owner_role IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated;
  ALTER DEFAULT PRIVILEGES FOR ROLE owner_role IN SCHEMA public GRANT ALL ON FUNCTIONS TO anon, authenticated;
  INSERT INTO auth.users VALUES ('11111111-1111-1111-1111-111111111111','admin@x.test'),('22222222-2222-2222-2222-222222222222','random@x.test');
`);
const ADMIN = '11111111-1111-1111-1111-111111111111', USER = '22222222-2222-2222-2222-222222222222';

async function as(role, sub, sql, params = [], headers = null) {
  await db.exec(`RESET ROLE; SELECT set_config('request.jwt.claim.sub', '${sub || ''}', false); SELECT set_config('request.headers', '${headers ? JSON.stringify(headers).replace(/'/g, "''") : ''}', false); SET ROLE ${role};`);
  try { return { rows: (await db.query(sql, params)).rows }; }
  catch (e) { return { error: e.message }; }
  finally { await db.exec('RESET ROLE'); }
}

// --- Original migrations, as the table owner ---
await db.exec('SET ROLE owner_role');
await db.exec(readFileSync(M + '20250704092917_bright_palace.sql', 'utf8'));
await db.exec(readFileSync(M + '20250829074225_heavy_villa.sql', 'utf8'));
await db.exec('RESET ROLE');
// Existing rows, including ones that would violate the new constraints
await db.exec(`SET ROLE owner_role; INSERT INTO contact_submissions (name,email,message,status) VALUES ('Old','old@x.test','short','replied'), ('Legacy Lead','lead@x.test','A perfectly normal legacy enquiry.','new'); RESET ROLE;`);

let r = await as('authenticated', USER, 'SELECT count(*)::int AS n FROM contact_submissions');
ok('BEFORE: random signed-in user can read enquiries (confirms P0-1)', r.rows?.[0]?.n === 2, JSON.stringify(r));

// --- Apply hardening migration twice (idempotency) ---
const hard = readFileSync(M + '20261202120000_harden_admin_and_enquiries.sql', 'utf8');
for (const i of [1, 2]) {
  try { await db.exec('SET ROLE owner_role; BEGIN;' + hard + 'COMMIT; RESET ROLE;'); ok(`Migration applies cleanly (run ${i})`, true); }
  catch (e) { await db.exec('ROLLBACK; RESET ROLE;').catch(() => {}); ok(`Migration applies cleanly (run ${i})`, false, e.message); }
}
await db.exec(`INSERT INTO public.admin_users (user_id, note) VALUES ('${ADMIN}','test admin')`);

const pol = (await db.query(`SELECT tablename, policyname, roles::text, cmd, qual FROM pg_policies WHERE schemaname='public' AND tablename IN ('blog_posts','job_postings','clients','social_media','contact_submissions') ORDER BY 1,2`)).rows;
ok('No legacy policies remain', !pol.some(p => /^(Authenticated users|Anyone can)/.test(p.policyname)), pol.map(p => p.policyname).join(' | '));
ok('No authenticated policy with USING (true) on content/enquiry tables', !pol.some(p => p.qual === 'true' && p.cmd !== 'INSERT'));

r = await as('anon', null, 'SELECT public.is_admin() AS a'); ok('is_admin() false for anon', r.rows?.[0]?.a === false, JSON.stringify(r));
r = await as('authenticated', USER, 'SELECT public.is_admin() AS a'); ok('is_admin() false for signed-in non-admin', r.rows?.[0]?.a === false);
r = await as('authenticated', ADMIN, 'SELECT public.is_admin() AS a'); ok('is_admin() true for allow-listed admin', r.rows?.[0]?.a === true, JSON.stringify(r));

r = await as('anon', null, 'SELECT count(*)::int AS n FROM contact_submissions'); ok('Anon cannot read enquiries', r.rows?.[0]?.n === 0 || !!r.error, JSON.stringify(r));
r = await as('authenticated', USER, 'SELECT count(*)::int AS n FROM contact_submissions'); ok('Non-admin cannot read enquiries', r.rows?.[0]?.n === 0, JSON.stringify(r));
r = await as('authenticated', ADMIN, 'SELECT count(*)::int AS n FROM contact_submissions'); ok('Admin reads existing enquiries (rows preserved)', r.rows?.[0]?.n === 2, JSON.stringify(r));

r = await as('authenticated', USER, "UPDATE blog_posts SET title='hacked' RETURNING id"); ok('Non-admin cannot update blog posts', (r.rows?.length ?? 0) === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, "INSERT INTO blog_posts (title,slug,excerpt,content,author,category) VALUES ('x','x','x','x','x','x')"); ok('Non-admin cannot insert blog posts', !!r.error, r.error);
r = await as('authenticated', USER, "DELETE FROM job_postings RETURNING id"); ok('Non-admin cannot delete jobs', (r.rows?.length ?? 0) === 0);
r = await as('authenticated', ADMIN, "INSERT INTO blog_posts (title,slug,excerpt,content,author,category,published) VALUES ('Draft','draft-1','x','x','x','x',false) RETURNING id"); ok('Admin can insert blog posts', !!r.rows?.length, r.error);
r = await as('anon', null, "SELECT count(*)::int AS n FROM blog_posts WHERE slug='draft-1'"); ok('Anon cannot see unpublished posts', r.rows?.[0]?.n === 0);
r = await as('anon', null, "SELECT count(*)::int AS n FROM blog_posts WHERE published"); ok('Anon still reads published posts', r.rows?.[0]?.n >= 1);

r = await as('anon', null, 'SELECT * FROM admin_users'); ok('Anon cannot read admin_users', !!r.error || r.rows.length === 0, r.error);
r = await as('authenticated', USER, `INSERT INTO admin_users (user_id) VALUES ('${USER}')`); ok('Non-admin cannot add themselves to admin_users', !!r.error, r.error);

const ins = (email, msg = 'We would like to discuss a new web application.', extra = '', vals = '') =>
  `INSERT INTO contact_submissions (name,email,message${extra}) VALUES ('Visitor','${email}','${msg}'${vals})`;
r = await as('anon', null, ins('a@x.test', undefined, ',status,created_at,source_ip', ",'replied','2000-01-01','6.6.6.6'"), [], { 'x-forwarded-for': '6.6.6.6, 203.0.113.9' });
ok('Anon insert attempting status/created_at/source_ip is accepted only with server values', !r.error, r.error || 'inserted');
let row = (await db.query("SELECT status, created_at > now() - interval '1 minute' AS fresh, source_ip FROM contact_submissions WHERE email='a@x.test'")).rows[0];
ok('Status forced to new, created_at server-set', !row || (row.status === 'new' && row.fresh), JSON.stringify(row));
ok('Spoofed left-most XFF ignored; right-most proxy entry used', !row || row.source_ip === '203.0.113.9', JSON.stringify(row));
r = await as('anon', null, ins('b@x.test'), [], { 'cf-connecting-ip': '198.51.100.7', 'x-forwarded-for': '6.6.6.6' });
row = (await db.query("SELECT source_ip FROM contact_submissions WHERE email='b@x.test'")).rows[0];
ok('cf-connecting-ip preferred when present', row?.source_ip === '198.51.100.7', JSON.stringify(row));

r = await as('anon', null, ins('not-an-email')); ok('Invalid email rejected by constraint', !!r.error, r.error);
r = await as('anon', null, ins('c@x.test', 'too short')); ok('Message under 10 chars rejected', !!r.error, r.error);
r = await as('anon', null, ins('c@x.test', 'x'.repeat(5001))); ok('Message over 5000 chars rejected', !!r.error, r.error?.slice(0, 80));

for (let i = 0; i < 3; i++) await as('anon', null, ins('rate@x.test'), [], { 'cf-connecting-ip': `10.0.0.${i}` });
r = await as('anon', null, ins('RATE@x.test'), [], { 'cf-connecting-ip': '10.0.0.99' });
ok('4th enquiry from same email within an hour rejected (case-insensitive)', /rate_limited_email/.test(r.error || ''), r.error);
for (let i = 0; i < 5; i++) await as('anon', null, ins(`ip${i}@x.test`), [], { 'cf-connecting-ip': '192.0.2.50' });
r = await as('anon', null, ins('ip9@x.test'), [], { 'cf-connecting-ip': '192.0.2.50' });
ok('6th enquiry from same IP within 10 minutes rejected', /rate_limited_ip/.test(r.error || ''), r.error);

r = await as('anon', null, "SELECT id FROM contact_submissions"); ok('Anon still cannot read after inserting', (r.rows?.length ?? 0) === 0);
row = (await db.query("SELECT count(*)::int AS n FROM admins WHERE username='admin'")).rows[0];
ok('Placeholder admin row removed', row.n === 0);

// --- V3.2.3 additions: the remaining protected-table and enquiry permission checks ---
r = await as('anon', null, 'SELECT count(*)::int AS n FROM admins'); ok('Anon cannot read the legacy admins table (password hashes)', !!r.error || r.rows?.[0]?.n === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, 'SELECT count(*)::int AS n FROM admins'); ok('Non-admin cannot read the legacy admins table', !!r.error || r.rows?.[0]?.n === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, 'SELECT * FROM admin_users'); ok('Non-admin cannot read admin_users', !!r.error || r.rows.length === 0, r.error);
r = await as('anon', null, "UPDATE contact_submissions SET status='replied' RETURNING id"); ok('Anon cannot update enquiries', (r.rows?.length ?? 0) === 0, JSON.stringify(r).slice(0, 120));
r = await as('anon', null, 'DELETE FROM contact_submissions RETURNING id'); ok('Anon cannot delete enquiries', (r.rows?.length ?? 0) === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, "UPDATE contact_submissions SET status='replied' RETURNING id"); ok('Non-admin cannot update enquiries', (r.rows?.length ?? 0) === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, 'DELETE FROM contact_submissions RETURNING id'); ok('Non-admin cannot delete enquiries', (r.rows?.length ?? 0) === 0, JSON.stringify(r).slice(0, 120));
r = await as('authenticated', USER, ins('member@x.test'), [], { 'cf-connecting-ip': '198.51.100.20' }); ok('Signed-in non-admin can submit an enquiry under the same rules as the public', !r.error, r.error);
r = await as('authenticated', USER, "SELECT count(*)::int AS n FROM contact_submissions WHERE email='member@x.test'"); ok('Non-admin cannot read back their own enquiry', r.rows?.[0]?.n === 0, JSON.stringify(r));
r = await as('authenticated', ADMIN, "UPDATE contact_submissions SET status='replied' WHERE email='a@x.test' RETURNING status"); ok('Admin can update an enquiry', r.rows?.[0]?.status === 'replied', JSON.stringify(r));
r = await as('authenticated', ADMIN, "DELETE FROM contact_submissions WHERE email='b@x.test' RETURNING id"); ok('Admin can delete an enquiry', r.rows?.length === 1, JSON.stringify(r));
r = await as('anon', null, 'SELECT public.contact_submissions_guard()'); ok('Clients cannot call the insert guard function directly', !!r.error, r.error);
const rls = (await db.query("SELECT relname, relrowsecurity FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relname IN ('admins','admin_users','blog_posts','job_postings','clients','social_media','contact_submissions') ORDER BY 1")).rows;
ok('RLS enabled on all seven protected tables', rls.length === 7 && rls.every((t) => t.relrowsecurity), rls.map((t) => `${t.relname}:${t.relrowsecurity}`).join(' '));
const fn = (await db.query("SELECT proname, prosecdef, proconfig FROM pg_proc WHERE proname IN ('is_admin','contact_submissions_guard') AND pronamespace = 'public'::regnamespace ORDER BY 1")).rows;
ok('is_admin() and the guard are SECURITY DEFINER with a fixed search_path', fn.length === 2 && fn.every((f) => f.prosecdef && (f.proconfig || []).some((c) => c.startsWith('search_path='))), JSON.stringify(fn));

const failed = results.filter(x => !x.pass).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
