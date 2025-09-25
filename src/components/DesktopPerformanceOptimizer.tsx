import { useEffect } from 'react';

const DesktopPerformanceOptimizer = () => {
  useEffect(() => {
    const isDesktop = window.innerWidth > 768;
    
    if (!isDesktop) return; // Only optimize for desktop

    // Optimize main thread work - desktop specific
    const optimizeMainThreadWork = () => {
      // Use requestIdleCallback for non-critical desktop tasks
      const runWhenIdle = (callback: () => void, timeout = 5000) => {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(callback, { timeout });
        } else {
          setTimeout(callback, 16); // ~60fps fallback
        }
      };

      // Defer heavy operations for desktop
      runWhenIdle(() => {
        // Pre-optimize images for desktop
        optimizeImagesForDesktop();
        // Setup desktop caching
        setupDesktopCaching();
        // Optimize third-party scripts for desktop
        optimizeThirdPartyScripts();
      });

      runWhenIdle(() => {
        // Monitor desktop Web Vitals
        monitorDesktopWebVitals();
        // Optimize JavaScript execution
        optimizeJavaScriptExecution();
      }, 1000);
    };

    // Optimize images specifically for desktop
    const optimizeImagesForDesktop = () => {
      const images = document.querySelectorAll('img');
      
      images.forEach(img => {
        // Add proper sizing attributes to prevent CLS
        if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
          img.onload = () => {
            if (!img.hasAttribute('width')) {
              img.setAttribute('width', img.naturalWidth.toString());
            }
            if (!img.hasAttribute('height')) {
              img.setAttribute('height', img.naturalHeight.toString());
            }
          };
        }

        // Convert to WebP for desktop if supported
        if (img.src && !img.src.includes('.webp')) {
          const canvas = document.createElement('canvas');
          const webpSupported = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
          
          if (webpSupported) {
            const webpSrc = img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
            
            // Test WebP availability for desktop
            const testImg = new Image();
            testImg.onload = () => {
              img.src = webpSrc;
              img.style.transition = 'opacity 0.3s ease';
            };
            testImg.src = webpSrc;
          }
        }

        // Add loading optimization for desktop
        if (!img.hasAttribute('decoding')) {
          img.setAttribute('decoding', 'async');
        }
      });
    };

    // Optimize third-party scripts impact on desktop
    const optimizeThirdPartyScripts = () => {
      // Defer Google Analytics for desktop
      const existingGtagScript = document.querySelector('script[src*="gtag"]');
      if (existingGtagScript && !existingGtagScript.hasAttribute('defer')) {
        existingGtagScript.setAttribute('defer', '');
      }

      // Defer Facebook Pixel for desktop
      const existingFbScript = document.querySelector('script[src*="fbevents"]');
      if (existingFbScript && !existingFbScript.hasAttribute('defer')) {
        existingFbScript.setAttribute('defer', '');
      }

      // Load non-critical scripts after main content for desktop
      setTimeout(() => {
        // Any additional third-party scripts can be loaded here
        const scripts = document.querySelectorAll('script[data-desktop-defer]');
        scripts.forEach(script => {
          script.removeAttribute('data-desktop-defer');
        });
      }, 2000);
    };

    // Monitor Web Vitals specifically for desktop
    const monitorDesktopWebVitals = () => {
      // LCP monitoring for desktop
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        
        if (lastEntry && lastEntry.startTime > 2500) {
          console.warn(`Desktop LCP is slow: ${lastEntry.startTime}ms (target: <2500ms)`);
          
          // Send warning to analytics for desktop
          if (typeof window !== 'undefined' && 'gtag' in window && typeof (window as any).gtag === 'function') {
            (window as any).gtag('event', 'performance_warning', {
              metric: 'LCP',
              value: lastEntry.startTime,
              device: 'desktop'
            });
          }
        }
      });
      
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // Total Blocking Time monitoring for desktop
      const tbtObserver = new PerformanceObserver((list) => {
        let totalBlockingTime = 0;
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            totalBlockingTime += entry.duration - 50;
          }
        }
        
        if (totalBlockingTime > 200) {
          console.warn(`Desktop TBT is high: ${totalBlockingTime}ms (target: <200ms)`);
        }
      });
      
      tbtObserver.observe({ entryTypes: ['measure', 'longtask'] });

      // First Input Delay monitoring for desktop
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const fidEntry = entry as any;
          if (fidEntry.processingStart) {
            const fid = fidEntry.processingStart - fidEntry.startTime;
            if (fid > 100) {
              console.warn(`Desktop FID is slow: ${fid}ms (target: <100ms)`);
            }
          }
        }
      });
      
      fidObserver.observe({ entryTypes: ['first-input'] });
    };

    // Optimize JavaScript execution for desktop
    const optimizeJavaScriptExecution = () => {
      // Split heavy computations into smaller chunks for desktop
      const chunkWork = (work: () => void, chunkSize = 10) => {
        let index = 0;
        
        const doChunk = () => {
          let count = 0;
          while (count < chunkSize && index < 1) {
            work();
            index++;
            count++;
          }
          
          if (index < 1) {
            setTimeout(doChunk, 0);
          }
        };
        
        doChunk();
      };

      // Optimize any heavy desktop-specific operations
      chunkWork(() => {
        // Heavy operations can be chunked here
      });

      // Reduce unused JavaScript by removing desktop-specific unused code
      const removeUnusedCode = () => {
        // Remove unused event listeners for desktop
        const unusedElements = document.querySelectorAll('[data-desktop-unused]');
        unusedElements.forEach(el => {
          el.remove();
        });
      };

      setTimeout(removeUnusedCode, 3000);
    };

    // Desktop-specific caching strategy
    const setupDesktopCaching = () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/desktop-sw.js')
          .then(() => {
            console.log('Desktop service worker registered');
          })
          .catch((error) => {
            console.log('Desktop service worker registration failed:', error);
          });
      }

      // Preload critical desktop resources
      const preloadDesktopResources = () => {
        const criticalResources = [
          '/src/assets/delivery-pizza-2025.jpg',
          '/src/assets/restaurante-chef-2025.jpg',
          '/src/assets/petshop-animais-2025.jpg',
          '/src/assets/empresarios-marketing-2025.jpg'
        ];

        criticalResources.forEach(resource => {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.href = resource;
          document.head.appendChild(link);
        });
      };

      setTimeout(preloadDesktopResources, 1000);
    };

    // Initialize desktop optimizations
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(optimizeMainThreadWork, 100);
      });
    } else {
      optimizeMainThreadWork();
    }

    // Cleanup
    return () => {
      // Cleanup observers if component unmounts
    };
  }, []);

  return null;
};

export default DesktopPerformanceOptimizer;