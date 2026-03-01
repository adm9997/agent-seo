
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
