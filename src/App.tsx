import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhatsAppModal from "@/components/WhatsAppModal";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FormSubmissionProvider, useFormSubmissionContext } from "@/contexts/FormSubmissionContext";
import HreflangTags from "@/components/HreflangTags";

import Index from "./pages/Index";
import Servicos from "./pages/Servicos";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import ImageGenerator from "./pages/ImageGenerator";
import Quiz from "./pages/Quiz";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const GlobalWhatsAppModal = () => {
  const { isModalOpen, closeModal, handleModalSubmit } = useFormSubmissionContext();
  return <WhatsAppModal isOpen={isModalOpen} onClose={closeModal} onSubmit={handleModalSubmit} />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
      <FormSubmissionProvider>
      <MobilePerformanceOptimizer />
      <Toaster />
      <Sonner />
      
      <BrowserRouter>
        <HreflangTags />
        <WhatsAppFloatingButton />
        <GlobalWhatsAppModal />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/quiz" element={<Quiz />} />
          
          {/* Backward compatibility - redirect old language-prefixed URLs */}
          <Route path="/pt/*" element={<Navigate to="/" replace />} />
          <Route path="/en/*" element={<Navigate to="/" replace />} />
          <Route path="/es/*" element={<Navigate to="/" replace />} />
          <Route path="/fr/*" element={<Navigate to="/" replace />} />
          
          <Route path="/agente-ia" element={<Navigate to="/" replace />} />
          <Route path="/admin/image-generator" element={<ImageGenerator />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </FormSubmissionProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
