import type { ReactNode } from 'react';
import ErrorBoundary from '../common/ErrorBoundary';
import AdminUnavailable from './AdminUnavailable';
import { isSupabaseConfigured } from '../../lib/supabaseConfig';

/**
 * Wraps /admin and /admin/login. Without Supabase settings the admin code is
 * never loaded (it cannot work and would fail on import); a clear message is
 * shown instead. Any later load or render failure is caught too. This never
 * grants access: authentication and is_admin() are unchanged.
 */
export default function AdminRoute({ children }: { children: ReactNode }) {
  if (!isSupabaseConfigured()) return <AdminUnavailable reason="not-configured" />;
  return <ErrorBoundary fallback={<AdminUnavailable reason="load-failed" />}>{children}</ErrorBoundary>;
}
