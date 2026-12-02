export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCTA: {
    text: string;
    href: string;
    trackingLabel: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
    trackingLabel: string;
  };
  gradient?: string;
  textPosition?: 'left' | 'center' | 'right';
}

export interface HeroSliderProps {
  slides: HeroSlide[];
  autoplayInterval?: number;
  className?: string;
  onSlideChange?: (slideIndex: number) => void;
}

export interface SliderControls {
  isPlaying: boolean;
  currentSlide: number;
  totalSlides: number;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  toggleAutoplay: () => void;
}