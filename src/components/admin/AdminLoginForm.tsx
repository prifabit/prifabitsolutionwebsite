import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { signInWithPassword } from '../../lib/supabase';

interface Props {
  /** Called after Supabase accepts the credentials. Admin rights are checked separately by /admin. */
  onSignedIn: () => void;
}

/**
 * The only admin sign-in form. Signing in proves identity, not authorisation:
 * the /admin route verifies the role with is_admin() before showing anything.
 */
export default function AdminLoginForm({ onSignedIn }: Props) {
  const [fields, setFields] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }));
    // Editing only clears the message. It never changes authentication state.
    if (error) setError('');
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const { data, error: authError } = await signInWithPassword(fields.email.trim(), fields.password);
      if (authError || !data.session) {
        setError(authError?.message || 'Sign-in failed. Check your email and password.');
        return;
      }
      onSignedIn();
    } catch {
      setError('Sign-in is unavailable right now. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4 py-12">
      <div className="w-full max-w-sm">
        <img src="/prifab-logo.png" srcSet="/prifab-logo.png 1x, /prifab-logo@2x.png 2x" alt="PriFab IT Solutions" width={148} height={41} className="mx-auto h-10 w-auto" />
        <div className="mt-8 rounded border border-line bg-white p-7 shadow-panel">
          <h1 className="text-xl font-semibold text-ink-900">Admin sign in</h1>
          <p className="mt-1 text-sm text-ink-500">Internal content and enquiry management.</p>
          <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="admin-email" className="field-label">Email</label>
              <input id="admin-email" name="email" type="email" autoComplete="username" required className="field" value={fields.email} onChange={onChange} aria-describedby={error ? 'admin-login-error' : undefined} />
            </div>
            <div>
              <label htmlFor="admin-password" className="field-label">Password</label>
              <div className="relative">
                <input id="admin-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required className="field pr-12" value={fields.password} onChange={onChange} aria-describedby={error ? 'admin-login-error' : undefined} />
                <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-500 hover:text-ink-900" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && (
              <p id="admin-login-error" role="alert" className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy || !fields.email || !fields.password} className="btn-primary w-full">
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
        <p className="mt-6 text-center text-sm text-ink-500">
          <a href="/" className="hover:text-ink-900">Back to prifabit.com</a>
        </p>
      </div>
    </div>
  );
}
