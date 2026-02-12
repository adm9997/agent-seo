import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, locale } = useLanguage();
  
  const localePath = (path: string) => `/${locale}${path}`;
  
  const isHome = location.pathname === localePath('/') || location.pathname === `/${locale}`;
  
  const scrollToSection = (sectionId: string) => {
    if (isHome) {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = `/${locale}/#${sectionId}`;
    }
    setIsMobileMenuOpen(false);
  };

  const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(t('whatsapp.message'))}`;
  
  const openWhatsApp = () => {
    window.open(whatsappUrl, '_blank');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 top-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={localePath('/')} className="flex items-center space-x-3">
            <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing 2025" className="w-10 h-10" />
            <span className="text-xl font-bold text-blue-900">IAC Marketing</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to={localePath('/')} className={`transition-colors ${isHome ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.home')}
            </Link>
            <Link to={localePath('/servicos')} className={`transition-colors ${location.pathname.includes('/servicos') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.services')}
            </Link>
            <Link to={localePath('/sobre')} className={`transition-colors ${location.pathname.includes('/sobre') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.about')}
            </Link>
            <Link to={localePath('/contato')} className={`transition-colors ${location.pathname.includes('/contato') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.contact')}
            </Link>
            <LanguageSelector />
            <Button onClick={openWhatsApp} className="bg-blue-600 hover:bg-blue-700">
              {t('nav.cta')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSelector />
            <Button onClick={openWhatsApp} size="sm" className="bg-blue-600 hover:bg-blue-700 mr-2">
              {t('nav.mobileCta')}
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 space-y-4">
            <Link 
              to={localePath('/')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${isHome ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.home')}
            </Link>
            <Link 
              to={localePath('/servicos')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname.includes('/servicos') ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.services')}
            </Link>
            <Link 
              to={localePath('/sobre')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname.includes('/sobre') ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.about')}
            </Link>
            <Link 
              to={localePath('/contato')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname.includes('/contato') ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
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
