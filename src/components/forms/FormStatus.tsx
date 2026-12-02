import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { CONTACT } from '../../lib/site';

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function SuccessPanel({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <div role="status" aria-live="polite" className="border border-leaf-500/40 bg-leaf-100/50 p-8">
      <CheckCircle2 aria-hidden="true" className="h-7 w-7 text-leaf-700" />
      <h3 className="mt-4 font-display text-display-sm text-ink-900">{title}</h3>
      <p className="mt-3 leading-relaxed text-ink-700">{body}</p>
      <button type="button" onClick={onReset} className="btn-secondary mt-6">
        Send another enquiry
      </button>
    </div>
  );
}

export function ErrorBanner({ mailtoHref }: { mailtoHref: string }) {
  return (
    <div role="alert" className="flex gap-3 border border-red-300 bg-red-50 p-4 text-[0.95rem] text-red-900">
      <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
      <p>
        We could not send your enquiry just now. Your details are still in the form. Please try again, or{' '}
        <a href={mailtoHref} className="font-medium underline underline-offset-2">
          email it to {CONTACT.email}
        </a>{' '}
        instead.
      </p>
    </div>
  );
}
