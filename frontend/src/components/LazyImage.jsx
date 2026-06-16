import React, { useState, useEffect, useRef } from 'react';

export default function LazyImage({ src, alt, width, height, className = '', ...props }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '200px', // Start loading 200px before image enters viewport
      }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

  // Compute aspects to prevent Layout Shifts (CLS)
  const aspectStyle = width && height 
    ? { aspectRatio: `${width} / ${height}` } 
    : {};

  return (
    <div
      ref={imageRef}
      style={aspectStyle}
      className={`relative overflow-hidden bg-brand-surface/30 ${className}`}
    >
      {/* Animated shimmer placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 animate-shimmer z-10" />
      )}
      
      {shouldLoad && (
        <picture>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            decoding="async"
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            {...props}
          />
        </picture>
      )}
    </div>
  );
}
