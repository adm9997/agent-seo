
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useFormSubmissionContext } from '../contexts/FormSubmissionContext';

const WhatsAppButton = () => {
  const { handleWhatsAppRedirect } = useFormSubmissionContext();

  const handleClick = () => {
    handleWhatsAppRedirect();
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 animate-pulse"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce">
        1
      </div>
    </button>
  );
};

export default WhatsAppButton;
