import { useEffect } from 'react';

const PerformanceOptimizer = () => {
  useEffect(() => {
    // Register service worker for caching
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(() => console.info('SW registered'))
          .catch(() => console.info('SW registration failed'));
      });
    }

    // Preload critical pages
    const criticalPages = ['/servicos', '/agente-ia', '/contato'];
    criticalPages.forEach(page => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = page;
      document.head.appendChild(link);
    });

    // Optimize font loading
    const fontLoadingObserver = () => {
      if ('fonts' in document) {
        Promise.all([
          document.fonts.load('400 16px Inter'),
          document.fonts.load('600 16px Inter'),
          document.fonts.load('400 24px "Playfair Display"')
        ]).then(() => {
          console.info('Fonts loaded');
          document.documentElement.classList.add('fonts-loaded');
        });
      }
    };

    // Run after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fontLoadingObserver);
    } else {
      fontLoadingObserver();
    }

    // Enhanced Web Vitals monitoring
    const observeWebVitals = () => {
      // LCP monitoring
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry && lastEntry.startTime > 2500) {
          console.warn(`Slow LCP detected: ${lastEntry.startTime.toFixed(0)}ms`);
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // CLS monitoring with threshold
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const clsEntry = entry as any;
          if (clsEntry.hadRecentInput === false && clsEntry.value) {
            clsValue += clsEntry.value;
            if (clsValue > 0.25) {
              console.warn(`High CLS detected: ${clsValue}`);
            }
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // FID monitoring
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const fidEntry = entry as any;
          if (fidEntry.processingStart) {
            const fid = fidEntry.processingStart - fidEntry.startTime;
            if (fid > 100) {
              console.warn(`High FID detected: ${fid.toFixed(0)}ms`);
            }
          }
        }
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
    };

    observeWebVitals();

    // Resource hints for external domains
    const resourceHints = [
      { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
      { rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' }
    ];

    resourceHints.forEach(hint => {
      const existing = document.querySelector(`link[rel="${hint.rel}"][href="${hint.href}"]`);
      if (!existing) {
        const link = document.createElement('link');
        link.rel = hint.rel;
        link.href = hint.href;
        if (hint.crossorigin) link.crossOrigin = hint.crossorigin;
        document.head.appendChild(link);
      }
    });

  }, []);

  return null;
};

export default PerformanceOptimizer;