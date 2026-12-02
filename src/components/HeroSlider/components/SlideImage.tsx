import React, { useState } from 'react';

interface SlideImageProps {
  src: string;
  alt: string;
  isActive: boolean;
  isFirst: boolean;
  className?: string;
}

export function SlideImage({ src, alt, isActive, isFirst, className = '' }: SlideImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  // Fallback image for errors
  const fallbackImage = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=720';

  return (
    <div className={`absolute inset-0 ${className}`}>
      {/* Background image with ken burns effect */}
      <img
        src={hasError ? fallbackImage : src}
        alt={alt}
        loading={isFirst ? 'eager' : 'lazy'}
        onError={handleError}
        onLoad={handleLoad}
        className={`
          w-full h-full object-cover object-center
          transition-all duration-[2000ms] ease-out
          ${isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}
          ${!isLoaded ? 'bg-gray-800' : ''}
        `}
        width={1920}
        height={720}
      />

      {/* Loading placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 animate-pulse" />
      )}
    </div>
  );
}