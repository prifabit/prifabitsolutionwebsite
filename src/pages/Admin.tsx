import { Navigate } from 'react-router-dom';
import AdminDashboard from '../components/AdminDashboard';
import { useAdminAccess } from '../lib/adminAccess';

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div role="alert" className="w-full max-w-md rounded border border-line bg-white p-7 shadow-panel">
        <h1 className="text-xl font-semibold text-ink-900">{title}</h1>
        <div className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{children}</div>
      </div>
    </div>
  );
}

/**
 * /admin. Renders the dashboard only after is_admin() returns exactly true.
 * Database RLS remains the authoritative control; this is defence in depth.
 */
export default function Admin() {
  const { access, retry, signOut } = useAdminAccess();

  switch (access.status) {
    case 'loading':
    case 'checking':
      return (
        <div className="flex min-h-screen items-center justify-center bg-paper" role="status" aria-live="polite">
          <p className="text-sm text-ink-500">Verifying access…</p>
        </div>
      );
    case 'signed-out':
      return <Navigate to="/admin/login" replace />;
    case 'admin':
      return <AdminDashboard onLogout={signOut} />;
    case 'denied':
      return (
        <Panel title="No admin access">
          <p>
            {access.email ? <strong className="font-medium text-ink-900">{access.email}</strong> : 'This account'} is signed in but is not on the admin list. Ask an existing administrator to add it.
          </p>
          <button type="button" onClick={signOut} className="btn-primary mt-6">
            Sign out
          </button>
        </Panel>
      );
    case 'error':
      return (
        <Panel title="Could not verify access">
          <p>{access.message} You are still signed in.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={retry} className="btn-primary">
              Try again
            </button>
            <button type="button" onClick={signOut} className="btn-secondary">
              Sign out
            </button>
          </div>
        </Panel>
      );
  }
}
