import React, { useState } from 'react';
import { X, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface OfferBannerProps {
  isVisible?: boolean;
  onClose?: () => void;
}

const OfferBanner: React.FC<OfferBannerProps> = ({ 
  isVisible = true, 
  onClose 
}) => {
  const [isOpen, setIsOpen] = useState(isVisible);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  const handleCTAClick = () => {
    // Open WhatsApp directly
    window.open('https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital', '_blank');
  };

  return (
    <div className="fixed top-0 w-full bg-[#ff4d00] text-white z-[9999] shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-2.5">
        <div className="flex flex-col items-center text-center gap-2.5 md:flex-row md:justify-between md:text-left">
          {/* Main Text */}
          <p className="text-sm md:text-base font-bold leading-relaxed m-0">
            ⚠️ Oferta limitada: restam poucas vagas! Garanta já a sua antes que acabe. ⏳
          </p>
          
          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm md:text-base px-5 py-2.5 rounded transition-colors duration-300 no-underline inline-block"
            >
              Quero aproveitar
            </a>
            
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="p-1.5 hover:bg-white/20 rounded-full transition-colors group"
              aria-label="Fechar banner de oferta"
            >
              <X className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferBanner;