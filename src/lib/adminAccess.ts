import { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

/**
 * Admin access state for the /admin route.
 *
 * Security model: Row Level Security in Supabase is the real boundary
 * (supabase/migrations/20261202120000_harden_admin_and_enquiries.sql). This
 * hook only decides what the browser renders, and it FAILS CLOSED: the
 * dashboard is shown only when the is_admin() RPC returns exactly `true`.
 *
 * - No session              -> 'signed-out' (route redirects to /admin/login)
 * - is_admin() === true     -> 'admin'
 * - is_admin() === false    -> 'denied' (no dashboard, no data requests)
 * - RPC error / network     -> 'error'  (no dashboard; legitimate admins are
 *                              NOT signed out, they can retry)
 */
export type AdminAccess =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'checking' }
  | { status: 'admin'; email: string | null }
  | { status: 'denied'; email: string | null }
  | { status: 'error'; message: string };

export type RoleResult = 'admin' | 'denied' | 'error';

/** Pure mapping from the RPC response to a decision. Exported for tests. */
export function interpretRoleResponse(data: unknown, error: unknown): RoleResult {
  if (error) return 'error';
  if (data === true) return 'admin';
  if (data === false) return 'denied';
  // Anything else (null, strings, objects) is not proof of admin rights.
  return 'error';
}

export async function checkAdminRole(): Promise<RoleResult> {
  try {
    const { data, error } = await supabase.rpc('is_admin');
    if (error) console.warn('Admin role check failed:', error.message);
    return interpretRoleResponse(data, error);
  } catch (err) {
    console.warn('Admin role check failed:', err instanceof Error ? err.message : err);
    return 'error';
  }
}

export function useAdminAccess() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [access, setAccess] = useState<AdminAccess>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const checkedFor = useRef<string | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // 1. Track the session. The auth callback only stores the session: it never
  //    calls Supabase itself (supabase-js can deadlock if it does) and never
  //    grants access, so it cannot bypass the role check or cause a loop.
  useEffect(() => {
    let active = true;
    supabase.auth
      .getSession()
      .then(({ data }) => active && setSession(data.session))
      .catch(() => active && setSession(null));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      if (active) setSession(next);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // 2. Verify the role whenever the signed-in user changes (not on token
  //    refreshes or repeated auth events for the same user), or on Retry.
  //    A result is applied only if it still belongs to the latest check, so a
  //    re-render cannot cancel a check without starting another one.
  const ready = session !== undefined;
  const userId = session?.user?.id ?? null;
  const email = session?.user?.email ?? null;
  useEffect(() => {
    if (!ready) return;
    if (!userId) {
      checkedFor.current = null;
      setAccess({ status: 'signed-out' });
      return;
    }
    const key = `${userId}:${attempt}`;
    if (checkedFor.current === key) return;
    checkedFor.current = key;
    setAccess({ status: 'checking' });
    checkAdminRole().then((result) => {
      if (!mounted.current || checkedFor.current !== key) return;
      if (result === 'admin') setAccess({ status: 'admin', email });
      else if (result === 'denied') setAccess({ status: 'denied', email });
      else setAccess({ status: 'error', message: 'We could not verify admin access. Check your connection and try again.' });
    });
  }, [ready, userId, email, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const signOut = useCallback(async () => {
    await supabase.auth.signOut().catch(() => undefined);
    setSession(null);
  }, []);

  return { access, retry, signOut };
}
