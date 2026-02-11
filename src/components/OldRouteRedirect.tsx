import { Navigate, useLocation } from 'react-router-dom';
import { SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';

const OldRouteRedirect = () => {
  const location = useLocation();
  const saved = localStorage.getItem('user_locale_preference');
  const locale = saved && SUPPORTED_LOCALES.includes(saved as Locale) ? saved : 'pt';
  
  return <Navigate to={`/${locale}${location.pathname}${location.search}${location.hash}`} replace />;
};

export default OldRouteRedirect;
