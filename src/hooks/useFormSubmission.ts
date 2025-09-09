
import { useState } from 'react';

export const useFormSubmission = () => {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    // Mark form as submitted
    markFormAsSubmitted();
    
    // Close modal
    closeModal();
    
    // Redirect to WhatsApp with lead data
    const message = `
🚀 *QUERO MEU SITE EM 1 DIA - IAC Marketing*

👤 *Nome:* ${data.name}
📧 *Email:* ${data.email}
📱 *Telefone:* ${data.phone}

*Quero garantir meu site profissional entregue hoje mesmo!*

_Enviado pelo formulário do site IAC Marketing_
    `;
    const whatsappUrl = `https://wa.me/5547997194857?text=${encodeURIComponent(message)}`;
    
    // Delay redirect to show toast
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  const handleWhatsAppRedirect = (callback?: () => void) => {
    if (isFormSubmitted) {
      // Se o formulário foi enviado, redireciona para o WhatsApp
      const whatsappUrl = `https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital`;
      window.open(whatsappUrl, '_blank');
    } else {
      // Se não foi enviado, abre o modal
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
