import React, { useEffect } from 'react';
import { useHeroSlider } from './hooks/useHeroSlider';
import { SlideImage } from './components/SlideImage';
import { SlideContent } from './components/SlideContent';
import { SliderControls } from './components/SliderControls';
import { SliderAnnouncements } from './components/SliderAnnouncements';
import type { HeroSliderProps } from './types';

// Global CTA tracking function
const trackCTA = (label: string) => {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'cta_click', {
      event_category: 'Hero Slider',
      event_label: label,
      value: 1
    });
  }
  
  // Google Tag Manager
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: 'cta_click',
      event_category: 'Hero Slider',
      event_label: label,
      value: 1
    });
  }
  
  console.log('CTA clicked:', label);
};

export function HeroSlider({ 
  slides, 
  autoplayInterval = 5000, 
  className = '',
  onSlideChange 
}: HeroSliderProps) {
  const sliderControls = useHeroSlider({
    slides,
    autoplayInterval,
    onSlideChange
  });

  const { currentSlide, containerRef } = sliderControls;

  // Preload first slide image
  useEffect(() => {
    if (slides.length > 0) {
      const firstSlide = slides[0];
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = firstSlide.image;
      document.head.appendChild(link);

      return () => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      };
    }
  }, [slides]);

  if (!slides || slides.length === 0) {
    return null;
  }

  return (
    <>
      {/* Main Slider */}
      <section
        ref={containerRef}
        className={`
          relative w-full overflow-hidden bg-gray-900
          h-[calc(100vh-80px)]
          min-h-[450px] max-h-[800px]
          ${className}
        `}
        role="region"
        aria-label="Hero image slider"
        tabIndex={0}
      >
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={`slide-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            className="absolute inset-0"
          >
            {/* Slide Image */}
            <SlideImage
              src={slide.image}
              alt={slide.imageAlt}
              isActive={index === currentSlide}
              isFirst={index === 0}
            />

            {/* Slide Content */}
            <SlideContent
              slide={slide}
              isActive={index === currentSlide}
              onCTAClick={trackCTA}
            />
          </div>
        ))}

        {/* Controls */}
        <SliderControls {...sliderControls} />

        {/* Screen Reader Announcements */}
        <SliderAnnouncements
          currentSlide={currentSlide}
          totalSlides={slides.length}
          slides={slides}
        />
      </section>

      {/* NoScript Fallback */}
      <noscript>
        <section className="relative w-full h-[calc(100vh-80px)] min-h-[450px] max-h-[800px] overflow-hidden bg-gray-900">
          {slides[0] && (
            <>
              <img
                src={slides[0].image}
                alt={slides[0].imageAlt}
                className="w-full h-full object-cover object-center"
                width={1920}
                height={720}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                      {slides[0].title}
                    </h1>
                    <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
                      {slides[0].description}
                    </p>
                    <a
                      href={slides[0].primaryCTA.href}
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl text-lg"
                    >
                      {slides[0].primaryCTA.text}
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </noscript>
    </>
  );
}

//export default HeroSlider;


export default HeroSlider;
