import React from 'react';
import type { HeroSlide } from '../types';

interface SliderAnnouncementsProps {
  currentSlide: number;
  totalSlides: number;
  slides: HeroSlide[];
}

export function SliderAnnouncements({ 
  currentSlide, 
  totalSlides, 
  slides 
}: SliderAnnouncementsProps) {
  const currentSlideData = slides[currentSlide];
  
  return (
    <div 
      className="sr-only" 
      aria-live="polite" 
      aria-atomic="true"
      role="status"
    >
      Slide {currentSlide + 1} of {totalSlides}: {currentSlideData?.title}
    </div>
  );
}