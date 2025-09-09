import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Users, Globe, Target, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';
import ChatvoltChatbox from '@/components/ChatvoltChatbox';

const Sobre = () => {
  return (
    <>
      <Helmet>
        <title>Sobre IAC Marketing | Agência Digital São Paulo</title>
        <meta name="description" content="Conheça a IAC Marketing: agência de marketing digital com expertise em 4 países, +200 sites criados e metodologia exclusiva de entrega em 24h." />
        <meta name="keywords" content="iac marketing, agência marketing digital são paulo, sobre iac marketing, marketing digital" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Sobre IAC Marketing | Agência Digital São Paulo" />
        <meta property="og:description" content="Conheça a IAC Marketing: agência de marketing digital com expertise em 4 países, +200 sites criados e metodologia exclusiva de entrega em 24h." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/sobre" />
        <link rel="canonical" href="https://iacmarketing.digital/sobre" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "IAC Marketing Digital",
            "url": "https://iacmarketing.digital/",
            "description": "Agência de marketing digital especializada em SEO, Google Ads e gestão de redes sociais. Expertise internacional com mais de 200 projetos realizados.",
            "foundingDate": "2020",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "São Paulo",
              "addressRegion": "SP",
              "addressCountry": "BR"
            },
            "sameAs": [
              "https://www.instagram.com/iacmarketing",
              "https://wa.me/5547997194857"
            ]
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sobre a IAC Marketing - Agência Digital SP
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Somos uma agência de marketing digital especializada em transformar a presença online de empresas através 
                de estratégias inovadoras e resultados comprovados. Com expertise desenvolvida em 4 países e mais de 200 
                projetos realizados, a IAC Marketing se consolidou como referência em velocidade de entrega e qualidade técnica. 
                Nossa missão é democratizar o acesso a soluções digitais profissionais, permitindo que qualquer negócio 
                tenha uma presença digital forte e eficaz em tempo recorde.
              </p>
            </div>
          </div>
        </section>

        {/* Nossa História */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Nossa História</h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  A IAC Marketing nasceu da necessidade de oferecer soluções de marketing digital ágeis e eficazes 
                  para empresas de todos os portes. Fundada por profissionais com experiência internacional, nossa 
                  agência desenvolveu uma metodologia única que permite entregar sites profissionais completos em 
                  apenas 24 horas, sem comprometer a qualidade ou funcionalidade.
                </p>
                
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Ao longo dos anos, expandimos nossa atuação para 4 países diferentes, adaptando nossas estratégias 
                  às particularidades de cada mercado. Esta experiência internacional nos proporcionou uma visão 
                  ampla das tendências globais de marketing digital, que aplicamos em todos os nossos projetos 
                  para garantir resultados superiores aos nossos clientes.
                </p>

                <p className="text-lg text-gray-600 leading-relaxed">
                  Hoje, com mais de 200 sites criados e centenas de campanhas de sucesso, continuamos inovando 
                  e aperfeiçoando nossos processos para oferecer sempre o melhor em marketing digital. Nossa 
                  paixão por resultados e compromisso com a excelência nos motivam a superar expectativas 
                  e transformar negócios através do poder da presença digital.
                </p>
              </div>
              
              <div className="space-y-6">
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                        <Globe className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">4</div>
                        <div className="text-sm text-gray-500">Países de Atuação</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
                        <Award className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">200+</div>
                        <div className="text-sm text-gray-500">Projetos Realizados</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-600">24h</div>
                        <div className="text-sm text-gray-500">Entrega Garantida</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Equipe Especializada */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Equipe Especializada</h2>
            
            <div className="text-center mb-12">
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Nossa equipe é formada por especialistas em diferentes áreas do marketing digital, cada um trazendo 
                expertise única e experiência comprovada. Trabalhamos de forma integrada para garantir que todos os 
                aspectos do seu projeto sejam executados com excelência, desde o design e desenvolvimento até as 
                estratégias de SEO e campanhas pagas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Target className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Estrategistas Digitais</h3>
                  <p className="text-gray-600 text-sm">
                    Profissionais certificados em Google Ads, Facebook Ads e Analytics, 
                    responsáveis por criar estratégias que geram resultados mensuráveis.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Especialistas SEO</h3>
                  <p className="text-gray-600 text-sm">
                    Experts em otimização para motores de busca, responsáveis por 
                    posicionar sites nas primeiras posições do Google.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Designers UI/UX</h3>
                  <p className="text-gray-600 text-sm">
                    Designers especializados em criar interfaces modernas e 
                    experiências de usuário que convertem visitantes em clientes.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <CheckCircle className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Desenvolvedores</h3>
                  <p className="text-gray-600 text-sm">
                    Programadores experientes em tecnologias modernas, 
                    garantindo sites rápidos, seguros e funcionais.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Missão e Valores */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Missão e Valores</h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-100 w-20 h-20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Target className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Missão</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Democratizar o acesso a soluções digitais profissionais, permitindo que empresas de todos 
                    os tamanhos tenham uma presença digital forte e eficaz, com entregas ágeis e resultados garantidos.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-20 h-20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Award className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Visão</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ser reconhecida como a agência de marketing digital mais ágil e eficiente do Brasil, 
                    referência em qualidade técnica e atendimento personalizado.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-100 w-20 h-20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Users className="w-10 h-10 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Valores</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Agilidade, qualidade, transparência e foco em resultados. Acreditamos que cada cliente 
                    merece uma solução única e eficaz para seus desafios digitais.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Pronto para Conhecer Nosso Trabalho?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Vamos conversar sobre como podemos transformar sua presença digital
            </p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
              Falar com Nossa Equipe
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </div>
      
      <ChatvoltChatbox />
    </>
  );
};

export default Sobre;