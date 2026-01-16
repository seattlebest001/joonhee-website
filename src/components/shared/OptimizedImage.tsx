import React, { useState, useEffect, useRef } from 'react';
import { preloadImage } from '../../utils/images';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  quality?: number;
  loadingStrategy?: 'lazy' | 'eager' | 'auto';
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height,
  sizes = '100vw',
  quality = 80,
  loadingStrategy,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(!priority);
  const [error, setError] = useState(false);
  const [isPreloaded, setIsPreloaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Determine loading strategy - only 'lazy' or 'eager' are valid for the img element
  const loading = loadingStrategy || (priority ? 'eager' : 'lazy');
  // Make sure we only use valid values for the loading attribute
  const imgLoading = loading === 'auto' ? (priority ? 'eager' : 'lazy') : loading;

  // Check if the image has been preloaded in the document head
  useEffect(() => {
    if (priority) {
      const preloadLinks = document.querySelectorAll('link[rel="preload"][as="image"]');
      for (let i = 0; i < preloadLinks.length; i++) {
        const link = preloadLinks[i] as HTMLLinkElement;
        if (link.href.includes(src.split('/').pop() || '')) {
          setIsPreloaded(true);
          break;
        }
      }

      // If not already preloaded, do it programmatically for priority images
      if (!isPreloaded) {
        preloadImage(src, 'high');
      }
    }
  }, [priority, src, isPreloaded]);

  // Set up intersection observer for images just outside viewport
  useEffect(() => {
    if (!priority && imgRef.current && 'IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              // Preload the image when it's about to enter viewport
              const imgSrc = entry.target.getAttribute('data-src');
              if (imgSrc) {
                preloadImage(imgSrc, 'low');
              }
              // Disconnect after triggering
              if (observerRef.current) {
                observerRef.current.disconnect();
              }
            }
          });
        },
        { rootMargin: '200px' } // Start loading when image is 200px from viewport
      );
      
      observerRef.current.observe(imgRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [priority]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setError(true);
    setIsLoading(false);
  };

  // Generate optimized srcset for responsive images
  const generateSrcSet = () => {
    // Optimize widths to reduce number of image variations
    // Focus on common breakpoints and device sizes
    const widths = priority
      ? [640, 750, 828, 1080, 1920] // Fewer variations for priority images
      : [320, 480, 640, 750, 828, 1080, 1200, 1920];
    
    const imageUrl = new URL(src, window.location.origin);
    
    return widths
      .map((w) => {
        imageUrl.searchParams.set('w', w.toString());
        imageUrl.searchParams.set('q', quality.toString());
        return `${imageUrl.toString()} ${w}w`;
      })
      .join(', ');
  };

  // Generate appropriate sizes attribute based on context
  const getSizes = () => {
    if (sizes !== '100vw') return sizes;
    
    // More specific responsive sizes to help browser choose correct image
    return '(max-width: 480px) 100vw, (max-width: 640px) 100vw, (max-width: 768px) 85vw, (max-width: 1024px) 75vw, 50vw';
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        aspectRatio: width && height ? `${width}/${height}` : 'auto',
        backgroundColor: isLoading ? '#f3f4f6' : 'transparent' // Light gray background while loading
      }}
      role="img"
      aria-label={error ? "Image failed to load" : alt}
    >
      {/* LQIP (Low Quality Image Placeholder) or loading skeleton */}
      {isLoading && !error && (
        <div
          className="absolute inset-0 bg-gray-100 animate-pulse"
          style={{
            aspectRatio: width && height ? `${width}/${height}` : 'auto',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          role="presentation"
          aria-hidden="true"
        />
      )}
      
      {error ? (
        <div
          className="absolute inset-0 bg-gray-200 flex items-center justify-center"
          role="alert"
          aria-live="polite"
        >
          <span className="text-gray-700">Failed to load image: {alt}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          data-src={src} // For intersection observer
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          loading={imgLoading}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          width={width}
          height={height}
          sizes={getSizes()}
          srcSet={generateSrcSet()}
          {...props}
        />
      )}
    </div>
  );
};