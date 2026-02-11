import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { translations, Locale } from '@/i18n/translations';

export const SUPPORTED_LOCALES: Locale[] = ['pt', 'en', 'es', 'fr'];

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'pt',
  setLocale: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>('pt');

  const setLocale = useCallback((newLocale: Locale) => {
    if (SUPPORTED_LOCALES.includes(newLocale)) {
      setLocaleState(newLocale);
      localStorage.setItem('user_locale_preference', newLocale);
    }
  }, []);

  const t = useCallback((key: string): string => {
    return translations[locale]?.[key] || translations['pt'][key] || key;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
