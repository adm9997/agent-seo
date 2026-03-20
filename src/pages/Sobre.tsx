import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Globe, Award, Clock, CheckCircle, Zap, MessageSquare, FileText } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { useFormSubmissionContext } from '@/contexts/FormSubmissionContext';

const Sobre = () => {
  const { handleWhatsAppRedirect } = useFormSubmissionContext();

  return (
    <>
      <Helmet>
        <title>Como Funciona o Protocolo PCS-24 | IAC Marketing Digital</title>
        <meta name="description" content="Entenda como o Protocolo PCS-24 entrega sua página de vendas com integração WhatsApp em até 24 horas — sem reuniões longas e com garantia real." />
        <meta name="keywords" content="protocolo pcs-24, como funciona página de vendas 24 horas, landing page whatsapp rápido, iac marketing como funciona" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Como Funciona o Protocolo PCS-24 | IAC Marketing" />
        <meta property="og:description" content="Onboarding em 15 min + arquitetura validada + entrega em 24h. Veja como o Protocolo PCS-24 funciona na prática." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/sobre" />
        <link rel="canonical" href="https://iacmarketing.digital/sobre" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Como Funciona o Protocolo PCS-24 | IAC Marketing" />
        <meta name="twitter:description" content="Página de vendas com WhatsApp em até 24 horas. Veja como o Protocolo PCS-24 funciona." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
      </Helmet>

      <div className="min-h-screen bg-white">

        {/* Hero */}
        <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full mb-6 tracking-wide">
              PROTOCOLO PCS-24
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900 mb-6 tracking-tight leading-[1.1]">
              Por que sua página de vendas<br />
              <span className="text-blue-600 font-normal">pode estar no ar amanhã</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              A maioria das agências demora semanas porque constrói tudo do zero e depende de você para cada decisão.
              O Protocolo PCS-24 elimina esse desperdício sem abrir mão da conversão.
            </p>
          </div>
        </section>

        {/* O Problema */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6 tracking-tight leading-tight">
                  O problema não é falta de tempo.<br />
                  <span className="text-blue-600 font-normal">É o processo errado.</span>
                </h2>
                <p className="text-[15px] text-gray-500 mb-5 leading-[1.8]">
                  Quem tem um negócio próprio precisa de uma página que converta — não de semanas de reunião,
                  briefing interminável e aprovações em loop. Cada dia sem página é lead indo embora.
                </p>
                <p className="text-[15px] text-gray-500 mb-5 leading-[1.8]">
                  O Protocolo PCS-24 foi criado especificamente para quem já tem negócio e precisa de página de vendas
                  com WhatsApp funcionando rápido, sem abrir mão de qualidade.
                </p>
                <p className="text-[15px] text-gray-500 leading-[1.8]">
                  <strong className="text-gray-700">O segredo:</strong> não construímos do zero. Aplicamos uma arquitetura de conversão
                  validada em mais de 200 páginas reais, adaptada ao seu negócio em um onboarding de 15 minutos.
                </p>
              </div>

              <div className="space-y-4">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 flex items-center space-x-5">
                    <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Globe className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-blue-600 tracking-tight">5 países</div>
                      <div className="text-sm text-gray-400 font-medium">Brasil, Portugal, Espanha, EUA e mais</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 flex items-center space-x-5">
                    <div className="bg-green-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-green-600 tracking-tight">200+ páginas</div>
                      <div className="text-sm text-gray-400 font-medium">entregues com o Protocolo PCS-24</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 flex items-center space-x-5">
                    <div className="bg-yellow-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-semibold text-yellow-600 tracking-tight">24 horas</div>
                      <div className="text-sm text-gray-400 font-medium">ou você não paga — garantia real</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Como Funciona */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4 tracking-tight">
                Como o <span className="text-blue-600 font-normal">Protocolo PCS-24</span> funciona
              </h2>
              <p className="text-[15px] text-gray-500 max-w-xl mx-auto leading-[1.7]">
                Três etapas fixas. Sem reunião de aprovação no meio. Sem você precisar decidir cada detalhe.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6 font-semibold text-lg">1</div>
                  <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <FileText className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3 tracking-tight">Onboarding Estruturado</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Formulário que coleta tudo de uma vez em 15 minutos. Sem idas e vindas, sem reuniões de alinhamento.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6 font-semibold text-lg">2</div>
                  <div className="bg-green-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <Zap className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3 tracking-tight">Arquitetura Validada</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Estrutura de conversão testada em dezenas de nichos reais. Aplicamos e adaptamos — não inventamos do zero.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-6 font-semibold text-lg">3</div>
                  <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <MessageSquare className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3 tracking-tight">Entrega + WhatsApp Ativo</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Página publicada com botão de WhatsApp configurado, mensagem personalizada e redirect testado.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* O que está incluído */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 sm:p-14 text-white">
              <h2 className="text-2xl sm:text-3xl font-semibold mb-2 tracking-tight">O que você recebe</h2>
              <p className="text-blue-200 mb-10 text-[15px]">Tudo incluso. Sem surpresa no final.</p>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  'Página de vendas com copy focado em conversão',
                  'Botão de WhatsApp com mensagem personalizada',
                  'Publicação com domínio e hospedagem ativos',
                  'Redirecionamento direto — sem formulário extra',
                  'Design responsivo (celular, tablet, desktop)',
                  'Entrega em até 24h após o onboarding',
                  'Garantia: não entregou, não paga',
                  'Suporte pós-entrega via WhatsApp',
                ].map((item) => (
                  <div key={item} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                    <span className="text-white/90 text-[15px] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4 tracking-tight">
              Sua página pode estar no ar <span className="text-blue-600 font-normal">amanhã</span>
            </h2>
            <p className="text-[15px] text-gray-500 mb-8 leading-[1.7]">
              15 minutos de onboarding. 24 horas para entrega. WhatsApp ativo desde o primeiro lead.
            </p>
            <Button
              onClick={() => handleWhatsAppRedirect()}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-5 rounded-xl shadow-lg shadow-blue-600/20 w-full sm:w-auto"
            >
              Quero minha página em 24h
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>

      </div>
    </>
  );
};

export default Sobre;
