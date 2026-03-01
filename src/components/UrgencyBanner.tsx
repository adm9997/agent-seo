import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const UrgencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`w-full bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white text-center relative z-[60] transition-all duration-500 ${
        isAnimated ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-[13px] sm:text-sm font-medium tracking-wide">
        <span className="hidden sm:inline">⚡</span>
        <span>
          Últimas <strong className="text-yellow-300">2 vagas</strong> para entrega em 24h hoje!
        </span>
        <span className="hidden sm:inline text-blue-300">|</span>
        <span className="hidden sm:inline">
          🔥 Oferta especial: <strong className="text-yellow-300">10% OFF</strong> para pedidos hoje.
        </span>
        <span className="sm:hidden">
          🔥 <strong className="text-yellow-300">10% OFF</strong> hoje
        </span>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors p-1"
        aria-label="Fechar banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default UrgencyBanner;
