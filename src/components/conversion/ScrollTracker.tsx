import { useEffect, useRef } from 'react';

const THRESHOLDS = [25, 50, 75, 90];

const ScrollTracker = () => {
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );

      for (const t of THRESHOLDS) {
        if (scrollPercent >= t && !fired.current.has(t)) {
          fired.current.add(t);
          if ((window as any).dataLayer) {
            (window as any).dataLayer.push({
              event: 'conversion_scroll_depth',
              scroll_depth: t,
            });
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null;
};

export default ScrollTracker;
