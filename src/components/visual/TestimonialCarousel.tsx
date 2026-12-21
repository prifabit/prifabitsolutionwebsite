import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import type { Testimonial } from '../../data/testimonials';

/**
 * Approved client testimonials, one at a time, user-controlled (no
 * autoplay). Renders nothing when there are no approved testimonials.
 */
export default function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  if (items.length === 0) return null;
  const t = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);
  return (
    <section className="section bg-paper" aria-labelledby="testimonials-h">
      <div className="shell">
        <SectionHeading align="center" eyebrow="Client feedback" title={<span id="testimonials-h">What clients say</span>} />
        <div className="relative mx-auto mt-12 max-w-4xl rounded-card border border-line bg-white p-8 shadow-panel sm:p-12" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
          <Quote aria-hidden="true" className="h-10 w-10 text-brand-500" />
          <figure aria-live="polite" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <blockquote className="mt-5 text-xl leading-relaxed text-ink-800 sm:text-2xl">{t.quote}</blockquote>
            <figcaption className="mt-6 font-semibold text-ink-900">
              {t.name}
              <span className="block text-sm font-normal text-ink-600">
                {t.role}
                {t.organisation ? `, ${t.organisation}` : ''}
              </span>
            </figcaption>
          </figure>
          {items.length > 1 && (
            <div className="mt-8 flex gap-2">
              <button type="button" className="carousel-ctrl" onClick={() => go(-1)} aria-label="Previous testimonial">
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button type="button" className="carousel-ctrl" onClick={() => go(1)} aria-label="Next testimonial">
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
