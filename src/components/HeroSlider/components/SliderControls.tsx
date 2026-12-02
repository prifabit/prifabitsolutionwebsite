import React from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import type { SliderControls } from '../types';

interface SliderControlsProps extends SliderControls {
  className?: string;
}

export function SliderControls({
  isPlaying,
  currentSlide,
  totalSlides,
  goToSlide,
  nextSlide,
  prevSlide,
  toggleAutoplay,
  className = ''
}: SliderControlsProps) {
  return (
    <div className={`absolute inset-x-0 bottom-0 z-20 ${className}`}>
      {/* Navigation container with elegant design */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-8">
        <div className="flex items-center justify-between">
          {/* Left side - Previous Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="group p-3 md:p-4 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white group-hover:scale-110 transition-transform duration-300" />
          </button>

          {/* Center - Slide Indicators */}
          <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20" role="tablist" aria-label="Slide navigation">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`Go to slide ${index + 1}`}
                aria-controls={`slide-${index}`}
                className={`
                  transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-full
                  ${index === currentSlide
                    ? 'w-12 h-3 bg-white shadow-lg'
                    : 'w-3 h-3 bg-white/50 hover:bg-white/70 hover:scale-125'
                  }
                `}
              />
            ))}
          </div>

          {/* Right side - Next and Autoplay */}
          <div className="flex items-center space-x-3">
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="group p-3 md:p-4 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white group-hover:scale-110 transition-transform duration-300" />
            </button>

            {/* Autoplay Toggle - Hidden on mobile for cleaner look */}
            <button
              onClick={toggleAutoplay}
              aria-label={isPlaying ? 'Pause autoplay' : 'Start autoplay'}
              className="hidden sm:block group p-3 md:p-4 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 md:h-5 md:w-5 text-white group-hover:scale-110 transition-transform duration-300" />
              ) : (
                <Play className="h-4 w-4 md:h-5 md:w-5 text-white ml-0.5 group-hover:scale-110 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}