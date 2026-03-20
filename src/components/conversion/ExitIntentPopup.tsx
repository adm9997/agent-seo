import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const EXIT_COPY: Record<string, { title: string; body: string; cta: string }> = {
  pt: { title: 'Antes de sair…', body: 'Quer um site profissional para o seu negócio?', cta: 'Solicitar Meu Orçamento' },
  es: { title: 'Antes de salir…', body: '¿Quieres un sitio web profesional para tu negocio?', cta: 'Solicitar Mi Presupuesto' },
  fr: { title: 'Avant de partir…', body: 'Vous souhaitez un site web professionnel pour votre entreprise ?', cta: 'Demander Mon Devis' },
  en: { title: 'Before you leave…', body: 'Want a professional website for your business?', cta: 'Get My Website Quote' },
};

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

  const copy = EXIT_COPY[locale] || EXIT_COPY.en;

  return (
    <div className="fixed inset-0 bg-black/50 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-w-md w-full p-5 sm:p-8 relative animate-scale-in max-h-[75vh] overflow-y-auto">
        <button onClick={handleClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 p-1">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="text-4xl mb-4">👋</div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            {copy.title}
          </h3>
          <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
            {copy.body}
          </p>

          <Button onClick={handleCta} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl">
            {copy.cta}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
