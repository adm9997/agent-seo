import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';

const LOCALE_TO_HREFLANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

const HreflangTags = () => {
  const location = useLocation();
  const baseUrl = 'https://iacmarketing.digital';
  
  // Remove lang prefix from path to get the route
  const pathWithoutLang = location.pathname.replace(/^\/(pt|en|es|fr)/, '') || '/';

  return (
    <Helmet>
      {SUPPORTED_LOCALES.map(lang => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={LOCALE_TO_HREFLANG[lang]}
          href={`${baseUrl}/${lang}${pathWithoutLang}`}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${baseUrl}/pt${pathWithoutLang}`}
      />
    </Helmet>
  );
};

export default HreflangTags;
