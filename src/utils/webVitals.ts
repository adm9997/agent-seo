// Simplified Web Vitals implementation
interface Metric {
  name: string;
  value: number;
  id: string;
}

type ReportHandler = (metric: Metric) => void;

export const getLCP = (onReport: ReportHandler) => {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
  
  try {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      
      if (lastEntry) {
        onReport({
          name: 'LCP',
          value: lastEntry.startTime,
          id: 'lcp-' + Date.now()
        });
      }
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  } catch (e) {
    // Fallback for browsers that don't support LCP
    console.warn('LCP not supported');
  }
};

export const getFID = (onReport: ReportHandler) => {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
  
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const fidEntry = entry as any;
        if (fidEntry.processingStart && fidEntry.startTime) {
          onReport({
            name: 'FID',
            value: fidEntry.processingStart - fidEntry.startTime,
            id: 'fid-' + Date.now()
          });
        }
      }
    });
    
    observer.observe({ entryTypes: ['first-input'] });
  } catch (e) {
    console.warn('FID not supported');
  }
};

export const getCLS = (onReport: ReportHandler) => {
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
  
  let clsValue = 0;
  
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const clsEntry = entry as any;
        if (clsEntry.hadRecentInput === false && clsEntry.value) {
          clsValue += clsEntry.value;
          onReport({
            name: 'CLS',
            value: clsValue,
            id: 'cls-' + Date.now()
          });
        }
      }
    });
    
    observer.observe({ entryTypes: ['layout-shift'] });
  } catch (e) {
    console.warn('CLS not supported');
  }
};