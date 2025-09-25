import React, { useState, useEffect, useRef } from 'react';

interface MobileOptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
}

const MobileOptimizedImage: React.FC<MobileOptimizedImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(priority);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || isIntersecting) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority, isIntersecting]);

  // Generate WebP source if supported
  const generateWebPSrc = (originalSrc: string) => {
    if (originalSrc.includes('.jpg') || originalSrc.includes('.jpeg') || originalSrc.includes('.png')) {
      return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    return originalSrc;
  };

  // Generate mobile-optimized sizes
  const getMobileSrc = (originalSrc: string) => {
    if (isMobile && (width || height)) {
      // For mobile, serve smaller versions if dimensions are provided
      const mobileWidth = width ? Math.min(width, 768) : width;
      const mobileHeight = height ? Math.min(height, 432) : height;
      
      // This would ideally connect to an image optimization service
      // For now, we'll use the original but with proper sizing
      return originalSrc;
    }
    return originalSrc;
  };

  const handleLoad = () => {
    setIsLoaded(true);
    setError(false);
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(false);
  };

  // Don't load image until it's needed (unless priority)
  if (!isIntersecting && !priority) {
    return (
      <div 
        ref={imgRef}
        className={`${className} bg-gray-200 animate-pulse flex items-center justify-center`}
        style={{ 
          width: width || '100%', 
          height: height || 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined
        }}
      >
        <span className="text-gray-400 text-sm">Carregando...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className={`${className} bg-gray-200 flex items-center justify-center`}
        style={{ 
          width: width || '100%', 
          height: height || 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined
        }}
      >
        <span className="text-gray-500 text-sm">Erro ao carregar imagem</span>
      </div>
    );
  }

  const mobileSrc = getMobileSrc(src);
  const webpSrc = generateWebPSrc(mobileSrc);

  return (
    <picture className={className}>
      {/* WebP source for modern browsers */}
      <source 
        srcSet={webpSrc} 
        type="image/webp" 
        sizes={sizes}
      />
      
      {/* Fallback to original format */}
      <img
        ref={imgRef}
        src={mobileSrc}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={handleLoad}
        onError={handleError}
        sizes={sizes}
        style={{
          maxWidth: '100%',
          height: 'auto',
          aspectRatio: width && height ? `${width} / ${height}` : undefined,
        }}
      />
    </picture>
  );
};

export default MobileOptimizedImage;