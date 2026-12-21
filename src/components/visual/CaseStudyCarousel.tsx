import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CaseStudyCard from '../pillars/CaseStudyCard';
import type { CaseStudy } from '../../data/caseStudies';

/**
 * Featured case studies as a user-controlled horizontal carousel. It is a
 * native scroll-snap list, so touch swipe, trackpads and keyboard scrolling
 * (focus the list, then use the arrow keys) work without extra code. The
 * buttons move one card at a time. No autoplay.
 */
export default function CaseStudyCarousel({ studies, label = 'Selected case studies' }: { studies: CaseStudy[]; label?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} data-case-carousel="">
      <div className="flex justify-end gap-2">
        <button type="button" className="carousel-ctrl" onClick={() => move(-1)} disabled={atStart} aria-label="Previous case studies" data-case-prev="">
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" className="carousel-ctrl" onClick={() => move(1)} disabled={atEnd} aria-label="Next case studies" data-case-next="">
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-label={`${label}: scroll for more`}
        className="scroller -mx-5 mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 pt-1 focus-visible:outline-offset-[-2px] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10"
      >
        {studies.map((s, i) => (
          <li key={s.slug} className="w-[86%] flex-none snap-start sm:w-[62%] md:w-[46%] xl:w-[calc((100%-3rem)/3)]" aria-label={`${i + 1} of ${studies.length}`}>
            <CaseStudyCard study={s} />
          </li>
        ))}
      </ul>
    </div>
  );
}
