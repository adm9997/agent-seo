import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const WhatsAppProactivePrompt = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { locale } = useLanguage();
  const { handleWhatsAppRedirect } = useFormSubmissionContext();

  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => setVisible(true), 20000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  const isPt = locale === 'pt' || locale === 'es';

  return (
    <div className="fixed bottom-[5rem] sm:bottom-[5.5rem] right-4 sm:right-6 z-[56] max-w-[240px] sm:max-w-[260px] animate-fade-in">
      <div className="bg-[#141412] border border-white/10 rounded-xl shadow-xl p-3.5 relative">
        <button
          onClick={() => { setDismissed(true); setVisible(false); }}
          className="absolute -top-2 -right-2 w-5 h-5 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20"
        >
          <X className="w-3 h-3 text-white/60" />
        </button>
        <p className="text-white/80 text-sm font-medium mb-2">
          {isPt ? 'Precisa de um site profissional para seu negócio?' : 'Need a professional website for your business?'}
        </p>
        <button
          onClick={() => {
            if ((window as any).dataLayer) {
              (window as any).dataLayer.push({ event: 'conversion_whatsapp_click', source: 'proactive_prompt' });
            }
            handleWhatsAppRedirect();
            setDismissed(true);
          }}
          className="text-sm font-semibold hover:brightness-110"
          style={{ color: '#c8f03c' }}
        >
          {isPt ? 'Falar com um especialista →' : 'Talk to a website specialist →'}
        </button>
      </div>
      <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-[#141412] border-b border-r border-white/10 rotate-45" />
    </div>
  );
};

export default WhatsAppProactivePrompt;
