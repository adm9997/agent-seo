import { useLanguage } from '@/contexts/LanguageContext';

export const useLocalizedPath = () => {
  const { locale } = useLanguage();
  return (path: string) => `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
};
