import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';

/*
 * Homepage hero carousel.
 * - All slides are stacked in one grid cell, so the hero is as tall as the
 *   tallest slide from the first paint: no layout shift when slides change.
 * - The first slide is visible in the server/initial render; nothing waits for JS.
 * - Autoplay (7 s) only starts when the user has not asked for reduced motion,
 *   pauses while the carousel is hovered or has focus, and can be stopped with
 *   the pause button (WCAG 2.2.2).
 * - Previous/next buttons, slide picker buttons and Left/Right arrow keys.
 * - Inactive slides are aria-hidden and inert, so their links are not tabbable.
 */

export interface HeroSlide {
  id: string;
  label: string; // short name used by the slide picker
  eyebrow: string;
  title: string;
  body: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
  visual: ReactNode;
}

const INTERVAL = 7000;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export default function HeroCarousel({ slides, heading }: { slides: HeroSlide[]; heading: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true); // user-controlled
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLElement>(null);

  const count = slides.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const autoplay = playing && !reduced && !hovered && !focused;

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [autoplay, index, go]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <section
      ref={rootRef}
      className="border-b border-line bg-paper"
      aria-roledescription="carousel"
      aria-label="What PriFab does"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="shell pb-8 pt-10 sm:pt-14 lg:pt-16">
        <h1 className="text-sm font-medium text-ink-600">{heading}</h1>

        <div className="mt-5 grid" aria-live={autoplay ? 'off' : 'polite'}>
          {slides.map((s, i) => {
            const active = i === index;
            return (
              <div
                key={s.id}
                id={`hero-slide-${s.id}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${s.label}`}
                aria-hidden={!active}
                // inert keeps links in hidden slides out of the tab order.
                {...(!active ? { inert: '' } : {})}
                className={`col-start-1 row-start-1 grid gap-10 transition-opacity duration-500 motion-reduce:transition-none lg:grid-cols-12 lg:items-center lg:gap-14 ${
                  active ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
              >
                <div className="lg:col-span-6">
                  <p className="text-sm font-medium text-brand-700">{s.eyebrow}</p>
                  <h2 className="mt-3 max-w-[20ch] font-display text-display-xl text-balance text-ink-900">{s.title}</h2>
                  <p className="lede mt-6 max-w-[36rem]">{s.body}</p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <ButtonLink to={s.primary.to} track={`home-hero-${s.id}`} arrow>
                      {s.primary.label}
                    </ButtonLink>
                    <ButtonLink to={s.secondary.to} variant="secondary" track={`home-hero-${s.id}`}>
                      {s.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
                <div className="hidden sm:block lg:col-span-6" aria-hidden="true">
                  {s.visual}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-4 border-t sm:gap-x-6 border-line pt-5">
          <div className="flex items-center gap-1">
            <button type="button" className="carousel-btn" onClick={() => go(index - 1)} aria-label="Previous slide">
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" className="carousel-btn" onClick={() => go(index + 1)} aria-label="Next slide">
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            {!reduced && (
              <button
                type="button"
                className="carousel-btn"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause automatic slide changes' : 'Resume automatic slide changes'}
              >
                {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
              </button>
            )}
          </div>
          <ul className="flex flex-1 flex-wrap gap-x-1 gap-y-2" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-controls={`hero-slide-${s.id}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`group flex min-h-[44px] items-center gap-2 px-1.5 text-sm sm:px-2 transition-colors ${
                    i === index ? 'font-medium text-ink-900' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  <span aria-hidden="true" className={`h-0.5 w-4 sm:w-6 ${i === index ? 'bg-brand-600' : 'bg-ink-300 group-hover:bg-ink-500'}`} />
                  <span className="sr-only">Show slide {i + 1}: </span>
                  <span className="hidden md:inline">{s.label}</span>
                  <span className="md:hidden" aria-hidden="true">
                    {i + 1}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
