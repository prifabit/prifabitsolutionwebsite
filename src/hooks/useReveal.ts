import { useEffect } from 'react';

/**
 * Subtle scroll reveal for elements marked `data-reveal`. Runs only after
 * hydration and only for elements still below the viewport, so prerendered
 * content is never hidden and nothing shifts. Skipped entirely when the
 * visitor prefers reduced motion or IntersectionObserver is unavailable.
 * Re-runs when `key` changes (for example on route change).
 */
export default function useReveal(key?: unknown) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.reveal-in)'));
    const fold = window.innerHeight;
    const pending = els.filter((el) => el.getBoundingClientRect().top > fold * 0.92);
    if (pending.length === 0) return;
    pending.forEach((el) => el.classList.add('reveal-pending'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? 0);
          if (delay) el.style.transitionDelay = `${delay}ms`;
          el.classList.add('reveal-in');
          el.classList.remove('reveal-pending');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      // Never leave content hidden if the component unmounts mid-way.
      pending.forEach((el) => el.classList.remove('reveal-pending'));
    };
  }, [key]);
}
