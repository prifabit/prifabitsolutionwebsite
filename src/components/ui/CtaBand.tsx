import ButtonLink from './ButtonLink';
import { CTAS } from '../../lib/site';

interface CtaBandProps {
  title?: string;
  body?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  location: string;
}

/**
 * Closing call to action used at the end of most pages. It is a light band:
 * the footer below is dark, and two dark blocks in a row make one long,
 * heavy area at the end of every page.
 */
export default function CtaBand({
  title = 'Tell us what you need to build',
  body = 'Describe the software, the business problem or the team you need. We will reply by email to arrange a conversation with someone technical.',
  primary = { label: CTAS.consultation.label, to: CTAS.consultation.href },
  secondary = { label: 'Explore our services', to: '/services' },
  location,
}: CtaBandProps) {
  return (
    <section className="border-t border-line bg-paper">
      <div className="shell grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <h2 className="font-display text-display-md text-balance text-ink-900">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <ButtonLink to={primary.to} track={location} arrow>
            {primary.label}
          </ButtonLink>
          <ButtonLink to={secondary.to} variant="secondary" track={location}>
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
