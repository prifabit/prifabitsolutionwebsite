#!/usr/bin/env bash
# Concurrency test for supabase/migrations/20261202120000_harden_admin_and_enquiries.sql
# on a throwaway LOCAL PostgreSQL 16 cluster with several real connections.
#
# LOCAL EMULATION ONLY. This is not Supabase: the anon/authenticated roles,
# auth.users, auth.uid() and request.headers are emulated the same way as in
# hardening.test.mjs. It never connects to a remote database, and it deletes
# its cluster when it finishes. It exists because PGlite has one connection
# and cannot exercise the advisory lock in the insert guard.
#
# Needs the PostgreSQL 16 server binaries (initdb, pg_ctl). Run:
#   npm run test:db:concurrency
set -euo pipefail

PGBIN="${PGBIN:-/usr/lib/postgresql/16/bin}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
MIG="$ROOT/supabase/migrations"
WORK="$(mktemp -d /tmp/prifab-pg-XXXXXX)"
PORT="${PGTEST_PORT:-54329}"
PARALLEL="${PGTEST_PARALLEL:-20}"
RUN_AS=()
if [ "$(id -u)" = "0" ]; then
  chown postgres "$WORK"
  RUN_AS=(su postgres -s /bin/bash -c)
fi
run() { if [ ${#RUN_AS[@]} -gt 0 ]; then "${RUN_AS[@]}" "$*"; else bash -c "$*"; fi; }
cleanup() { run "$PGBIN/pg_ctl -D $WORK/data -m immediate stop" >/dev/null 2>&1 || true; rm -rf "$WORK"; }
trap cleanup EXIT

run "$PGBIN/initdb -D $WORK/data -U postgres -A trust" >/dev/null
run "$PGBIN/pg_ctl -D $WORK/data -o '-p $PORT -k $WORK -c listen_addresses= -c max_connections=100' -l $WORK/log -w start" >/dev/null
PSQL=(psql -h "$WORK" -p "$PORT" -U postgres -d postgres -v ON_ERROR_STOP=1 -qAtX)

pass=0; fail=0
check() { if [ "$2" = "$3" ]; then echo "PASS  $1  :: $2"; pass=$((pass+1)); else echo "FAIL  $1  :: got $2, expected $3"; fail=$((fail+1)); fi; }

# Emulate the parts of Supabase the migrations rely on (same as hardening.test.mjs).
"${PSQL[@]}" <<'SQL'
CREATE EXTENSION IF NOT EXISTS pgcrypto;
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
INSERT INTO auth.users VALUES ('11111111-1111-1111-1111-111111111111','admin@x.test');
SQL
for f in 20250704092917_bright_palace.sql 20250829074225_heavy_villa.sql; do
  { echo 'SET ROLE owner_role;'; cat "$MIG/$f"; } | "${PSQL[@]}" >/dev/null
done
# PGTEST_HARDENING can point at a modified copy, for example to show that the
# test detects a race when the advisory lock is removed.
HARDENING="${PGTEST_HARDENING:-$MIG/20261202120000_harden_admin_and_enquiries.sql}"
{ echo 'SET ROLE owner_role; BEGIN;'; cat "$HARDENING"; echo 'COMMIT;'; } | "${PSQL[@]}" >/dev/null 2>&1
echo "Migrations applied to local PostgreSQL $("${PSQL[@]}" -c 'SHOW server_version')"

# One anonymous enquiry per connection, all started at once.
insert_as_anon() { # email ip
  $PSQL_CMD -c "SELECT set_config('request.headers', '{\"cf-connecting-ip\":\"$2\"}', false); SET ROLE anon;" \
    -c "INSERT INTO public.contact_submissions (name, email, message) VALUES ('Visitor', '$1', 'We would like to discuss a new web application.');" >/dev/null 2>&1 \
    && echo stored || echo rejected
}
export -f insert_as_anon
export PSQL_CMD="${PSQL[*]}"
parallel() { # attempts email-pattern ip-pattern  (%d becomes the attempt number)
  for i in $(seq 1 "$1"); do echo "${2//%d/$i} ${3//%d/$i}"; done \
    | xargs -P "$PARALLEL" -n 2 bash -c 'insert_as_anon "$0" "$1"' | sort | uniq -c
}
count() { "${PSQL[@]}" -c "$1"; }

echo "-- 20 simultaneous enquiries from one email address (limit 3 per hour)"
parallel 20 'same@x.test' '10.1.0.%d'
check 'Concurrent: one email, 20 parallel inserts, at most 3 stored' "$(count "SELECT count(*) FROM public.contact_submissions WHERE email = 'same@x.test'")" 3

echo "-- 20 simultaneous enquiries from one IP address (limit 5 per 10 minutes)"
parallel 20 'ip%d@x.test' '192.0.2.77'
check 'Concurrent: one IP, 20 parallel inserts, at most 5 stored' "$(count "SELECT count(*) FROM public.contact_submissions WHERE source_ip = '192.0.2.77'")" 5

echo "-- 40 simultaneous enquiries from different emails and IPs (limit 30 per minute in total)"
parallel 40 'g%d@x.test' '198.51.100.%d'
check 'Concurrent: 40 parallel distinct inserts, total in the last minute capped at 30' "$(count "SELECT count(*) FROM public.contact_submissions WHERE created_at > now() - interval '1 minute'")" 30

check 'Every stored row has status new and a server-set source_ip' "$(count "SELECT count(*) FROM public.contact_submissions WHERE status <> 'new' OR source_ip IS NULL")" 0
check 'Anon still reads no enquiries after the concurrent run' "$("${PSQL[@]}" -c "SET ROLE anon;" -c "SELECT count(*) FROM public.contact_submissions")" 0

echo
echo "$pass/$((pass+fail)) passed (local PostgreSQL emulation, not Supabase)"
[ "$fail" = 0 ]
