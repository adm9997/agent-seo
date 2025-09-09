import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, TrendingUp, MapPin, PenTool, Globe, Target, Users, BarChart3, Zap, CheckCircle, Star, Clock, Phone, Utensils, Heart, ShoppingBag, Car, Home } from 'lucide-react';
import { Helmet } from 'react-helmet';
import ChatvoltChatbox from '@/components/ChatvoltChatbox';

const Servicos = () => {
  const scrollToContact = () => {
    window.open('https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital', '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Marketing Digital para Restaurantes, Petshops e Pequenas Empresas | IAC</title>
        <meta name="description" content="Especialistas em marketing digital para pequenas empresas: sites em 24h, SEO local, Google Ads para restaurantes, petshops, delivery, clínicas e lojas." />
        <meta name="keywords" content="marketing digital restaurantes, SEO petshops, Google Ads delivery, sites clínicas, marketing digital pequenas empresas, SEO local são paulo" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Marketing Digital para Restaurantes, Petshops e Pequenas Empresas | IAC" />
        <meta property="og:description" content="Especialistas em marketing digital para pequenas empresas: sites em 24h, SEO local, Google Ads para restaurantes, petshops, delivery, clínicas e lojas." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/servicos" />
        <link rel="canonical" href="https://iacmarketing.digital/servicos" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Marketing Digital para Pequenas Empresas",
            "provider": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "São Paulo",
                "addressRegion": "SP",
                "addressCountry": "BR"
              }
            },
            "description": "Serviços especializados de marketing digital para restaurantes, petshops, delivery, clínicas e pequenas empresas locais.",
            "serviceType": ["SEO Local", "Google Ads", "Gestão de Redes Sociais", "Criação de Sites", "Marketing Digital"],
            "areaServed": "São Paulo, SP"
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header Section */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Marketing Digital para Pequenas Empresas Locais
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Especialistas em marketing digital para <strong>restaurantes, petshops, delivery, clínicas, consultórios e lojas de bairro</strong>. 
                Coloque seu site no ar hoje mesmo e aumente suas vendas com nossas estratégias comprovadas de SEO local, Google Ads segmentado 
                e gestão profissional de redes sociais. Com mais de 200 projetos realizados, desenvolvemos soluções personalizadas que geram 
                resultados reais para pequenas e médias empresas em São Paulo e região.
              </p>
            </div>
          </div>
        </section>

        {/* Sites em 24h Section */}
        <section id="sites-24h" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sites Profissionais em 24h para Empresas Locais</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Coloque seu negócio online hoje mesmo! Nossos sites profissionais são desenvolvidos especificamente para pequenas empresas 
                que precisam de resultados rápidos e eficazes.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Por Que Seu Negócio Precisa de um Site Profissional?</h3>
                <div className="space-y-4 text-gray-600">
                  <p className="text-base leading-relaxed">
                    <strong>Credibilidade Instantânea:</strong> Um site profissional transmite confiança aos seus clientes. Quando alguém 
                    pesquisa seu negócio no Google, ter um site bem estruturado faz toda a diferença na decisão de compra. Estudos mostram 
                    que 75% dos consumidores julgam a credibilidade de uma empresa baseado no design do seu site.
                  </p>
                  <p className="text-base leading-relaxed">
                    <strong>Visibilidade Online 24/7:</strong> Seu site trabalha para você mesmo quando você está dormindo. Clientes podem 
                    encontrar informações sobre seus serviços, fazer pedidos online, agendar consultas e entrar em contato a qualquer hora 
                    do dia. Isso significa mais vendas e menos trabalho manual para você.
                  </p>
                  <p className="text-base leading-relaxed">
                    <strong>Competir com Grandes Empresas:</strong> Ter um site profissional coloca seu pequeno negócio no mesmo nível 
                    das grandes empresas. Seus clientes não vão perceber que você é uma empresa menor quando tiver uma presença digital 
                    forte e bem estruturada.
                  </p>
                  <p className="text-base leading-relaxed">
                    <strong>Facilitar Encontrabilidade:</strong> Com um site otimizado para SEO local, seus clientes da região vão te 
                    encontrar mais facilmente no Google quando pesquisarem por serviços como os seus. Isso significa mais clientes 
                    qualificados entrando em contato.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <h4 className="text-lg font-bold">Entrega Garantida em 24h</h4>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Methodology única que permite criar sites completos e funcionais em apenas 1 dia útil.
                    </p>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li>✓ Design responsivo para mobile e desktop</li>
                      <li>✓ Integração com WhatsApp Business</li>
                      <li>✓ Formulários de contato otimizados</li>
                      <li>✓ Galeria de fotos profissional</li>
                      <li>✓ Páginas de serviços detalhadas</li>
                      <li>✓ Mapa de localização integrado</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
                  <h4 className="text-xl font-bold mb-3">💰 Investimento que se Paga</h4>
                  <p className="mb-4">
                    Nossos clientes relatam aumento médio de 40% nas vendas após colocarem o site no ar.
                  </p>
                  <Button onClick={scrollToContact} className="bg-white text-green-600 hover:bg-gray-100 font-bold">
                    Quero Meu Site Hoje
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marketing Digital para Restaurantes Section */}
        <section id="restaurantes" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <Utensils className="w-16 h-16 text-orange-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Marketing Digital para Restaurantes e Delivery</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Aumente o movimento do seu restaurante, pizzaria, lanchonete ou delivery com estratégias de marketing digital 
                focadas no setor alimentício.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Como o Marketing Digital Transforma Restaurantes</h3>
                
                <div className="space-y-4 text-gray-600">
                  <p className="text-base leading-relaxed">
                    <strong>Delivery Próprio vs Aplicativos:</strong> Crie seu próprio sistema de delivery e reduza as altas comissões 
                    dos aplicativos. Com um site profissional e estratégias de marketing digital, você pode atrair clientes diretamente 
                    para seus canais, aumentando significativamente sua margem de lucro. Nossos clientes do setor alimentício reportam 
                    economia de até 15-30% em comissões mensais.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>SEO Local para Restaurantes:</strong> Quando alguém pesquisa "pizza perto de mim" ou "melhor hambúrguer da região", 
                    seu restaurante precisa aparecer nos primeiros resultados. Otimizamos seu site e Google Meu Negócio para garantir que 
                    clientes locais te encontrem facilmente. Isso inclui otimização para buscas como "restaurante aberto agora", "delivery 
                    rápido" e outras variações que seus clientes realmente pesquisam.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Redes Sociais Que Vendem:</strong> Instagram e Facebook são vitais para restaurantes. Criamos conteúdo visual 
                    atrativo dos seus pratos, stories que geram engajamento e campanhas pagas que direcionam clientes famintos diretamente 
                    para seu estabelecimento. Nossos clientes veem aumento médio de 60% no engajamento e 35% nas vendas via redes sociais.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Google Ads para Restaurantes:</strong> Anúncios estratégicos que aparecem quando pessoas pesquisam por comida 
                    na sua região. Segmentamos por localização, horário de funcionamento e até mesmo por condições climáticas (pizzas em 
                    dias chuvosos, sorvetes em dias quentes). ROI médio de 400% em nossas campanhas para restaurantes.
                  </p>
                </div>

                <div className="bg-orange-50 p-6 rounded-xl">
                  <h4 className="text-lg font-bold text-orange-800 mb-3">🎯 Estratégias Específicas para Restaurantes:</h4>
                  <ul className="text-orange-700 space-y-2">
                    <li>• Otimização para "comida perto de mim" e variações</li>
                    <li>• Integração com apps de delivery próprios</li>
                    <li>• Campanhas sazonais (promoções especiais)</li>
                    <li>• Marketing de conteúdo gastronômico</li>
                    <li>• Reviews e reputação online</li>
                    <li>• Cardápio digital otimizado para conversão</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <BarChart3 className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-3">Resultados Comprovados</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="text-2xl font-bold text-green-600">+65%</div>
                        <div className="text-sm text-gray-500">Aumento em Pedidos</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">-25%</div>
                        <div className="text-sm text-gray-500">Redução em Comissões</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">+80%</div>
                        <div className="text-sm text-gray-500">Visibilidade Online</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold mb-4">Serviços Inclusos:</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>✓ Site com cardápio interativo</li>
                      <li>✓ Sistema de pedidos online</li>
                      <li>✓ Integração WhatsApp Business</li>
                      <li>✓ Google Meu Negócio otimizado</li>
                      <li>✓ Gestão Instagram e Facebook</li>
                      <li>✓ Campanhas Google Ads locais</li>
                      <li>✓ Blog gastronômico (SEO)</li>
                      <li>✓ Programa de fidelidade digital</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="text-center">
                  <Button onClick={scrollToContact} size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4">
                    Quero Mais Clientes no Meu Restaurante
                    <Utensils className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Petshops e Clínicas Section */}
        <section id="petshops" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <Heart className="w-16 h-16 text-pink-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Identidade Online para Petshops e Clínicas Veterinárias</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Conecte-se com tutores responsáveis e aumente a clientela do seu petshop, clínica veterinária ou consultório 
                com marketing digital especializado no mercado pet.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Por Que Petshops Precisam de Marketing Digital Especializado?</h3>
                
                <div className="space-y-4 text-gray-600">
                  <p className="text-base leading-relaxed">
                    <strong>Mercado Pet em Crescimento:</strong> O mercado pet brasileiro movimenta mais de R$ 50 bilhões anuais e continua 
                    crescendo. Tutores gastam cada vez mais com seus pets e buscam serviços de qualidade online antes de decidir. Ter uma 
                    presença digital forte é essencial para capturar essa demanda crescente e se destacar da concorrência local.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Confiança é Fundamental:</strong> Tutores precisam confiar em quem cuida dos seus pets. Um site profissional com 
                    depoimentos, certificações, fotos da equipe e das instalações gera essa confiança essencial. Mostramos a expertise da 
                    sua equipe, os cuidados especiais que vocês oferecem e criamos conexão emocional com os tutores.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Agendamentos Online:</strong> Facilite a vida dos seus clientes com agendamento online 24/7. Sistema integrado 
                    que permite marcar consultas, banho e tosa, vacinação e outros serviços diretamente pelo site ou WhatsApp. Isso reduz 
                    ligações desnecessárias e aumenta a satisfação do cliente.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Educação e Relacionamento:</strong> Tutores buscam informações sobre cuidados pet constantemente. Criamos conteúdo 
                    educativo que posiciona sua clínica como autoridade no assunto: dicas de alimentação, cuidados preventivos, sintomas 
                    de doenças comuns. Isso gera tráfego qualificado e fortalece o relacionamento com clientes.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>SEO Local Veterinário:</strong> Otimizamos para pesquisas como "veterinário perto de mim", "emergência veterinária", 
                    "petshop 24h" e outras variações importantes. Clientes em situações de emergência ou necessidade imediata encontram 
                    você rapidamente, gerando conversões de alta qualidade.
                  </p>
                </div>

                <div className="bg-pink-50 p-6 rounded-xl">
                  <h4 className="text-lg font-bold text-pink-800 mb-3">🐾 Soluções Específicas para o Mercado Pet:</h4>
                  <ul className="text-pink-700 space-y-2">
                    <li>• Sistema de agendamento online integrado</li>
                    <li>• Galeria de antes/depois (banho e tosa)</li>
                    <li>• Blog educativo sobre cuidados pet</li>
                    <li>• Campanhas para serviços emergenciais</li>
                    <li>• Programa de vacinação e check-ups</li>
                    <li>• Integração com delivery de ração</li>
                    <li>• Carteirinha de vacinação digital</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Users className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-3">Impacto nos Negócios</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="text-2xl font-bold text-pink-600">+85%</div>
                        <div className="text-sm text-gray-500">Novos Clientes</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">+70%</div>
                        <div className="text-sm text-gray-500">Agendamentos Online</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">+50%</div>
                        <div className="text-sm text-gray-500">Fidelização</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold mb-4">Pacote Completo Pet:</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>✓ Site com agendamento online</li>
                      <li>✓ Google Meu Negócio otimizado</li>
                      <li>✓ Gestão redes sociais pet</li>
                      <li>✓ Campanhas Google Ads locais</li>
                      <li>✓ Sistema de lembretes (vacinas)</li>
                      <li>✓ Blog educativo mensal</li>
                      <li>✓ Integração WhatsApp Business</li>
                      <li>✓ Catálogo de produtos online</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="text-center">
                  <Button onClick={scrollToContact} size="lg" className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4">
                    Quero Mais Clientes Pet
                    <Heart className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO e Google Ads para Pequenos Negócios */}
        <section id="seo-ads-local" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <Target className="w-16 h-16 text-blue-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">SEO e Google Ads para Lojas e Pequenos Negócios</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Domine o Google local e aumente suas vendas com estratégias de SEO e Google Ads desenvolvidas especificamente 
                para pequenas empresas que querem competir de igual para igual com grandes concorrentes.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">SEO Local: Seja Encontrado Quando Importa</h3>
                
                <div className="space-y-4 text-gray-600">
                  <p className="text-base leading-relaxed">
                    <strong>Dominação Local no Google:</strong> 46% de todas as pesquisas no Google têm intenção local. Quando alguém 
                    pesquisa "loja de roupas perto de mim" ou "conserto de celular urgent e", você precisa aparecer nos primeiros resultados. 
                    Nosso SEO local garante que seu negócio seja encontrado por clientes na sua região exata, no momento em que eles 
                    estão prontos para comprar.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Google Meu Negócio Otimizado:</strong> Transformamos seu perfil no Google em uma máquina de vendas. Fotos 
                    profissionais, descrições otimizadas, posts regulares, gestão de reviews e informações sempre atualizadas. Clientes 
                    veem horário de funcionamento, localização, fotos dos produtos e podem entrar em contato diretamente pelo Google.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Conteúdo Que Converte:</strong> Criamos conteúdo focado nas dúvidas e necessidades dos seus clientes locais. 
                    Blog posts sobre "como escolher", "onde comprar", "melhor preço" e outras pesquisas que geram vendas. Cada artigo 
                    é otimizado para palavras-chave que seus concorrentes não sabem usar.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Velocidade e Mobile:</strong> Google prioriza sites rápidos e mobile-friendly. Otimizamos completamente a 
                    velocidade do seu site e garantimos perfeito funcionamento no celular. Sites lentos perdem 40% dos visitantes, 
                    não deixe isso acontecer com você.
                  </p>
                </div>

                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-blue-800 mb-3">📈 Resultados SEO Médios dos Nossos Clientes:</h4>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">300%</div>
                        <div className="text-sm text-blue-700">↑ Tráfego Orgânico</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">150%</div>
                        <div className="text-sm text-blue-700">↑ Vendas Online</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">85%</div>
                        <div className="text-sm text-blue-700">↑ Ligações</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">200%</div>
                        <div className="text-sm text-blue-700">↑ Visitas Loja</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Google Ads: Resultados Imediatos</h3>
                
                <div className="space-y-4 text-gray-600">
                  <p className="text-base leading-relaxed">
                    <strong>Campanhas Inteligentes:</strong> Criamos campanhas que só gastam dinheiro quando geram resultado. Segmentação 
                    por localização (raio específico da sua loja), horários de funcionamento, dispositivos e até condições climáticas. 
                    Seus anúncios aparecem apenas para pessoas que realmente podem se tornar seus clientes.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Palavras-Chave Lucrativas:</strong> Identificamos exatamente o que seus clientes pesquisam antes de comprar. 
                    Focamos em termos de alta conversão como "comprar agora", "loja aberta", "promoção" combinados com sua localização. 
                    Evitamos palavras genéricas que só geram cliques caros sem vendas.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Otimização Constante:</strong> Monitoramos e otimizamos suas campanhas diariamente. Pausamos anúncios que 
                    não convertem, aumentamos investimento nos que dão resultado e testamos constantemente novas variações. Seu 
                    dinheiro só vai para onde gera retorno real.
                  </p>
                  
                  <p className="text-base leading-relaxed">
                    <strong>Remarketing Inteligente:</strong> Pessoas que visitaram seu site mas não compraram recebem anúncios 
                    personalizados para voltar. Ofertas especiais, lembrete de produtos visualizados e promoções exclusivas 
                    que convertem visitantes em compradores.
                  </p>
                </div>

                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold text-green-800 mb-4">✅ O Que Está Incluso nos Google Ads:</h4>
                    <ul className="text-sm text-green-700 space-y-2">
                      <li>• Setup completo das campanhas</li>
                      <li>• Pesquisa avançada de palavras-chave</li>
                      <li>• Criação de anúncios persuasivos</li>
                      <li>• Otimização diária de performance</li>
                      <li>• Relatórios semanais detalhados</li>
                      <li>• Remarketing para visitantes</li>
                      <li>• Extensões de localização</li>
                      <li>• Acompanhamento de conversões</li>
                    </ul>
                  </CardContent>
                </Card>

                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
                  <h4 className="text-xl font-bold mb-3">🎯 Garantia de Performance</h4>
                  <p className="mb-4">
                    Se não gerarmos pelo menos 3x mais em vendas do que você investe em anúncios nos primeiros 60 dias, 
                    devolvemos todo o valor da gestão.
                  </p>
                  <Button onClick={scrollToContact} className="bg-white text-orange-600 hover:bg-gray-100 font-bold">
                    Quero Dominar o Google
                    <Target className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outros Tipos de Negócio */}
        <section id="outros-negocios" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Marketing Digital para Outros Segmentos</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Atendemos diversos segmentos de pequenas e médias empresas com estratégias personalizadas para cada tipo de negócio.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <Home className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-4">Imobiliárias Locais</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Sites com catálogo de imóveis, integração com portais, SEO local para "imóveis + cidade", 
                    campanhas segmentadas por tipo de imóvel e localização.
                  </p>
                  <ul className="text-xs text-gray-500 space-y-1 mb-4">
                    <li>• Sistema de busca avançada</li>
                    <li>• Tour virtual integrado</li>
                    <li>• CRM para leads imobiliários</li>
                    <li>• Landing pages por empreendimento</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <Car className="w-12 h-12 text-red-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-4">Oficinas e Mecânicas</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Marketing digital para oficinas, mecânicas e serviços automotivos. SEO para "mecânico perto de mim", 
                    agendamento online, campanhas emergenciais.
                  </p>
                  <ul className="text-xs text-gray-500 space-y-1 mb-4">
                    <li>• Sistema de agendamento</li>
                    <li>• Orçamentos online</li>
                    <li>• Campanhas para emergências</li>
                    <li>• Blog sobre manutenção</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <ShoppingBag className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-4">E-commerce Local</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Loja virtual integrada com estoque local, SEO para produtos + cidade, Google Shopping, 
                    remarketing, estratégias de cross-sell e up-sell.
                  </p>
                  <ul className="text-xs text-gray-500 space-y-1 mb-4">
                    <li>• Loja virtual completa</li>
                    <li>• Integração com marketplace</li>
                    <li>• Google Shopping otimizado</li>
                    <li>• Sistema de fidelidade</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <p className="text-lg text-gray-600 mb-6">
                Não encontrou seu segmento? Atendemos qualquer tipo de pequena ou média empresa com soluções personalizadas.
              </p>
              <Button onClick={scrollToContact} size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
                Falar Sobre Meu Negócio
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Coloque Seu Site no Ar Hoje Mesmo
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Fortaleça sua identidade online e conquiste mais clientes. Solicite agora seu site personalizado em 24h!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={scrollToContact} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
                Quero Meu Site Hoje
                <Clock className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={scrollToContact} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4">
                Falar no WhatsApp
                <Phone className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
      
      <ChatvoltChatbox />
    </>
  );
};

export default Servicos;