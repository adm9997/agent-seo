import React, { useState, lazy, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, CheckCircle, Zap, TrendingUp, Globe, Star, MapPin, Users, Target, Award, Menu, X, PenTool, Instagram } from 'lucide-react';

import LanguageSelector from '../components/LanguageSelector';
import { useMediaQuery } from '../hooks/useMediaQuery';
import LazySection from '../components/LazySection';
import PerformanceMonitor from '../components/PerformanceMonitor';
import CriticalCSS from '../components/CriticalCSS';
import { preloadResource, prefetchResource, reportWebVitals } from '../utils/performance';
import { getLCP, getFID, getCLS } from '../utils/webVitals';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

// Lazy loading para componentes não-críticos
const ContactForm = lazy(() => import('../components/ContactForm'));
const Index = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { t } = useLanguage();

  // Register Service Worker and Performance optimizations
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').then(registration => {
        console.log('SW registered: ', registration);
      }).catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
    }
    preloadResource('/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png', 'image');
    preloadResource('/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png', 'image');
    prefetchResource('/servicos');
    prefetchResource('/contato');
    getLCP(metric => { if (metric.value > 2500) console.warn(`Slow LCP: ${metric.value}ms`); });
    getFID(metric => { if (metric.value > 100) console.warn(`Slow FID: ${metric.value}ms`); });
    getCLS(metric => { if (metric.value > 0.1) console.warn(`High CLS: ${metric.value}`); });
    if ('fonts' in document) { document.fonts.ready.then(() => console.log('Fonts loaded')); }
  }, []);

  const { handleWhatsAppRedirect } = useFormSubmissionContext();
  
  const openWhatsApp = () => {
    handleWhatsAppRedirect();
    setIsMobileMenuOpen(false);
  };
  
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return <div className="min-h-screen bg-white overflow-x-hidden">
      <Helmet>
        <title>{t('hero.title1')} {t('hero.title2')} | IAC Marketing Digital</title>
        <meta name="description" content={t('diff.subtitle')} />
        <link rel="canonical" href="https://iacmarketing.digital/" />
        <meta property="og:title" content={`${t('hero.title1')} ${t('hero.title2')} | IAC Marketing Digital`} />
        <meta property="og:description" content={t('diff.subtitle')} />
        <meta property="og:url" content="https://iacmarketing.digital/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${t('hero.title1')} | IAC Marketing Digital`} />
        <meta name="twitter:description" content={t('diff.subtitle')} />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IAC Marketing" />
      </Helmet>
      
      <CriticalCSS />
      <PerformanceMonitor />
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 top-0 transition-all duration-300">
        <div className="container-responsive">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-3">
              <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-8 h-8 sm:w-10 sm:h-10" />
              <span className="text-lg sm:text-xl font-semibold text-blue-900 tracking-tight">IAC Marketing</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
              <a href="#services" className="text-gray-500 hover:text-gray-900 transition-colors font-medium text-[15px]">{t('nav.services')}</a>
              <a href="#about" className="text-gray-500 hover:text-gray-900 transition-colors font-medium text-[15px]">{t('nav.about')}</a>
              <a href="#contact" className="text-gray-500 hover:text-gray-900 transition-colors font-medium text-[15px]">{t('nav.contact')}</a>
              <LanguageSelector />
              <Button onClick={openWhatsApp} className="bg-blue-600 hover:bg-blue-700 text-sm font-semibold tracking-wide px-6 py-2.5 rounded-lg">
                {t('footer.requestProposal')}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={toggleMobileMenu} className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Toggle menu">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMobileMenuOpen && <div className="md:hidden bg-white border-t border-gray-100 py-4 space-y-1">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors font-medium">{t('nav.services')}</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors font-medium">{t('nav.about')}</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors font-medium">{t('nav.contact')}</a>
              <div className="px-4 pt-2">
                <Button onClick={openWhatsApp} className="w-full bg-blue-600 hover:bg-blue-700 font-semibold">
                  {t('footer.requestProposal')}
                </Button>
              </div>
            </div>}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text content */}
            <div className="space-y-8 sm:space-y-10 text-center lg:text-left order-1">
              <div className="space-y-6 sm:space-y-8">
                <div className="flex flex-col items-center lg:items-start justify-center lg:justify-start space-y-3">
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 px-5 py-2 text-sm font-semibold tracking-wide">
                    {t('hero.badge')}
                  </Badge>
                  <div className="bg-green-50 text-green-700 px-5 py-2 rounded-full text-sm font-medium">
                    {t('hero.guaranteed')}
                  </div>
                </div>
                
                <h1 className="font-bold text-gray-900 leading-[1.1] tracking-tight">
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] mb-3">{t('hero.title1')}<br />{t('hero.title2')}</span>
                  <span className="text-blue-600 block text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-2">
                    {t('hero.subtitle')}
                  </span>
                </h1>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button onClick={openWhatsApp} size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white px-8 py-5 rounded-lg group w-full sm:w-auto font-semibold tracking-wide">
                  {t('hero.cta')}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="flex items-center justify-center lg:justify-start space-x-8 sm:space-x-12 pt-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600 tracking-tight">{t('hero.deliveryTime')}</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">{t('hero.delivery')}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600 tracking-tight">200+</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">{t('hero.sitesCreated')}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600 tracking-tight">11</div>
                  <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">{t('hero.countries')}</div>
                </div>
              </div>
            </div>

            {/* Info card */}
            <div className="relative max-w-lg mx-auto lg:max-w-none order-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 sm:p-10 md:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
                
                <div className="relative z-10">
                  <div className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg inline-flex items-center mb-8 font-semibold text-sm">
                    <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                    {t('info.delivery24h')}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">{t('info.howPossible')}</h3>
                  <p className="text-blue-100 mb-8 text-base leading-relaxed">
                    {t('info.methodology')}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4">
                      <Zap className="w-7 h-7 mb-3" />
                      <div className="text-sm font-medium">{t('info.agile')}</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <CheckCircle className="w-7 h-7 mb-3" />
                      <div className="text-sm font-medium">{t('info.quality')}</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <Globe className="w-7 h-7 mb-3" />
                      <div className="text-sm font-medium">{t('info.responsive')}</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <TrendingUp className="w-7 h-7 mb-3" />
                      <div className="text-sm font-medium">{t('info.conversion')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferencial Section */}
      <section id="diferencial" className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-5 tracking-tight">
              <span className="text-blue-600">{t('diff.title')}</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-normal">
              {t('diff.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-20">
            <Card className="text-center border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 sm:p-10">
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('diff.card1.title')}</h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  {t('diff.card1.desc')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 sm:p-10">
                <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('diff.card2.title')}</h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  {t('diff.card2.desc')}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-sm hover:shadow-lg transition-all duration-300 sm:col-span-2 lg:col-span-1 max-w-md mx-auto sm:max-w-none">
              <CardContent className="p-8 sm:p-10">
                <div className="bg-yellow-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('diff.card3.title')}</h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  {t('diff.card3.desc')}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Site */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 sm:p-10 md:p-12 text-center text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 tracking-tight">{t('diff.cta.title')}</h3>
              <p className="text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed opacity-95">
                {t('diff.cta.desc')}
              </p>
              <Button onClick={openWhatsApp} size="lg" className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-5 w-full sm:w-auto">
                {t('diff.cta.button')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      {!isMobile ? <section id="services" className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 sm:mb-20">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-5 tracking-tight">
                {t('services.title')} <span className="text-blue-600">{t('services.titleHighlight')}</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                {t('services.subtitle')}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="bg-green-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                    <TrendingUp className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('services.traffic')}</h3>
                  <p className="text-gray-500 mb-6 text-[15px] leading-relaxed">
                    Estratégias inteligentes para atrair o público certo, gerar leads qualificados e maximizar o ROI.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• Google Ads</li>
                    <li>• Meta Ads (Instagram/Facebook)</li>
                    <li>• YouTube Ads</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="bg-red-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                    <MapPin className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('services.gmb')}</h3>
                  <p className="text-gray-500 mb-6 text-[15px] leading-relaxed">
                    Otimização estratégica da sua presença local para destacar seu negócio nas buscas do Google Maps e Pesquisa.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• Configuração e otimização do perfil</li>
                    <li>• Gestão de avaliações e postagens</li>
                    <li>• Aumento de visibilidade local</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="bg-orange-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors">
                    <PenTool className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">{t('services.media')}</h3>
                  <p className="text-gray-500 mb-6 text-[15px] leading-relaxed">
                    Criação de materiais visuais e escritos que geram engajamento e valor para sua audiência.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• Criação e edição de vídeos</li>
                    <li>• Criação de artes / criativos</li>
                    <li>• Posts para redes sociais</li>
                    <li>• Roteiros e vídeos</li>
                    <li>• Reels e anúncios visuais</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-white">
                <CardContent className="p-8">
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                    <Globe className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex items-center mb-3 space-x-2">
                    <h3 className="text-lg font-semibold text-gray-900 tracking-tight">{t('services.sites')}</h3>
                    <Badge className="bg-yellow-400 text-yellow-900 text-xs font-medium">1 DIA</Badge>
                  </div>
                  <p className="text-gray-500 mb-6 text-[15px] leading-relaxed">
                    Desenvolvimento de sites modernos, personalizados e preparados para converter visitantes em clientes.
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    <span>• Design Responsivo</span>
                    <span>• Alta Conversão</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section> : <LazySection rootMargin="100px">
          <section id="services" className="py-16 px-4 bg-gray-50">
            <div className="container-responsive">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                  Serviços que <span className="text-blue-600">Potencializam Seu Site</span>
                </h2>
                <p className="text-base text-gray-500">
                  Tudo que seu negócio precisa para vender mais online
                </p>
              </div>

              <div className="grid gap-4">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <TrendingUp className="w-7 h-7 text-green-600 mr-3" />
                      <h3 className="text-lg font-semibold tracking-tight">Tráfego Pago</h3>
                    </div>
                    <p className="text-gray-500 text-sm">Google Ads, Meta Ads e YouTube Ads</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <Globe className="w-7 h-7 text-blue-600 mr-3" />
                      <h3 className="text-lg font-semibold tracking-tight">Sites em 1 Dia</h3>
                    </div>
                    <p className="text-gray-500 text-sm">Design responsivo e otimizado</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <PenTool className="w-7 h-7 text-orange-600 mr-3" />
                      <h3 className="text-lg font-semibold tracking-tight">Produção de Mídia</h3>
                    </div>
                    <p className="text-gray-500 text-sm">Vídeos, artes e conteúdo</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </LazySection>}

      {/* About Section */}
      <LazySection rootMargin="50px">
        <section id="about" className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <img src="/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png" alt="Isabelle Almeida Cardoso - IAC Marketing" className="rounded-2xl shadow-2xl w-full object-cover" loading="lazy" decoding="async" />
                <div className="absolute -bottom-5 -right-5 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-4 sm:p-5 text-white shadow-xl">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight">200+</div>
                    <div className="text-blue-200 text-xs sm:text-sm font-medium">{t('about.delivered')}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2 text-center lg:text-left">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-5 tracking-tight leading-[1.15]">
                  {t('about.title')} <span className="text-blue-600">{t('about.titleHighlight')}</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-500 leading-relaxed mb-6">
                  "Desenvolvi uma metodologia única que permite entregar sites profissionais em apenas 1 dia, 
                  sem comprometer a qualidade ou funcionalidade."
                </p>
              </div>

              <div className="space-y-4 text-[15px]">
                <p className="text-gray-600 leading-[1.7]">
                  Com mais de 4 anos de experiência em marketing digital, atendo empresas no Brasil, Portugal, 
                  Espanha e Estados Unidos. Minha especialidade é criar sites que convertem 
                  visitantes em clientes, sempre com foco em resultados rápidos e mensuráveis.
                </p>
                
                <p className="text-gray-600 leading-[1.7]">
                  O que me diferencia é a capacidade de entregar projetos completos em tempo recorde, 
                  mantendo alto padrão de qualidade. Cada site é desenvolvido com estratégia, design 
                  responsivo e estrutura pensada para conversão.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-6 text-base tracking-tight">{t('about.title')} {t('about.titleHighlight')}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex items-start space-x-3">
                    <Target className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{t('about.fastResults')}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{t('about.fastResultsDesc')}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{t('about.globalService')}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{t('about.globalServiceDesc')}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Award className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{t('about.sitesCreated')}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{t('about.sitesCreatedDesc')}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{t('about.delivery24h')}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{t('about.delivery24hDesc')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>
      </LazySection>

      {/* Testimonials */}
      <LazySection rootMargin="50px">
        <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-5 tracking-tight">
              {t('testimonials.title')} <span className="text-blue-600">{t('testimonials.titleHighlight')}</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-7">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic text-[15px] leading-[1.7]">
                  "Não acreditei quando a Isabelle disse que entregaria meu site em 1 dia. 
                  Mas cumpriu exatamente o prometido! Site profissional e 300% mais leads!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-blue-600 font-semibold text-xs">MC</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">Maria Clara</div>
                    <div className="text-xs text-gray-400">CEO, E-commerce Brasil</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-7">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic text-[15px] leading-[1.7]">
                  "Impressionante! Fechei o serviço de manhã e à noite meu site estava no ar. 
                  Qualidade profissional em tempo recorde!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-green-600 font-semibold text-xs">JS</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">João Silva</div>
                    <div className="text-xs text-gray-400">Diretor, Consultoria Portugal</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-7">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic text-[15px] leading-[1.7]">
                  "A velocidade de entrega da IAC é incrível! Site lindo, funcional e 
                  online no mesmo dia. Recomendo para quem tem pressa!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-purple-600 font-semibold text-xs">AR</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">Ana Rodriguez</div>
                    <div className="text-xs text-gray-400">Founder, Startup Espanha</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-7">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic text-[15px] leading-[1.7]">
                  "A IAC transformou completamente nossa presença digital! O trabalho de criação de conteúdo e produção de mídia superou nossas expectativas."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-orange-600 font-semibold text-xs">CR</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">Carlos Roberto</div>
                    <div className="text-xs text-gray-400">CEO, Inovação Digital</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>
      </LazySection>

      {/* FAQ Section */}
      <LazySection rootMargin="100px">
        <section className="py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-5 tracking-tight">
              {t('faq.title')} <span className="text-blue-600">{t('faq.titleHighlight')}</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              {t('faq.subtitle')}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-5">
            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">Como é possível entregar um site em 24 horas?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Desenvolvemos uma metodologia exclusiva que combina templates otimizados, processo ágil de desenvolvimento 
                  e equipe especializada. Cada site é personalizado conforme a identidade da sua marca, mas utilizamos 
                  estruturas pré-otimizadas que aceleram o desenvolvimento sem comprometer a qualidade.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">O site fica realmente pronto para uso em 1 dia?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Sim! Em 24 horas seu site estará completamente funcional, com design responsivo, conteúdo inserido, 
                  otimizado para buscas e pronto para receber visitantes. Incluímos formulários de contato
                  e todas as funcionalidades essenciais para seu negócio começar a converter imediatamente.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">Quais são os resultados que posso esperar?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Nossos clientes relatam aumentos significativos em leads qualificados, com alguns casos chegando a 300% 
                  de aumento no tráfego e conversões. Cada projeto é otimizado para conversão desde o primeiro dia.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">Vocês atendem empresas de todos os tamanhos?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Absolutamente! Atendemos desde pequenos empreendedores individuais até grandes empresas multinacionais. 
                  Nossa experiência internacional em 4 países nos permite adaptar estratégias para diferentes mercados.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">Como funciona o processo de criação do site?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  O processo é simples: (1) Briefing inicial de 30 minutos; (2) Desenvolvimento com nossa metodologia exclusiva; 
                  (3) Revisão e aprovação; (4) Site publicado. Comunicação transparente durante todo o processo.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-7 sm:p-8">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 tracking-tight">Que tipo de suporte oferecem após a entrega?</h3>
                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Oferecemos suporte técnico completo, incluindo ajustes de conteúdo, otimizações de 
                  performance e consultoria contínua para maximizar os resultados do seu site.
                </p>
              </CardContent>
            </Card>
          </div>
          </div>
        </section>
      </LazySection>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
            <div className="sm:col-span-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-3 mb-6">
                <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-9 h-9" loading="lazy" decoding="async" />
                <span className="text-xl font-semibold tracking-tight">IAC Marketing</span>
              </div>
              <p className="text-gray-400 mb-8 max-w-sm mx-auto sm:mx-0 text-[15px] leading-[1.7]">
                {t('footer.desc')}
              </p>
              <div className="flex justify-center sm:justify-start space-x-3 mb-8">
                <div className="bg-gray-800 p-2.5 rounded-lg"><span className="text-xl">🇧🇷</span></div>
                <div className="bg-gray-800 p-2.5 rounded-lg"><span className="text-xl">🇵🇹</span></div>
                <div className="bg-gray-800 p-2.5 rounded-lg"><span className="text-xl">🇪🇸</span></div>
                <div className="bg-gray-800 p-2.5 rounded-lg"><span className="text-xl">🇺🇸</span></div>
              </div>
              
              <div className="flex justify-center sm:justify-start">
                <a href="https://www.instagram.com/isa.almeidaac?igsh=MWlkNGd4cXEzN3gzbQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-5 py-3 rounded-lg flex items-center space-x-2.5 transition-all duration-300 hover:shadow-lg text-sm font-medium">
                  <Instagram className="w-5 h-5 flex-shrink-0" />
                  <span>@isa.almeidaac</span>
                </a>
              </div>
            </div>
            
            <div className="text-center sm:text-left">
              <h4 className="font-semibold mb-5 text-sm uppercase tracking-wider text-gray-300">{t('footer.services')}</h4>
              <ul className="space-y-3 text-gray-400 text-[15px]">
                <li>{t('footer.sites1day')}</li>
                <li>{t('footer.paidTraffic')}</li>
                <li>{t('footer.mediaProduction')}</li>
                <li>{t('footer.digitalConsulting')}</li>
              </ul>
            </div>
            
            <div className="text-center sm:text-left">
              <h4 className="font-semibold mb-5 text-sm uppercase tracking-wider text-gray-300">{t('footer.contact')}</h4>
              <ul className="space-y-3 text-gray-400 text-[15px]">
                <li>Telefone: +55 (11) 95213-7004</li>
                <li>{t('footer.delivery24h')}</li>
                <li>{t('footer.internationalService')}</li>
                <li>{t('footer.fullSupport')}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 sm:mt-16 pt-8 text-center text-gray-500 text-sm">
            <p>{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>;
};
export default Index;
