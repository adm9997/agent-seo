import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const DISMISS_KEY = 'urgency_banner_dismissed';

interface UrgencyBannerProps {
  onHeightChange?: (height: number) => void;
}

const UrgencyBanner = ({ onHeightChange }: UrgencyBannerProps) => {
  const { t } = useLanguage();
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY);
    if (!dismissed) return true;
    const dismissedAt = parseInt(dismissed, 10);
    return Date.now() - dismissedAt > 24 * 60 * 60 * 1000;
  });

  const reportHeight = useCallback(() => {
    if (onHeightChange) {
      onHeightChange(isVisible && bannerRef.current ? bannerRef.current.offsetHeight : 0);
    }
  }, [isVisible, onHeightChange]);

  useEffect(() => {
    reportHeight();
  }, [reportHeight]);

  useEffect(() => {
    window.addEventListener('resize', reportHeight);
    return () => window.removeEventListener('resize', reportHeight);
  }, [reportHeight]);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem(DISMISS_KEY, Date.now().toString());
    onHeightChange?.(0);
  };

  if (!isVisible) return null;

  return (
    <div
      ref={bannerRef}
      className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white text-center"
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
