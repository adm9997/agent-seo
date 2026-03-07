import React, { useState, useCallback, createContext, useContext } from 'react';
import IacBanner from './IacBanner';
import IacLeadModal from './IacLeadModal';
import IacWhatsAppButton from './IacWhatsAppButton';

interface IacContextType {
  openLeadModal: () => void;
}

const IacContext = createContext<IacContextType>({ openLeadModal: () => {} });

export const useIacModal = () => useContext(IacContext);

export const IacConversionKit: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [modalOpen, setModalOpen] = useState(false);

  const openLeadModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <IacContext.Provider value={{ openLeadModal }}>
      <IacBanner onCtaClick={openLeadModal} />
      <IacLeadModal isOpen={modalOpen} onClose={closeModal} />
      <IacWhatsAppButton />
      {children}
    </IacContext.Provider>
  );
};

export default IacConversionKit;
