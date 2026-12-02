/*
  # Harden admin access and public enquiries  (NOT YET APPLIED)

  Review on a staging project first. Apply with `supabase db push` or the SQL
  editor only after PriFab approves. Nothing in this file has been run against
  the live database.

  Problems this fixes (see docs/PROFESSIONAL_WEBSITE_AUDIT.md, P0-1 to P0-3):
  1. is_admin() returned true for ANY signed-in user, and every "manage"
     policy used `TO authenticated USING (true)`. If e-mail sign-ups are
     enabled on the project (Supabase default), anyone could create an
     account, read every enquiry and edit blog posts, jobs and clients.
  2. contact_submissions accepted any payload from anon (no length limits,
     caller could set `status`), with no rate limiting.
  3. A placeholder admin row with a dummy password hash was seeded.

  Before applying:
  - Insert each real admin's auth user id into public.admin_users (step 1).
  - Disable public sign-ups: Dashboard > Authentication > Providers > Email >
    "Allow new users to sign up" = off.
*/

-- 1. Explicit admin allow-list -------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
-- No policies: only the service role (dashboard / SQL editor) can manage it.

-- Example (run manually with the real user id from Authentication > Users):
-- INSERT INTO public.admin_users (user_id) VALUES ('00000000-0000-0000-0000-000000000000');

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid());
$$;
REVOKE ALL ON FUNCTION public.is_admin() FROM public;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- 2. Replace "any authenticated user" policies with admin-only ones -----
DROP POLICY IF EXISTS "Authenticated users can manage blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Authenticated users can manage job postings" ON public.job_postings;
DROP POLICY IF EXISTS "Authenticated users can manage clients" ON public.clients;
DROP POLICY IF EXISTS "Authenticated users can manage social media" ON public.social_media;
DROP POLICY IF EXISTS "Authenticated users can read contact submissions" ON public.contact_submissions;

CREATE POLICY "Admins manage blog posts" ON public.blog_posts
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage job postings" ON public.job_postings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage clients" ON public.clients
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins manage social media" ON public.social_media
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins read enquiries" ON public.contact_submissions
  FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "Admins update enquiries" ON public.contact_submissions
  FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins delete enquiries" ON public.contact_submissions
  FOR DELETE TO authenticated USING (public.is_admin());

-- 3. Constrain public enquiry inserts -----------------------------------
ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS source_ip text;

ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_name_len    CHECK (char_length(name) BETWEEN 1 AND 200) NOT VALID,
  ADD CONSTRAINT contact_email_fmt   CHECK (char_length(email) <= 200 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$') NOT VALID,
  ADD CONSTRAINT contact_company_len CHECK (company IS NULL OR char_length(company) <= 200) NOT VALID,
  ADD CONSTRAINT contact_phone_len   CHECK (phone IS NULL OR char_length(phone) <= 50) NOT VALID,
  ADD CONSTRAINT contact_service_len CHECK (service IS NULL OR char_length(service) <= 100) NOT VALID,
  ADD CONSTRAINT contact_message_len CHECK (char_length(message) BETWEEN 10 AND 5000) NOT VALID;

DROP POLICY IF EXISTS "Anyone can insert contact submissions" ON public.contact_submissions;
CREATE POLICY "Public can submit enquiries" ON public.contact_submissions
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new');

-- Server-side normalisation and rate limiting. Runs as the table owner so it
-- can count recent rows without giving anon SELECT access.
CREATE OR REPLACE FUNCTION public.contact_submissions_guard()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  hdrs json;
  ip text;
  recent_ip int;
  recent_email int;
  recent_all int;
BEGIN
  -- Force server-controlled fields.
  NEW.status := 'new';
  NEW.created_at := now();
  NEW.name := btrim(NEW.name);
  NEW.email := lower(btrim(NEW.email));

  -- Client IP from the API gateway (best effort; may be null in SQL editor).
  BEGIN
    hdrs := current_setting('request.headers', true)::json;
    ip := split_part(coalesce(hdrs ->> 'x-forwarded-for', hdrs ->> 'cf-connecting-ip', ''), ',', 1);
  EXCEPTION WHEN others THEN
    ip := NULL;
  END;
  NEW.source_ip := nullif(btrim(ip), '');

  SELECT count(*) INTO recent_email FROM public.contact_submissions
   WHERE email = NEW.email AND created_at > now() - interval '1 hour';
  IF recent_email >= 3 THEN
    RAISE EXCEPTION 'Too many enquiries from this address. Please try again later.' USING ERRCODE = 'P0001';
  END IF;

  IF NEW.source_ip IS NOT NULL THEN
    SELECT count(*) INTO recent_ip FROM public.contact_submissions
     WHERE source_ip = NEW.source_ip AND created_at > now() - interval '10 minutes';
    IF recent_ip >= 5 THEN
      RAISE EXCEPTION 'Too many enquiries. Please try again later.' USING ERRCODE = 'P0001';
    END IF;
  END IF;

  -- Global circuit breaker against floods.
  SELECT count(*) INTO recent_all FROM public.contact_submissions
   WHERE created_at > now() - interval '1 minute';
  IF recent_all >= 30 THEN
    RAISE EXCEPTION 'Enquiries are temporarily paused. Please email us instead.' USING ERRCODE = 'P0001';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS contact_submissions_guard ON public.contact_submissions;
CREATE TRIGGER contact_submissions_guard
  BEFORE INSERT ON public.contact_submissions
  FOR EACH ROW EXECUTE FUNCTION public.contact_submissions_guard();

CREATE INDEX IF NOT EXISTS contact_submissions_email_created_idx ON public.contact_submissions (email, created_at DESC);
CREATE INDEX IF NOT EXISTS contact_submissions_ip_created_idx ON public.contact_submissions (source_ip, created_at DESC);

-- 4. Remove the placeholder admin row seeded by the first migration -------
-- The admins table is not used for authentication (Supabase Auth is).
DELETE FROM public.admins WHERE username = 'admin' AND password_hash LIKE '$2b$10$rOzJqQqQ%';
