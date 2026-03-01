import React, { memo } from 'react';
import { useLanguage, SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';

const LOCALE_LABELS: Record<Locale, string> = {
  pt: 'PT',
  en: 'EN',
  es: 'ES',
  fr: 'FR',
};

const LanguageSelector = memo(() => {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center bg-gray-100 rounded-lg p-0.5 shrink-0">
      {SUPPORTED_LOCALES.map(lang => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
            locale === lang
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-900'
          }`}
          aria-label={`Switch to ${LOCALE_LABELS[lang]}`}
        >
          {LOCALE_LABELS[lang]}
        </button>
      ))}
    </div>
  );
});

LanguageSelector.displayName = 'LanguageSelector';

export default LanguageSelector;
