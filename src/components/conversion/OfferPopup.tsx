import React, { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

interface OfferPopupProps {
  onShow: () => void;
  canShow: boolean;
}

const OfferPopup = ({ onShow, canShow }: OfferPopupProps) => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { locale } = useLanguage();
  const { handleWhatsAppRedirect, openModal } = useFormSubmissionContext();

  useEffect(() => {
    if (dismissed) return;

    // Timer trigger: 18 seconds
    const timer = setTimeout(() => {
      if (canShow && !dismissed) {
        setVisible(true);
        onShow();
        pushEvent('conversion_popup_view');
      }
    }, 18000);

    // Scroll trigger: 45%
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent >= 45 && canShow && !dismissed) {
        setVisible(true);
        onShow();
        pushEvent('conversion_popup_view');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', handleScroll); };
  }, [canShow, dismissed, onShow]);

  const pushEvent = (event: string) => {
    if ((window as any).dataLayer) {
      (window as any).dataLayer.push({ event, popup_type: 'website_quote' });
    }
  };

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
  };

  const handleCta = () => {
    pushEvent('conversion_popup_click');
    openModal();
    handleClose();
  };

  const handleWhatsApp = () => {
    pushEvent('conversion_whatsapp_click');
    handleWhatsAppRedirect();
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
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
            {isPt ? 'Análise Estratégica de Site Grátis' : 'Free Website Strategy Analysis'}
          </h3>
          <p className="text-gray-500 text-sm sm:text-base mb-6 leading-relaxed">
            {isPt
              ? 'Descubra como seu negócio pode atrair mais clientes com um site de alta conversão.'
              : 'Discover how your business can attract more clients with a high-conversion website.'}
          </p>
          
          <div className="space-y-3">
            <Button onClick={handleCta} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl">
              {isPt ? 'Solicitar Meu Orçamento' : 'Request My Website Quote'}
            </Button>
            <button onClick={handleWhatsApp} className="w-full flex items-center justify-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm py-2">
              <MessageCircle className="w-4 h-4" />
              {isPt ? 'Falar no WhatsApp' : 'Talk on WhatsApp'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferPopup;
