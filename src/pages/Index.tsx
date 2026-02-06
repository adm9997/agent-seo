import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, Clock, CheckCircle, Zap, TrendingUp, Globe, Star, 
  MapPin, Users, Target, Award, Smartphone, Search, Shield, 
  HeadphonesIcon, Palette, MessageCircle, Instagram, MonitorSmartphone,
  Rocket, FileText, Settings, Send, PenTool
} from 'lucide-react';
import LazySection from '../components/LazySection';
import CriticalCSS from '../components/CriticalCSS';
import { preloadResource } from '../utils/performance';

const whatsappNumber = '5547997194857';

const openWhatsApp = (message: string) => {
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
};

const ctaWhatsApp = () => {
  openWhatsApp('Olá! Quero meu site profissional em 24 horas! 🚀');
};

const Index = () => {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    preloadResource('/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png', 'image');
    preloadResource('/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png', 'image');
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Helmet>
        <title>Criação de Sites Profissionais em 24h | IAC Marketing Digital</title>
        <meta name="description" content="Seu site profissional pronto em até 24 horas. Criação de sites, Google Ads, Meta Ads e Google Meu Negócio. +200 sites entregues em 11 países." />
        <link rel="canonical" href="https://iacmarketing.digital/" />
        <meta name="keywords" content="criação de sites, site profissional, site em 24 horas, criação de sites rápido, google ads, meta ads, marketing digital" />
        <meta property="og:title" content="Criação de Sites Profissionais em 24h | IAC Marketing" />
        <meta property="og:description" content="Seu site profissional pronto em até 24 horas. +200 sites entregues em 11 países. Garantia de entrega." />
        <meta property="og:url" content="https://iacmarketing.digital/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Criação de Sites Profissionais em 24h | IAC Marketing" />
        <meta name="twitter:description" content="Seu site profissional pronto em até 24 horas. +200 sites entregues. Garantia de entrega." />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="IAC Marketing" />
        <meta name="language" content="pt-BR" />
      </Helmet>

      <CriticalCSS />

      {/* Urgency Banner */}
      <div className="bg-blue-900 text-white text-center py-2.5 px-4 text-sm font-medium z-[60] relative">
        ⚡ Últimas vagas para entrega em 24h hoje!
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-300">
        <div className="container-responsive">
          <div className="flex justify-between items-center h-16">
            <a href="#" className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" 
                alt="IAC Marketing" 
                className="w-10 h-10" 
              />
              <div>
                <span className="text-xl font-bold text-blue-900 block leading-tight">IAC Marketing</span>
                <span className="text-xs text-gray-500 hidden sm:block">Entrega Garantida em 24 Horas</span>
              </div>
            </a>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Serviços</a>
              <a href="#diferencial" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Diferencial</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Sobre</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contato</a>
              <Button onClick={ctaWhatsApp} className="bg-green-600 hover:bg-green-700 text-white font-semibold">
                Quero meu site em 24h
              </Button>
            </div>

            <div className="md:hidden">
              <Button onClick={ctaWhatsApp} size="sm" className="bg-green-600 hover:bg-green-700 text-white text-xs">
                Quero meu site
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative container-responsive py-16 sm:py-20 md:py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-6">
                <h1 className="font-bold leading-tight">
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2">
                    Seu Site Profissional
                  </span>
                  <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                    Pronto em ATÉ{' '}
                    <span className="text-yellow-400">24 HORAS</span>
                  </span>
                </h1>

                <p className="text-blue-100 text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Enquanto seus concorrentes esperam semanas, você já está vendendo online. 
                  Garantimos a entrega do seu site completo e funcional.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Badge className="bg-green-500 text-white hover:bg-green-600 px-4 py-2 text-sm font-semibold">
                  ✅ 100% Garantido
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                  ⏱️ 24h
                </Badge>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={ctaWhatsApp} 
                  size="lg" 
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-base sm:text-lg font-bold rounded-xl shadow-lg shadow-green-500/30 group"
                >
                  QUERO MEU SITE EM 24H
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg" 
                  variant="outline"
                  className="border-2 border-white/40 text-white hover:bg-white/10 px-8 py-6 text-base sm:text-lg font-semibold rounded-xl bg-transparent"
                >
                  Ver Serviços
                </Button>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-center lg:justify-start gap-8 sm:gap-12 pt-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">4+</div>
                  <div className="text-xs sm:text-sm text-blue-200">Anos no mercado</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">+200</div>
                  <div className="text-xs sm:text-sm text-blue-200">Sites entregues</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">11</div>
                  <div className="text-xs sm:text-sm text-blue-200">Países atendidos</div>
                </div>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
                <span className="text-blue-200 text-sm">Atendemos Brasil, Portugal, Espanha e mais</span>
                <div className="flex gap-1">
                  <span className="text-lg">🇧🇷</span>
                  <span className="text-lg">🇵🇹</span>
                  <span className="text-lg">🇪🇸</span>
                  <span className="text-lg">🇺🇸</span>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Main circle with 24h */}
                <div className="w-64 h-64 xl:w-80 xl:h-80 bg-blue-500/30 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <div className="text-center">
                    <div className="text-7xl xl:text-8xl font-bold text-white">24</div>
                    <div className="text-2xl xl:text-3xl font-semibold text-blue-200 tracking-widest">HORAS</div>
                  </div>
                </div>
                {/* Floating icons */}
                <div className="absolute -top-4 -right-4 bg-yellow-400 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                  <Zap className="w-7 h-7 text-yellow-900" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-500 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <div className="absolute top-1/2 -right-10 bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Diferencial) */}
      <section id="diferencial" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container-responsive">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Por que Escolher a <span className="text-blue-600">IAC Marketing?</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Tudo o que você precisa para ter uma presença digital profissional
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: Clock, title: 'Entrega em 24h', desc: 'Garantimos a entrega ou devolvemos seu investimento', color: 'blue' },
              { icon: MonitorSmartphone, title: '100% Responsivo', desc: 'Perfeito em todos os dispositivos: celular, tablet e desktop', color: 'green' },
              { icon: Search, title: 'Otimizado para SEO', desc: 'Configurado para ranquear no Google desde o primeiro dia', color: 'purple' },
              { icon: HeadphonesIcon, title: 'Suporte Contínuo', desc: 'Suporte técnico sempre disponível via WhatsApp', color: 'orange' },
              { icon: Shield, title: 'Garantia de Satisfação', desc: '30 dias para ajustes ilimitados após a entrega', color: 'red' },
              { icon: MessageCircle, title: 'Integração WhatsApp', desc: 'Botão direto para converter visitantes em clientes', color: 'emerald' },
            ].map((item, i) => (
              <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 sm:p-8">
                  <div className={`bg-${item.color}-100 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <item.icon className={`w-7 h-7 text-${item.color}-600`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="container-responsive">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-blue-600">Serviços</span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Soluções completas de marketing digital focadas em resultados
            </p>
          </div>

          {/* Primary Service - Criação de Sites */}
          <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
            <Card className="border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 text-white">
              <CardContent className="p-8 sm:p-10 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 text-center md:text-left">
                    <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500 mb-4 text-sm font-bold px-4 py-1.5">
                      ⭐ SERVIÇO PRINCIPAL
                    </Badge>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                      Sites em 24 Horas
                    </h3>
                    <p className="text-blue-100 text-base sm:text-lg mb-6 leading-relaxed">
                      Seu site profissional pronto para vender. Design moderno, responsivo e otimizado para conversão.
                    </p>
                    <ul className="space-y-3 mb-8 text-sm sm:text-base">
                      {['Landing Pages de alta conversão', 'Sites institucionais completos', 'E-commerce básico', 'Blogs profissionais', 'Portfólios online'].map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                          <span className="text-blue-50">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      onClick={() => openWhatsApp('Olá! Quero solicitar um orçamento para criação de site profissional em 24h! 🚀')}
                      size="lg"
                      className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-5 rounded-xl shadow-lg w-full sm:w-auto"
                    >
                      Solicitar Orçamento
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                  <div className="hidden md:flex flex-col items-center justify-center bg-white/10 rounded-2xl p-8 backdrop-blur-sm min-w-[200px]">
                    <Globe className="w-20 h-20 text-blue-200 mb-4" />
                    <div className="text-center">
                      <div className="text-sm text-blue-200 mb-1">A partir de</div>
                      <div className="text-3xl font-bold">R$ 397</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Secondary Services */}
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Outros serviços que impulsionam seus resultados
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Google Ads',
                desc: 'Campanhas estratégicas para aparecer no topo do Google e atrair clientes qualificados.',
                items: ['Rede de Pesquisa', 'Display', 'YouTube Ads'],
                color: 'green'
              },
              {
                icon: Target,
                title: 'Meta Ads',
                desc: 'Anúncios no Instagram e Facebook para alcançar seu público ideal.',
                items: ['Instagram Ads', 'Facebook Ads', 'Remarketing'],
                color: 'pink'
              },
              {
                icon: MapPin,
                title: 'Google Meu Negócio',
                desc: 'Destaque seu negócio nas buscas locais e no Google Maps.',
                items: ['Otimização do perfil', 'Gestão de avaliações', 'Visibilidade local'],
                color: 'red'
              },
              {
                icon: PenTool,
                title: 'Produção de Mídia',
                desc: 'Conteúdo visual e estratégico para suas redes sociais.',
                items: ['Vídeos e Reels', 'Artes e criativos', 'Posts para redes'],
                color: 'orange'
              }
            ].map((service, i) => (
              <Card key={i} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className={`bg-${service.color}-100 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`w-7 h-7 text-${service.color}-600`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{service.desc}</p>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-500">
                    {service.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 sm:mt-16">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 sm:p-10 text-center text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
                Pronto para ter seu site em 24 horas?
              </h3>
              <p className="text-green-50 text-base sm:text-lg mb-6 max-w-2xl mx-auto">
                Solicite seu orçamento agora e transforme sua presença digital
              </p>
              <Button 
                onClick={ctaWhatsApp}
                size="lg"
                className="bg-white text-green-700 hover:bg-gray-100 font-bold px-8 py-5 rounded-xl shadow-lg text-base sm:text-lg"
              >
                Quero Meu Site Agora!
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <LazySection rootMargin="100px">
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="container-responsive">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Nossa Metodologia de <span className="text-blue-600">Entrega Rápida</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                Processo otimizado para entregar seu site com qualidade em tempo recorde
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
              {[
                {
                  step: '01',
                  icon: FileText,
                  title: 'Briefing Inteligente',
                  time: '0-2 horas',
                  desc: 'Formulário otimizado que captura todas as informações necessárias sobre seu negócio e objetivos.'
                },
                {
                  step: '02',
                  icon: Settings,
                  title: 'Desenvolvimento Ágil',
                  time: '2-12 horas',
                  desc: 'Equipe dedicada exclusivamente ao seu projeto com tecnologia de ponta para criação rápida.'
                },
                {
                  step: '03',
                  icon: Palette,
                  title: 'Revisão e Ajustes',
                  time: '12-20 horas',
                  desc: 'Você revisa e solicita ajustes. Implementamos mudanças em tempo real.'
                },
                {
                  step: '04',
                  icon: Send,
                  title: 'Entrega e Publicação',
                  time: '20-24 horas',
                  desc: 'Site publicado e funcionando. Treinamento para gestão do conteúdo incluído.'
                }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <Card className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow">
                    <CardContent className="p-6 sm:p-8">
                      <div className="text-5xl font-bold text-blue-100 mb-4">{item.step}</div>
                      <div className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
                        {item.time}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* How we deliver */}
            <div className="text-center mb-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Como Conseguimos Entregar em <span className="text-blue-600">24 Horas?</span>
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: 'Equipe Dedicada', desc: 'Time trabalhando no seu projeto para garantir que nunca pare.' },
                { icon: Zap, title: 'Processos Otimizados', desc: '4+ anos de experiência nos permitiram eliminar burocracias.' },
                { icon: Rocket, title: 'Tecnologia Avançada', desc: 'Ferramentas modernas e automação para acelerar sem perder qualidade.' },
                { icon: Palette, title: 'Biblioteca de Componentes', desc: 'Componentes pré-desenvolvidos e testados para criação ágil.' }
              ].map((item, i) => (
                <div key={i} className="bg-blue-50 rounded-xl p-6 text-center hover:bg-blue-100 transition-colors">
                  <item.icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      {/* About Section */}
      <LazySection rootMargin="50px">
        <section id="about" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
          <div className="container-responsive">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative max-w-md mx-auto lg:max-w-none">
                  <img 
                    src="/lovable-uploads/53aa7cce-712b-4e90-bf81-b81e367f11ed.png" 
                    alt="Isabelle Almeida Cardoso - CEO IAC Marketing" 
                    className="rounded-2xl shadow-2xl w-full object-cover" 
                    loading="lazy" 
                    decoding="async" 
                  />
                  <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-5 text-white shadow-xl">
                    <div className="text-center">
                      <div className="text-3xl font-bold">200+</div>
                      <div className="text-blue-200 text-sm">Sites Entregues</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 order-1 lg:order-2 text-center lg:text-left">
                <div>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 mb-4">CEO & Fundadora</Badge>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                    Isabelle Almeida <span className="text-blue-600">Cardoso</span>
                  </h2>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                    A IAC Marketing nasceu com uma missão clara: democratizar o acesso a sites profissionais de alta qualidade. 
                    Em mais de 4 anos de mercado, já entregamos mais de 200 projetos para clientes em todo o mundo.
                  </p>
                </div>

                <div className="space-y-4 text-sm sm:text-base">
                  <p className="text-gray-700 leading-relaxed">
                    Com experiência em marketing digital atendendo empresas no Brasil, Portugal, Espanha e Estados Unidos. 
                    Minha especialidade é criar experiências digitais que convertem visitantes em clientes, sempre com foco 
                    em resultados rápidos e mensuráveis.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg">
                  <h4 className="font-bold text-gray-900 mb-6 text-base sm:text-lg">Especialidades</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="flex items-start space-x-3">
                      <Target className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Entrega em 24h</div>
                        <div className="text-xs text-gray-500">Metodologia exclusiva</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Globe className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Atendimento Global</div>
                        <div className="text-xs text-gray-500">11 países atendidos</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Award className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">200+ Sites Criados</div>
                        <div className="text-xs text-gray-500">Alta taxa de conversão</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <TrendingUp className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">Estrategista Digital</div>
                        <div className="text-xs text-gray-500">Foco em resultados</div>
                      </div>
                    </div>
                  </div>
                </div>

                <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-600">
                  "Minha missão é democratizar o acesso a sites profissionais de alta performance, garantindo que cada cliente 
                  tenha uma presença digital que realmente converte."
                  <footer className="text-sm font-semibold text-gray-900 mt-2 not-italic">— Isabelle Almeida Cardoso</footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      {/* Testimonials */}
      <LazySection rootMargin="50px">
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="container-responsive">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Casos de <span className="text-blue-600">Sucesso</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                Sites entregues em tempo recorde com resultados comprovados
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[
                {
                  name: 'Maria Clara',
                  role: 'CEO, E-commerce Brasil',
                  text: '"Não acreditei quando disse que entregaria meu site em 1 dia. Mas cumpriu exatamente o prometido! Site profissional e 300% mais leads!"',
                  initials: 'MC',
                  bgColor: 'bg-blue-100',
                  textColor: 'text-blue-600'
                },
                {
                  name: 'João Silva',
                  role: 'Diretor, Consultoria Portugal',
                  text: '"Impressionante! Fechei o serviço de manhã e à noite meu site estava no ar. Qualidade profissional em tempo recorde!"',
                  initials: 'JS',
                  bgColor: 'bg-green-100',
                  textColor: 'text-green-600'
                },
                {
                  name: 'Ana Rodriguez',
                  role: 'Founder, Startup Espanha',
                  text: '"A velocidade de entrega é incrível! Site lindo, funcional e online no mesmo dia. Recomendo para quem tem pressa!"',
                  initials: 'AR',
                  bgColor: 'bg-purple-100',
                  textColor: 'text-purple-600'
                },
                {
                  name: 'Carlos Roberto',
                  role: 'CEO, Inovação Digital',
                  text: '"Transformou completamente nossa presença digital! Material de alta qualidade, entregue no prazo e com muito profissionalismo."',
                  initials: 'CR',
                  bgColor: 'bg-orange-100',
                  textColor: 'text-orange-600'
                }
              ].map((testimonial, i) => (
                <Card key={i} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic text-sm leading-relaxed">
                      {testimonial.text}
                    </p>
                    <div className="flex items-center">
                      <div className={`w-10 h-10 ${testimonial.bgColor} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
                        <span className={`${testimonial.textColor} font-bold text-sm`}>{testimonial.initials}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{testimonial.name}</div>
                        <div className="text-xs text-gray-500">{testimonial.role}</div>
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
      <LazySection rootMargin="100px">
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="container-responsive">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Perguntas <span className="text-blue-600">Frequentes</span>
              </h2>
              <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                Tire suas dúvidas sobre nossos serviços
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  q: 'É possível mesmo entregar em 24 horas?',
                  a: 'Sim! Desenvolvemos uma metodologia exclusiva que combina templates otimizados, processo ágil e equipe especializada. Cada site é personalizado conforme sua marca, utilizando estruturas pré-otimizadas que aceleram o desenvolvimento sem comprometer a qualidade.'
                },
                {
                  q: 'O que está incluído no site?',
                  a: 'Design responsivo completo, conteúdo inserido, otimização básica de SEO, integração com WhatsApp, formulários de contato e todas as funcionalidades essenciais para seu negócio começar a converter imediatamente.'
                },
                {
                  q: 'Preciso fornecer o conteúdo?',
                  a: 'Idealmente sim, mas podemos ajudar! Durante o briefing, coletamos todas as informações necessárias. Se você não tiver textos prontos, nossa equipe pode criar conteúdo básico para seu site.'
                },
                {
                  q: 'O site fica otimizado para celular?',
                  a: 'Absolutamente! Todos os nossos sites são 100% responsivos, funcionando perfeitamente em celulares, tablets e desktops. Testamos em múltiplos dispositivos antes da entrega.'
                },
                {
                  q: 'Vocês oferecem suporte após a entrega?',
                  a: 'Sim! Oferecemos suporte técnico completo via WhatsApp, incluindo ajustes de conteúdo, otimizações de performance e orientações sobre marketing digital.'
                },
                {
                  q: 'Posso fazer alterações depois?',
                  a: 'Claro! Oferecemos 30 dias de ajustes ilimitados após a entrega. Após esse período, continuamos disponíveis para manutenção e atualizações.'
                }
              ].map((faq, i) => (
                <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 sm:p-8">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3">{faq.q}</h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      {/* Final CTA */}
      <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white">
        <div className="container-responsive text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Comece Agora! Seu Site em <span className="text-yellow-400">24 Horas</span>
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Fale conosco pelo WhatsApp e receba seu orçamento em minutos. Sem formulários, sem burocracia.
          </p>
          <Button 
            onClick={ctaWhatsApp}
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-10 py-6 text-lg rounded-xl shadow-lg shadow-green-500/30 group"
          >
            <MessageCircle className="mr-2 w-6 h-6" />
            QUERO MEU SITE AGORA
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-blue-200 text-sm mt-4">🔒 Atendimento direto via WhatsApp</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            <div className="sm:col-span-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-3 mb-6">
                <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing" className="w-10 h-10" loading="lazy" />
                <div>
                  <span className="text-xl font-bold block">IAC Marketing</span>
                  <span className="text-gray-400 text-xs">Entrega Garantida em 24 Horas</span>
                </div>
              </div>
              <p className="text-gray-400 mb-6 max-w-md mx-auto sm:mx-0 text-sm leading-relaxed">
                Transformando negócios através de sites profissionais entregues em 24 horas. 
                Presença internacional com foco em resultados rápidos.
              </p>
              <div className="flex justify-center sm:justify-start space-x-3 mb-6">
                <div className="bg-gray-800 p-2 rounded-lg"><span className="text-xl">🇧🇷</span></div>
                <div className="bg-gray-800 p-2 rounded-lg"><span className="text-xl">🇵🇹</span></div>
                <div className="bg-gray-800 p-2 rounded-lg"><span className="text-xl">🇪🇸</span></div>
                <div className="bg-gray-800 p-2 rounded-lg"><span className="text-xl">🇺🇸</span></div>
              </div>
              <div className="flex justify-center sm:justify-start">
                <a 
                  href="https://www.instagram.com/isa.almeidaac?igsh=MWlkNGd4cXEzN3gzbQ%3D%3D&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-5 py-3 rounded-lg flex items-center space-x-2 transition-all duration-300 hover:shadow-lg text-sm"
                >
                  <Instagram className="w-5 h-5 flex-shrink-0" />
                  <span className="font-semibold">@isa.almeidaac</span>
                </a>
              </div>
            </div>

            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-4 text-base">Serviços</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Criação de Sites em 24h</li>
                <li>Google Ads</li>
                <li>Meta Ads</li>
                <li>Google Meu Negócio</li>
                <li>Produção de Mídia</li>
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-4 text-base">Contato</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="https://wa.me/5547997194857" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp: +55 47 99719-4857
                  </a>
                </li>
                <li>Entrega em 24h</li>
                <li>Atendimento Internacional</li>
                <li>Suporte Completo</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-8 text-center text-gray-400 text-xs sm:text-sm">
            <p>&copy; 2025 IAC Marketing. Todos os direitos reservados. Sites profissionais entregues em 24 horas.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
