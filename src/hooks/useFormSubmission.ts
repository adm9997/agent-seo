
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export const useFormSubmission = () => {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t, locale } = useLanguage();

  const markFormAsSubmitted = () => {
    setIsFormSubmitted(true);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = (data: { name: string; email: string; phone: string }) => {
    markFormAsSubmitted();
    closeModal();
    
    const message = `
🚀 *QUERO MEU SITE EM 1 DIA - IAC Marketing*

👤 *Nome:* ${data.name}
📧 *Email:* ${data.email}
📱 *Telefone:* ${data.phone}

*${t('whatsapp.message')}*

_Enviado pelo formulário do site IAC Marketing_
    `;
    const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  const handleWhatsAppRedirect = (callback?: () => void) => {
    if (isFormSubmitted) {
      const whatsappUrl = `https://wa.me/5511952137004?text=${encodeURIComponent(t('whatsapp.message'))}`;
      window.open(whatsappUrl, '_blank');
    } else {
      openModal();
    }
  };

  return {
    isFormSubmitted,
    markFormAsSubmitted,
    handleWhatsAppRedirect,
    isModalOpen,
    openModal,
    closeModal,
    handleModalSubmit
  };
};
