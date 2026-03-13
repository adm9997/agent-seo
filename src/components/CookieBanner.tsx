import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const COOKIE_KEY = 'iac_cookie_consent';

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_KEY);
    if (!consent) {
      // Delay appearance slightly for smooth UX
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = (type: 'accepted' | 'essential') => {
    localStorage.setItem(COOKIE_KEY, type);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-[70] animate-slide-up"
      style={{ animation: 'slideUp 0.4s ease-out' }}
    >
      <div className="bg-white border-t border-gray-200 shadow-2xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-center gap-4">
          <p className="text-sm text-gray-600 flex-1 text-center sm:text-left leading-relaxed">
            Usamos cookies para melhorar sua experiência, exibir anúncios relevantes e analisar o tráfego do site. Ao continuar navegando, você concorda com nossa{' '}
            <Link to="/politica-de-privacidade" className="text-blue-600 hover:underline font-medium">
              Política de Privacidade
            </Link>.
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <Button
              onClick={() => handleAccept('essential')}
              variant="outline"
              className="text-sm px-5 py-2 rounded-full"
            >
              Apenas Essenciais
            </Button>
            <Button
              onClick={() => handleAccept('accepted')}
              className="text-sm px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              Aceitar Todos
            </Button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default CookieBanner;
