import React from 'react';
import { Link } from 'react-router-dom';
import type { HeroSlide } from '../types';

interface SlideContentProps {
  slide: HeroSlide;
  isActive: boolean;
  onCTAClick: (label: string) => void;
}

export function SlideContent({ slide, isActive, onCTAClick }: SlideContentProps) {
  
  return (
    <div className={`
      absolute inset-0 z-10 flex items-center
      transition-all duration-1000 ease-out
      ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}
    `}>
      {/* Enhanced gradient overlay for better readability */}
      <div className={`
        absolute inset-0
        bg-gradient-to-r from-black/75 via-black/50 to-black/25
      `} />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pb-16 sm:pb-20">
        <div className="flex flex-col max-w-3xl">
          {/* Subtitle */}
          {slide.subtitle && (
            <div
              className={`
                inline-flex items-center px-4 py-1.5 sm:py-2 bg-white/15 backdrop-blur-md rounded-full
                border border-white/30 mb-3 sm:mb-4 self-start
                transition-all duration-700 delay-100
                ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
              `}
            >
              <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                {slide.subtitle}
              </span>
            </div>
          )}

          {/* Title */}
          <h1
            className={`
              text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 sm:mb-4
              leading-tight tracking-tight
              transition-all duration-700 delay-200
              ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
            `}
          >
            {slide.title}
          </h1>

          {/* Description */}
          <p
            className={`
              text-sm sm:text-base md:text-lg text-white/95 mb-5 sm:mb-6 leading-relaxed max-w-2xl
              transition-all duration-700 delay-300
              ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
            `}
          >
            {slide.description}
          </p>

          {/* CTAs */}
          <div
            className={`
              flex flex-col sm:flex-row gap-3 sm:gap-4
              transition-all duration-700 delay-400
              ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            {/* Primary CTA */}
            <Link
              to={slide.primaryCTA.href}
              onClick={() => onCTAClick(slide.primaryCTA.trackingLabel)}
              className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 bg-white text-gray-900 hover:bg-gray-100 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl text-sm sm:text-base"
            >
              {slide.primaryCTA.text}
              <svg
                className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            {/* Secondary CTA */}
            {slide.secondaryCTA && (
              <Link
                to={slide.secondaryCTA.href}
                onClick={() => onCTAClick(slide.secondaryCTA.trackingLabel)}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold rounded-lg transition-all duration-300 backdrop-blur-sm text-sm sm:text-base"
              >
                {slide.secondaryCTA.text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}