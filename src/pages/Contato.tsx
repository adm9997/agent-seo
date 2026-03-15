import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet';
import ContactForm from '../components/ContactForm';
import { useLanguage } from '@/contexts/LanguageContext';

const Contato = () => {
  return (
    <>
      <Helmet>
        <title>Contato IAC Marketing | Fale com a IAC Marketing Digital Agora</title>
        <meta name="description" content="Entre em contato com a IAC Marketing Digital. Atendimento via telefone e email. Solicite sua proposta personalizada para criação de sites e marketing digital." />
        <meta name="keywords" content="contato iac marketing, falar com iac marketing, proposta criação de site, marketing digital" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contato IAC Marketing | Fale com a IAC Marketing Digital Agora" />
        <meta property="og:description" content="Entre em contato com a IAC Marketing Digital. Solicite sua proposta personalizada." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/contato" />
        <link rel="canonical" href="https://iacmarketing.digital/contato" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Fale com a IAC Marketing Digital | Contato" />
        <meta name="twitter:description" content="Entre em contato com a IAC Marketing Digital. Solicite orçamento para criação de site ou marketing digital. Atendimento via WhatsApp!" />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "mainEntity": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/",
              "telephone": "+5511952137004",
              "email": "contato@iacmarketing.digital"
            }
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.1]">
                Fale com a IAC Marketing Digital
              </h1>
              <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Estamos prontos para transformar sua presença digital. Entre em contato e receba uma proposta 
                personalizada para seu negócio.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-14 text-center tracking-tight">Solicite uma Demonstração Gratuita</h2>
            
            <div className="grid lg:grid-cols-2 gap-16 mb-16">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 tracking-tight">Preencha o Formulário</h3>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">
                    Escolha o canal mais conveniente. Nossa equipe está disponível para oferecer soluções 
                    personalizadas para seu negócio.
                  </p>
                </div>

                <div className="space-y-4">
                  <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-green-50 w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1 tracking-tight">Atendimento Rápido</h4>
                          <p className="text-sm text-gray-500 mb-2">Proposta personalizada em minutos.</p>
                          <a href="tel:+5511952137004" className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-sm">
                            +55 (11) 95213-7004 <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-50 w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1 tracking-tight">Telefone</h4>
                          <p className="text-sm text-gray-500 mb-2">Ligação direta para agendamentos.</p>
                          <a href="tel:+5511952137004" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm">
                            +55 (11) 95213-7004 <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-purple-50 w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1 tracking-tight">Email Corporativo</h4>
                          <p className="text-sm text-gray-500 mb-2">Para propostas detalhadas.</p>
                          <a href="mailto:contato@iacmarketing.digital" className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium text-sm">
                            contato@iacmarketing.digital <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-orange-50 w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1 tracking-tight">Horário de Atendimento</h4>
                          <p className="text-sm text-gray-500">
                            Segunda a Sexta: 8h às 18h<br />
                            Sábado: 8h às 12h<br />
                            Online: resposta em até 2h
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 tracking-tight">Envie Sua Mensagem</h3>
                <p className="text-[15px] text-gray-500 mb-8 leading-[1.7]">
                  Preencha o formulário e receba uma proposta personalizada para seu projeto.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Endereços */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 text-center tracking-tight">Nossos Endereços</h2>
            
            <div className="text-center mb-14">
              <p className="text-[15px] text-gray-500 max-w-3xl mx-auto leading-[1.7]">
                A IAC Marketing Digital atua digitalmente em todo o Brasil e possui experiência internacional em 4 países.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <MapPin className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 tracking-tight">Brasil</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Atendimento digital para<br />empresas de todo o Brasil
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <MapPin className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 tracking-tight">Todo o Brasil</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Atendimento 100% digital<br />para todos os estados
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto">
                    <MapPin className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 tracking-tight">Internacional</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Experiência em 4 países<br />com adaptação local
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-14 text-center tracking-tight">Perguntas Frequentes</h2>
            
            <div className="space-y-4">
              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 tracking-tight">Como posso solicitar uma proposta?</h3>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">
                    Através do formulário, telefone ou email. Respondemos rapidamente com uma proposta personalizada.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 tracking-tight">Vocês atendem em todo o Brasil?</h3>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">
                    Sim! Atendimento 100% digital para todo o território brasileiro.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 tracking-tight">Qual é o prazo de resposta?</h3>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">
                    Respondemos em até 2 horas durante o horário comercial. Por email, até 24 horas.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <CardContent className="p-7">
                  <h3 className="text-base font-semibold text-gray-900 mb-2 tracking-tight">Oferecem consultoria gratuita?</h3>
                  <p className="text-[15px] text-gray-500 leading-[1.7]">
                    Sim! Consultoria inicial gratuita para entender suas necessidades e apresentar as melhores soluções.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5 tracking-tight">
              Pronto para Começar seu Projeto?
            </h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Entre em contato agora e transforme sua presença digital em 24 horas!
            </p>
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-5"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Solicitar Proposta
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contato;
