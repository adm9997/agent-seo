import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';
import LanguageSelector from './LanguageSelector';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();
  const { handleWhatsAppRedirect } = useFormSubmissionContext();
  
  const isHome = location.pathname === '/';
  
  const openWhatsApp = () => {
    handleWhatsAppRedirect();
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinkClass = (active: boolean) =>
    `transition-colors whitespace-nowrap ${active ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`;

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 overflow-visible"
        style={{ height: 'var(--header-h)', overflowX: 'clip' }}
      >
        <div
          className="flex items-center justify-between mx-auto w-full h-full"
          style={{ maxWidth: '1320px', paddingLeft: '1rem', paddingRight: '1rem' }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <img
              src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png"
              alt="IAC Marketing 2025"
              className="w-8 h-8 md:w-10 md:h-10 shrink-0"
            />
            <span className="text-base md:text-xl font-bold text-blue-900 whitespace-nowrap">
              IAC Marketing
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <Link to="/" className={navLinkClass(isHome)}>{t('nav.home')}</Link>
            <Link to="/servicos" className={navLinkClass(location.pathname === '/servicos')}>{t('nav.services')}</Link>
            <Link to="/sobre" className={navLinkClass(location.pathname === '/sobre')}>{t('nav.about')}</Link>
            <Link to="/contato" className={navLinkClass(location.pathname === '/contato')}>{t('nav.contact')}</Link>
            <LanguageSelector />
            <Button
              onClick={openWhatsApp}
              className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              {t('nav.cta')}
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <LanguageSelector />
            <Button
              onClick={openWhatsApp}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-[11px] px-2 h-7 whitespace-nowrap shrink-0"
            >
              {t('nav.mobileCta')}
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu – absolute so it doesn't affect header height */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg z-40">
            <div className="py-2">
              {[
                { to: '/', label: t('nav.home'), active: isHome },
                { to: '/servicos', label: t('nav.services'), active: location.pathname === '/servicos' },
                { to: '/sobre', label: t('nav.about'), active: location.pathname === '/sobre' },
                { to: '/contato', label: t('nav.contact'), active: location.pathname === '/contato' },
              ].map(({ to, label, active }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-5 py-3 text-sm transition-colors ${active ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'}`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Spacer to compensate fixed header */}
      <div style={{ height: 'var(--header-h)' }} />
    </>
  );
};

export default Navigation;
