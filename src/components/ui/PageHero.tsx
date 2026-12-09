import type { ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';
import type { Crumb } from '../Seo';

interface PageHeroProps {
  /**
   * Short label above the title. It is shown only when the hero has no
   * breadcrumbs: the breadcrumb trail already names the page, and a second
   * label repeating it is decoration.
   */
  eyebrow?: string;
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
  const label = breadcrumbs ? undefined : eyebrow;
  return (
    <section className={`${bg} border-b ${dark ? 'border-line-dark' : 'border-line'}`}>
      <div className="shell pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone={dark ? 'light' : 'dark'} />}
        <div className={`grid gap-10 ${aside ? 'lg:grid-cols-12 lg:gap-16' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
            {label && <p className={`mb-5 ${dark ? 'eyebrow-light' : 'eyebrow'}`}>{label}</p>}
            <h1 className={`font-display text-display-lg text-balance ${dark ? 'text-white' : 'text-ink-900'}`}>{title}</h1>
            {lede && <div className={`mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl ${dark ? 'text-ink-300' : 'text-ink-600'}`}>{lede}</div>}
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5 lg:pt-2">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
