import { useEffect } from 'react';

const MobilePerformanceOptimizer = () => {
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile) return; // Only optimize for mobile

    // Optimize images for mobile
    const optimizeImages = () => {
      const images = document.querySelectorAll('img[loading="lazy"]');
      const imageObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target as HTMLImageElement;
              
              // Add WebP support check
              const canvas = document.createElement('canvas');
              const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
              
              if (webpSupported && img.src && !img.src.includes('.webp')) {
                const webpSrc = img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
                
                // Test if WebP version exists
                const testImg = new Image();
                testImg.onload = () => {
                  img.src = webpSrc;
                };
                testImg.onerror = () => {
                  // Keep original if WebP not available
                };
                testImg.src = webpSrc;
              }
              
              observer.unobserve(img);
            }
          });
        },
        { 
          rootMargin: '50px',
          threshold: 0.1
        }
      );

      images.forEach(img => imageObserver.observe(img));
    };

    // Defer non-critical JavaScript
    const deferNonCriticalJS = () => {
      // Defer third-party scripts on mobile
      const scripts = document.querySelectorAll('script[src*="gtag"], script[src*="fbevents"]');
      scripts.forEach(script => {
        if (!script.hasAttribute('defer')) {
          script.setAttribute('defer', '');
        }
      });
    };

    // Optimize font loading for mobile
    const optimizeFonts = () => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.type = 'font/woff2';
      link.crossOrigin = 'anonymous';
      
      // Preload only essential font weights for mobile
      const fontUrls = [
        'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2',
        'https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtXK-F2qO0g.woff2'
      ];
      
      fontUrls.forEach(url => {
        const fontLink = link.cloneNode() as HTMLLinkElement;
        fontLink.href = url;
        document.head.appendChild(fontLink);
      });
    };

    // Monitor Core Web Vitals specifically for mobile
    const monitorWebVitals = () => {
      // LCP monitoring
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        if (lastEntry && lastEntry.startTime > 2500) {
          console.warn(`Mobile LCP is slow: ${lastEntry.startTime}ms (target: <2500ms)`);
          
          // Send warning to analytics if needed
          if (typeof window !== 'undefined' && 'gtag' in window && typeof (window as any).gtag === 'function') {
            (window as any).gtag('event', 'performance_warning', {
              metric: 'LCP',
              value: lastEntry.startTime,
              device: 'mobile'
            });
          }
        }
      });
      
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // FID monitoring
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const fidEntry = entry as any;
          if (fidEntry.processingStart) {
            const fid = fidEntry.processingStart - fidEntry.startTime;
            if (fid > 100) {
              console.warn(`Mobile FID is slow: ${fid}ms (target: <100ms)`);
            }
          }
        }
      });
      
      fidObserver.observe({ entryTypes: ['first-input'] });

      // CLS monitoring
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const clsEntry = entry as any;
          if (clsEntry.hadRecentInput === false && clsEntry.value) {
            clsValue += clsEntry.value;
            if (clsValue > 0.1) {
              console.warn(`Mobile CLS is high: ${clsValue} (target: <0.1)`);
            }
          }
        }
      });
      
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    };

    // Implement mobile-specific caching strategy
    const setupMobileCaching = () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/mobile-sw.js')
          .then(() => {
            console.log('Mobile service worker registered');
          })
          .catch((error) => {
            console.log('Mobile service worker registration failed:', error);
          });
      }
    };

    // Reduce main thread blocking on mobile
    const optimizeMainThread = () => {
      // Use requestIdleCallback for non-critical tasks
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
        optimizeFonts();
      });
    };

    // Initialize optimizations
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
          optimizeMainThread();
          monitorWebVitals();
          setupMobileCaching();
        }, 100);
      });
    } else {
      optimizeMainThread();
      monitorWebVitals();
      setupMobileCaching();
    }

    // Cleanup
    return () => {
      // Cleanup observers if component unmounts
    };
  }, []);

  // Component doesn't render anything
  return null;
};

export default MobilePerformanceOptimizer;
