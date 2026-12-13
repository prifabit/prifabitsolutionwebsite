import type { ReactNode } from 'react';
import { Mail } from 'lucide-react';
import { CONTACT } from '../../lib/site';

interface Props {
  id?: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** What happens after the form is sent, in order. */
  next: string[];
  children: ReactNode;
}

/** Enquiry block at the foot of each pillar page: context on the left, form on the right. */
export default function EnquirySection({ id = 'enquiry', eyebrow, title, intro, next, children }: Props) {
  return (
    <section id={id} className="section scroll-mt-20 border-t border-line bg-paper" aria-labelledby={`${id}-h`}>
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-h`} className="mt-4 font-display text-display-md text-balance">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">{intro}</p>
          <h3 className="mt-10 font-semibold text-ink-900">What happens next</h3>
          <ol className="mt-4 space-y-3">
            {next.map((n, i) => (
              <li key={n} className="grid grid-cols-[1.75rem_1fr] text-[0.95rem] leading-relaxed text-ink-700">
                <span className="font-semibold text-brand-700">{i + 1}.</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex items-center gap-2 text-sm text-ink-600">
            <Mail aria-hidden="true" className="h-4 w-4 text-brand-700" />
            Prefer email?{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-ink-900 underline underline-offset-2 hover:text-brand-700">
              {CONTACT.email}
            </a>
          </p>
        </div>
        <div className="rounded border border-line bg-white p-6 sm:p-8 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
