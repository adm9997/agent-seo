import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, TrendingUp, Globe, Target, Users, BarChart3, Star, Clock, Phone, Utensils, Heart, ShoppingBag, Car, Home } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const Servicos = () => {
  const { t } = useLanguage();
  const { handleWhatsAppRedirect } = useFormSubmissionContext();
  
  const openWhatsApp = () => {
    handleWhatsAppRedirect();
  };
  
  const scrollToContact = () => {
    window.location.href = '/contato';
  };

  return (
    <>
      <Helmet>
        <title>Página de Vendas com WhatsApp em 24h e Landing Pages Profissionais | IAC Marketing</title>
        <meta name="description" content="Crie sua página de vendas com integração WhatsApp em até 24 horas. Landing pages profissionais para negócios próprios. Protocolo PCS-24: entrega garantida ou não paga." />
        <meta name="keywords" content="página de vendas com whatsapp, landing page whatsapp integração, criar página de vendas 24 horas, site profissional negócio próprio, landing page para negócio local, página de captura whatsapp" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Página de Vendas com WhatsApp em 24h | IAC Marketing" />
        <meta property="og:description" content="Landing page profissional com integração WhatsApp entregue em até 24 horas. Protocolo PCS-24: onboarding em 15 min, arquitetura validada, garantia real." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/servicos" />
        <link rel="canonical" href="https://iacmarketing.digital/servicos" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Página de Vendas com WhatsApp em 24h | IAC Marketing" />
        <meta name="twitter:description" content="Landing page com WhatsApp em 24 horas. Protocolo PCS-24: entrega garantida ou não paga. Mais de 200 páginas entregues." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Criação de Sites e Marketing Digital",
            "provider": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/"
            },
            "description": "Serviços de criação de sites profissionais, Google Ads, Meta Ads, Google Meu Negócio e produção de mídia.",
            "serviceType": ["Criação de Sites", "Google Ads", "Meta Ads", "Google Meu Negócio", "Produção de Mídia"],
            "areaServed": "Brasil"
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.1]">
                Página de Vendas com WhatsApp<br />
                <span className="text-blue-600">Entregue em até 24 Horas</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
                {t('services.subtitle.long')}
              </p>
            </div>
          </div>
        </section>

        {/* Sites em 24h */}
        <section id="sites-24h" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">Página de Vendas com Integração WhatsApp em 24 Horas</h2>
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Para quem já tem negócio próprio e precisa de uma página de vendas profissional com botão de WhatsApp ativo —
                sem esperar semanas, sem reuniões intermináveis. O Protocolo PCS-24 entrega em até 24 horas após o onboarding.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 mb-16">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 tracking-tight">{t('blog.section1.title')}</h3>
                <div className="space-y-4 text-gray-500 text-[15px] leading-[1.7]">
                  <p><strong className="text-gray-700">{t('blog.credibility').split(':')[0]}:</strong> {t('blog.credibility').split(': ')[1]}</p>
                  <p><strong className="text-gray-700">{t('blog.visibility').split(':')[0]}:</strong> {t('blog.visibility').split(': ')[1]}</p>
                  <p><strong className="text-gray-700">{t('blog.compete').split(':')[0]}:</strong> {t('blog.compete').split(': ')[1]}</p>
                  <p><strong className="text-gray-700">{t('blog.findability').split(':')[0]}:</strong> {t('blog.findability').split(': ')[1]}</p>
                </div>
              </div>

              <div className="space-y-5">
                <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-7">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-blue-50 w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-blue-600" />
                      </div>
                      <h4 className="text-base font-semibold tracking-tight">Entrega Garantida em 24h</h4>
                    </div>
                    <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                      Metodologia única para criar sites completos e funcionais em apenas 1 dia útil.
                    </p>
                    <ul className="text-sm text-gray-400 space-y-1.5">
                      <li>✓ Design responsivo para mobile e desktop</li>
                      <li>✓ Formulários de contato integrados</li>
                      <li>✓ Galeria de fotos profissional</li>
                      <li>✓ Páginas de serviços detalhadas</li>
                      <li>✓ Mapa de localização integrado</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-7 text-white">
                  <h4 className="text-lg font-semibold mb-3 tracking-tight">💰 Investimento que se Paga</h4>
                  <p className="text-sm mb-5 text-green-50 leading-relaxed">
                    Nossos clientes relatam aumento médio de 40% nas vendas após colocarem o site no ar.
                  </p>
                  <Button onClick={openWhatsApp} className="bg-white text-green-600 hover:bg-gray-100 font-semibold text-sm">
                    Quero Meu Site Hoje <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Restaurantes */}
        <section id="restaurantes" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <Utensils className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">Marketing Digital para Empresas Locais</h2>
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Aumente o movimento do seu restaurante, pizzaria, lanchonete ou delivery com estratégias de marketing digital 
                focadas em atrair mais clientes.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10 mb-12">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 tracking-tight">Como o Marketing Digital Transforma Restaurantes</h3>
                
                <div className="space-y-4 text-gray-500 text-[15px] leading-[1.7]">
                  <p><strong className="text-gray-700">Delivery Próprio vs Aplicativos:</strong> Crie seu próprio sistema de delivery e reduza as altas comissões. Com um site profissional, atraia clientes diretamente para seus canais. Economia de até 15-30% em comissões mensais.</p>
                  <p><strong className="text-gray-700">Presença Digital Local:</strong> Otimizamos seu site e Google Meu Negócio para pesquisas como "pizza perto de mim", "restaurante aberto agora" e outras variações importantes.</p>
                  <p><strong className="text-gray-700">Redes Sociais Que Vendem:</strong> Conteúdo visual atrativo, stories que geram engajamento e campanhas pagas que direcionam clientes. Aumento médio de 60% no engajamento.</p>
                  <p><strong className="text-gray-700">Google Ads para Restaurantes:</strong> Anúncios segmentados por localização, horário e até condições climáticas. ROI médio de 400%.</p>
                </div>

                <div className="bg-orange-50 p-6 rounded-2xl">
                  <h4 className="text-sm font-semibold text-orange-800 mb-3 tracking-tight">🎯 Estratégias Específicas para Restaurantes:</h4>
                  <ul className="text-sm text-orange-700 space-y-1.5">
                    <li>• Otimização para "comida perto de mim"</li>
                    <li>• Integração com apps de delivery próprios</li>
                    <li>• Campanhas sazonais</li>
                    <li>• Marketing gastronômico</li>
                    <li>• Reviews e reputação online</li>
                    <li>• Cardápio digital otimizado</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-5">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <BarChart3 className="w-10 h-10 text-green-600 mx-auto mb-4" />
                    <h4 className="text-base font-semibold mb-4 tracking-tight">Resultados Comprovados</h4>
                    <div className="space-y-3">
                      <div><div className="text-2xl font-bold text-green-600 tracking-tight">+65%</div><div className="text-xs text-gray-400">Aumento em Pedidos</div></div>
                      <div><div className="text-2xl font-bold text-blue-600 tracking-tight">-25%</div><div className="text-xs text-gray-400">Redução em Comissões</div></div>
                      <div><div className="text-2xl font-bold text-purple-600 tracking-tight">+80%</div><div className="text-xs text-gray-400">Visibilidade Online</div></div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="text-sm font-semibold mb-3 tracking-tight">Serviços Inclusos:</h4>
                    <ul className="text-sm text-gray-500 space-y-1.5">
                      <li>✓ Site com cardápio interativo</li>
                      <li>✓ Sistema de pedidos online</li>
                      <li>✓ Google Meu Negócio otimizado</li>
                      <li>✓ Gestão Instagram e Facebook</li>
                      <li>✓ Campanhas Google Ads locais</li>
                      <li>✓ Programa de fidelidade digital</li>
                    </ul>
                  </CardContent>
                </Card>

                <Button onClick={scrollToContact} size="lg" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold">
                  Quero Mais Clientes <Utensils className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Petshops */}
        <section id="petshops" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">Sites para Petshops e Clínicas Veterinárias</h2>
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Conecte-se com tutores responsáveis e aumente a clientela com um site profissional e estratégias digitais especializadas no mercado pet.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10 mb-12">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 tracking-tight">Por Que Petshops Precisam de um Site Profissional?</h3>
                
                <div className="space-y-4 text-gray-500 text-[15px] leading-[1.7]">
                  <p><strong className="text-gray-700">Mercado Pet em Crescimento:</strong> O mercado pet brasileiro movimenta mais de R$ 50 bilhões anuais. Ter presença digital forte é essencial.</p>
                  <p><strong className="text-gray-700">Confiança é Fundamental:</strong> Um site profissional com depoimentos, certificações e fotos gera a confiança que tutores precisam.</p>
                  <p><strong className="text-gray-700">Agendamentos Online:</strong> Sistema integrado para marcar consultas, banho e tosa, vacinação 24/7.</p>
                  <p><strong className="text-gray-700">Visibilidade Local:</strong> Otimizamos para "veterinário perto de mim", "emergência veterinária", "petshop 24h".</p>
                </div>

                <div className="bg-pink-50 p-6 rounded-2xl">
                  <h4 className="text-sm font-semibold text-pink-800 mb-3 tracking-tight">🐾 Soluções para o Mercado Pet:</h4>
                  <ul className="text-sm text-pink-700 space-y-1.5">
                    <li>• Sistema de agendamento online</li>
                    <li>• Galeria de antes/depois</li>
                    <li>• Blog educativo sobre cuidados pet</li>
                    <li>• Campanhas para serviços emergenciais</li>
                    <li>• Carteirinha de vacinação digital</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-5">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <Users className="w-10 h-10 text-pink-600 mx-auto mb-4" />
                    <h4 className="text-base font-semibold mb-4 tracking-tight">Impacto nos Negócios</h4>
                    <div className="space-y-3">
                      <div><div className="text-2xl font-bold text-pink-600 tracking-tight">+85%</div><div className="text-xs text-gray-400">Novos Clientes</div></div>
                      <div><div className="text-2xl font-bold text-blue-600 tracking-tight">+70%</div><div className="text-xs text-gray-400">Agendamentos Online</div></div>
                      <div><div className="text-2xl font-bold text-green-600 tracking-tight">+50%</div><div className="text-xs text-gray-400">Fidelização</div></div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="text-sm font-semibold mb-3 tracking-tight">Pacote Completo Pet:</h4>
                    <ul className="text-sm text-gray-500 space-y-1.5">
                      <li>✓ Site com agendamento online</li>
                      <li>✓ Google Meu Negócio otimizado</li>
                      <li>✓ Gestão redes sociais pet</li>
                      <li>✓ Campanhas Google Ads locais</li>
                      <li>✓ Blog educativo mensal</li>
                      <li>✓ Catálogo de produtos online</li>
                    </ul>
                  </CardContent>
                </Card>

                <Button onClick={scrollToContact} size="lg" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold">
                  Quero Mais Clientes Pet <Heart className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Google Ads */}
        <section id="ads-local" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <Target className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">Google Ads e Presença Digital para Pequenos Negócios</h2>
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Domine o Google e aumente suas vendas com estratégias desenvolvidas para pequenas empresas.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 mb-12">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 tracking-tight">Presença Digital: Seja Encontrado</h3>
                
                <div className="space-y-4 text-gray-500 text-[15px] leading-[1.7]">
                  <p><strong className="text-gray-700">Dominação Local:</strong> 46% das pesquisas têm intenção local. Com site e Google Meu Negócio otimizado, seu negócio é encontrado por clientes prontos para comprar.</p>
                  <p><strong className="text-gray-700">Google Meu Negócio:</strong> Fotos profissionais, descrições otimizadas, posts regulares, gestão de reviews.</p>
                  <p><strong className="text-gray-700">Conteúdo Que Converte:</strong> Blog posts otimizados para pesquisas que geram vendas.</p>
                  <p><strong className="text-gray-700">Velocidade e Mobile:</strong> Sites lentos perdem 40% dos visitantes. Otimizamos tudo.</p>
                </div>

                <Card className="bg-blue-50 border-0">
                  <CardContent className="p-6">
                    <h4 className="text-sm font-semibold text-blue-800 mb-4 tracking-tight">📈 Resultados Médios:</h4>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div><div className="text-xl font-bold text-blue-600 tracking-tight">300%</div><div className="text-xs text-blue-700">↑ Tráfego Orgânico</div></div>
                      <div><div className="text-xl font-bold text-blue-600 tracking-tight">150%</div><div className="text-xs text-blue-700">↑ Vendas Online</div></div>
                      <div><div className="text-xl font-bold text-blue-600 tracking-tight">85%</div><div className="text-xs text-blue-700">↑ Ligações</div></div>
                      <div><div className="text-xl font-bold text-blue-600 tracking-tight">200%</div><div className="text-xs text-blue-700">↑ Visitas Loja</div></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 tracking-tight">Google Ads: Resultados Imediatos</h3>
                
                <div className="space-y-4 text-gray-500 text-[15px] leading-[1.7]">
                  <p><strong className="text-gray-700">Campanhas Inteligentes:</strong> Segmentação por localização, horários e dispositivos. Anúncios só para quem pode se tornar cliente.</p>
                  <p><strong className="text-gray-700">Palavras-Chave Lucrativas:</strong> Focamos em termos de alta conversão com sua localização.</p>
                  <p><strong className="text-gray-700">Otimização Constante:</strong> Monitoramento e otimização diários. Seu dinheiro só vai para onde gera retorno.</p>
                  <p><strong className="text-gray-700">Remarketing:</strong> Anúncios personalizados para visitantes que não compraram.</p>
                </div>

                <Card className="bg-green-50 border-0">
                  <CardContent className="p-6">
                    <h4 className="text-sm font-semibold text-green-800 mb-3 tracking-tight">✅ Incluso nos Google Ads:</h4>
                    <ul className="text-sm text-green-700 space-y-1.5">
                      <li>• Setup completo das campanhas</li>
                      <li>• Pesquisa avançada de palavras-chave</li>
                      <li>• Criação de anúncios persuasivos</li>
                      <li>• Otimização diária de performance</li>
                      <li>• Relatórios semanais</li>
                      <li>• Remarketing para visitantes</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-7 text-white">
                  <h4 className="text-lg font-semibold mb-3 tracking-tight">🎯 Garantia de Performance</h4>
                  <p className="text-sm mb-5 text-yellow-50 leading-relaxed">
                    3x mais vendas do que investimento nos primeiros 60 dias ou devolvemos o valor da gestão.
                  </p>
                  <Button onClick={scrollToContact} className="bg-white text-orange-600 hover:bg-gray-100 font-semibold text-sm">
                    Quero Dominar o Google <Target className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outros Segmentos */}
        <section id="outros-negocios" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">Marketing Digital para Outros Segmentos</h2>
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Atendemos diversos segmentos com estratégias personalizadas para cada tipo de negócio.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <Home className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Imobiliárias Locais</h3>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    Sites com catálogo de imóveis, integração com portais, campanhas segmentadas.
                  </p>
                  <ul className="text-xs text-gray-400 space-y-1">
                    <li>• Sistema de busca avançada</li>
                    <li>• Tour virtual integrado</li>
                    <li>• CRM para leads</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <Car className="w-10 h-10 text-red-600 mx-auto mb-4" />
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Oficinas e Mecânicas</h3>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    Google Ads para "mecânico perto de mim", agendamento online, campanhas emergenciais.
                  </p>
                  <ul className="text-xs text-gray-400 space-y-1">
                    <li>• Sistema de agendamento</li>
                    <li>• Orçamentos online</li>
                    <li>• Blog sobre manutenção</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <ShoppingBag className="w-10 h-10 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-base font-semibold mb-3 tracking-tight">E-commerce Local</h3>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    Loja virtual integrada, Google Shopping, remarketing e estratégias de vendas.
                  </p>
                  <ul className="text-xs text-gray-400 space-y-1">
                    <li>• Loja virtual completa</li>
                    <li>• Google Shopping otimizado</li>
                    <li>• Sistema de fidelidade</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-14">
              <p className="text-[15px] text-gray-500 mb-6">
                Não encontrou seu segmento? Atendemos qualquer tipo de empresa com soluções personalizadas.
              </p>
              <Button onClick={scrollToContact} size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-5">
                Falar Sobre Meu Negócio <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5 tracking-tight">
              Coloque Seu Site no Ar Hoje Mesmo
            </h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Fortaleça sua identidade online e conquiste mais clientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={openWhatsApp} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-5">
                Quero Meu Site Hoje <Clock className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={openWhatsApp} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-5 font-medium">
                Falar com Nossa Equipe <Phone className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Servicos;
