import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const DISMISS_KEY = 'urgency_banner_dismissed';

const UrgencyBanner = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY);
    if (!dismissed) return true;
    // Re-show after 24h
    const dismissedAt = parseInt(dismissed, 10);
    return Date.now() - dismissedAt > 24 * 60 * 60 * 1000;
  });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setIsAnimated(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
  };

  if (!isVisible) return null;

  return (
    <div
      data-urgency-banner
      className={`w-full bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white text-center relative z-[60] transition-all duration-500 ${
        isAnimated ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-[13px] sm:text-sm font-medium tracking-wide">
        <span className="hidden sm:inline">⚡</span>
        <span>
          {t('urgency.text1')} <strong className="text-yellow-300">{t('urgency.spots')}</strong> {t('urgency.text2')}
        </span>
        <span className="hidden sm:inline text-blue-300">|</span>
        <span className="hidden sm:inline">
          🔥 {t('urgency.offer')} <strong className="text-yellow-300">{t('urgency.discount')}</strong> {t('urgency.offerEnd')}
        </span>
        <span className="sm:hidden">
          🔥 <strong className="text-yellow-300">{t('urgency.mobileDiscount')}</strong> {t('urgency.mobileEnd')}
        </span>
      </div>
      <button
        onClick={handleClose}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-1"
        aria-label="Close banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default UrgencyBanner;
