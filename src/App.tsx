import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { LanguageProvider } from "@/contexts/LanguageContext";
import LanguageLayout from "@/components/LanguageLayout";
import LanguageRedirect from "@/components/LanguageRedirect";
import OldRouteRedirect from "@/components/OldRouteRedirect";

import Index from "./pages/Index";
import Servicos from "./pages/Servicos";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import ImageGenerator from "./pages/ImageGenerator";
import Quiz from "./pages/Quiz";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
      <MobilePerformanceOptimizer />
      <Toaster />
      <Sonner />
      <WhatsAppFloatingButton />
      
      <BrowserRouter>
        <Routes>
          {/* Root redirect - detects language via geolocation/localStorage */}
          <Route path="/" element={<LanguageRedirect />} />
          
          {/* Language-prefixed routes */}
          <Route path="/:lang" element={<LanguageLayout />}>
            <Route index element={<Index />} />
            <Route path="servicos" element={<Servicos />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="contato" element={<Contato />} />
            <Route path="quiz" element={<Quiz />} />
          </Route>
          
          {/* Backward compatibility - redirect old URLs to language-prefixed versions */}
          <Route path="/servicos" element={<OldRouteRedirect />} />
          <Route path="/blog" element={<OldRouteRedirect />} />
          <Route path="/blog/:slug" element={<OldRouteRedirect />} />
          <Route path="/sobre" element={<OldRouteRedirect />} />
          <Route path="/contato" element={<OldRouteRedirect />} />
          <Route path="/quiz" element={<OldRouteRedirect />} />
          <Route path="/agente-ia" element={<Navigate to="/" replace />} />
          <Route path="/admin/image-generator" element={<ImageGenerator />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
