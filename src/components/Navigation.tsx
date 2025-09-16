import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const scrollToSection = (sectionId: string) => {
    if (location.pathname === '/') {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to home first, then scroll
      window.location.href = `/#${sectionId}`;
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
          <Link to="/" className="flex items-center space-x-3">
            <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing 2025" className="w-10 h-10" />
            <span className="text-xl font-bold text-blue-900">IAC Marketing</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`transition-colors ${location.pathname === '/' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              Início
            </Link>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Serviços
            </button>
            <Link to="/agente-ia" className={`transition-colors ${location.pathname === '/agente-ia' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              Agente IA
            </Link>
            <Link to="/blog" className={`transition-colors ${location.pathname === '/blog' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              Blog
            </Link>
            <Link to="/quiz" className={`transition-colors ${location.pathname === '/quiz' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>
              Quiz de Maturidade Digital
            </Link>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Contato
            </button>
            <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700">
              Site no Ar Hoje
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button onClick={scrollToContact} size="sm" className="bg-blue-600 hover:bg-blue-700 mr-2">
              Fale Comigo!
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
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Início
            </Link>
            <Link 
              to="/agente-ia" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/agente-ia' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Agente IA
            </Link>
            <Link 
              to="/blog" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/blog' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Blog
            </Link>
            <Link 
              to="/quiz" 
              onClick={() => setIsMobileMenuOpen(false)} 
              className={`block px-4 py-2 transition-colors hover:bg-gray-50 ${location.pathname === '/quiz' ? 'text-blue-600 font-semibold bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Quiz de Maturidade Digital
            </Link>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
            >
              Contato
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;