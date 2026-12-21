import type { ReactNode } from 'react';
import ButtonLink from '../ui/ButtonLink';
import Picture from './Picture';
import { PHOTOS } from '../../data/images';

interface CtaSectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  track: string;
  children?: ReactNode;
}

/** Full-width closing call to action on a dark photographic background. */
export default function CtaSection({ id, eyebrow, title, body, primary, secondary, track, children }: CtaSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 text-white" aria-labelledby={id}>
      <Picture photo={PHOTOS.cta} alt="" sizes="100vw" className="absolute inset-0 -z-20 block h-full w-full" imgClassName="h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900 via-ink-900/90 to-brand-900/75" />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="shell section">
        <div className="max-w-3xl" data-reveal="">
          {eyebrow && (
            <p className="eyebrow-light inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-leaf-300" />
              {eyebrow}
            </p>
          )}
          <h2 id={id} className="mt-4 font-display text-display-lg text-balance text-white">
            {title}
          </h2>
          {body && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{body}</div>}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={primary.href} variant="brand" track={track} arrow className="btn-lift justify-center">
              {primary.label}
            </ButtonLink>
            {secondary && (
              <ButtonLink to={secondary.href} variant="ghost-light" track={track} className="justify-center">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
