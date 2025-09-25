import React, { useState, useEffect, useRef } from 'react';

interface CriticalImageOptimizerProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
}

const CriticalImageOptimizer: React.FC<CriticalImageOptimizerProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  quality = 80,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px', threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority, shouldLoad]);

  // Generate WebP/AVIF sources
  const generateOptimizedSrc = (originalSrc: string, format: 'webp' | 'avif' = 'webp') => {
    if (originalSrc.includes('53aa7cce-712b-4e90-bf81-b81e367f11ed.png')) {
      return '/optimized-headshot.webp';
    }
    return originalSrc.replace(/\.(jpg|jpeg|png)$/i, `.${format}`);
  };

  // Get mobile-optimized dimensions
  const getMobileDimensions = () => {
    if (isMobile && width && height) {
      const mobileWidth = Math.min(width, 320);
      const mobileHeight = Math.min(height, 320);
      return { width: mobileWidth, height: mobileHeight };
    }
    return { width, height };
  };

  const handleLoad = () => {
    setIsLoading(false);
    setError(false);
  };

  const handleError = () => {
    setError(true);
    setIsLoading(false);
  };

  const { width: optimizedWidth, height: optimizedHeight } = getMobileDimensions();
  const webpSrc = generateOptimizedSrc(src, 'webp');
  const avifSrc = generateOptimizedSrc(src, 'avif');

  // Placeholder while loading
  if (!shouldLoad) {
    return (
      <div
        ref={imgRef}
        className={`${className} bg-gray-200 animate-pulse flex items-center justify-center`}
        style={{
          width: optimizedWidth || '100%',
          height: optimizedHeight || 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
        }}
      />
    );
  }

  if (error) {
    return (
      <div
        className={`${className} bg-gray-300 flex items-center justify-center`}
        style={{
          width: optimizedWidth || '100%',
          height: optimizedHeight || 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
        }}
      >
        <span className="text-gray-500 text-sm">Imagem indisponível</span>
      </div>
    );
  }

  return (
    <picture className={className}>
      {/* AVIF for ultra-modern browsers */}
      <source srcSet={avifSrc} type="image/avif" />
      
      {/* WebP for modern browsers */}
      <source srcSet={webpSrc} type="image/webp" />
      
      {/* Fallback to optimized original */}
      <img
        ref={imgRef}
        src={src.includes('53aa7cce-712b-4e90-bf81-b81e367f11ed.png') ? '/optimized-headshot.webp' : src}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        width={optimizedWidth}
        height={optimizedHeight}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'low'}
        onLoad={handleLoad}
        onError={handleError}
        style={{
          maxWidth: '100%',
          height: 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
          objectFit: 'cover',
        }}
      />
    </picture>
  );
};

export default CriticalImageOptimizer;