import React, { useState, useRef, useEffect } from 'react';

interface OptimizedImageLazyProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  aspectRatio?: string;
}

const OptimizedImageLazy: React.FC<OptimizedImageLazyProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height,
  aspectRatio = '16/9'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (priority) return; // Skip intersection observer for priority images

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    setError(false);
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(false);
  };

  // Convert common image formats to WebP if supported
  const getOptimizedSrc = (originalSrc: string) => {
    if (originalSrc.includes('.jpg') || originalSrc.includes('.jpeg') || originalSrc.includes('.png')) {
      return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    return originalSrc;
  };

  const optimizedSrc = getOptimizedSrc(src);

  const containerStyle: React.CSSProperties = {
    aspectRatio,
    ...(width && { width }),
    ...(height && { height }),
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 0.3s ease',
    opacity: isLoaded ? 1 : 0,
  };

  if (error) {
    return (
      <div 
        className={`${className} bg-muted flex items-center justify-center`} 
        style={containerStyle}
      >
        <span className="text-muted-foreground text-sm">Imagem não encontrada</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={containerStyle}>
      {!isLoaded && (
        <div className="absolute inset-0 skeleton-loader" />
      )}
      {isInView && (
        <picture>
          <source srcSet={optimizedSrc} type="image/webp" />
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            style={imageStyle}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onLoad={handleLoad}
            onError={handleError}
            fetchPriority={priority ? 'high' : 'low'}
          />
        </picture>
      )}
    </div>
  );
};

export default OptimizedImageLazy;