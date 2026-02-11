import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage, SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';
import { Globe } from 'lucide-react';

const LOCALE_LABELS: Record<Locale, { flag: string; label: string }> = {
  pt: { flag: '🇧🇷', label: 'PT' },
  en: { flag: '🇺🇸', label: 'EN' },
  es: { flag: '🇪🇸', label: 'ES' },
  fr: { flag: '🇫🇷', label: 'FR' },
};

const LanguageSelector = () => {
  const { locale } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (newLocale: Locale) => {
    const pathWithoutLang = location.pathname.replace(/^\/(pt|en|es|fr)/, '') || '/';
    localStorage.setItem('user_locale_preference', newLocale);
    navigate(`/${newLocale}${pathWithoutLang}${location.search}${location.hash}`);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1.5 text-gray-700 hover:text-blue-600 transition-colors text-sm px-2 py-1.5 rounded-lg hover:bg-gray-100"
        aria-label="Select language"
      >
        <Globe className="w-4 h-4" />
        <span>{LOCALE_LABELS[locale].flag} {LOCALE_LABELS[locale].label}</span>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[120px] overflow-hidden">
          {SUPPORTED_LOCALES.map(lang => (
            <button
              key={lang}
              onClick={() => handleChange(lang)}
              className={`flex items-center space-x-2 w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors ${
                locale === lang ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700'
              }`}
            >
              <span>{LOCALE_LABELS[lang].flag}</span>
              <span>{LOCALE_LABELS[lang].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
