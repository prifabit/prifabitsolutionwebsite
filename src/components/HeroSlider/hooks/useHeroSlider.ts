import { useState, useEffect, useCallback, useRef } from 'react';
import type { HeroSlide, SliderControls } from '../types';

interface UseHeroSliderProps {
  slides: HeroSlide[];
  autoplayInterval: number;
  onSlideChange?: (slideIndex: number) => void;
}

export function useHeroSlider({ 
  slides, 
  autoplayInterval, 
  onSlideChange 
}: UseHeroSliderProps): SliderControls {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Clear existing interval
  const clearAutoplay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start autoplay
  const startAutoplay = useCallback(() => {
    if (!isPlaying || isPaused || slides.length <= 1) return;
    
    clearAutoplay();
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoplayInterval);
  }, [isPlaying, isPaused, slides.length, autoplayInterval, clearAutoplay]);

  // Navigation functions
  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index);
      onSlideChange?.(index);
    }
  }, [slides.length, onSlideChange]);

  const nextSlide = useCallback(() => {
    const nextIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextIndex);
  }, [currentSlide, slides.length, goToSlide]);

  const prevSlide = useCallback(() => {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
  }, [currentSlide, slides.length, goToSlide]);

  const toggleAutoplay = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  // Handle mouse and focus events
  const handleMouseEnter = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPaused(false);
  }, []);

  const handleFocusIn = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleFocusOut = useCallback((e: FocusEvent) => {
    // Only unpause if focus is leaving the slider container entirely
    if (containerRef.current && !containerRef.current.contains(e.relatedTarget as Node)) {
      setIsPaused(false);
    }
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!containerRef.current?.contains(document.activeElement)) return;
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        prevSlide();
        break;
      case 'ArrowRight':
        e.preventDefault();
        nextSlide();
        break;
      case ' ':
        if (e.target === containerRef.current) {
          e.preventDefault();
          toggleAutoplay();
        }
        break;
    }
  }, [prevSlide, nextSlide, toggleAutoplay]);

  // Touch/swipe handling
  const handleTouchStart = useRef<{ x: number; y: number } | null>(null);
  
  const onTouchStart = useCallback((e: TouchEvent) => {
    const touch = e.touches[0];
    handleTouchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const onTouchEnd = useCallback((e: TouchEvent) => {
    if (!handleTouchStart.current) return;
    
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - handleTouchStart.current.x;
    const deltaY = touch.clientY - handleTouchStart.current.y;
    
    // Only handle horizontal swipes (ignore vertical scrolling)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }
    
    handleTouchStart.current = null;
  }, [prevSlide, nextSlide]);

  // Set up autoplay
  useEffect(() => {
    startAutoplay();
    return clearAutoplay;
  }, [startAutoplay, clearAutoplay]);

  // Set up event listeners
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('focusin', handleFocusIn);
    container.addEventListener('focusout', handleFocusOut);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('focusin', handleFocusIn);
      container.removeEventListener('focusout', handleFocusOut);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleMouseEnter, handleMouseLeave, handleFocusIn, handleFocusOut, onTouchStart, onTouchEnd, handleKeyDown]);

  // Update slide change callback
  useEffect(() => {
    onSlideChange?.(currentSlide);
  }, [currentSlide, onSlideChange]);

  return {
    isPlaying,
    currentSlide,
    totalSlides: slides.length,
    goToSlide,
    nextSlide,
    prevSlide,
    toggleAutoplay,
    containerRef
  };
}