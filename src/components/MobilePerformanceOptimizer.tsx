import { useEffect } from 'react';

const MobilePerformanceOptimizer = () => {
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile) return;

    const optimizeImages = () => {
      const images = document.querySelectorAll('img[loading="lazy"]');
      const imageObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target as HTMLImageElement;
              
              const canvas = document.createElement('canvas');
              const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
              
              if (webpSupported && img.src && !img.src.includes('.webp')) {
                const webpSrc = img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
                const testImg = new Image();
                testImg.onload = () => { img.src = webpSrc; };
                testImg.onerror = () => {};
                testImg.src = webpSrc;
              }
              
              observer.unobserve(img);
            }
          });
        },
        { rootMargin: '50px', threshold: 0.1 }
      );

      images.forEach(img => imageObserver.observe(img));
    };

    const deferNonCriticalJS = () => {
      const scripts = document.querySelectorAll('script[src*="fbevents"]');
      scripts.forEach(script => {
        if (!script.hasAttribute('defer')) {
          script.setAttribute('defer', '');
        }
      });
    };

    const optimizeMainThread = () => {
      const runWhenIdle = (callback: () => void) => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(callback);
        } else {
          setTimeout(callback, 0);
        }
      };

      runWhenIdle(() => {
        optimizeImages();
        deferNonCriticalJS();
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(optimizeMainThread, 100);
      });
    } else {
      optimizeMainThread();
    }
  }, []);

  return null;
};

export default MobilePerformanceOptimizer;
