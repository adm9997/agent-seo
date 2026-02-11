import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Locale, getLocaleFromCountry } from '@/i18n/translations';
import { SUPPORTED_LOCALES } from '@/contexts/LanguageContext';

const LanguageRedirect = () => {
  const [targetLocale, setTargetLocale] = useState<Locale | null>(null);
  const location = useLocation();

  useEffect(() => {
    const detect = async () => {
      // 1. Check localStorage for manual preference
      const saved = localStorage.getItem('user_locale_preference');
      if (saved && SUPPORTED_LOCALES.includes(saved as Locale)) {
        setTargetLocale(saved as Locale);
        return;
      }

      // 2. Check sessionStorage for cached geolocation
      const cached = sessionStorage.getItem('user_locale');
      if (cached && SUPPORTED_LOCALES.includes(cached as Locale)) {
        setTargetLocale(cached as Locale);
        return;
      }

      // 3. Geolocation detection via IPinfo
      try {
        const response = await fetch('https://ipinfo.io/json?token=60c661db2a4017', {
          signal: AbortSignal.timeout(3000),
        });
        const data = await response.json();
        const country = data.country_code || data.country || 'BR';
        const locale = getLocaleFromCountry(country);
        sessionStorage.setItem('user_locale', locale);
        sessionStorage.setItem('user_country', country);
        setTargetLocale(locale);
      } catch {
        setTargetLocale('pt');
      }
    };

    detect();
  }, []);

  if (!targetLocale) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-pulse text-lg text-gray-500">Carregando...</div>
      </div>
    );
  }

  // Preserve any hash or search params
  const redirectPath = `/${targetLocale}${location.search}${location.hash}`;
  return <Navigate to={redirectPath} replace />;
};

export default LanguageRedirect;
