import React, { memo } from 'react';
import { MessageCircle } from 'lucide-react';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const WhatsAppFloatingButton = memo(() => {
  const { handleWhatsAppRedirect } = useFormSubmissionContext();

  return (
    <button
      onClick={() => handleWhatsAppRedirect()}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe57] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </button>
  );
});

WhatsAppFloatingButton.displayName = 'WhatsAppFloatingButton';

export default WhatsAppFloatingButton;
