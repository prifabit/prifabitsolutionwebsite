import ButtonLink from './ButtonLink';
import { CTAS } from '../../lib/site';

interface CtaBandProps {
  title?: string;
  body?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  location: string;
}

/** Closing call to action used at the end of most pages. */
export default function CtaBand({
  title = 'Tell us what you need to build',
  body = 'Describe the software, the business problem or the team you need. We will reply by email to arrange a conversation with someone technical.',
  primary = { label: CTAS.consultation.label, to: CTAS.consultation.href },
  secondary = { label: 'Explore our services', to: '/services' },
  location,
}: CtaBandProps) {
  return (
    <section className="bg-ink-900 text-white">
      <div className="shell section grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow-light">Next step</p>
          <h2 className="mt-4 font-display text-display-md text-balance text-white">{title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <ButtonLink to={primary.to} variant="brand" track={location} arrow>
            {primary.label}
          </ButtonLink>
          <ButtonLink to={secondary.to} variant="ghost-light" track={location}>
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
