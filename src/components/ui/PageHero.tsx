import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';
import type { Crumb } from '../Seo';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  tone?: 'paper' | 'ink' | 'white';
}

/** Standard inner-page hero: editorial, left-aligned, optional right column. */
export default function PageHero({ eyebrow, title, lede, breadcrumbs, children, aside, tone = 'paper' }: PageHeroProps) {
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
