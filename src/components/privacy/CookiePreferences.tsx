import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { COOKIE_CONSENT } from '../../config/cookieConsent';
import type { ConsentChoices, ConsentRecord } from '../../lib/cookieConsent';

interface Props {
  current: ConsentRecord | null;
  onSave: (choices: ConsentChoices) => void;
  onAcceptAll: () => void;
  onRejectOptional: () => void;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const savedOn = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

/**
 * Cookie preferences dialog. Modal, with focus kept inside and Escape to
 * close (closing saves nothing).
 * Optional switches start from the stored choice, or off when there is none.
 */
export default function CookiePreferences({ current, onSave, onAcceptAll, onRejectOptional, onClose }: Props) {
  const [choices, setChoices] = useState<ConsentChoices>(current?.choices ?? { analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Focus the heading on open and lock page scroll. The container
  // (CookieConsent) returns focus to the opener when the dialog closes.
  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    titleRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !dialogRef.current) return;
    const items = [...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const status = current
    ? `Your current choice, saved on ${savedOn(current.timestamp)}: analytics cookies ${current.choices.analytics ? 'allowed' : 'not allowed'}.`
    : 'You have not made a choice yet. Optional cookies stay off until you allow them.';

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-900/50 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cc-prefs-title"
        aria-describedby="cc-prefs-intro"
        onKeyDown={onKeyDown}
        className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t bg-white shadow-panel sm:max-h-[88vh] sm:max-w-xl sm:rounded"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
          <h2 id="cc-prefs-title" ref={titleRef} tabIndex={-1} className="font-display text-display-sm text-ink-900 outline-none">
            Cookie preferences
          </h2>
          <button type="button" onClick={onClose} aria-label="Close cookie preferences" className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded text-ink-600 hover:bg-paper hover:text-ink-900">
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          <p id="cc-prefs-intro" className="text-[0.95rem] leading-relaxed text-ink-600">
            Choose which cookies PriFab may use. Strictly necessary cookies are always on. Optional cookies stay off unless you switch them on, and you can change your choice at any time from Cookie settings at the bottom of every page.{' '}
            <Link to={COOKIE_CONSENT.policyPath} onClick={onClose} className="font-medium text-brand-700 underline underline-offset-2">
              Read the Cookie Policy
            </Link>
          </p>
          <p className="mt-3 rounded bg-paper px-3 py-2 text-sm text-ink-700" data-testid="cc-status">
            {status}
          </p>

          <ul className="mt-5 divide-y divide-line border-y border-line">
            {COOKIE_CONSENT.categories.map((c) => {
              const switchable = c.active && !c.required;
              const id = `cc-${c.id}`;
              return (
                <li key={c.id} className="py-4" data-category={c.id}>
                  <div className="flex items-center justify-between gap-4">
                    {switchable ? (
                      <label htmlFor={id} className="font-semibold text-ink-900">
                        {c.title} cookies
                      </label>
                    ) : (
                      <h3 className="font-semibold text-ink-900">{c.title} cookies</h3>
                    )}
                    {c.required ? (
                      <span className="shrink-0 rounded-sm bg-paper px-2 py-1 text-xs font-medium text-ink-700">Always active</span>
                    ) : switchable ? (
                      <span className="relative inline-flex shrink-0 items-center">
                        <input
                          id={id}
                          type="checkbox"
                          role="switch"
                          aria-describedby={`${id}-desc`}
                          checked={choices[c.id as keyof ConsentChoices]}
                          onChange={(e) => setChoices((s) => ({ ...s, [c.id]: e.target.checked }))}
                          className="peer h-7 w-12 cursor-pointer appearance-none rounded-full bg-ink-300 transition-colors checked:bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 motion-reduce:transition-none"
                        />
                        <span aria-hidden="true" className="pointer-events-none absolute left-1 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5 motion-reduce:transition-none" />
                        <span aria-hidden="true" className="ml-2 w-7 text-sm text-ink-600">
                          {choices[c.id as keyof ConsentChoices] ? 'On' : 'Off'}
                        </span>
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-sm bg-paper px-2 py-1 text-xs font-medium text-ink-700">Not used</span>
                    )}
                  </div>
                  <p id={`${id}-desc`} className="mt-2 text-sm leading-relaxed text-ink-600">
                    {c.description}
                  </p>
                  {c.id === 'analytics' && !c.active && <p className="mt-2 text-sm text-ink-500">Analytics is not enabled on this website at present, so there is nothing to switch on.</p>}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-line px-5 py-4 sm:flex sm:justify-end sm:px-7">
          <button type="button" className="btn-secondary !px-4 !py-2.5 justify-center" onClick={onRejectOptional}>
            Reject optional
          </button>
          <button type="button" className="btn-secondary !px-4 !py-2.5 justify-center" onClick={onAcceptAll}>
            Accept all
          </button>
          <button type="button" className="btn-primary col-span-2 !px-4 !py-2.5 justify-center sm:order-last" onClick={() => onSave(choices)}>
            Save my preferences
          </button>
        </div>
      </div>
    </div>
  );
}
