import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet';
import ContactForm from '../components/ContactForm';
import ChatvoltChatbox from '@/components/ChatvoltChatbox';

const Contato = () => {
  return (
    <>
      <Helmet>
        <title>Contato IAC Marketing | Fale Conosco Agora</title>
        <meta name="description" content="Entre em contato com a IAC Marketing Digital. Atendimento via WhatsApp, telefone e email. Solicite sua proposta personalizada de marketing digital." />
        <meta name="keywords" content="contato iac marketing, falar com iac marketing, whatsapp marketing digital, proposta marketing digital" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contato IAC Marketing | Fale Conosco Agora" />
        <meta property="og:description" content="Entre em contato com a IAC Marketing Digital. Atendimento via WhatsApp, telefone e email. Solicite sua proposta personalizada de marketing digital." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/contato" />
        <link rel="canonical" href="https://iacmarketing.digital/contato" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/",
              "telephone": "+5547997194857",
              "email": "contato@iacmarketing.digital",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "São Paulo",
                "addressRegion": "SP",
                "addressCountry": "BR"
              }
            }
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Entre em Contato - IAC Marketing Digital
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Estamos prontos para transformar sua presença digital! Entre em contato conosco através dos 
                canais abaixo e receba uma proposta personalizada para seu negócio. Nossa equipe especializada 
                está disponível para esclarecer suas dúvidas e desenvolver estratégias de marketing digital 
                que gerem resultados reais. Seja para criar um site profissional em 24 horas, implementar 
                campanhas de SEO ou Google Ads, estamos aqui para ajudar seu negócio a crescer online.
              </p>
            </div>
          </div>
        </section>

        {/* Fale com Nossa Equipe */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Fale com Nossa Equipe</h2>
            
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Canais de Atendimento</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    Escolha o canal que for mais conveniente para você. Nossa equipe está sempre disponível 
                    para oferecer o melhor atendimento e desenvolver soluções personalizadas para seu negócio. 
                    Respondemos rapidamente e estamos comprometidos em esclarecer todas as suas dúvidas sobre 
                    nossos serviços de marketing digital.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center">
                          <MessageCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">WhatsApp (Preferencial)</h4>
                          <p className="text-gray-600 mb-3">
                            Atendimento rápido e direto. Receba sua proposta personalizada em minutos.
                          </p>
                          <a 
                            href="https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold"
                          >
                            +55 (47) 99719-4857
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center">
                          <Phone className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Telefone</h4>
                          <p className="text-gray-600 mb-3">
                            Ligação direta para esclarecimentos e agendamentos.
                          </p>
                          <a 
                            href="tel:+5547997194857" 
                            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                          >
                            +55 (47) 99719-4857
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center">
                          <Mail className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Email Corporativo</h4>
                          <p className="text-gray-600 mb-3">
                            Para propostas detalhadas e documentação técnica.
                          </p>
                          <a 
                            href="mailto:contato@iacmarketing.digital" 
                            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold"
                          >
                            contato@iacmarketing.digital
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center">
                          <Clock className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Horário de Atendimento</h4>
                          <p className="text-gray-600">
                            Segunda a Sexta: 8h às 18h<br />
                            Sábado: 8h às 12h<br />
                            WhatsApp: 24h (resposta em até 2h)
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicite sua Proposta</h3>
                <p className="text-lg text-gray-600 mb-8">
                  Preencha o formulário abaixo e receba uma proposta personalizada para seu projeto. 
                  Nossa equipe analisará suas necessidades e entrará em contato com a melhor solução.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Nossos Endereços */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Nossos Endereços</h2>
            
            <div className="text-center mb-12">
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                A IAC Marketing Digital atua digitalmente em todo o Brasil e possui experiência internacional 
                em 4 países. Nosso atendimento é 100% online, permitindo que oferecemos nossos serviços com 
                a mesma qualidade e agilidade para clientes de qualquer localidade. Essa estrutura digital 
                nos permite manter custos reduzidos e repassar essa economia para nossos clientes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <MapPin className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">São Paulo - SP</h3>
                  <p className="text-gray-600">
                    Atendimento digital para toda<br />
                    a região metropolitana e<br />
                    interior de São Paulo
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <MapPin className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Todo o Brasil</h3>
                  <p className="text-gray-600">
                    Atendimento 100% digital<br />
                    para empresas de todos<br />
                    os estados brasileiros
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <MapPin className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Internacional</h3>
                  <p className="text-gray-600">
                    Experiência comprovada em<br />
                    4 países com adaptação<br />
                    às necessidades locais
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Perguntas Frequentes</h2>
            
            <div className="space-y-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Como posso solicitar uma proposta?</h3>
                  <p className="text-gray-600">
                    Você pode entrar em contato conosco através do WhatsApp, formulário do site, telefone ou email. 
                    Nossa equipe responderá rapidamente com uma proposta personalizada para suas necessidades.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Vocês atendem em todo o Brasil?</h3>
                  <p className="text-gray-600">
                    Sim! Nosso atendimento é 100% digital, o que nos permite atender clientes em todo o território 
                    brasileiro com a mesma qualidade e agilidade.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Qual é o prazo de resposta para propostas?</h3>
                  <p className="text-gray-600">
                    Respondemos propostas via WhatsApp em até 2 horas durante o horário comercial. Por email, 
                    o prazo é de até 24 horas para propostas detalhadas.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Oferecem consultoria gratuita?</h3>
                  <p className="text-gray-600">
                    Sim! Oferecemos uma consultoria inicial gratuita para entender suas necessidades e apresentar 
                    as melhores soluções de marketing digital para seu negócio.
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
              Pronto para Começar seu Projeto?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Entre em contato agora e transforme sua presença digital em 24 horas!
            </p>
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4"
              onClick={() => window.open('https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital', '_blank')}
            >
              Falar no WhatsApp Agora
              <MessageCircle className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </div>
      
      <ChatvoltChatbox />
    </>
  );
};

export default Contato;