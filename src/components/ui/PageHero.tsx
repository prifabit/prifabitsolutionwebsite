import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';
import Picture from '../visual/Picture';
import PillarIcon from '../visual/PillarIcon';
import type { Crumb } from '../Seo';
import type { Photo } from '../../data/images';
import type { PillarId } from '../../data/pillars';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  tone?: 'paper' | 'ink' | 'white';
  /** Photographic hero (service pages): a dark band over a full-width photo. */
  photo?: Photo;
  /** Shows the pillar icon beside the eyebrow. */
  pillar?: PillarId;
}

/** Standard inner-page hero: editorial, left-aligned, optional right column. */
export default function PageHero({ eyebrow, title, lede, breadcrumbs, children, aside, tone = 'paper', photo, pillar }: PageHeroProps) {
  if (photo) {
    return (
      <section className="relative isolate overflow-hidden bg-ink-900 text-white">
        <Picture photo={photo} sizes="100vw" eager className="absolute inset-0 -z-20 block h-full w-full" imgClassName="h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900 via-ink-900/90 to-ink-900/55" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_0%_100%,rgba(5,173,201,0.25),transparent_70%)]" />
        <div className="shell pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" />}
          <div className={`grid gap-10 ${aside ? 'lg:grid-cols-12 lg:gap-16' : ''}`}>
            <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-3.5 text-sm font-semibold text-white backdrop-blur-sm">
                {pillar && (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-ink-900">
                    <PillarIcon pillar={pillar} className="h-3.5 w-3.5" />
                  </span>
                )}
                {eyebrow}
              </p>
              <h1 className="mt-6 font-display text-display-xl text-balance text-white">{title}</h1>
              {lede && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{lede}</div>}
              {children && <div className="hero-dark-actions mt-9 flex flex-wrap gap-3">{children}</div>}
            </div>
            {aside && <div className="hero-dark-aside lg:col-span-5 lg:pt-6">{aside}</div>}
          </div>
        </div>
      </section>
    );
  }
  const dark = tone === 'ink';
  const bg = dark ? 'bg-ink-900 text-white' : tone === 'white' ? 'bg-white' : 'bg-paper';
  return (
    <section className={`${bg} border-b ${dark ? 'border-line-dark' : 'border-line'}`}>
      <div className="shell pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone={dark ? 'light' : 'dark'} />}
        <div className={`grid gap-10 ${aside ? 'lg:grid-cols-12 lg:gap-16' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            <p className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>
            <h1 className={`mt-5 font-display text-display-lg text-balance ${dark ? 'text-white' : 'text-ink-900'}`}>{title}</h1>
            {lede && <div className={`mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl ${dark ? 'text-ink-300' : 'text-ink-600'}`}>{lede}</div>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5 lg:pt-10">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
