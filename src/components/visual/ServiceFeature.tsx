import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import SectionHeading from '../ui/SectionHeading';
import Picture from './Picture';
import type { Photo } from '../../data/images';

export interface FeatureItem {
  title: string;
  body?: string;
}

interface ServiceFeatureProps {
  id: string;
  eyebrow: string;
  title: string;
  body: ReactNode;
  items: FeatureItem[];
  /** Numbered steps instead of ticks. */
  ordered?: boolean;
  photo: Photo;
  imageSide?: 'left' | 'right';
  tone?: 'white' | 'paper' | 'ink';
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** A third, quieter link under the buttons. */
  tertiary?: { label: string; href: string };
  /** Extra content under the intro, above the list. */
  extra?: ReactNode;
  note?: ReactNode;
  /** Small panel layered over the photo. */
  badge?: ReactNode;
  caption?: string;
  track: string;
}

/**
 * Split feature band: a large photo with a layered panel on one side, the
 * pitch and a two-column list on the other. Used for the pillar features on
 * the homepage; alternate `imageSide` and `tone` for rhythm.
 */
export default function ServiceFeature({ id, eyebrow, title, body, items, ordered, photo, imageSide = 'left', tone = 'white', primary, secondary, tertiary, extra, note, badge, caption, track }: ServiceFeatureProps) {
  const dark = tone === 'ink';
  const bg = dark ? 'bg-ink-900 text-white' : tone === 'paper' ? 'bg-paper' : 'bg-white';
  const List = ordered ? 'ol' : 'ul';
  return (
    <section className={`section relative overflow-hidden ${bg}`} aria-labelledby={id}>
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <figure className={`relative lg:col-span-6 ${imageSide === 'right' ? 'lg:order-2' : ''}`} data-reveal="">
          <div aria-hidden="true" className={`absolute -inset-3 rounded-[14px] sm:-inset-4 ${imageSide === 'right' ? 'translate-x-3 translate-y-3' : '-translate-x-3 translate-y-3'} ${dark ? 'bg-brand-500/15' : 'bg-brand-50'}`} />
          <div className="img-zoom relative overflow-hidden rounded-card shadow-panel">
            <Picture photo={photo} sizes="(min-width: 1024px) 46vw, 92vw" className="block" imgClassName="aspect-[3/2] h-auto w-full object-cover" />
          </div>
          {badge && <div className="relative -mt-10 ml-4 mr-4 sm:absolute sm:-bottom-6 sm:right-6 sm:ml-0 sm:mr-0 sm:mt-0 sm:max-w-[17rem]">{badge}</div>}
          {caption && <figcaption className={`mt-3 text-xs sm:mt-10 ${dark ? 'text-ink-400' : 'text-ink-500'}`}>{caption}</figcaption>}
        </figure>
        <div className="lg:col-span-6" data-reveal="" data-reveal-delay="120">
          <SectionHeading tone={dark ? 'light' : 'dark'} eyebrow={eyebrow} title={<span id={id}>{title}</span>} intro={body} />
          {extra}
          <List className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={it.title} className={`flex gap-3 rounded-card border p-3.5 ${dark ? 'border-white/10 bg-white/[0.04]' : 'border-line bg-white'}`}>
                <span aria-hidden="true" className={`mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold ${dark ? 'bg-brand-500 text-ink-900' : 'bg-leaf-100 text-leaf-700'}`}>
                  {ordered ? i + 1 : <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span>
                  <span className={`block font-semibold leading-snug ${dark ? 'text-white' : 'text-ink-900'}`}>{it.title}</span>
                  {it.body && <span className={`mt-1 block text-sm leading-relaxed ${dark ? 'text-ink-300' : 'text-ink-600'}`}>{it.body}</span>}
                </span>
              </li>
            ))}
          </List>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink to={primary.href} variant={dark ? 'brand' : 'primary'} track={track} arrow className="btn-lift">
              {primary.label}
            </ButtonLink>
            {secondary && (
              <ButtonLink to={secondary.href} variant={dark ? 'ghost-light' : 'secondary'} track={track}>
                {secondary.label}
              </ButtonLink>
            )}
          </div>
          {tertiary && (
            <div className="mt-5">
              <ButtonLink to={tertiary.href} variant="arrow" track={track} className={dark ? 'text-white hover:text-brand-300' : ''}>
                {tertiary.label}
              </ButtonLink>
            </div>
          )}
          {note && <p className={`mt-6 max-w-xl text-sm leading-relaxed ${dark ? 'text-ink-400' : 'text-ink-500'}`}>{note}</p>}
        </div>
      </div>
    </section>
  );
}
