import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FormSubmissionProvider } from "@/contexts/FormSubmissionContext";
import FloatingChatButton from "@/components/FloatingChatButton";
import MobilePerformanceOptimizer from "@/components/MobilePerformanceOptimizer";

import Index from "./pages/Index";
import Servicos from "./pages/Servicos";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import ImageGenerator from "./pages/ImageGenerator";
import Quiz from "./pages/Quiz";
import AgenteIA from "./pages/AgenteIA";
import Floricultura from "./pages/Floricultura";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <FormSubmissionProvider>
        <MobilePerformanceOptimizer />
        <Toaster />
        <Sonner />
        <FloatingChatButton />
        
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/agente-ia" element={<AgenteIA />} />
            <Route path="/floricultura" element={<Floricultura />} />
            <Route path="/admin/image-generator" element={<ImageGenerator />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </FormSubmissionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
