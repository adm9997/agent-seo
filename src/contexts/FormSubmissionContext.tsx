
import React, { createContext, useContext } from 'react';
import { useFormSubmission } from '../hooks/useFormSubmission';

interface FormSubmissionContextType {
  isFormSubmitted: boolean;
  markFormAsSubmitted: () => void;
  handleWhatsAppRedirect: (callback?: () => void) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  handleModalSubmit: (data: { name: string; email: string; phone: string }) => void;
}

const FormSubmissionContext = createContext<FormSubmissionContextType | undefined>(undefined);

export const FormSubmissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const formSubmission = useFormSubmission();

  return (
    <FormSubmissionContext.Provider value={formSubmission}>
      {children}
    </FormSubmissionContext.Provider>
  );
};

export const useFormSubmissionContext = () => {
  const context = useContext(FormSubmissionContext);
  if (context === undefined) {
    throw new Error('useFormSubmissionContext must be used within a FormSubmissionProvider');
  }
  return context;
};
