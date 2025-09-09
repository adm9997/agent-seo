import { useState, useEffect } from 'react';

interface UseImageOptimizationOptions {
  src: string;
  quality?: number;
  format?: 'webp' | 'avif' | 'auto';
  sizes?: string;
}

export const useImageOptimization = ({
  src,
  quality = 75,
  format = 'auto',
  sizes = '100vw'
}: UseImageOptimizationOptions) => {
  const [optimizedSrc, setOptimizedSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = new Image();
    
    img.onload = () => {
      setIsLoaded(true);
      setError(false);
    };
    
    img.onerror = () => {
      setError(true);
      setIsLoaded(false);
    };

    // Try WebP format first if supported
    if (format === 'auto' || format === 'webp') {
      const canvas = document.createElement('canvas');
      const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
      
      if (webpSupported && src.match(/\.(jpg|jpeg|png)$/i)) {
        const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        img.src = webpSrc;
        setOptimizedSrc(webpSrc);
      } else {
        img.src = src;
        setOptimizedSrc(src);
      }
    } else {
      img.src = src;
      setOptimizedSrc(src);
    }
  }, [src, format]);

  return {
    src: optimizedSrc,
    isLoaded,
    error,
    placeholder: `data:image/svg+xml;base64,${btoa(`
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" text-anchor="middle" dy="0.3em" fill="#9ca3af">Carregando...</text>
      </svg>
    `)}`
  };
};