import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { translations, Locale, getLocaleFromCountry } from '@/i18n/translations';

export const SUPPORTED_LOCALES: Locale[] = ['pt', 'en', 'es', 'fr'];

const LOCALE_TO_HTML_LANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
  fr: 'fr',
};

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'en',
  setLocale: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

function detectBrowserLocale(): Locale {
  const langs = navigator.languages || [navigator.language];
  for (const lang of langs) {
    const code = lang.toLowerCase().split('-')[0];
    if (code === 'pt') return 'pt';
    if (code === 'es') return 'es';
    if (code === 'fr') return 'fr';
    if (code === 'en') return 'en';
  }
  return 'en';
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    // 1. Check localStorage for manual preference
    const saved = localStorage.getItem('user_locale_preference');
    if (saved && SUPPORTED_LOCALES.includes(saved as Locale)) {
      return saved as Locale;
    }
    // 2. Default to Portuguese
    return 'pt';
  });

  // Set <html lang> to pt-BR always
  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    if (SUPPORTED_LOCALES.includes(newLocale)) {
      setLocaleState(newLocale);
      localStorage.setItem('user_locale_preference', newLocale);
    }
  }, []);

  const t = useCallback((key: string): string => {
    return translations[locale]?.[key] || translations['en'][key] || translations['pt'][key] || key;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
