import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

interface ExitIntentPopupProps {
  onShow: () => void;
  canShow: boolean;
}

const ExitIntentPopup = ({ onShow, canShow }: ExitIntentPopupProps) => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { locale } = useLanguage();
  const { openModal } = useFormSubmissionContext();

  useEffect(() => {
    if (dismissed) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && canShow && !dismissed) {
        setVisible(true);
        onShow();
        if ((window as any).dataLayer) {
          (window as any).dataLayer.push({ event: 'conversion_popup_view', popup_type: 'exit_intent' });
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [canShow, dismissed, onShow]);

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
  };

  const handleCta = () => {
    if ((window as any).dataLayer) {
      (window as any).dataLayer.push({ event: 'conversion_popup_click', popup_type: 'exit_intent' });
    }
    openModal();
    handleClose();
  };

  if (!visible) return null;

  const isPt = locale === 'pt' || locale === 'es';

  return (
    <div className="fixed inset-0 bg-black/50 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-md w-full p-5 sm:p-8 relative animate-scale-in max-h-[75vh] overflow-y-auto">
        <button onClick={handleClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 p-1">
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center">
          <div className="text-4xl mb-4">👋</div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            {isPt ? 'Antes de sair…' : 'Before you leave…'}
          </h3>
          <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
            {isPt
              ? 'Quer um site profissional para o seu negócio?'
              : 'Want a professional website for your business?'}
          </p>
          
          <Button onClick={handleCta} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl">
            {isPt ? 'Solicitar Meu Orçamento' : 'Get My Website Quote'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
