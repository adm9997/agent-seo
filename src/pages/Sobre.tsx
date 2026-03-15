import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Users, Globe, Target, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';

const Sobre = () => {
  return (
    <>
      <Helmet>
        <title>Sobre a IAC Marketing | Quem Somos e Nossa Missão</title>
        <meta name="description" content="Saiba mais sobre a IAC Marketing: especialistas em criação de sites profissionais, tráfego pago e marketing digital para empresas." />
        <meta name="keywords" content="iac marketing, agência marketing digital, sobre iac marketing, criação de sites" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Sobre IAC Marketing | Agência de Criação de Sites" />
        <meta property="og:description" content="Conheça a IAC Marketing: agência digital com expertise internacional, +200 sites criados e metodologia exclusiva de entrega em 24h." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/sobre" />
        <link rel="canonical" href="https://iacmarketing.digital/sobre" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sobre a IAC Marketing | Agência de Marketing Digital" />
        <meta name="twitter:description" content="Conheça a IAC Marketing: +200 sites criados em 5 países, especialistas em criação de sites e marketing digital." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "IAC Marketing Digital",
            "url": "https://iacmarketing.digital/",
            "description": "Agência de marketing digital especializada em criação de sites profissionais, Google Ads e gestão de presença digital.",
            "foundingDate": "2020",
            "sameAs": ["https://www.instagram.com/iacmarketing"]
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.1]">
                Sobre a IAC Marketing
              </h1>
              <p className="text-base sm:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
                Somos uma agência de marketing digital especializada em criação de sites profissionais e presença digital 
                para empresas de todos os portes. Com expertise desenvolvida em 4 países e mais de 200 
                projetos realizados, a IAC Marketing se consolidou como referência em velocidade de entrega e qualidade técnica.
              </p>
            </div>
          </div>
        </section>

        {/* Nossa História */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10 text-center tracking-tight">Nossa Missão</h2>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <div>
                <p className="text-[15px] text-gray-500 mb-6 leading-[1.7]">
                  A IAC Marketing nasceu da necessidade de oferecer soluções de marketing digital ágeis e eficazes 
                  para empresas de todos os portes. Fundada por profissionais com experiência internacional, nossa 
                  agência desenvolveu uma metodologia única que permite entregar sites profissionais completos em 
                  apenas 24 horas, sem comprometer a qualidade ou funcionalidade.
                </p>
                
                <p className="text-[15px] text-gray-500 mb-6 leading-[1.7]">
                  Ao longo dos anos, expandimos nossa atuação para 4 países diferentes, adaptando nossas estratégias 
                  às particularidades de cada mercado. Esta experiência internacional nos proporcionou uma visão 
                  ampla das tendências globais de marketing digital.
                </p>

                <p className="text-[15px] text-gray-500 leading-[1.7]">
                  Hoje, com mais de 200 sites criados e centenas de campanhas de sucesso, continuamos inovando 
                  e aperfeiçoando nossos processos para oferecer sempre o melhor em marketing digital.
                </p>
              </div>
              
              <div className="space-y-5">
                <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Globe className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600 tracking-tight">4</div>
                        <div className="text-sm text-gray-400 font-medium">Países de Atuação</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Award className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600 tracking-tight">200+</div>
                        <div className="text-sm text-gray-400 font-medium">Projetos Realizados</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-yellow-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-600 tracking-tight">24h</div>
                        <div className="text-sm text-gray-400 font-medium">Entrega Garantida</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Equipe */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 text-center tracking-tight">Nosso Time</h2>
            
            <div className="text-center mb-14">
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                Nossa equipe é formada por especialistas em diferentes áreas do marketing digital, cada um trazendo 
                expertise única e experiência comprovada.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <Target className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Estrategistas Digitais</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Profissionais certificados em Google Ads, Meta Ads e Analytics.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <div className="bg-green-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <TrendingUp className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Especialistas em Tráfego</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Experts em campanhas de Google Ads e Meta Ads.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <div className="bg-purple-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <Users className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Designers UI/UX</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Interfaces modernas que convertem visitantes em clientes.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7 text-center">
                  <div className="bg-orange-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <CheckCircle className="w-7 h-7 text-orange-600" />
                  </div>
                  <h3 className="text-base font-semibold mb-3 tracking-tight">Desenvolvedores</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Sites rápidos, seguros e funcionais com tecnologias modernas.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Missão e Valores */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-14 text-center tracking-tight">Por que Confiar em Nós</h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <Target className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 tracking-tight">Missão</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">
                    Democratizar o acesso a soluções digitais profissionais, permitindo que empresas de todos 
                    os tamanhos tenham uma presença digital forte e eficaz.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <Award className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 tracking-tight">Visão</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">
                    Ser reconhecida como a agência de marketing digital mais ágil e eficiente do Brasil, 
                    referência em qualidade técnica.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 tracking-tight">Valores</h3>
                  <p className="text-gray-500 text-[15px] leading-[1.7]">
                    Agilidade, qualidade, transparência e foco em resultados. Cada cliente 
                    merece uma solução única e eficaz.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5 tracking-tight">
              Pronto para Conhecer Nosso Trabalho?
            </h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Vamos conversar sobre como podemos transformar sua presença digital
            </p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-5">
              Falar com Nossa Equipe
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Sobre;
