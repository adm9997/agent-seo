import React, { memo } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5511952137004?text=' + encodeURIComponent('Olá! Vim pelo site da IAC Marketing Digital e gostaria de um orçamento.');

const WhatsAppFloatingButton = memo(() => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe57] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
});

WhatsAppFloatingButton.displayName = 'WhatsAppFloatingButton';

export default WhatsAppFloatingButton;
