import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Bot, Clock, DollarSign, MessageCircle, Zap, CheckCircle, Star, Users, TrendingUp, Phone, Mail, Calendar, ShoppingCart, Target, Award, Smartphone, Globe, BarChart3, Headphones, Timer } from 'lucide-react';
import { Helmet } from 'react-helmet';
import Navigation from "@/components/Navigation";
import WhatsAppButton from "@/components/WhatsAppButton";
import ContactForm from "@/components/ContactForm";

const AgenteIA = () => {
  const [showContact, setShowContact] = useState(false);

  const scrollToContact = () => {
    const message = encodeURIComponent(`Olá! Vi sobre o Agente IA da IAC Marketing. Gostaria de receber uma cotação personalizada para meu negócio!`);
    window.open(`https://wa.me/5547997194857?text=${message}`, '_blank');
  };

  const scrollToForm = () => {
    setShowContact(true);
    setTimeout(() => {
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <Helmet>
        <title>Agente IA WhatsApp 2025 | Automação Inteligente para Pequenas Empresas | IAC</title>
        <meta name="description" content="Agente IA WhatsApp que atende 24h, vende automaticamente e economiza R$ 30.396/ano. Implementação em 72h para restaurantes, petshops, clínicas e pequenas empresas." />
        <meta name="keywords" content="agente ia whatsapp, automação whatsapp 2025, funcionário digital ia, chatbot inteligente, atendimento automatizado 24h, economia com ia, vendas automaticas whatsapp" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Agente IA WhatsApp 2025 | Funcionário Digital que Economiza R$ 30.396/ano" />
        <meta property="og:description" content="Seu funcionário digital IA trabalha 24h por dia vendendo no WhatsApp. Economia garantida de R$ 30.396/ano. Implementação em 72h para pequenas empresas." />
        <meta property="og:type" content="service" />
        <meta property="og:url" content="https://iacmarketing.digital/agente-ia" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <link rel="canonical" href="https://iacmarketing.digital/agente-ia" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Agente IA WhatsApp - Funcionário Digital",
            "provider": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "São Paulo",
                "addressRegion": "SP",
                "addressCountry": "BR"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+55-47-99719-4857",
                "contactType": "customer service"
              }
            },
            "description": "Agente IA WhatsApp que atende clientes 24h, automatiza vendas e economiza R$ 30.396 por ano. Implementação completa em 72 horas para pequenas empresas.",
            "serviceType": ["Automação WhatsApp", "Agente IA", "Chatbot Inteligente", "Atendimento Automatizado"],
            "areaServed": "Brasil",
            "offers": {
              "@type": "Offer",
              "price": "A consultar",
              "priceCurrency": "BRL",
              "availability": "https://schema.org/InStock"
            }
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <Navigation />
        
        {/* Sticky CTA Desktop */}
        <div className="hidden lg:block fixed top-1/2 right-4 transform -translate-y-1/2 z-40">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-2xl border-0 max-w-xs">
            <CardContent className="p-4 text-center">
              <Bot className="w-8 h-8 mx-auto mb-2" />
              <h3 className="font-bold text-sm mb-2">Seu Agente IA em 72h!</h3>
              <p className="text-xs mb-3 opacity-90">Economize R$ 30.396/ano</p>
              <Button 
                onClick={scrollToContact} 
                size="sm" 
                className="bg-white text-green-600 hover:bg-gray-100 w-full text-xs"
              >
                Cotação Grátis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="bg-gradient-to-r from-green-400 to-blue-500 text-white hover:from-green-500 hover:to-blue-600 px-4 py-2 text-base font-bold mb-6">
                  🤖 AGENTE IA WHATSAPP 2025
                </Badge>
                
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  <span className="text-blue-600">Agente IA</span> WhatsApp que Vende 24h por Dia
                </h1>
                
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  <strong>Funcionário digital IA</strong> que atende clientes, fecha vendas e economiza 
                  <strong className="text-green-600"> R$ 30.396 por ano</strong> no seu negócio. 
                  Implementação completa em apenas 72 horas para restaurantes, petshops, clínicas e pequenas empresas.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button 
                    onClick={scrollToContact} 
                    size="lg" 
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4"
                  >
                    Quero Meu Agente IA Agora!
                    <Bot className="ml-2 w-5 h-5" />
                  </Button>
                  <Button 
                    onClick={scrollToForm} 
                    size="lg" 
                    variant="outline" 
                    className="px-8 py-4"
                  >
                    Ver Demonstração
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>

                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span>Implementação em 72h</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span>Suporte 24/7</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                    <span>ROI Garantido</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/20 rounded-full p-3">
                      <Bot className="w-8 h-8" />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2">💰 Economia Garantida</h3>
                    <div className="text-4xl font-bold mb-2">R$ 30.396</div>
                    <div className="text-blue-100">por ano em economia</div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-blue-200" />
                      <span>Atendimento 24h sem pausas</span>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-2 text-blue-200" />
                      <span>Resposta instantânea no WhatsApp</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-blue-200" />
                      <span>Aumento de 40% nas conversões</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-blue-200" />
                      <span>Atende múltiplos clientes simultaneamente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problemas que Resolve */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Problemas que Seu <span className="text-red-600">Agente IA</span> Resolve
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Chega de perder vendas! Nosso Agente IA WhatsApp resolve os principais gargalos do seu atendimento
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <Clock className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Atendimento Limitado</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Seu negócio para de vender depois do horário comercial? Clientes desistem porque ninguém responde?
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Agente IA atende 24h/7dias, nunca perde uma venda
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <DollarSign className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Alto Custo de Funcionários</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Salário + encargos de atendente custam R$ 3.000+/mês. Seu Agente IA custa menos que isso!
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Economia mínima de R$ 30.396 por ano garantida
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <MessageCircle className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Demora para Responder</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Clientes esperam resposta imediata no WhatsApp. Demora = perda de venda garantida.
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Resposta instantânea em menos de 2 segundos
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <Users className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Um Cliente por Vez</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Funcionário humano só atende 1 cliente por vez. E se chegarem 10 ao mesmo tempo?
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Atende infinitos clientes simultaneamente
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <Target className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Vendas Perdidas</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Cliente interessado hoje, sem resposta rápida, compra do concorrente amanhã.
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Qualifica e fecha vendas automaticamente
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow border-l-4 border-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <Headphones className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Atendimento Inconsistente</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Funcionários têm dias ruins, esquecem informações, dão respostas diferentes.
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ Solução: Sempre o mesmo padrão de excelência
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Como Funciona */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Como Funciona Seu <span className="text-blue-600">Agente IA WhatsApp</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Implementação simples em 3 etapas. Seu funcionário digital estará trabalhando em 72 horas!
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <Card className="text-center hover:shadow-xl transition-shadow border-t-4 border-blue-500">
                <CardContent className="p-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">Análise e Configuração</h3>
                  <p className="text-gray-600 mb-6">
                    Analisamos seu negócio, produtos/serviços e criamos a personalidade perfeita do seu Agente IA.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm font-semibold text-blue-800">⏱️ Tempo: 24 horas</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow border-t-4 border-green-500">
                <CardContent className="p-8">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-green-600">2</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">Implementação e Treinamento</h3>
                  <p className="text-gray-600 mb-6">
                    Conectamos o Agente IA ao seu WhatsApp e treinamos com todas as informações do seu negócio.
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-sm font-semibold text-green-800">⏱️ Tempo: 24 horas</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow border-t-4 border-purple-500">
                <CardContent className="p-8">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-purple-600">3</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">Ativação e Monitoramento</h3>
                  <p className="text-gray-600 mb-6">
                    Ativamos seu Agente IA e fazemos testes completos. Ele está pronto para vender 24h por dia!
                  </p>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-sm font-semibold text-purple-800">⏱️ Tempo: 24 horas</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-2xl p-8 inline-block">
                <h3 className="text-2xl font-bold mb-4">🎯 Total: 72 Horas do Pedido à Ativação!</h3>
                <p className="text-lg mb-6 max-w-2xl">
                  Em apenas 3 dias úteis, seu negócio terá um funcionário digital trabalhando 24h por dia, 
                  atendendo clientes e fechando vendas no WhatsApp!
                </p>
                <Button 
                  onClick={scrollToContact} 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-gray-100 font-bold"
                >
                  Quero Começar Agora!
                  <Zap className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios por Segmento */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Agente IA Especializado para <span className="text-blue-600">Seu Segmento</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Configuramos seu Agente IA com conhecimento específico do seu tipo de negócio
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">Restaurantes & Delivery</h3>
                  <ul className="text-sm text-gray-600 text-left space-y-1">
                    <li>• Recebe pedidos pelo WhatsApp</li>
                    <li>• Informa cardápio e preços</li>
                    <li>• Calcula tempo de entrega</li>
                    <li>• Sugere combos e promoções</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="bg-pink-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-pink-600" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">Clínicas & Consultórios</h3>
                  <ul className="text-sm text-gray-600 text-left space-y-1">
                    <li>• Agenda consultas automaticamente</li>
                    <li>• Informa horários disponíveis</li>
                    <li>• Envia lembretes de consulta</li>
                    <li>• Responde dúvidas sobre procedimentos</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">Petshops & Veterinárias</h3>
                  <ul className="text-sm text-gray-600 text-left space-y-1">
                    <li>• Agenda banho e tosa</li>
                    <li>• Informa produtos disponíveis</li>
                    <li>• Lembra vacinações</li>
                    <li>• Dá dicas de cuidados pet</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">Lojas & Serviços</h3>
                  <ul className="text-sm text-gray-600 text-left space-y-1">
                    <li>• Apresenta produtos e serviços</li>
                    <li>• Calcula orçamentos</li>
                    <li>• Agenda visitas técnicas</li>
                    <li>• Processa pedidos online</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Garantias */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
              Nossas <span className="text-green-600">Garantias</span> para Você
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Timer className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Implementação em 72h</h3>
                  <p className="text-gray-600">
                    Se não entregarmos seu Agente IA funcionando em 72 horas, você não paga nada!
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">ROI em 90 dias</h3>
                  <p className="text-gray-600">
                    Se não demonstrarmos retorno sobre investimento em 90 dias, devolvemos seu dinheiro.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Headphones className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Suporte 24/7</h3>
                  <p className="text-gray-600">
                    Suporte técnico especializado disponível 24 horas por dia, todos os dias do ano.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="bg-yellow-400 text-gray-900 px-4 py-2 text-lg font-bold mb-6">
              🔥 OFERTA LIMITADA - APENAS 20 AGENTES IA POR MÊS
            </Badge>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Pronto para Ter Seu <span className="text-yellow-300">Funcionário Digital IA</span>?
            </h2>
            
            <p className="text-xl mb-8 opacity-90">
              Não perca mais vendas! Seu Agente IA WhatsApp está a apenas 72 horas de começar a trabalhar no seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={scrollToContact} 
                size="lg" 
                className="bg-yellow-400 text-gray-900 hover:bg-yellow-500 font-bold px-8 py-4 text-lg"
              >
                Quero Meu Agente IA por WhatsApp!
                <MessageCircle className="ml-2 w-6 h-6" />
              </Button>
              <Button 
                onClick={scrollToForm} 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg"
              >
                Solicitar Demonstração Gratuita
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </div>

            <div className="text-sm opacity-75">
              ✅ Sem contrato de fidelidade • ✅ Cancelamento a qualquer momento • ✅ Garantia de 90 dias
            </div>
          </div>
        </section>

        {/* Contact Form */}
        {showContact && (
          <section id="contact-form" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Solicite Sua Demonstração Gratuita
                </h2>
                <p className="text-lg text-gray-600">
                  Preencha o formulário e receba uma demonstração personalizada do Agente IA para seu negócio
                </p>
              </div>
              <ContactForm />
            </div>
          </section>
        )}

        <WhatsAppButton />
      </div>
    </>
  );
};

export default AgenteIA;