import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Locale, getLocaleFromCountry } from '@/i18n/translations';

interface LanguageContextType {
  locale: Locale;
  t: (key: string) => string;
  country: string;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'pt',
  t: (key: string) => key,
  country: 'BR',
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('pt');
  const [country, setCountry] = useState('BR');

  useEffect(() => {
    const detectLocation = async () => {
      try {
        const cached = sessionStorage.getItem('user_locale');
        const cachedCountry = sessionStorage.getItem('user_country');
        if (cached && cachedCountry) {
          setLocale(cached as Locale);
          setCountry(cachedCountry);
          return;
        }

        const response = await fetch('https://api.ipinfo.io/lite?token=60c661db2a4017', {
          signal: AbortSignal.timeout(3000),
        });
        const data = await response.json();
        const detectedCountry = data.country_code || data.country || 'BR';
        const detectedLocale = getLocaleFromCountry(detectedCountry);
        
        setCountry(detectedCountry);
        setLocale(detectedLocale);
        
        sessionStorage.setItem('user_locale', detectedLocale);
        sessionStorage.setItem('user_country', detectedCountry);
      } catch (error) {
        console.log('Geolocation detection failed, defaulting to PT');
        // Keep default pt
      }
    };

    detectLocation();
  }, []);

  const t = (key: string): string => {
    return translations[locale]?.[key] || translations['pt'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ locale, t, country }}>
      {children}
    </LanguageContext.Provider>
  );
};
