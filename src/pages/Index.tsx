import React, { useState, lazy, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, CheckCircle, Zap, TrendingUp, Globe, Star, MapPin, Users, Target, Award, Menu, X, PenTool, Instagram, Search, FileText, BarChart3, MessageSquare } from 'lucide-react';

import LanguageSelector from '../components/LanguageSelector';
import UrgencyBanner from '../components/UrgencyBanner';
import { useMediaQuery } from '../hooks/useMediaQuery';
import LazySection from '../components/LazySection';
import { prefetchResource } from '../utils/performance';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const ContactForm = lazy(() => import('../components/ContactForm'));

// Desktop horizontal header (no sidebar)

const Index = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileWrapperRef = useRef<HTMLDivElement>(null);
  const [mobileSpacerHeight, setMobileSpacerHeight] = useState(0);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { t } = useLanguage();

  // Measure mobile fixed wrapper height for spacer
  useEffect(() => {
    if (isDesktop) return;
    const measure = () => {
      if (mobileWrapperRef.current) {
        setMobileSpacerHeight(mobileWrapperRef.current.offsetHeight);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (mobileWrapperRef.current) observer.observe(mobileWrapperRef.current);
    return () => observer.disconnect();
  }, [isDesktop]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    prefetchResource('/servicos');
    prefetchResource('/contato');
  }, []);

  const { handleWhatsAppRedirect } = useFormSubmissionContext();
  
  const openWhatsApp = () => {
    handleWhatsAppRedirect();
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const scrollToSection = useCallback((id: string) => {
    setIsMobileMenuOpen(false);
    // Small delay to let menu close and DOM settle
    setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const offset = isDesktop ? 20 : (mobileWrapperRef.current?.offsetHeight || 80);
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 100);
  }, [isDesktop]);

  const serviceCards = useMemo(() => [
    { icon: TrendingUp, title: t('services.traffic.title'), desc: t('services.traffic.desc'), bgClass: 'bg-green-50', iconClass: 'text-green-600', hoverBg: 'group-hover:bg-green-600' },
    { icon: Search, title: t('services.seo.title'), desc: t('services.seo.desc'), bgClass: 'bg-blue-50', iconClass: 'text-blue-600', hoverBg: 'group-hover:bg-blue-600' },
    { icon: FileText, title: t('services.content.title'), desc: t('services.content.desc'), bgClass: 'bg-orange-50', iconClass: 'text-orange-600', hoverBg: 'group-hover:bg-orange-600' },
    { icon: BarChart3, title: t('services.automation.title'), desc: t('services.automation.desc'), bgClass: 'bg-purple-50', iconClass: 'text-purple-600', hoverBg: 'group-hover:bg-purple-600' },
    { icon: PenTool, title: t('services.media.title'), desc: t('services.media.desc'), bgClass: 'bg-red-50', iconClass: 'text-red-600', hoverBg: 'group-hover:bg-red-600' },
    { icon: MessageSquare, title: t('services.whatsapp.title'), desc: t('services.whatsapp.desc'), bgClass: 'bg-emerald-50', iconClass: 'text-emerald-600', hoverBg: 'group-hover:bg-emerald-600' },
  ], [t]);

  const testimonials = useMemo(() => [
    { initials: 'MC', name: t('testimonials.1.name'), role: t('testimonials.1.role'), text: t('testimonials.1.text'), bgClass: 'bg-blue-50', textClass: 'text-blue-600' },
    { initials: 'JS', name: t('testimonials.2.name'), role: t('testimonials.2.role'), text: t('testimonials.2.text'), bgClass: 'bg-green-50', textClass: 'text-green-600' },
    { initials: 'AR', name: t('testimonials.3.name'), role: t('testimonials.3.role'), text: t('testimonials.3.text'), bgClass: 'bg-purple-50', textClass: 'text-purple-600' },
    { initials: 'CR', name: t('testimonials.4.name'), role: t('testimonials.4.role'), text: t('testimonials.4.text'), bgClass: 'bg-orange-50', textClass: 'text-orange-600' },
  ], [t]);

  const faqItems = useMemo(() => Array.from({ length: 6 }, (_, i) => ({
    q: t(`faq.${i + 1}.q`),
    a: t(`faq.${i + 1}.a`),
  })), [t]);

  const featuredItems = useMemo(() => [
    t('services.featured.item1'),
    t('services.featured.item2'),
    t('services.featured.item3'),
    t('services.featured.item4'),
    t('services.featured.item5'),
  ], [t]);

  const navItems = useMemo(() => [
    { label: t('nav.services'), id: 'services' },
    { label: t('nav.differentials'), id: 'diferencial' },
    { label: t('nav.about'), id: 'sobre' },
    { label: t('nav.contact'), id: 'contato' },
  ], [t]);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Helmet>
        <title>Página de Vendas com WhatsApp em 24 Horas | IAC Marketing Digital</title>
        <meta name="description" content="Crie sua página de vendas profissional com integração WhatsApp em até 24 horas. Protocolo PCS-24: onboarding em 15 min, arquitetura validada e entrega garantida ou não paga. Mais de 200 páginas entregues." />
        <link rel="canonical" href="https://iacmarketing.digital/" />
        <meta name="keywords" content="página de vendas com whatsapp, landing page whatsapp 24 horas, criação de site em 24 horas, página de vendas rápida, site profissional em 1 dia, landing page integração whatsapp" />
        <meta property="og:title" content="Página de Vendas com WhatsApp em 24 Horas | IAC Marketing" />
        <meta property="og:description" content="Protocolo PCS-24: página de vendas + WhatsApp ativa em 24 horas ou não paga. Onboarding em 15 min, arquitetura validada, entrega garantida." />
        <meta property="og:url" content="https://iacmarketing.digital/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Página de Vendas com WhatsApp em 24 Horas | IAC Marketing" />
        <meta name="twitter:description" content="Protocolo PCS-24: página de vendas + WhatsApp ativa em 24 horas ou não paga. Mais de 200 páginas entregues em 5 países." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IAC Marketing — Isabelle Almeida Cardoso" />
      </Helmet>
      
      

      {/* ===================== DESKTOP HORIZONTAL HEADER ===================== */}
      {isDesktop && (
        <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100">
          <UrgencyBanner />
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-2 shrink-0">
                <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-9 h-9" width={36} height={36} loading="eager" decoding="async" />
                <span className="text-lg font-semibold text-blue-900 tracking-[-0.02em]">IAC Marketing</span>
              </Link>

              {/* Nav Links */}
              <nav className="flex items-center space-x-8">
                {navItems.map(({ label, id }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-gray-500 hover:text-gray-900 transition-colors text-[14px] font-medium"
                  >
                    {label}
                  </button>
                ))}
                <Link to="/blog" className="text-gray-500 hover:text-gray-900 transition-colors text-[14px] font-medium">Blog</Link>
              </nav>

              {/* Right side */}
              <div className="flex items-center space-x-4 shrink-0">
                <LanguageSelector />
                <Button
                  onClick={openWhatsApp}
                  className="bg-blue-600 hover:bg-blue-700 text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-600/20"
                >
                  {t('nav.cta')}
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* ===================== MOBILE FIXED WRAPPER (Banner + Header) ===================== */}
      {!isDesktop && (
        <>
          {/* Dark overlay when menu is open */}
          {isMobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          <div ref={mobileWrapperRef} className="fixed top-0 left-0 w-full z-50 flex flex-col">
            {/* Urgency Banner */}
            <UrgencyBanner />

            {/* Mobile Header */}
            <nav className={`w-full transition-all duration-300 ${
              isScrolled
                ? 'bg-white shadow-sm border-b border-gray-100/80'
                : 'bg-white border-b border-gray-100'
            }`}>
              <div className="flex flex-row items-center justify-between w-full h-[56px] px-4 bg-white" style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
                {/* Logo */}
                <Link to="/" className="flex flex-row items-center gap-2 shrink-0 min-w-0">
                  <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="h-7 w-7 shrink-0" width={28} height={28} loading="eager" decoding="async" />
                  <span className="text-[15px] font-bold text-blue-900 whitespace-nowrap">IAC Marketing</span>
                </Link>

                {/* Hamburger */}
                <button
                  onClick={toggleMobileMenu}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors shrink-0 ml-2"
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>

              {/* Mobile Menu Dropdown */}
              <div
                className={`bg-white border-t border-gray-100 px-6 flex flex-col items-center space-y-4 overflow-hidden transition-all duration-300 ease-out ${
                  isMobileMenuOpen ? 'max-h-[70vh] py-5 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
                }`}
              >
                  {navItems.map(({ label, id }, i) => (
                    <button
                      key={id}
                      onClick={() => scrollToSection(id)}
                      className="w-full text-center px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl font-medium text-[15px]"
                      style={{
                        transitionDelay: isMobileMenuOpen ? `${i * 50}ms` : '0ms',
                        opacity: isMobileMenuOpen ? 1 : 0,
                        transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(-8px)',
                        transition: 'opacity 0.3s ease, transform 0.3s ease',
                      }}
                    >
                      {label}
                    </button>
                  ))}

                  <Link
                    to="/blog"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl font-medium text-[15px]"
                  >
                    Blog
                  </Link>

                  <LanguageSelector />

                  <Button
                    onClick={openWhatsApp}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-sm font-semibold py-3 rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    {t('nav.cta')}
                  </Button>
              </div>
            </nav>
          </div>

          {/* Mobile spacer */}
          <div style={{ height: mobileSpacerHeight }} />
        </>
      )}

      {/* Desktop spacer for fixed header */}
      {isDesktop && <div className="h-16" />}

      {/* ===================== MAIN CONTENT ===================== */}
      <div>

        {/* Hero Section */}
        <section className="pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32 px-5 sm:px-6 lg:px-10 bg-gradient-to-br from-blue-50/80 via-white to-gray-50/50">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
              {/* Text */}
              <div className="space-y-10 text-center lg:text-left order-1">
                <div className="space-y-8">
                  <div className="flex flex-col items-center lg:items-start space-y-3">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 px-5 py-2 text-sm font-semibold tracking-wide rounded-full">
                      {t('hero.badge')}
                    </Badge>
                    <div className="bg-green-50 text-green-700 px-5 py-2 rounded-full text-sm font-medium">
                      {t('hero.guaranteed')}
                    </div>
                  </div>
                  
                  <h1 className="text-gray-900 tracking-[-0.03em]">
                    <span className="block text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.5rem] xl:text-[4rem] font-light leading-[1.08] mb-3">
                      {t('hero.title1')}<br />{t('hero.title2')}
                    </span>
                    <span className="text-blue-600 block text-lg sm:text-xl md:text-2xl lg:text-[1.75rem] font-medium mt-4 tracking-[-0.01em]">
                      {t('hero.subtitle')}
                    </span>
                  </h1>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button 
                    onClick={openWhatsApp} 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 rounded-xl group w-full sm:w-auto font-semibold tracking-wide text-base shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-300"
                  >
                    {t('hero.cta')}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:items-center sm:justify-center lg:justify-start sm:space-x-14 pt-2">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-semibold text-blue-600 tracking-[-0.02em]">{t('hero.deliveryTime')}</div>
                    <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1.5">{t('hero.delivery')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-semibold text-blue-600 tracking-[-0.02em]">200+</div>
                    <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1.5">{t('hero.sitesCreated')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-semibold text-blue-600 tracking-[-0.02em]">11</div>
                    <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1.5">{t('hero.countries')}</div>
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="relative max-w-lg mx-auto lg:max-w-none order-2">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 sm:p-12 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-20 translate-x-20"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
                  
                  <div className="relative z-10">
                    <div className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-xl inline-flex items-center mb-8 font-semibold text-sm">
                      <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                      {t('info.delivery24h')}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold mb-4 tracking-[-0.02em]">{t('info.howPossible')}</h3>
                    <p className="text-blue-100 mb-10 text-base leading-[1.7] opacity-90">
                      {t('info.methodology')}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
                        <Zap className="w-6 h-6 mb-3 text-yellow-300" />
                        <div className="text-sm font-medium">{t('info.agile')}</div>
                      </div>
                      <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
                        <CheckCircle className="w-6 h-6 mb-3 text-green-300" />
                        <div className="text-sm font-medium">{t('info.quality')}</div>
                      </div>
                      <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
                        <Globe className="w-6 h-6 mb-3 text-blue-200" />
                        <div className="text-sm font-medium">{t('info.responsive')}</div>
                      </div>
                      <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm">
                        <TrendingUp className="w-6 h-6 mb-3 text-emerald-300" />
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
        <section id="diferencial" className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
              <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] font-light text-gray-900 mb-6 tracking-[-0.03em] leading-[1.1]">
                <span className="text-blue-600 font-normal">{t('diff.title')}</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-500 leading-[1.7] max-w-2xl mx-auto">
                {t('diff.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-24">
              <Card className="text-center border-0 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl bg-white group">
                <CardContent className="p-10 sm:p-12">
                  <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-blue-600 transition-colors duration-300">
                    <Clock className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 tracking-[-0.01em]">{t('diff.card1.title')}</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">{t('diff.card1.desc')}</p>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl bg-white group">
                <CardContent className="p-10 sm:p-12">
                  <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-green-600 transition-colors duration-300">
                    <Zap className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 tracking-[-0.01em]">{t('diff.card2.title')}</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">{t('diff.card2.desc')}</p>
                </CardContent>
              </Card>

              <Card className="text-center border-0 shadow-sm hover:shadow-xl transition-all duration-500 rounded-2xl bg-white group sm:col-span-2 lg:col-span-1 max-w-md mx-auto sm:max-w-none">
                <CardContent className="p-10 sm:p-12">
                  <div className="bg-yellow-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-yellow-500 transition-colors duration-300">
                    <CheckCircle className="w-7 h-7 text-yellow-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 tracking-[-0.01em]">{t('diff.card3.title')}</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">{t('diff.card3.desc')}</p>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-10 sm:p-14 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-5 tracking-[-0.02em] relative z-10">{t('diff.cta.title')}</h3>
                <p className="text-base sm:text-lg mb-10 max-w-xl mx-auto leading-[1.7] opacity-95 relative z-10">
                  {t('diff.cta.desc')}
                </p>
                <Button onClick={openWhatsApp} size="lg" className="bg-white text-orange-600 hover:bg-gray-50 font-semibold px-8 py-5 w-full sm:w-auto rounded-xl shadow-lg relative z-10">
                  {t('diff.cta.button')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-6 lg:px-10 bg-gray-50/80">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
              <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] font-light text-gray-900 mb-6 tracking-[-0.03em] leading-[1.1]">
                {t('services.title')}
              </h2>
              <p className="text-base sm:text-lg text-gray-500 leading-[1.7]">
                {t('services.subtitle')}
              </p>
            </div>

            {/* Featured: Sites em 24h */}
            <div className="mb-20">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 sm:p-14 md:p-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
                
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <Badge className="bg-yellow-400 text-yellow-900 font-semibold text-sm mb-6 px-4 py-2 rounded-full">
                      {t('services.featured.badge')}
                    </Badge>
                    <h3 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] mb-4 leading-[1.1]">
                      {t('services.featured.title')}
                    </h3>
                    <p className="text-blue-100 text-lg mb-2 font-light">
                      {t('services.featured.from')}
                    </p>
                    <div className="text-white text-4xl sm:text-5xl font-semibold tracking-[-0.03em] mb-8">
                      {t('services.featured.price')}
                    </div>
                    <Button 
                      onClick={openWhatsApp} 
                      size="lg" 
                      className="bg-white text-blue-700 hover:bg-gray-50 font-semibold px-8 py-5 rounded-xl shadow-lg w-full sm:w-auto text-base"
                    >
                      {t('services.featured.cta')}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {featuredItems.map((item) => (
                      <div key={item} className="flex items-center space-x-3 text-white/90">
                        <CheckCircle className="w-5 h-5 text-green-300 flex-shrink-0" />
                        <span className="text-base font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Other services */}
            <div className="text-center mb-12">
              <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">
                {t('services.other')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {serviceCards.map(({ icon: Icon, title, desc, bgClass, iconClass, hoverBg }) => (
                <Card key={title} className="group border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 rounded-2xl bg-white">
                  <CardContent className="p-8 sm:p-10">
                    <div className={`${bgClass} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${hoverBg} transition-colors duration-300`}>
                      <Icon className={`w-6 h-6 ${iconClass} group-hover:text-white transition-colors duration-300`} />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-3 tracking-[-0.01em]">{title}</h3>
                    <p className="text-gray-500 text-[14px] leading-[1.7]">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <LazySection rootMargin="50px" id="sobre">
          <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-6 lg:px-10 bg-gradient-to-br from-blue-50/60 to-white">
            <div className="max-w-[1280px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
              <div className="order-2 lg:order-1">
                  <div className="relative max-w-md mx-auto lg:max-w-none">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 sm:p-6 text-white shadow-xl inline-block">
                      <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">200+</div>
                        <div className="text-blue-200 text-xs sm:text-sm font-medium">{t('about.delivered')}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 order-1 lg:order-2 text-center lg:text-left">
                  <div>
                    <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] font-light text-gray-900 mb-6 tracking-[-0.03em] leading-[1.1]">
                      {t('about.title')} <span className="text-blue-600 font-normal">{t('about.titleHighlight')}</span>
                    </h2>
                    <p className="text-base sm:text-lg text-gray-500 leading-[1.7] mb-6 italic">
                      "{t('about.bio1')}"
                    </p>
                  </div>

                  <div className="space-y-5 text-[15px]">
                    <p className="text-gray-600 leading-[1.8]">
                      {t('about.bio2')}
                    </p>
                    <p className="text-gray-600 leading-[1.8]">
                      {t('about.bio3')}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100/80">
                    <h4 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-widest">{t('about.title')} {t('about.titleHighlight')}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        { icon: Target, label: t('about.fastResults'), sub: t('about.fastResultsDesc') },
                        { icon: Users, label: t('about.globalService'), sub: t('about.globalServiceDesc') },
                        { icon: Award, label: t('about.sitesCreated'), sub: t('about.sitesCreatedDesc') },
                        { icon: Clock, label: t('about.delivery24h'), sub: t('about.delivery24hDesc') },
                      ].map(({ icon: ItemIcon, label, sub }) => (
                        <div key={label} className="flex items-start space-x-3">
                          <ItemIcon className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-gray-900 text-sm">{label}</div>
                            <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </LazySection>

        {/* Testimonials */}
        <LazySection rootMargin="50px">
          <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-6 lg:px-10 bg-gray-50/80">
            <div className="max-w-[1280px] mx-auto">
              <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
                <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] font-light text-gray-900 mb-6 tracking-[-0.03em] leading-[1.1]">
                  {t('testimonials.title')} <span className="text-blue-600 font-normal">{t('testimonials.titleHighlight')}</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-500 leading-[1.7]">
                  {t('testimonials.subtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
                {testimonials.map(({ initials, name, role, text, bgClass, textClass }) => (
                  <Card key={name} className="border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-white rounded-2xl">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-5">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                      </div>
                      <p className="text-gray-600 mb-8 italic text-[15px] leading-[1.8]">
                        {text}
                      </p>
                      <div className="flex items-center">
                        <div className={`w-10 h-10 ${bgClass} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
                          <span className={`${textClass} font-semibold text-xs`}>{initials}</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{name}</div>
                          <div className="text-xs text-gray-400">{role}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </LazySection>

        {/* FAQ Section */}
        <LazySection rootMargin="100px" id="contato">
          <section className="py-16 sm:py-20 md:py-24 lg:py-28 px-5 sm:px-6 lg:px-10 bg-white">
            <div className="max-w-[1280px] mx-auto">
              <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
                <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] font-light text-gray-900 mb-6 tracking-[-0.03em] leading-[1.1]">
                  {t('faq.title')} <span className="text-blue-600 font-normal">{t('faq.titleHighlight')}</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-500 leading-[1.7]">
                  {t('faq.subtitle')}
                </p>
              </div>

              <div className="max-w-3xl mx-auto space-y-5">
                {faqItems.map(({ q, a }) => (
                  <Card key={q} className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl">
                    <CardContent className="p-8 sm:p-10">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 tracking-[-0.01em]">{q}</h3>
                      <p className="text-[15px] text-gray-500 leading-[1.8]">{a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </LazySection>

        {/* Footer */}
        <footer className="bg-gray-950 text-white py-20 sm:py-24 md:py-28 px-5 sm:px-6 lg:px-10">
          <div className="max-w-[1280px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-14">
              <div className="sm:col-span-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-3 mb-8">
                  <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-9 h-9" width={36} height={36} loading="lazy" decoding="async" />
                  <span className="text-xl font-semibold tracking-[-0.02em]">IAC Marketing</span>
                </div>
                <p className="text-gray-400 mb-10 max-w-sm mx-auto sm:mx-0 text-[15px] leading-[1.8]">
                  {t('footer.desc')}
                </p>
                <div className="flex justify-center sm:justify-start space-x-3 mb-10">
                  {['🇧🇷', '🇵🇹', '🇪🇸', '🇺🇸'].map((flag) => (
                    <div key={flag} className="bg-gray-800/80 p-2.5 rounded-xl"><span className="text-xl">{flag}</span></div>
                  ))}
                </div>
                
                <div className="flex justify-center sm:justify-start">
                  <a href="https://www.instagram.com/isa.almeidaac?igsh=MWlkNGd4cXEzN3gzbQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-5 py-3 rounded-xl flex items-center space-x-2.5 transition-all duration-300 hover:shadow-lg text-sm font-medium">
                    <Instagram className="w-5 h-5 flex-shrink-0" />
                    <span>@isa.almeidaac</span>
                  </a>
                </div>
              </div>
              
              <div className="text-center sm:text-left">
                <h4 className="font-semibold mb-6 text-xs uppercase tracking-[0.15em] text-gray-400">{t('footer.services')}</h4>
                <ul className="space-y-4 text-gray-400 text-[15px]">
                  <li className="hover:text-gray-200 transition-colors cursor-pointer">{t('footer.sites1day')}</li>
                  <li className="hover:text-gray-200 transition-colors cursor-pointer">{t('footer.paidTraffic')}</li>
                  <li className="hover:text-gray-200 transition-colors cursor-pointer">{t('footer.mediaProduction')}</li>
                  <li className="hover:text-gray-200 transition-colors cursor-pointer">{t('footer.digitalConsulting')}</li>
                </ul>
              </div>
              
              <div className="text-center sm:text-left">
                <h4 className="font-semibold mb-6 text-xs uppercase tracking-[0.15em] text-gray-400">{t('footer.contact')}</h4>
                <ul className="space-y-4 text-gray-400 text-[15px]">
                  <li>📧 <a href="mailto:suport@iacmarketing.digital" className="hover:text-gray-200 transition-colors">suport@iacmarketing.digital</a></li>
                  <li>📱 <a href="https://wa.me/5511952137004" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition-colors">+55 11 95213-7004</a></li>
                  <li>{t('footer.delivery24h')}</li>
                  <li>{t('footer.internationalService')}</li>
                </ul>
                <h4 className="font-semibold mt-8 mb-4 text-xs uppercase tracking-[0.15em] text-gray-400">Links</h4>
                <ul className="space-y-3 text-gray-400 text-[15px]">
                  <li><Link to="/sobre" className="hover:text-gray-200 transition-colors">Sobre</Link></li>
                  <li><Link to="/contato" className="hover:text-gray-200 transition-colors">Contato</Link></li>
                  <li><Link to="/blog" className="hover:text-gray-200 transition-colors">Blog</Link></li>
                  <li><Link to="/politica-de-privacidade" className="hover:text-gray-200 transition-colors">Política de Privacidade</Link></li>
                  <li><Link to="/termos-de-uso" className="hover:text-gray-200 transition-colors">Termos de Uso</Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800/60 mt-16 sm:mt-20 pt-8 text-center text-gray-500 text-sm tracking-wide">
              <p>{t('footer.copyright')}</p>
            </div>
          </div>
        </footer>

      </div>{/* end main content wrapper */}
    </div>
  );
};

export default Index;
