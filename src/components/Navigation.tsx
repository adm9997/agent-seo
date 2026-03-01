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

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 top-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-center h-16 min-w-0">
          <Link to="/" className="flex items-center space-x-2 shrink-0">
            <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing 2025" className="w-8 h-8 md:w-10 md:h-10" />
            <span className="text-base md:text-xl font-bold text-blue-900 whitespace-nowrap">IAC Marketing</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`transition-colors ${isHome ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.home')}
            </Link>
            <Link to="/servicos" className={`transition-colors ${location.pathname === '/servicos' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.services')}
            </Link>
            <Link to="/sobre" className={`transition-colors ${location.pathname === '/sobre' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.about')}
            </Link>
            <Link to="/contato" className={`transition-colors ${location.pathname === '/contato' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.contact')}
            </Link>
            <LanguageSelector />
            <Button onClick={openWhatsApp} className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
              {t('nav.cta')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-1 shrink-0">
            <LanguageSelector />
            <Button onClick={openWhatsApp} size="sm" className="bg-blue-600 hover:bg-blue-700 text-[11px] px-2 py-1 h-7 whitespace-nowrap shrink-0">
              {t('nav.mobileCta')}
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 space-y-4">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${isHome ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.home')}
            </Link>
            <Link 
              to="/servicos" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/servicos' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.services')}
            </Link>
            <Link 
              to="/sobre" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/sobre' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.about')}
            </Link>
            <Link 
              to="/contato" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/contato' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.contact')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
