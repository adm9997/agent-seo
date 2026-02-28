import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { SUPPORTED_LOCALES } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/translations';
import { useLanguage } from '@/contexts/LanguageContext';

const LOCALE_TO_HREFLANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
};

const HreflangTags = () => {
  const location = useLocation();
  const { locale } = useLanguage();
  const baseUrl = 'https://iacmarketing.digital';
  const currentPath = location.pathname;

  return (
    <Helmet>
      {/* Same URL for all languages — content changes dynamically */}
      {SUPPORTED_LOCALES.map(lang => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={LOCALE_TO_HREFLANG[lang]}
          href={`${baseUrl}${currentPath}`}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${baseUrl}${currentPath}`}
      />
      <link rel="canonical" href={`${baseUrl}${currentPath}`} />
    </Helmet>
  );
};

export default HreflangTags;
