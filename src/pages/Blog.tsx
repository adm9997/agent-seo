import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocalizedPath } from '@/hooks/useLocalizedPath';
import { Badge } from "@/components/ui/badge";
import { ArrowRight, User, Search, MessageCircle, Phone, Mail, MapPin, Clock, TrendingUp, Target, Award, Zap, CheckCircle, Star, Globe, Instagram, Facebook, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { blogPosts, categories, searchBlogPosts, getBlogPostsByCategory, getFeaturedPosts } from '@/data/blogPosts';
import BlogPostCard from '@/components/blog/BlogPostCard';
import BlogSearch from '@/components/blog/BlogSearch';
import CategoryFilter from '@/components/blog/CategoryFilter';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import EbookForm from '@/components/EbookForm';
import deliveryImage from '@/assets/delivery-pizza-2025.jpg';
import restauranteImage from '@/assets/restaurante-chef-2025.jpg';
import petshopImage from '@/assets/petshop-animais-2025.jpg';
import empresariosImage from '@/assets/empresarios-marketing-2025.jpg';
import EbookButton from '@/components/EbookButton';

const Blog = () => {
  const navigate = useNavigate();
  const { locale, t } = useLanguage();
  const localePath = useLocalizedPath();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [displayedPosts, setDisplayedPosts] = useState(blogPosts);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const scrollToContact = () => {
    window.location.href = `/${locale}/contato`;
  };

  const handleReadMore = (slug: string) => {
    navigate(localePath(`/blog/${slug}`));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    updateURL({ search: query, category: selectedCategory });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
    updateURL({ category: selectedCategory });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    updateURL({ search: searchQuery, category });
  };

  const updateURL = (params: { search?: string; category?: string }) => {
    const newSearchParams = new URLSearchParams();
    if (params.search) newSearchParams.set('search', params.search);
    if (params.category && params.category !== 'all') newSearchParams.set('category', params.category);
    setSearchParams(newSearchParams);
  };

  useEffect(() => {
    try {
      let filteredPosts = blogPosts;

      if (searchQuery && searchQuery.trim()) {
        filteredPosts = searchBlogPosts(searchQuery.trim());
      }

      if (selectedCategory !== 'all') {
        filteredPosts = getBlogPostsByCategory(selectedCategory);
        if (searchQuery && searchQuery.trim()) {
          const searchResults = searchBlogPosts(searchQuery.trim());
          filteredPosts = searchResults.filter(post => 
            post.category.toLowerCase() === selectedCategory.toLowerCase()
          );
        }
      }

      setDisplayedPosts(filteredPosts);
    } catch (error) {
      console.error('Error filtering posts:', error);
      setDisplayedPosts(blogPosts); // Fallback to all posts
    }
  }, [searchQuery, selectedCategory]);

  const featuredPosts = getFeaturedPosts();
  
  const totalPosts = displayedPosts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = displayedPosts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Helmet>
        <title>Blog IAC Marketing | Dicas de Marketing Digital</title>
        <meta name="description" content="Conteúdos sobre marketing digital, criação de sites, tráfego pago e presença digital para pequenas empresas. Confira nossos artigos e guias completos." />
        <meta name="keywords" content="blog marketing digital 2025, marketing digital pequenas empresas, Google Ads restaurantes, marketing petshops, marketing clínicas, delivery próprio, presença digital 2025" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Blog Marketing Digital 2025 para Pequenas Empresas | IAC" />
        <meta property="og:description" content="Estratégias práticas e atualizadas de marketing digital para pequenas empresas em 2025. Aprenda SEO, Google Ads e redes sociais com especialistas." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/blog" />
        <meta property="og:image" content="https://iacmarketing.digital/assets/empresarios-marketing-2025.jpg" />
        <link rel="canonical" href="https://iacmarketing.digital/blog" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "IAC Marketing Digital Blog 2025",
            "description": "Blog especializado em marketing digital para pequenas empresas, restaurantes, petshops e clínicas em 2025.",
            "url": "https://iacmarketing.digital/blog",
            "publisher": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/",
              "logo": "https://iacmarketing.digital/logo.png"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://iacmarketing.digital/blog"
            }
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 top-0">
          <div className="container-responsive">
            <div className="flex justify-between items-center h-16">
              <Link to={localePath('/')} className="flex items-center space-x-3">
                <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing 2025" className="w-10 h-10" />
                <span className="text-xl font-bold text-blue-900">IAC Marketing</span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-8">
                <Link to={localePath('/')} className="text-gray-700 hover:text-blue-600 transition-colors">{t('nav.home')}</Link>
                <Link to={localePath('/#services')} className="text-gray-700 hover:text-blue-600 transition-colors">{t('nav.services')}</Link>
                <Link to={localePath('/blog')} className="text-blue-600 font-semibold">{t('nav.blog')}</Link>
                <Link to={localePath('/#about')} className="text-gray-700 hover:text-blue-600 transition-colors">{t('nav.about')}</Link>
                <Link to={localePath('/#contact')} className="text-gray-700 hover:text-blue-600 transition-colors">{t('nav.contact')}</Link>
                <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700">
                  {t('footer.requestProposal')}
                </Button>
              </div>

              <div className="md:hidden">
                <Button onClick={scrollToContact} size="sm" className="bg-blue-600 hover:bg-blue-700">
                  {t('nav.mobileCta')}
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 px-4 py-2 text-base font-bold mb-6">
                ⚡ CONTEÚDO ATUALIZADO 2025
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Blog da IAC Marketing
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
                <strong>Estratégias práticas e comprovadas para restaurantes, petshops, delivery, clínicas, 
                consultórios e lojas de bairro</strong> que querem crescer online. Aprenda com especialistas 
                que já ajudaram mais de 200 negócios a aumentarem suas vendas através do marketing digital em 2025.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button onClick={scrollToContact} size="lg" className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white px-4 sm:px-8 py-4 min-h-[44px] w-full sm:w-auto">
                  <span className="text-sm sm:text-base">Quero Colocar Meu Site no Ar em 24h!</span>
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                </Button>
                <EbookButton 
                  size="lg" 
                  variant="outline" 
                  className="px-4 sm:px-8 py-4 min-h-[44px] text-center w-full sm:w-auto"
                />
              </div>
            </div>
            
            <BlogSearch 
              onSearch={handleSearch}
              onClear={handleClearSearch}
              currentQuery={searchQuery}
            />
          </div>
        </section>

        {/* Sobre / Introdução */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Últimos Artigos
              </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Em 2025, <strong>78% das pequenas empresas</strong> ainda lutam para ter uma presença digital eficaz. 
                  Criamos este blog para mudar essa realidade, oferecendo estratégias práticas e atualizadas 
                  que realmente funcionam para negócios locais.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                     <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-900">Estratégias de Comunicação</h3>
                      <p className="text-gray-600">Estratégias que funcionam no cenário atual do marketing digital</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Target className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-900">Marketing Digital para PMEs</h3>
                      <p className="text-gray-600">Técnicas comprovadas que geraram R$ 2.3M em vendas para nossos clientes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Award className="w-6 h-6 text-yellow-600 mt-1" />
                    <div>
                      <h3 className="font-bold text-gray-900">Experiência Comprovada</h3>
                      <p className="text-gray-600">Mais de 200 projetos realizados em 4 países</p>
                    </div>
                  </div>
                </div>
                <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700">
                  Fale com Nossa Equipe
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              
              <div className="relative">
                <img 
                  src={empresariosImage} 
                  alt="Empresários locais trabalhando com marketing digital em 2025 - IAC Marketing"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">200+</div>
                    <div className="text-sm text-gray-600">Empresas Atendidas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Serviços / Produtos */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Nossos Serviços Especializados 2025
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                Soluções completas de marketing digital para pequenas empresas que querem crescer em 2025
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <img 
                      src={deliveryImage} 
                      alt="Delivery de pizza rápido com cardápio online 2025 - Sistema de pedidos próprio"
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                      <TrendingUp className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sites para Delivery</h3>
                  <p className="text-gray-600 mb-4">
                    Sistema próprio de pedidos online. Reduza taxas de aplicativos e aumente lucros em até 25%.
                  </p>
                  <Button onClick={scrollToContact} variant="outline" className="w-full">
                    Quero Meu Sistema
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <img 
                      src={restauranteImage} 
                      alt="Restaurante moderno com chef preparando pratos gourmet 2025 - Marketing para restaurantes"
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                      <Globe className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sites para Restaurantes</h3>
                  <p className="text-gray-600 mb-4">
                    Sites profissionais com cardápio digital, reservas online e integração com redes sociais.
                  </p>
                  <Button onClick={scrollToContact} variant="outline" className="w-full">
                    Quero Meu Site
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <img 
                      src={petshopImage} 
                      alt="Petshop moderno com animais felizes sendo cuidados 2025 - Marketing para petshops"
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="bg-pink-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-pink-600 transition-colors">
                      <Star className="w-6 h-6 text-pink-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Sites para Petshops</h3>
                  <p className="text-gray-600 mb-4">
                    Agendamento online, catálogo de produtos e blog com dicas pet para fidelizar clientes.
                  </p>
                  <Button onClick={scrollToContact} variant="outline" className="w-full">
                    Quero Meu Site Pet
                  </Button>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="relative mb-6">
                    <img 
                      src={empresariosImage} 
                      alt="Empresários locais trabalhando com marketing digital 2025 - Identidade online forte"
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                    <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <Zap className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Identidade Online</h3>
                  <p className="text-gray-600 mb-4">
                    Sites profissionais em 24h, SEO local e Google Ads para pequenas empresas locais.
                  </p>
                  <Button onClick={scrollToContact} variant="outline" className="w-full">
                    Quero Fortalecer Minha Marca
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* CTA Seção Serviços */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Quer Colocar Seu Site no Ar em 24h?</h3>
                <p className="text-xl mb-6 text-blue-100">
                  Solicite uma proposta personalizada para seu negócio!
                </p>
                <Button onClick={scrollToContact} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
                  Solicitar Proposta
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Depoimentos / Cases */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Cases de Sucesso <span className="text-green-600">2025</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Resultados reais de pequenas empresas que investiram em marketing digital conosco
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Pizzaria Bella Vista</h3>
                      <p className="text-sm text-gray-600">Restaurante - São Paulo</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aumento no movimento:</span>
                      <span className="font-bold text-green-600">+80%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Redução taxa delivery:</span>
                      <span className="font-bold text-green-600">-25%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ROI em:</span>
                      <span className="font-bold text-green-600">3 meses</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4 italic">
                    "Em 3 meses, dobramos as vendas online e reduzimos a dependência dos aplicativos de delivery."
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Pet Center Amigo Fiel</h3>
                      <p className="text-sm text-gray-600">Petshop - Florianópolis</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aumento faturamento:</span>
                      <span className="font-bold text-blue-600">+120%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Agendamentos online:</span>
                      <span className="font-bold text-blue-600">+200%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Novos clientes/mês:</span>
                      <span className="font-bold text-blue-600">+45</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4 italic">
                    "O agendamento online revolucionou nosso atendimento. Clientes agendam 24h por dia!"
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Clínica Dr. Silva</h3>
                      <p className="text-sm text-gray-600">Odontologia - Santos</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Novos pacientes:</span>
                      <span className="font-bold text-purple-600">+300%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Agendamentos digitais:</span>
                      <span className="font-bold text-purple-600">45%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ROI investimento:</span>
                      <span className="font-bold text-purple-600">4:1</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4 italic">
                    "Saímos da dependência total de indicações. Hoje 45% dos pacientes vêm pelo digital."
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Quer Ser Nosso Próximo Case de Sucesso?</h3>
                <p className="text-xl mb-6 text-green-100">
                  Baixe nosso ebook exclusivo e descubra como fortalecer sua identidade online!
                </p>
                <Button onClick={scrollToContact} size="lg" className="bg-white text-green-600 hover:bg-gray-100 font-bold px-8 py-4">
                  Baixe o Ebook Grátis!
                  <ExternalLink className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Formulário Ebook */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="max-w-4xl mx-auto">
            <EbookForm />
          </div>
        </section>

        {/* Featured Articles */}
        {!searchQuery && selectedCategory === 'all' && (
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Artigos em Destaque 2025</h2>
                <p className="text-lg text-gray-600">
                  Os conteúdos mais lidos e que geram mais resultados para nossos leitores em 2025.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8 mb-16">
                {featuredPosts.map((post) => (
                  <BlogPostCard
                    key={post.id}
                    post={post}
                    featured={true}
                    onReadMore={handleReadMore}
                  />
                ))}
              </div>

              {/* CTA no meio dos artigos */}
              <div className="text-center my-16">
                <div className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Quer Colocar Seu Site no Ar em 24h?</h3>
                  <p className="text-xl mb-6 text-orange-100">
                    Solicite uma proposta e vamos conversar sobre seu projeto!
                  </p>
                  <Button onClick={scrollToContact} size="lg" className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-8 py-4">
                    Solicitar Proposta
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* All Articles */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <CategoryFilter 
                  selectedCategory={selectedCategory}
                  onCategoryChange={handleCategoryChange}
                />
                
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {searchQuery ? `Resultados para "${searchQuery}"` : 
                     selectedCategory === 'all' ? 'Todos os Artigos 2025' : 
                     `Artigos sobre ${categories.find(cat => cat.slug === selectedCategory)?.name || selectedCategory}`}
                  </h2>
                  <p className="text-lg text-gray-600">
                    {totalPosts === 0 ? 'Nenhum artigo encontrado.' : 
                     `${totalPosts} artigo${totalPosts !== 1 ? 's' : ''} encontrado${totalPosts !== 1 ? 's' : ''}`}
                  </p>
                </div>

                {currentPosts.length > 0 ? (
                  <div className="grid gap-8">
                    {currentPosts.map((post, index) => (
                      <div key={post.id}>
                        <BlogPostCard
                          post={post}
                          onReadMore={handleReadMore}
                        />
                        
                        {/* CTA a cada 3 artigos */}
                        {(index + 1) % 3 === 0 && (
                          <div className="my-8 p-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-white text-center">
                            <h3 className="text-xl font-bold mb-3">Quer Colocar Seu Site no Ar em 24h?</h3>
                            <p className="mb-4 text-blue-100">
                              Solicite uma proposta personalizada!
                            </p>
                            <Button onClick={scrollToContact} className="bg-white text-blue-600 hover:bg-gray-100">
                              Solicitar Proposta
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">Nenhum artigo encontrado para sua busca.</p>
                    <Button onClick={handleClearSearch} variant="outline">
                      Limpar filtros
                    </Button>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center">
                    <div className="flex gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(page)}
                          className={currentPage === page ? "bg-blue-600 text-white" : ""}
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-8 space-y-8">
                  {/* Categories */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Categorias</h3>
                      <div className="space-y-3">
                        {categories.map((category) => (
                          <div key={category.name} className="flex items-center justify-between">
                            <span 
                              className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors"
                              onClick={() => handleCategoryChange(category.slug)}
                            >
                              {category.name}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {category.count}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Newsletter */}
                  <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold mb-3">📧 Newsletter Exclusiva 2025</h3>
                      <p className="text-blue-100 text-sm mb-4">
                        Receba semanalmente dicas atualizadas de marketing digital direto no seu email.
                      </p>
                      <Button onClick={scrollToContact} className="bg-white text-blue-600 hover:bg-gray-100 w-full text-sm">
                        Quero Receber Dicas
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Popular Topics */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Tópicos Populares 2025</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">SEO Local</Badge>
                        <Badge variant="outline" className="text-xs">Google Ads</Badge>
                        <Badge variant="outline" className="text-xs">Instagram Marketing</Badge>
                        <Badge variant="outline" className="text-xs">Sites Rápidos</Badge>
                        <Badge variant="outline" className="text-xs">Delivery</Badge>
                        <Badge variant="outline" className="text-xs">Restaurantes</Badge>
                        <Badge variant="outline" className="text-xs">Petshops</Badge>
                        <Badge variant="outline" className="text-xs">Clínicas</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* CTA Sidebar */}
                  <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-lg font-bold mb-3">Precisa de Ajuda?</h3>
                      <p className="text-green-100 text-sm mb-4">
                        Fale com nossos especialistas e receba uma consultoria gratuita em 2025.
                      </p>
                      <Button onClick={scrollToContact} className="bg-white text-green-600 hover:bg-gray-100 w-full text-sm">
                        Consultoria Gratuita
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final / Formulário */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pronto para Transformar Sua Presença Digital em 2025?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Nossa equipe especializada pode implementar todas essas estratégias no seu negócio. 
              Sites em 24h, SEO local e campanhas que realmente geram resultados para pequenas empresas em 2025.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button onClick={scrollToContact} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
                Quero Meu Site no Ar Hoje!
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={scrollToContact} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4">
                Baixar Ebook Gratuito
                <ExternalLink className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 text-center text-blue-100">
              <div>
                <div className="text-2xl font-bold text-white">24h</div>
                <div className="text-sm">Entrega Garantida</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">200+</div>
                <div className="text-sm">Projetos Realizados</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">2025</div>
                <div className="text-sm">Estratégias Atualizadas</div>
              </div>
            </div>
          </div>
        </section>

        {/* Rodapé */}
        <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Logo e Descrição */}
              <div className="md:col-span-1">
                <div className="flex items-center space-x-3 mb-4">
                  <img src="/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" alt="IAC Marketing 2025" className="w-10 h-10" />
                  <span className="text-xl font-bold">IAC Marketing</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Marketing digital especializado para pequenas empresas em 2025. Sites em 24h, SEO local e resultados reais.
                </p>
                <div className="flex space-x-4">
                  <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                  <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                </div>
              </div>

              {/* Serviços */}
              <div>
                <h3 className="font-bold mb-4">Nossos Serviços</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <div>Sites para Restaurantes</div>
                  <div>Sites para Petshops</div>
                  <div>Sites para Clínicas</div>
                  <div>Sistemas de Delivery</div>
                  <div>SEO Local</div>
                  <div>Google Ads</div>
                </div>
              </div>

              {/* Links Úteis */}
              <div>
                <h3 className="font-bold mb-4">Links Úteis</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <div><a href="/" className="hover:text-white transition-colors">Início</a></div>
                  <div><a href="/blog" className="hover:text-white transition-colors">Blog</a></div>
                  <div><a href="/#services" className="hover:text-white transition-colors">Serviços</a></div>
                  <div><a href="/#about" className="hover:text-white transition-colors">Sobre</a></div>
                  <div><a href="/#contact" className="hover:text-white transition-colors">Contato</a></div>
                </div>
              </div>

              {/* Contato */}
              <div>
                <h3 className="font-bold mb-4">Contato 2025</h3>
                <div className="space-y-3 text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>(11) 95213-7004</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>contato@iacmarketing.digital</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>São Paulo, SP - Brasil</span>
                  </div>
                </div>
                <Button onClick={scrollToContact} className="mt-4 bg-blue-600 hover:bg-blue-700 w-full">
                  Fale Conosco
                </Button>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 IAC Marketing Digital. Todos os direitos reservados.</p>
              <p className="mt-2">Especialistas em marketing digital para pequenas empresas desde 2020.</p>
            </div>
          </div>
        </footer>
        {/* Lead Capture Form */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-4xl mx-auto">
            <LeadCaptureForm />
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;