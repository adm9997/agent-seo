import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FormSubmissionProvider } from "@/contexts/FormSubmissionContext";
import { IacConversionKit } from "@/components/iac/IacConversionKit";
import HreflangTags from "@/components/HreflangTags";

import { Suspense, lazy } from "react";

import Index from "./pages/Index";
const Servicos = lazy(() => import("./pages/Servicos"));
const Sobre = lazy(() => import("./pages/Sobre"));
const Contato = lazy(() => import("./pages/Contato"));
const ImageGenerator = lazy(() => import("./pages/ImageGenerator"));
const Quiz = lazy(() => import("./pages/Quiz"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
      <FormSubmissionProvider>
      <IacConversionKit>
      <MobilePerformanceOptimizer />
      <Toaster />
      <Sonner />
      
      <BrowserRouter>
        <HreflangTags />
        <Suspense fallback={<div className="min-h-screen" />}>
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
        </Suspense>
      </BrowserRouter>
      </IacConversionKit>
      </FormSubmissionProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
