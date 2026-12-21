import { Link } from 'react-router-dom';

type Reason = 'not-configured' | 'load-failed';

const COPY: Record<Reason, { title: string; body: string }> = {
  'not-configured': {
    title: 'Website administration is not available yet',
    body: 'Blog and website administration have not been connected to their database on this version of the site, so sign-in is switched off. Nothing is wrong with the public website.',
  },
  'load-failed': {
    title: 'Website administration could not be loaded',
    body: 'Something went wrong while opening the administration area. Reload the page to try again. If it keeps happening, contact your website developer.',
  },
};

/** Shown on /admin routes instead of a blank page. Contains no technical details. */
export default function AdminUnavailable({ reason }: { reason: Reason }) {
  const { title, body } = COPY[reason];
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-paper px-4 py-16">
      <div role="alert" className="w-full max-w-lg rounded border border-line bg-white p-7 shadow-panel">
        <h1 className="text-xl font-semibold text-ink-900">{title}</h1>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-600">{body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {reason === 'load-failed' && (
            <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
              Reload
            </button>
          )}
          <Link to="/" className="btn-secondary">
            Go to the homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
