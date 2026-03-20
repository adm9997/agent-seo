import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhatsAppModal from "@/components/WhatsAppModal";
import ConversionSystem from "@/components/conversion/ConversionSystem";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FormSubmissionProvider, useFormSubmissionContext } from "@/contexts/FormSubmissionContext";
import HreflangTags from "@/components/HreflangTags";
import CookieBanner from "@/components/CookieBanner";

import { Suspense, lazy } from "react";

import Index from "./pages/Index";
const Servicos = lazy(() => import("./pages/Servicos"));
const Sobre = lazy(() => import("./pages/Sobre"));
const Contato = lazy(() => import("./pages/Contato"));
const ImageGenerator = lazy(() => import("./pages/ImageGenerator"));
const Quiz = lazy(() => import("./pages/Quiz"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PoliticaPrivacidade = lazy(() => import("./pages/PoliticaPrivacidade"));
const TermosDeUso = lazy(() => import("./pages/TermosDeUso"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));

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
        <WhatsAppFloatingButton />
        <GlobalWhatsAppModal />
        <ConversionSystem />
        <CookieBanner />
        <HreflangTags />
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
          <Route path="/termos-de-uso" element={<TermosDeUso />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          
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
        </Suspense>
      </BrowserRouter>
      </FormSubmissionProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
