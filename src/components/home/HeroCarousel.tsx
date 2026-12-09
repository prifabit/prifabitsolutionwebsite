import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';

/*
 * Homepage capability carousel. It sits beside the page's single, static H1
 * (rendered by Home), so the main heading never changes or hides; each slide
 * has its own h2.
 *
 * - All slides are stacked in one grid cell, so the panel is as tall as the
 *   tallest slide from the first paint: no layout shift when slides change.
 * - The first slide is visible in the initial render; nothing waits for a timer.
 * - Autoplay (7 s) runs only when the user has not asked for reduced motion,
 *   pauses while the carousel is hovered or has focus, and can be stopped with
 *   the pause button (WCAG 2.2.2).
 * - Previous/next buttons, slide picker buttons and Left/Right arrow keys.
 * - Inactive slides are aria-hidden and inert, so their links are not tabbable.
 */

export interface HeroSlide {
  id: string;
  /** Short name used by the slide picker. */
  label: string;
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

export default function HeroCarousel({ slides, label }: { slides: HeroSlide[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true); // user-controlled
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const count = slides.length;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const autoplay = playing && !reduced && !hovered && !focused;

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [autoplay, index, go]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden rounded border border-line bg-white shadow-panel">
        <div className="grid grid-cols-1" aria-live={autoplay ? 'off' : 'polite'}>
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
                className={`col-start-1 row-start-1 flex min-w-0 flex-col transition-opacity duration-500 motion-reduce:transition-none ${
                  active ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
              >
                {/* Decorative, schematic illustration; hidden from assistive technology. */}
                <div className="relative border-b border-line bg-paper px-4 pb-4 pt-9 sm:px-6 sm:pt-10" aria-hidden="true">
                  <span className="absolute left-4 top-3 text-[11px] font-medium text-ink-500 sm:left-6">Illustrative</span>
                  {s.visual}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="text-sm font-semibold text-brand-700">{s.eyebrow}</p>
                  <h2 className="mt-2 text-2xl font-semibold leading-tight text-ink-900 text-balance sm:text-[1.75rem]">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-ink-600">{s.body}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                    <ButtonLink to={s.primary.to} variant="secondary" track={`home-hero-${s.id}`}>
                      {s.primary.label}
                    </ButtonLink>
                    <ButtonLink to={s.secondary.to} variant="arrow" track={`home-hero-${s.id}`}>
                      {s.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 sm:gap-4">
        <div className="flex shrink-0 items-center gap-1">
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
        {/* Four equal picker cells; labels may wrap to two lines but never push a cell onto a new row. */}
        <ul className="grid min-w-0 flex-1 grid-cols-4 gap-2" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <li key={s.id} className="min-w-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-controls={`hero-slide-${s.id}`}
                aria-current={i === index ? 'true' : undefined}
                className={`group flex min-h-[44px] w-full flex-col items-start gap-1.5 pt-1 text-left text-[13px] leading-snug transition-colors ${
                  i === index ? 'font-medium text-ink-900' : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                <span aria-hidden="true" className={`block h-0.5 w-full ${i === index ? 'bg-brand-600' : 'bg-ink-300 group-hover:bg-ink-500'}`} />
                <span className="sr-only">Show slide {i + 1}: </span>
                <span className="sr-only sm:not-sr-only">{s.label}</span>
                <span className="sm:hidden" aria-hidden="true">
                  {i + 1}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
