
import React, { useState, lazy, Suspense, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
// Importar apenas ícones necessários para reduzir bundle
import { ArrowRight, Clock, CheckCircle, Zap, TrendingUp, Globe, Star, MapPin, Users, Target, Award, Menu, X, MessageCircle, PenTool, Instagram } from 'lucide-react';
import { useFormSubmissionContext } from '../contexts/FormSubmissionContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import LazySection from '../components/LazySection';
import OfferBanner from '../components/OfferBanner';
import PerformanceMonitor from '../components/PerformanceMonitor';
import CriticalCSS from '../components/CriticalCSS';
import { preloadResource, prefetchResource, reportWebVitals } from '../utils/performance';
import { getLCP, getFID, getCLS } from '../utils/webVitals';
import LeadCaptureForm from '../components/LeadCaptureForm';

// Lazy loading para componentes não-críticos
const ContactForm = lazy(() => import('../components/ContactForm'));
const WhatsAppModal = lazy(() => import('../components/WhatsAppModal'));

const Index = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showOfferBanner, setShowOfferBanner] = useState(true);
  const { handleWhatsAppRedirect, isModalOpen, closeModal, handleModalSubmit } = useFormSubmissionContext();
  const isMobile = useMediaQuery('(max-width: 768px)');

  // Register Service Worker and Performance optimizations
  useEffect(() => {
    // Service Worker registration
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Preload critical resources
    preloadResource('/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png', 'image');
    preloadResource('/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png', 'image');

    // Prefetch likely next pages
    prefetchResource('/servicos');
    prefetchResource('/contato');

    // Report Web Vitals with custom handlers
    getLCP((metric) => {
      if (metric.value > 2500) {
        console.warn(`Slow LCP detected: ${metric.value}ms`);
      }
    });

    getFID((metric) => {
      if (metric.value > 100) {
        console.warn(`Slow FID detected: ${metric.value}ms`);
      }
    });

    getCLS((metric) => {
      if (metric.value > 0.1) {
        console.warn(`High CLS detected: ${metric.value}`);
      }
    });

    // Optimize font loading
    if ('fonts' in document) {
      document.fonts.ready.then(() => {
        console.log('Fonts loaded');
      });
    }
  }, []);

  const scrollToContact = () => {
    handleWhatsAppRedirect(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Agente IA WhatsApp - Economize no mínimo R$ 30.396/ano | IAC Marketing</title>
        <meta name="description" content="A IAC Marketing implementa seu Agente IA em 72 horas. Economia mínima de R$ 30.396/ano. Solução pronta para usar." />
        <link rel="canonical" href="https://iacmarketing.digital/" />
        
        {/* Keywords */}
        <meta name="keywords" content="agente ia, agente ia whatsapp, ia para atendimento, ia para vendas, economia com inteligência artificial, automação de whatsapp, funcionário digital ia, marketing digital, pequenas empresas" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Agente IA WhatsApp - Economize no mínimo R$ 30.396/ano | IAC Marketing" />
        <meta property="og:description" content="A IAC Marketing implementa seu Agente IA em 72 horas. Economia mínima de R$ 30.396/ano. Solução pronta para usar." />
        <meta property="og:url" content="https://iacmarketing.digital/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Agente IA WhatsApp - Economize no mínimo R$ 30.396/ano | IAC Marketing" />
        <meta name="twitter:description" content="A IAC Marketing implementa seu Agente IA em 72 horas. Economia mínima de R$ 30.396/ano. Solução pronta para usar." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        
        {/* Additional SEO Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IAC Marketing" />
        <meta name="language" content="pt-BR" />
        <meta name="geo.region" content="BR-SP" />
        <meta name="geo.placename" content="São Paulo" />
      </Helmet>
      
      <CriticalCSS />
      <PerformanceMonitor />
      
      {/* Offer Banner */}
      <OfferBanner 
        isVisible={showOfferBanner} 
        onClose={() => setShowOfferBanner(false)} 
      />
      
      {/* Navigation - Adjusted for offer banner */}
      <nav className={`fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-300 ${showOfferBanner ? 'top-12 sm:top-16' : 'top-0'}`}>
        <div className="container-responsive">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-3">
              <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-8 h-8 sm:w-10 sm:h-10" />
              <span className="text-lg sm:text-xl font-bold text-blue-900">IAC Marketing</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Serviços</a>
              <Link to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors">Blog</Link>
              <a href="#diferencial" className="text-gray-700 hover:text-blue-600 transition-colors">Diferencial</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">Sobre</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
              <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-sm lg:text-base">
                Site no Ar Hoje
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 py-4 space-y-4">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Serviços</a>
              <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Blog</Link>
              <a href="#diferencial" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Diferencial</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Sobre</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors">Contato</a>
              <div className="px-4">
                <Button onClick={scrollToContact} className="w-full bg-blue-600 hover:bg-blue-700">
                  Site no Ar Hoje
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Adjusted for offer banner */}
      <section className={`pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50 transition-all duration-300 ${showOfferBanner ? 'pt-28 sm:pt-36' : 'pt-16 sm:pt-20'}`}>
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Mobile: Text content comes first with better spacing */}
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left order-1 lg:order-1">
              <div className="space-y-6">
                <div className="flex flex-col items-center justify-center lg:justify-start space-y-3 mb-8">
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 px-4 py-2 text-base font-bold">
                    ⚡ SITE NO AR EM 1 DIA
                  </Badge>
                  <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                    ✓ Garantido
                  </div>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight px-2 lg:px-0">
                  <a href="#agente-ia-whatsapp" className="text-blue-600 hover:text-blue-700">Agente IA WhatsApp</a> - Economia com Inteligência Artificial para Pequenas Empresas
                  <span className="text-blue-600 block mt-2">
                    <a href="#funcionario-digital-ia" className="hover:text-blue-700">Funcionário Digital IA</a> | 
                    <a href="#automacao-whatsapp" className="hover:text-blue-700">Automação de WhatsApp</a> | 
                    <a href="#ia-atendimento" className="hover:text-blue-700">IA para Atendimento</a> | 
                    <a href="#ia-vendas" className="hover:text-blue-700">IA para Vendas</a>
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 lg:px-0">
                  <strong>
                    <a href="#agente-ia-cotacao" className="text-blue-600 hover:text-blue-700">Agente IA para atendimento e vendas</a> que trabalha 24 horas por dia, 
                    <a href="#economia-inteligencia-artificial" className="text-blue-600 hover:text-blue-700">economizando no mínimo R$ 30.396 por ano</a>.
                  </strong> 
                  Nosso <a href="#funcionario-digital-ia" className="text-blue-600 hover:text-blue-700">funcionário digital IA</a> implementa 
                  <a href="#automacao-whatsapp" className="text-blue-600 hover:text-blue-700">automação completa de WhatsApp</a> em 72 horas. 
                  Especialistas em <a href="#ia-para-vendas" className="text-blue-600 hover:text-blue-700">IA para vendas</a> e 
                  <a href="#ia-atendimento-automatico" className="text-blue-600 hover:text-blue-700">IA para atendimento automático</a> para 
                  restaurantes, petshops, delivery, clínicas e pequenas empresas. <strong className="text-blue-600">
                  Transformamos cada lead em cliente com nosso Agente IA WhatsApp</strong>.
                </p>
              </div>
              
              <div className="flex flex-col gap-4 justify-center lg:justify-start px-4 lg:px-0" id="agente-ia-cotacao">
                <Button 
                  onClick={() => {
                    const message = encodeURIComponent(`Olá! Vi sobre o Agente IA da IAC Marketing. Meu nome é [NOME], da empresa [EMPRESA]. Gostaria de receber uma cotação personalizada!`);
                    window.open(`https://wa.me/5547997194857?text=${message}`, '_blank');
                  }} 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white px-8 py-4 rounded-lg group w-full sm:w-auto"
                >
                  Quero Meu Agente IA Hoje - Economizar R$ 30.396/ano
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="flex items-center justify-center lg:justify-start space-x-8 pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">1 DIA</div>
                  <div className="text-sm text-gray-500">Entrega</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">200+</div>
                  <div className="text-sm text-gray-500">Sites Criados</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">4</div>
                  <div className="text-sm text-gray-500">Países</div>
                </div>
              </div>
            </div>

            {/* Mobile: Card comes second with better mobile spacing */}
            <div className="relative max-w-lg mx-auto lg:max-w-none order-2 lg:order-2 px-4 lg:px-0">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-white/10 rounded-full -translate-y-12 sm:-translate-y-16 translate-x-12 sm:translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-16 sm:w-24 h-16 sm:h-24 bg-white/10 rounded-full translate-y-8 sm:translate-y-12 -translate-x-8 sm:-translate-x-12"></div>
                
                <div className="relative z-10">
                  <div className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg inline-flex items-center mb-6 font-bold text-base">
                    <Clock className="w-5 h-5 mr-2" />
                    ENTREGA EM 24H
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Como é Possível?</h3>
                  <p className="text-blue-100 mb-6 text-base">
                    Metodologia exclusiva + equipe especializada = seu site no ar hoje mesmo!
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-lg p-4">
                      <Zap className="w-8 h-8 mb-3" />
                      <div className="text-sm font-semibold">Processo Ágil</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <CheckCircle className="w-8 h-8 mb-3" />
                      <div className="text-sm font-semibold">Qualidade Garantida</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <Globe className="w-8 h-8 mb-3" />
                      <div className="text-sm font-semibold">Responsivo</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <TrendingUp className="w-8 h-8 mb-3" />
                      <div className="text-sm font-semibold">Alta Conversão</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferencial Section - Agente IA */}
      <section id="diferencial" className="section-padding bg-white">
        <div className="container-responsive" id="funcionario-digital-ia">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-lg font-bold text-gray-900 mb-4">
              <a href="#agente-ia-whatsapp" className="text-blue-600 hover:text-blue-700">Agente IA WhatsApp</a> - Seu 
              <span className="text-blue-600">Funcionário Digital IA</span> que Nunca Para
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              <a href="#automacao-whatsapp" className="text-blue-600 hover:text-blue-700">Automação completa de WhatsApp</a> com 
              <a href="#ia-para-vendas" className="text-blue-600 hover:text-blue-700">IA para vendas</a> e 
              <a href="#ia-atendimento" className="text-blue-600 hover:text-blue-700">IA para atendimento</a>. 
              <strong>Economia mínima de R$ 30.396 por ano</strong> para restaurantes, petshops, delivery, clínicas e pequenas empresas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16" id="automacao-whatsapp">
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="bg-blue-100 w-12 sm:w-16 h-12 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <Clock className="w-6 sm:w-8 h-6 sm:h-8 text-blue-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4" id="ia-atendimento">1. IA para Atendimento 24h</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Nosso <a href="#agente-ia-whatsapp" className="text-blue-600 hover:text-blue-700">Agente IA WhatsApp</a> atende 
                  seus clientes 24 horas por dia via <a href="#automacao-whatsapp" className="text-blue-600 hover:text-blue-700">automação de WhatsApp</a>
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="bg-green-100 w-12 sm:w-16 h-12 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <Zap className="w-6 sm:w-8 h-6 sm:h-8 text-green-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4" id="ia-vendas">2. IA para Vendas Automatizada</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  <a href="#funcionario-digital-ia" className="text-blue-600 hover:text-blue-700">Funcionário digital IA</a> que qualifica leads, 
                  gera propostas e fecha vendas automaticamente com <a href="#economia-inteligencia-artificial" className="text-blue-600 hover:text-blue-700">economia garantida</a>
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1 mx-auto sm:mx-0 max-w-md sm:max-w-none">
              <CardContent className="p-6 sm:p-8">
                <div className="bg-yellow-100 w-12 sm:w-16 h-12 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <CheckCircle className="w-6 sm:w-8 h-6 sm:h-8 text-yellow-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4" id="economia-inteligencia-artificial">3. Economia de R$ 30.396/ano</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  <a href="#agente-ia-cotacao" className="text-blue-600 hover:text-blue-700">Seu Agente IA</a> substitui funcionários 
                  e gera economia mínima garantida de R$ 30.396 por ano!
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Agente IA */}
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 sm:p-8 text-center text-white" id="agente-ia-whatsapp">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">🤖 Agente IA WhatsApp - Economize R$ 30.396/ano</h3>
              <p className="text-base sm:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
                Implementamos seu <strong>funcionário digital IA</strong> em 72 horas. Automação completa de WhatsApp 
                com IA para atendimento e vendas 24 horas por dia!
              </p>
              <div className="flex justify-center">
                <Button 
                  onClick={() => {
                    const message = encodeURIComponent(`Olá! Vi sobre o Agente IA da IAC Marketing. Meu nome é [NOME], da empresa [EMPRESA]. Gostaria de receber uma cotação personalizada!`);
                    window.open(`https://wa.me/5547997194857?text=${message}`, '_blank');
                  }} 
                  size="lg" 
                  className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-6 py-3 sm:px-8 sm:py-4"
                >
                  Quero Meu Agente IA Hoje
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Lazy Load for Mobile */}
      {!isMobile ? (
        <section id="services" className="section-padding bg-gray-50">
          <div className="container-responsive">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-responsive-lg font-bold text-gray-900 mb-4">
                Marketing Digital para <span className="text-blue-600">Empresas Locais</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                SEO local, Google Ads e redes sociais para restaurantes, petshops, delivery, clínicas e pequenas empresas
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="bg-green-100 w-12 sm:w-16 h-12 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-green-600 transition-colors">
                    <TrendingUp className="w-6 sm:w-8 h-6 sm:h-8 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Tráfego Pago</h3>
                  <p className="text-gray-600 mb-6 text-sm sm:text-base">
                    Estratégias inteligentes para atrair o público certo, gerar leads qualificados e maximizar o ROI.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-500">
                    <li>• Google Ads</li>
                    <li>• Meta Ads (Instagram/Facebook)</li>
                    <li>• YouTube Ads</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="bg-red-100 w-12 sm:w-16 h-12 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-red-600 transition-colors">
                    <MapPin className="w-6 sm:w-8 h-6 sm:h-8 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Google Meu Negócio</h3>
                  <p className="text-gray-600 mb-6 text-sm sm:text-base">
                    Otimização estratégica da sua presença local para destacar seu negócio nas buscas do Google Maps e Pesquisa.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-500">
                    <li>• Configuração e otimização do perfil</li>
                    <li>• Gestão de avaliações e postagens</li>
                    <li>• Aumento de visibilidade local</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="bg-orange-100 w-12 sm:w-16 h-12 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-orange-600 transition-colors">
                    <PenTool className="w-6 sm:w-8 h-6 sm:h-8 text-orange-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Produção de Mídia e Conteúdo</h3>
                  <p className="text-gray-600 mb-6 text-sm sm:text-base">
                    Criação de materiais visuais e escritos que geram engajamento e valor para sua audiência.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-500">
                    <li>• Criação e edição de vídeos</li>
                    <li>• Criação de artes / criativos</li>
                    <li>• Posts para redes sociais</li>
                    <li>• Roteiros e vídeos</li>
                    <li>• Reels e anúncios visuais</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="bg-blue-100 w-12 sm:w-16 h-12 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-blue-600 transition-colors">
                    <Globe className="w-6 sm:w-8 h-6 sm:h-8 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center mb-4 space-y-2 sm:space-y-0 sm:space-x-2">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">Criação de Sites</h3>
                    <Badge className="bg-yellow-400 text-yellow-900 text-xs">1 DIA</Badge>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm sm:text-base">
                    Desenvolvimento de sites modernos, personalizados e preparados para converter visitantes em clientes.
                  </p>
                  <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                    <span>• Design Responsivo</span>
                    <span>• SEO On-Page</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      ) : (
        <LazySection rootMargin="100px">
          <section id="services" className="section-padding bg-gray-50">
            <div className="container-responsive">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Nossos <span className="text-blue-600">Serviços</span>
                </h2>
                <p className="text-base text-gray-600">
                  Soluções completas de marketing digital
                </p>
              </div>

              <div className="grid gap-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <TrendingUp className="w-8 h-8 text-green-600 mr-3" />
                      <h3 className="text-lg font-bold">Tráfego Pago</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Google Ads, Meta Ads e YouTube Ads</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <Globe className="w-8 h-8 text-blue-600 mr-3" />
                      <h3 className="text-lg font-bold">Sites em 1 Dia</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Design responsivo e otimizado</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <PenTool className="w-8 h-8 text-orange-600 mr-3" />
                      <h3 className="text-lg font-bold">Produção de Mídia</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Vídeos, artes e conteúdo</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </LazySection>
      )}

      {/* About Section - Lazy Load */}
      <LazySection rootMargin="50px">
        <section id="about" className="section-padding bg-gradient-to-br from-blue-50 to-white">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <img 
                  src="/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png" 
                  alt="Isabelle Almeida Cardoso - IAC Marketing" 
                  className="rounded-2xl shadow-2xl w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-3 sm:p-4 text-white shadow-xl">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">200+</div>
                    <div className="text-blue-200 text-xs sm:text-sm">Sites Entregues</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2 text-center lg:text-left">
              <div>
                <h2 className="text-responsive-lg font-bold text-gray-900 mb-4">
                  Sobre <span className="text-blue-600">IAC Marketing</span>
                </h2>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-6">
                  "Desenvolvi uma metodologia única que permite entregar sites profissionais em apenas 1 dia, 
                  sem comprometer a qualidade ou funcionalidade."
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <p className="text-gray-700 leading-relaxed">
                  Com mais de 4 anos de experiência em marketing digital, atendo empresas no Brasil, Portugal, 
                  Espanha e Estados Unidos. Minha especialidade é criar experiências digitais que convertem 
                  visitantes em clientes, sempre com foco em resultados rápidos e mensuráveis.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  O que me diferencia é a capacidade de entregar projetos completos em tempo recorde, 
                  mantendo alto padrão de qualidade. Cada site é desenvolvido com estratégia, design 
                  responsivo e otimização para conversão.
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg">
                <h4 className="font-bold text-gray-900 mb-4">Expertise Internacional</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Resultados Rápidos</div>
                      <div className="text-xs sm:text-sm text-gray-500">Sites entregues em 1 dia</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Atendimento Global</div>
                      <div className="text-xs sm:text-sm text-gray-500">4 países atendidos</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">200+ Sites Criados</div>
                      <div className="text-xs sm:text-sm text-gray-500">Alta taxa de conversão</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">Entrega em 24h</div>
                      <div className="text-xs sm:text-sm text-gray-500">Metodologia exclusiva</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>
      </LazySection>

      {/* Testimonials - Lazy Load */}
      <LazySection rootMargin="50px">
        <section className="section-padding bg-gray-50">
        <div className="container-responsive">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-lg font-bold text-gray-900 mb-4">
              O que Nossos <span className="text-blue-600">Clientes</span> Dizem
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Depoimentos reais sobre a entrega em 1 dia
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm sm:text-base">
                  "Não acreditei quando a Isabelle disse que entregaria meu site em 1 dia. 
                  Mas cumpriu exatamente o prometido! Site profissional e 300% mais leads!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">MC</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Maria Clara</div>
                    <div className="text-xs sm:text-sm text-gray-500">CEO, E-commerce Brasil</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm sm:text-base">
                  "Impressionante! Fechei o serviço de manhã e à noite meu site estava no ar. 
                  Qualidade profissional em tempo recorde!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-green-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-green-600 font-bold text-sm">JS</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">João Silva</div>
                    <div className="text-xs sm:text-sm text-gray-500">Diretor, Consultoria Portugal</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm sm:text-base">
                  "A velocidade de entrega da IAC é incrível! Site lindo, funcional e 
                  online no mesmo dia. Recomendo para quem tem pressa!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-purple-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-purple-600 font-bold text-sm">AR</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Ana Rodriguez</div>
                    <div className="text-xs sm:text-sm text-gray-500">Founder, Startup Espanha</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-sm sm:text-base">
                  "A IAC transformou completamente nossa presença digital! O trabalho de criação de conteúdo e produção de mídia superou nossas expectativas. Material de alta qualidade, entregue no prazo e com muito profissionalismo. Recomendo sem hesitar!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <span className="text-orange-600 font-bold text-sm">CR</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">Carlos Roberto</div>
                    <div className="text-xs sm:text-sm text-gray-500">CEO, Inovação Digital</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section - Modified to move "Oferta Limitada" above form */}
      <section id="contact" className="section-padding bg-white">
        <div className="container-responsive">
          {/* Fixed header section for perfect mobile centering */}
          <div className="text-center mb-12 sm:mb-16 px-4 lg:px-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight max-w-4xl mx-auto">
              Seu Site <span className="text-blue-600">Profissional Hoje</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Preencha o formulário e tenha seu site no ar ainda hoje. 
              <strong className="text-blue-600"> Garantia de entrega em 24 horas!</strong>
            </p>
          </div>

          {/* Mobile: Single column layout, Desktop: Two columns */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Fixed "Vamos Começar Agora" section for mobile centering */}
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <div className="text-center lg:text-left px-4 lg:px-0">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 lg:mb-6">Vamos Começar Agora</h3>
                
                <div className="space-y-6 sm:space-y-8 max-w-md mx-auto lg:max-w-none">
                  <div className="flex flex-col items-center lg:items-start space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
                    <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-center lg:text-left">
                      <div className="font-semibold text-gray-900 text-base">Entrega Garantida</div>
                      <div className="text-gray-600 text-base">Seu site no ar em 24 horas</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center lg:items-start space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
                    <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-center lg:text-left">
                      <div className="font-semibold text-gray-900 text-base">Qualidade Profissional</div>
                      <div className="text-gray-600 text-base">Design responsivo e otimizado</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center lg:items-start space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4">
                    <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="text-center lg:text-left">
                      <div className="font-semibold text-gray-900 text-base">Suporte Completo</div>
                      <div className="text-gray-600 text-base">Atendimento via WhatsApp</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Oferta Limitada above Contact Form */}
            <div className="w-full order-1 lg:order-2 px-4 lg:px-0 space-y-8">
              {/* Fixed Oferta Limitada section moved here */}
              <div className="w-full max-w-lg mx-auto lg:max-w-none">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 sm:p-8 text-white text-center">
                  <h4 className="text-lg sm:text-xl font-bold mb-4">🚀 Oferta Limitada – Hoje</h4>
                  <p className="text-base sm:text-lg mb-4 leading-relaxed">
                    Site profissional entregue em até 24h
                  </p>
                  <ul className="space-y-2 text-sm sm:text-base mb-6">
                    <li>✓ Design responsivo personalizado</li>
                    <li>✓ Otimização para conversão</li>
                    <li>✓ SEO básico incluído</li>
                    <li>✓ Entrega garantida em 24h</li>
                  </ul>
                  {/* Fixed mobile alignment for this button */}
                  <div className="flex justify-center">
                    <Button 
                      onClick={scrollToContact} 
                      size="lg" 
                      className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-6 py-3 sm:px-8 sm:py-4 w-full sm:w-auto"
                    >
                      Quero meu site hoje – Vamos conversar!
                    </Button>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <Suspense fallback={<div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
          </div>
        </section>
      </LazySection>

      {/* FAQ Section - Lazy Load */}
      <LazySection rootMargin="100px">
        <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-responsive">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-lg font-bold text-gray-900 mb-4">
              Perguntas <span className="text-blue-600">Frequentes</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Tire suas dúvidas sobre nossos serviços de marketing digital e criação de sites
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Como é possível entregar um site em 24 horas?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Desenvolvemos uma metodologia exclusiva que combina templates otimizados, processo ágil de desenvolvimento 
                  e equipe especializada. Cada site é personalizado conforme a identidade da sua marca, mas utilizamos 
                  estruturas pré-otimizadas que aceleram o desenvolvimento sem comprometer a qualidade. Nosso time trabalha 
                  de forma integrada para garantir a entrega no prazo prometido.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">O site fica realmente pronto para uso em 1 dia?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Sim! Em 24 horas seu site estará completamente funcional, com design responsivo, conteúdo inserido, 
                  otimização básica de SEO e pronto para receber visitantes. Incluímos formulários de contato, 
                  integração com WhatsApp e todas as funcionalidades essenciais para seu negócio começar a converter 
                  imediatamente. Após a entrega, oferecemos suporte contínuo para ajustes e melhorias.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quais são os resultados que posso esperar?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Nossos clientes relatam aumentos significativos em leads qualificados, com alguns casos chegando a 300% 
                  de aumento no tráfego e conversões. Cada projeto é otimizado para conversão desde o primeiro dia, 
                  com design estratégico, calls-to-action eficazes e integração completa com ferramentas de marketing digital. 
                  Os resultados variam conforme o segmento, mas nossa metodologia é comprovadamente eficaz.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Vocês atendem empresas de todos os tamanhos?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Absolutamente! Atendemos desde pequenos empreendedores individuais até grandes empresas multinacionais. 
                  Nossa experiência internacional em 4 países nos permite adaptar estratégias para diferentes mercados 
                  e portes de negócio. Cada projeto recebe atenção personalizada, independente do tamanho da empresa, 
                  sempre com foco em gerar resultados tangíveis e retorno sobre investimento.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Como funciona o processo de criação do site?</h3>
                <p className="text-gray-600 leading-relaxed">
                  O processo é simples e ágil: (1) Briefing inicial via WhatsApp onde coletamos suas necessidades e 
                  referências em 30 minutos; (2) Nossa equipe desenvolve o site utilizando nossa metodologia exclusiva; 
                  (3) Revisão e aprovação final; (4) Site publicado e funcionando. Durante todo o processo, você recebe 
                  atualizações regulares e pode sugerir ajustes. A comunicação é transparente e eficiente.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Que tipo de suporte oferecem após a entrega?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Oferecemos suporte técnico completo via WhatsApp, incluindo ajustes de conteúdo, otimizações de 
                  performance e orientações sobre marketing digital. Também disponibilizamos consultoria contínua 
                  para maximizar os resultados do seu site. Nosso compromisso vai além da entrega: queremos que 
                  seu negócio cresça e estamos aqui para apoiar esse crescimento com estratégias eficazes.
                </p>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>
      </LazySection>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16">
        <div className="container-responsive">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-3 mb-6">
                <img 
                  src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" 
                  alt="IAC Marketing" 
                  className="w-8 sm:w-10 h-8 sm:h-10"
                  loading="lazy"
                  decoding="async"
                />
                <span className="text-lg sm:text-xl font-bold">IAC Marketing</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md mx-auto sm:mx-0 text-sm sm:text-base">
                Transformando negócios através de sites profissionais entregues em 1 dia. 
                Presença internacional com foco em resultados rápidos.
              </p>
              <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4 mb-6">
                <div className="bg-gray-800 p-2 sm:p-3 rounded-lg">
                  <span className="text-xl sm:text-2xl">🇧🇷</span>
                </div>
                <div className="bg-gray-800 p-2 sm:p-3 rounded-lg">
                  <span className="text-xl sm:text-2xl">🇵🇹</span>
                </div>
                <div className="bg-gray-800 p-2 sm:p-3 rounded-lg">
                  <span className="text-xl sm:text-2xl">🇪🇸</span>
                </div>
                <div className="bg-gray-800 p-2 sm:p-3 rounded-lg">
                  <span className="text-xl sm:text-2xl">🇺🇸</span>
                </div>
              </div>
              
              {/* Instagram Button */}
              <div className="flex justify-center sm:justify-start">
                <a 
                  href="https://www.instagram.com/isa.almeidaac?igsh=MWlkNGd4cXEzN3gzbQ%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center space-x-2 sm:space-x-3 transition-all duration-300 hover:shadow-lg text-sm sm:text-base"
                >
                  <Instagram className="w-4 sm:w-5 h-4 sm:h-5" />
                  <span className="font-semibold">@isa.almeidaac</span>
                </a>
              </div>
            </div>
            
            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-4 text-sm sm:text-base">Serviços</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li>Sites em 1 Dia</li>
                <li>Tráfego Pago</li>
                <li>Produção de Mídia</li>
                <li>Consultoria Digital</li>
              </ul>
            </div>
            
            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-4 text-sm sm:text-base">Contato</h4>
              <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                <li>WhatsApp: +55 47 99719-4857</li>
                <li>Entrega em 24h</li>
                <li>Atendimento Internacional</li>
                <li>Suporte Completo</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400 text-sm sm:text-base">
            <p>&copy; 2024 IAC Marketing. Todos os direitos reservados. Sites profissionais entregues em 1 dia.</p>
          </div>
        </div>
      </footer>

      {/* Lead Capture Form */}
      <LazySection>
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-4xl mx-auto">
            <LeadCaptureForm />
          </div>
        </div>
      </LazySection>

      {/* WhatsApp Modal */}
      <Suspense fallback={null}>
        <WhatsAppModal 
          isOpen={isModalOpen}
          onClose={closeModal}
          onSubmit={handleModalSubmit}
        />
      </Suspense>
    </div>
  );
};

export default Index;
