/*
  # Harden admin access and public enquiries   (NOT APPLIED. STAGING FIRST.)

  Read docs/SECURITY_REMEDIATION_REPORT.md section 4 before running this.
  Nothing in this file has been run against any PriFab database.

  Fixes:
  - P0-1  is_admin() returned true for ANY signed-in user and every "manage"
          policy was `TO authenticated USING (true)`. With e-mail sign-ups
          enabled (Supabase default) anyone could register, read all enquiries
          and edit blog posts, jobs, clients and social links.
  - P0-3  contact_submissions accepted any payload from anon (no limits,
          caller-controlled status) with no throttling.
  - P1-2  Placeholder admin row with a dummy password hash.

  Preconditions (do these first, see the report):
  1. Disable public sign-ups (Authentication > Providers > Email).
  2. Know the auth user id of every real administrator.
  3. Save the current policies (query at the end of this file) for rollback.

  Safe to run more than once. Apply with `supabase db push` (one transaction)
  or paste into the SQL editor between BEGIN; and COMMIT;.
*/

-- ---------------------------------------------------------------------------
-- 1. Admin allow-list
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id    uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  note       text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
-- Not FORCE: is_admin() (SECURITY DEFINER, owned by the table owner) must be
-- able to read it. Deliberately no policies: anon and authenticated can neither read nor write
-- it. Manage it from the SQL editor (postgres / service role).
REVOKE ALL ON public.admin_users FROM anon, authenticated;

-- Seed real administrators (staging first, then production), e.g.:
-- INSERT INTO public.admin_users (user_id, note)
-- VALUES ('<auth.users.id>', 'Owner') ON CONFLICT DO NOTHING;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL
     AND EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid());
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM public;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- ---------------------------------------------------------------------------
-- 2. Replace EVERY existing policy on the content and enquiry tables.
--    Dropping by name would miss policies added later in the dashboard, so all
--    policies on these tables are removed and the intended set recreated.
-- ---------------------------------------------------------------------------
DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT policyname, tablename FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('blog_posts', 'job_postings', 'clients', 'social_media', 'contact_submissions')
  LOOP
    EXECUTE format('DROP POLICY %I ON public.%I', r.policyname, r.tablename);
  END LOOP;
END $$;

ALTER TABLE public.blog_posts          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_postings        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_media        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Public read of published content (same behaviour as before)
CREATE POLICY "Public reads published blog posts" ON public.blog_posts
  FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "Public reads active job postings" ON public.job_postings
  FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public reads active clients" ON public.clients
  FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public reads active social links" ON public.social_media
  FOR SELECT TO anon, authenticated USING (is_active = true);

-- Admin-only management
CREATE POLICY "Admins manage blog posts" ON public.blog_posts
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage job postings" ON public.job_postings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage clients" ON public.clients
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage social links" ON public.social_media
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Enquiries: anyone may submit; only admins may read, update or delete.
-- (The BEFORE INSERT trigger below also forces status = 'new'.)
CREATE POLICY "Public submits enquiries" ON public.contact_submissions
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');
CREATE POLICY "Admins read enquiries" ON public.contact_submissions
  FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "Admins update enquiries" ON public.contact_submissions
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins delete enquiries" ON public.contact_submissions
  FOR DELETE TO authenticated USING (public.is_admin());

-- ---------------------------------------------------------------------------
-- 3. Server-side input constraints on enquiries.
--    NOT VALID: enforced for new rows only, so existing rows cannot make the
--    migration fail. VALIDATE later once old rows are checked.
-- ---------------------------------------------------------------------------
ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS source_ip text;

DO $$
DECLARE c record;
BEGIN
  FOR c IN SELECT * FROM (VALUES
    ('contact_name_len',    $c$CHECK (char_length(btrim(name)) BETWEEN 1 AND 200)$c$),
    ('contact_email_fmt',   $c$CHECK (char_length(email) <= 200 AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$')$c$),
    ('contact_company_len', $c$CHECK (company IS NULL OR char_length(company) <= 200)$c$),
    ('contact_phone_len',   $c$CHECK (phone IS NULL OR char_length(phone) <= 50)$c$),
    ('contact_service_len', $c$CHECK (service IS NULL OR char_length(service) <= 100)$c$),
    ('contact_message_len', $c$CHECK (char_length(btrim(message)) BETWEEN 10 AND 5000)$c$)
  ) AS t(name, def)
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_constraint
      WHERE conname = c.name AND conrelid = 'public.contact_submissions'::regclass
    ) THEN
      EXECUTE format('ALTER TABLE public.contact_submissions ADD CONSTRAINT %I %s NOT VALID', c.name, c.def);
    END IF;
  END LOOP;
END $$;

-- ---------------------------------------------------------------------------
-- 4. Insert guard: server-controlled fields plus basic throttling.
--    LIMITATIONS (see report section 3): this is a database backstop, not a
--    complete anti-abuse system. Per-IP limits depend on proxy headers whose
--    trust must be confirmed on staging. An attacker rotating emails and IPs
--    is stopped only by the global limit, which then also blocks real users.
--    Use Cloudflare Turnstile verified in an Edge Function for bot protection.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.contact_submissions_guard()
RETURNS trigger
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  hdrs json;
  ip   text;
  xff  text;
  n    int;
BEGIN
  -- Serialise inserts so concurrent requests cannot all pass the count checks
  -- before any of them commits (READ COMMITTED would otherwise allow bursts).
  -- Each later statement takes a fresh snapshot, so it sees rows committed by
  -- the transaction that held the lock. Enquiry volume is low, so one
  -- transaction-scoped lock is acceptable.
  PERFORM pg_advisory_xact_lock(hashtext('public.contact_submissions_guard'));

  -- Server-controlled fields: callers cannot choose them.
  NEW.id         := gen_random_uuid();
  NEW.status     := 'new';
  NEW.created_at := now();
  NEW.name       := btrim(NEW.name);
  NEW.email      := lower(btrim(NEW.email));

  -- Client IP, best effort. Never trust the LEFT-most X-Forwarded-For value:
  -- the client can send its own. Prefer the header set by the edge proxy
  -- (cf-connecting-ip), otherwise the RIGHT-most XFF entry (appended by the
  -- nearest proxy). Confirm on staging what request.headers contains.
  BEGIN
    hdrs := nullif(current_setting('request.headers', true), '')::json;
  EXCEPTION WHEN others THEN
    hdrs := NULL;
  END;
  IF hdrs IS NOT NULL THEN
    ip := nullif(btrim(hdrs ->> 'cf-connecting-ip'), '');
    IF ip IS NULL THEN
      xff := hdrs ->> 'x-forwarded-for';
      IF xff IS NOT NULL THEN
        ip := nullif(btrim(regexp_replace(xff, '^.*,', '')), '');
      END IF;
    END IF;
  END IF;
  NEW.source_ip := left(ip, 64);

  SELECT count(*) INTO n FROM public.contact_submissions
   WHERE email = NEW.email AND created_at > now() - interval '1 hour';
  IF n >= 3 THEN
    RAISE EXCEPTION 'rate_limited_email' USING ERRCODE = 'P0001',
      HINT = 'Too many enquiries from this address. Please try again later.';
  END IF;

  IF NEW.source_ip IS NOT NULL THEN
    SELECT count(*) INTO n FROM public.contact_submissions
     WHERE source_ip = NEW.source_ip AND created_at > now() - interval '10 minutes';
    IF n >= 5 THEN
      RAISE EXCEPTION 'rate_limited_ip' USING ERRCODE = 'P0001',
        HINT = 'Too many enquiries. Please try again later.';
    END IF;
  END IF;

  SELECT count(*) INTO n FROM public.contact_submissions
   WHERE created_at > now() - interval '1 minute';
  IF n >= 30 THEN
    RAISE EXCEPTION 'rate_limited_global' USING ERRCODE = 'P0001',
      HINT = 'Enquiries are temporarily paused. Please email us instead.';
  END IF;

  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.contact_submissions_guard() FROM public, anon, authenticated;

DROP TRIGGER IF EXISTS contact_submissions_guard ON public.contact_submissions;
CREATE TRIGGER contact_submissions_guard
  BEFORE INSERT ON public.contact_submissions
  FOR EACH ROW EXECUTE FUNCTION public.contact_submissions_guard();

CREATE INDEX IF NOT EXISTS contact_submissions_email_created_idx ON public.contact_submissions (email, created_at DESC);
CREATE INDEX IF NOT EXISTS contact_submissions_ip_created_idx    ON public.contact_submissions (source_ip, created_at DESC);
CREATE INDEX IF NOT EXISTS contact_submissions_created_idx       ON public.contact_submissions (created_at DESC);

-- ---------------------------------------------------------------------------
-- 5. Remove the placeholder admin row seeded by the first migration.
--    public.admins is not used for authentication (Supabase Auth is).
-- ---------------------------------------------------------------------------
DELETE FROM public.admins
 WHERE username = 'admin'
   AND password_hash = '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQq';

-- ---------------------------------------------------------------------------
-- Verification (run after applying):
--   SELECT tablename, policyname, roles, cmd, qual, with_check
--     FROM pg_policies WHERE schemaname = 'public' ORDER BY 1, 2;
--   Expect: no SELECT/UPDATE/DELETE/ALL policy on contact_submissions other
--   than the three admin ones, and no policy whose qual is just 'true' for
--   the authenticated role on any of the five tables.
-- ---------------------------------------------------------------------------
