import { useEffect } from 'react';
import { Outlet, useParams, Navigate } from 'react-router-dom';
import { useLanguage, SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';
import HreflangTags from './HreflangTags';

const LanguageLayout = () => {
  const { lang } = useParams<{ lang: string }>();
  const { setLocale } = useLanguage();

  const isValidLang = lang && SUPPORTED_LOCALES.includes(lang as Locale);

  useEffect(() => {
    if (isValidLang) {
      setLocale(lang as Locale);
    }
  }, [lang, setLocale, isValidLang]);

  if (!isValidLang) {
    return <Navigate to="/pt/" replace />;
  }

  return (
    <>
      <HreflangTags />
      <Outlet />
    </>
  );
};

export default LanguageLayout;
