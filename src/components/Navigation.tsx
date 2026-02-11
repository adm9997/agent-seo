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

  const scrollToContact = () => {
    scrollToSection('contact');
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
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.services')}
            </button>
            <Link to={localePath('/blog')} className={`transition-colors ${location.pathname.includes('/blog') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.blog')}
            </Link>
            <Link to={localePath('/quiz')} className={`transition-colors ${location.pathname.includes('/quiz') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              {t('nav.quiz')}
            </Link>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.about')}
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.contact')}
            </button>
            <LanguageSelector />
            <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700">
              {t('nav.cta')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSelector />
            <Button onClick={scrollToContact} size="sm" className="bg-blue-600 hover:bg-blue-700 mr-2">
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
              to={localePath('/blog')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname.includes('/blog') ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.blog')}
            </Link>
            <Link 
              to={localePath('/quiz')} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname.includes('/quiz') ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              {t('nav.quiz')}
            </Link>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              {t('nav.services')}
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              {t('nav.about')}
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              {t('nav.contact')}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
