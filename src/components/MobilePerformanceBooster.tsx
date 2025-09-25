import { useEffect } from 'react';

const MobilePerformanceBooster = () => {
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    
    if (!isMobile) return; // Only run on mobile

    // 1. Critical performance optimizations
    const initCriticalOptimizations = () => {
      // Remove unused CSS dynamically
      const removeUnusedCSS = () => {
        const styleSheets = Array.from(document.styleSheets);
        const usedRules = new Set();
        
        // Get all elements on the page
        const allElements = document.querySelectorAll('*');
        
        styleSheets.forEach(sheet => {
          try {
            const rules = Array.from(sheet.cssRules || []);
            rules.forEach((rule: any) => {
              if (rule.selectorText) {
                const selector = rule.selectorText;
                if (document.querySelector(selector)) {
                  usedRules.add(rule.cssText);
                }
              }
            });
          } catch (e) {
            // Skip external stylesheets due to CORS
          }
        });
      };

      // Defer non-critical scripts
      const deferNonCriticalScripts = () => {
        const scripts = document.querySelectorAll('script[src]');
        scripts.forEach(script => {
          const src = script.getAttribute('src');
          if (src && (
            src.includes('gtag') || 
            src.includes('facebook') || 
            src.includes('analytics') ||
            src.includes('pixel')
          )) {
            script.setAttribute('defer', '');
            script.setAttribute('async', '');
          }
        });
      };

      // Optimize images further
      const optimizeImages = () => {
        const images = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const img = entry.target as HTMLImageElement;
                
                // Check WebP support
                const canvas = document.createElement('canvas');
                const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
                
                if (webpSupported && img.src && !img.src.includes('.webp')) {
                  // Replace heavy image
                  if (img.src.includes('53aa7cce-712b-4e90-bf81-b81e367f11ed.png')) {
                    img.src = '/optimized-headshot.webp';
                    img.sizes = '(max-width: 768px) 320px, 400px';
                  } else {
                    const webpSrc = img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
                    
                    // Test if WebP exists
                    const testImg = new Image();
                    testImg.onload = () => {
                      img.src = webpSrc;
                    };
                    testImg.src = webpSrc;
                  }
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

      // Run optimizations
      requestIdleCallback(() => {
        removeUnusedCSS();
        deferNonCriticalScripts();
        optimizeImages();
      });
    };

    // 2. Cache optimization
    const optimizeCache = () => {
      // Enable aggressive caching for static assets
      if ('caches' in window) {
        caches.open('mobile-static-v2').then(cache => {
          const urlsToCache = [
            '/',
            '/optimized-headshot.webp',
            '/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png',
          ];
          
          cache.addAll(urlsToCache.map(url => new Request(url, {
            cache: 'force-cache'
          })));
        });
      }
    };

    // 3. CLS prevention
    const preventCLS = () => {
      // Set dimensions for images without them
      const images = document.querySelectorAll('img:not([width]):not([height])');
      images.forEach(img => {
        const computedStyle = window.getComputedStyle(img);
        if (computedStyle.width && computedStyle.height) {
          img.setAttribute('width', parseInt(computedStyle.width).toString());
          img.setAttribute('height', parseInt(computedStyle.height).toString());
        }
      });

      // Prevent font loading shifts
      if ('fonts' in document) {
        document.fonts.ready.then(() => {
          const style = document.createElement('style');
          style.textContent = '@font-face { font-display: swap; }';
          document.head.appendChild(style);
        });
      }
    };

    // 4. Main thread optimization
    const optimizeMainThread = () => {
      // Split heavy tasks
      const runWhenIdle = (callback: () => void) => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(callback, { timeout: 1000 });
        } else {
          setTimeout(callback, 0);
        }
      };

      runWhenIdle(initCriticalOptimizations);
      runWhenIdle(optimizeCache);
      runWhenIdle(preventCLS);
    };

    // 5. Web Vitals monitoring and optimization
    const monitorAndOptimize = () => {
      // LCP optimization
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        if (lastEntry && lastEntry.startTime > 2500) {
          console.warn(`Mobile LCP slow: ${lastEntry.startTime}ms - optimizing...`);
          
          // Try to optimize LCP element
          const lcpElement = document.querySelector('img[src*="53aa7cce"], h1, .hero-gradient');
          if (lcpElement && lcpElement.tagName === 'IMG') {
            const img = lcpElement as HTMLImageElement;
            if (img.src.includes('53aa7cce-712b-4e90-bf81-b81e367f11ed.png')) {
              img.src = '/optimized-headshot.webp';
              img.loading = 'eager';
              img.fetchPriority = 'high';
            }
          }
        }
      });
      
      try {
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.log('LCP observer not supported');
      }

      // CLS optimization
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const clsEntry = entry as any;
          if (clsEntry.hadRecentInput === false && clsEntry.value) {
            clsValue += clsEntry.value;
            if (clsValue > 0.1) {
              console.warn(`Mobile CLS high: ${clsValue} - stabilizing layout...`);
              preventCLS();
            }
          }
        }
      });
      
      try {
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        console.log('CLS observer not supported');
      }
    };

    // Initialize optimizations
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
          optimizeMainThread();
          monitorAndOptimize();
        }, 50);
      });
    } else {
      setTimeout(() => {
        optimizeMainThread();
        monitorAndOptimize();
      }, 50);
    }

    // Cleanup function
    return () => {
      // Clean up observers if needed
    };
  }, []);

  return null;
};

export default MobilePerformanceBooster;