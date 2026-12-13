import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import Picture from './Picture';
import PillarIcon from './PillarIcon';
import { HERO_SLIDES } from '../../data/heroSlides';
import { trackEvent } from '../../lib/analytics';

/** Autoplay interval in milliseconds (owner brief: about 5 to 7 seconds). */
export const HERO_INTERVAL = 6500;

/**
 * Homepage hero carousel: four full-width photographic slides, one per
 * service pillar.
 *
 * - Autoplay is driven by the CSS progress bar on the active slide's tab:
 *   when its animation ends, the next slide shows. Pausing the animation
 *   (hover, focus, hidden tab) pauses autoplay with no timers to manage.
 * - Autoplay starts only after hydration and never when the visitor prefers
 *   reduced motion. Any manual navigation stops it; the play button resumes.
 * - Only the first slide's photo is in the prerendered HTML (and preloaded
 *   in index.html); the others are added once the page has loaded.
 * - Arrow keys move between slides when focus is inside the carousel, and
 *   horizontal swipes work on touch screens.
 */
export default function HeroCarousel() {
  const slides = HERO_SLIDES;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [loadRest, setLoadRest] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) setAutoplay(true);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    // Fetch the other slides' photos only once the page itself has loaded.
    const start = () => setLoadRest(true);
    let timer: number | undefined;
    if (document.readyState === 'complete') timer = window.setTimeout(start, 600);
    else window.addEventListener('load', start, { once: true });
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('load', start);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const go = useCallback(
    (next: number, manual: boolean) => {
      setLoadRest(true);
      setIndex(((next % count) + count) % count);
      if (manual) {
        setAutoplay(false);
        trackEvent('hero_slide', { slide: ((next % count) + count) % count + 1 });
      }
    },
    [count],
  );

  const running = autoplay && !hovered && !focused && !hidden;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1, true);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) go(index + (dx < 0 ? 1 : -1), true);
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-ink-900 text-white"
      aria-roledescription="carousel"
      aria-labelledby="home-h1"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ touchAction: 'pan-y' } as CSSProperties}
      data-hero-carousel=""
      data-active={index}
      data-autoplay={autoplay ? 'on' : 'off'}
    >
      <div className="relative h-[37rem] sm:h-[38rem] lg:h-[clamp(40rem,84vh,48rem)]" aria-live={autoplay ? 'off' : 'polite'}>
        {slides.map((s, i) => {
          const active = i === index;
          const showPhoto = i === 0 || loadRest;
          return (
            <div
              key={s.pillar}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${s.label}`}
              aria-hidden={!active}
              {...(!active ? { inert: '' } : {})}
              data-slide={i}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-calm ${active ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}
            >
              <div className="absolute inset-0 overflow-hidden bg-ink-800" style={{ ['--mpos' as string]: s.mobilePosition } as CSSProperties}>
                {showPhoto && (
                  <Picture
                    photo={s.photo}
                    sizes="100vw"
                    eager={i === 0}
                    className="block h-full w-full"
                    imgClassName={`h-full w-full object-cover object-[var(--mpos)] lg:object-center transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${active ? 'scale-100' : 'scale-[1.05]'}`}
                  />
                )}
              </div>
              {/* Readability overlays: bottom-up on small screens, left-to-right on large. */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/5 lg:bg-gradient-to-r lg:from-ink-900/95 lg:via-ink-900/70 lg:to-ink-900/5" />
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(5,173,201,0.22),transparent_70%)]" />

              <div className="shell relative flex h-full flex-col justify-end pb-32 pt-16 lg:justify-center lg:pb-28">
                <div className={`max-w-[44rem] transition-all delay-150 duration-700 ease-calm motion-reduce:transition-none ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-3.5 text-sm font-semibold text-white backdrop-blur-sm">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-ink-900">
                      <PillarIcon pillar={s.pillar} className="h-3.5 w-3.5" />
                    </span>
                    {s.label}
                  </p>
                  <h2 className="mt-5 text-[clamp(2rem,3.4vw+1rem,4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-balance text-white">{s.headline}</h2>
                  <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-relaxed text-ink-300 sm:text-lg lg:text-xl lg:text-white/80">{s.body}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <ButtonLink to={s.cta.href} variant="brand" track="home-hero" arrow className="btn-lift justify-center">
                      {s.cta.label}
                    </ButtonLink>
                    <ButtonLink to={s.secondary.href} variant="ghost-light" track="home-hero" className="hidden justify-center sm:inline-flex">
                      {s.secondary.label}
                    </ButtonLink>
                  </div>
                </div>
              </div>
              {s.note && <p className="absolute bottom-[4.75rem] right-4 z-10 rounded bg-ink-900/70 px-2.5 py-1 text-xs text-ink-300 lg:bottom-28 lg:right-6">{s.note}</p>}
            </div>
          );
        })}

        {/* Persistent page heading, above the slides. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <div className="shell pt-5 lg:pt-7">
            <h1 id="home-h1" className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-white/85 sm:text-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
              PriFab IT Solutions<span className="sr-only">: AI engineering, staff augmentation, software engineering and data services</span>
            </h1>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-ink-900/55 backdrop-blur-md">
          <div className="shell flex items-center gap-4 py-3 lg:py-0">
            <div className="flex flex-1 items-center gap-2 lg:grid lg:grid-cols-4 lg:gap-0" aria-label="Choose a slide" role="group">
              {slides.map((s, i) => {
                const active = i === index;
                return (
                  <button
                    key={s.pillar}
                    type="button"
                    onClick={() => go(i, true)}
                    aria-current={active ? 'true' : undefined}
                    data-hero-dot={i}
                    className="group relative flex h-11 min-w-[1.75rem] items-center justify-center lg:h-auto lg:min-w-0 lg:justify-start lg:py-5 lg:pr-6 lg:text-left"
                  >
                    <span className="sr-only lg:hidden">{`Slide ${i + 1}: ${s.label}`}</span>
                    {/* Dot (small screens) */}
                    <span aria-hidden="true" className={`relative block h-2.5 overflow-hidden rounded-full transition-all duration-300 lg:hidden ${active ? 'w-9 bg-white/25' : 'w-2.5 bg-white/45 group-hover:bg-white/80'}`}>
                      {active && <Progress running={running} autoplay={autoplay} onDone={() => go(index + 1, false)} />}
                    </span>
                    {/* Labelled tab (large screens) */}
                    <span className="hidden w-full lg:block">
                      <span aria-hidden="true" className="relative block h-0.5 w-full overflow-hidden bg-white/20">
                        {active && <Progress running={running} autoplay={autoplay} onDone={() => go(index + 1, false)} />}
                      </span>
                      <span className={`mt-3 flex items-center gap-3 text-sm font-semibold transition-colors ${active ? 'text-white' : 'text-white/55 group-hover:text-white/90'}`}>
                        <span aria-hidden="true" className={`tabular-nums ${active ? 'text-brand-300' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                        {s.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2 lg:pl-4">
              <button
                type="button"
                onClick={() => setAutoplay((a) => !a)}
                className="hero-ctrl"
                aria-label={autoplay ? 'Pause automatic slide changes' : 'Play automatic slide changes'}
                data-hero-toggle=""
              >
                {autoplay ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
              </button>
              <button type="button" onClick={() => go(index - 1, true)} className="hero-ctrl" aria-label="Previous slide" data-hero-prev="">
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(index + 1, true)} className="hero-ctrl" aria-label="Next slide" data-hero-next="">
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Progress fill for the active slide. Its animation end advances autoplay. */
function Progress({ running, autoplay, onDone }: { running: boolean; autoplay: boolean; onDone: () => void }) {
  if (!autoplay) return <span className="absolute inset-0 bg-brand-400" />;
  return (
    <span
      className="hero-progress absolute inset-y-0 left-0 bg-brand-400"
      style={{ animationDuration: `${HERO_INTERVAL}ms`, animationPlayState: running ? 'running' : 'paused' }}
      onAnimationEnd={onDone}
    />
  );
}
