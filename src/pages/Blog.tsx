import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, User, Search, MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { blogPosts, categories, searchBlogPosts, getBlogPostsByCategory, getFeaturedPosts } from '@/data/blogPosts';
import BlogPostCard from '@/components/blog/BlogPostCard';
import BlogSearch from '@/components/blog/BlogSearch';
import CategoryFilter from '@/components/blog/CategoryFilter';
import WhatsAppButton from '@/components/WhatsAppButton';

const Blog = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [displayedPosts, setDisplayedPosts] = useState(blogPosts);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const scrollToContact = () => {
    window.open('https://wa.me/554797194857', '_blank');
  };

  const handleReadMore = (slug: string) => {
    navigate(`/blog/${slug}`);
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
    let filteredPosts = blogPosts;

    // Apply search filter
    if (searchQuery) {
      filteredPosts = searchBlogPosts(searchQuery);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filteredPosts = getBlogPostsByCategory(selectedCategory);
      if (searchQuery) {
        // Combine search and category filters
        const searchResults = searchBlogPosts(searchQuery);
        filteredPosts = searchResults.filter(post => 
          post.category.toLowerCase() === selectedCategory.toLowerCase()
        );
      }
    }

    setDisplayedPosts(filteredPosts);
  }, [searchQuery, selectedCategory]);

  const featuredPosts = getFeaturedPosts();
  
  // Pagination logic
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
        <title>Blog Marketing Digital | Dicas para Pequenas Empresas | IAC</title>
        <meta name="description" content="Blog com dicas práticas de marketing digital para restaurantes, petshops, clínicas e pequenas empresas. SEO, Google Ads, redes sociais e muito mais." />
        <meta name="keywords" content="blog marketing digital, dicas seo, google ads pequenas empresas, marketing restaurantes, marketing petshops, marketing clínicas" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Blog Marketing Digital para Pequenas Empresas | IAC" />
        <meta property="og:description" content="Dicas práticas e estratégias de marketing digital para pequenas empresas. Aprenda SEO, Google Ads e redes sociais com especialistas." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iacmarketing.digital/blog" />
        <link rel="canonical" href="https://iacmarketing.digital/blog" />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "IAC Marketing Digital Blog",
            "description": "Blog especializado em marketing digital para pequenas empresas, restaurantes, petshops e clínicas.",
            "url": "https://iacmarketing.digital/blog",
            "publisher": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/"
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://iacmarketing.digital/blog"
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
                Dicas de Marketing Digital para seu Negócio Local
              </h1>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Estratégias práticas e comprovadas para <strong>restaurantes, petshops, delivery, clínicas, 
                consultórios e lojas de bairro</strong> que querem crescer online. Aprenda com especialistas 
                que já ajudaram mais de 200 negócios a aumentarem suas vendas através do marketing digital.
              </p>
            </div>
            
            {/* Search Bar */}
            <BlogSearch 
              onSearch={handleSearch}
              onClear={handleClearSearch}
              currentQuery={searchQuery}
            />
          </div>
        </section>

        {/* Featured Articles */}
        {!searchQuery && selectedCategory === 'all' && (
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Artigos em Destaque</h2>
                <p className="text-lg text-gray-600">
                  Os conteúdos mais lidos e que geram mais resultados para nossos leitores.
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
                     selectedCategory === 'all' ? 'Todos os Artigos' : 
                     `Artigos sobre ${categories.find(cat => cat.slug === selectedCategory)?.name || selectedCategory}`}
                  </h2>
                  <p className="text-lg text-gray-600">
                    {totalPosts === 0 ? 'Nenhum artigo encontrado.' : 
                     `${totalPosts} artigo${totalPosts !== 1 ? 's' : ''} encontrado${totalPosts !== 1 ? 's' : ''}`}
                  </p>
                </div>

                {currentPosts.length > 0 ? (
                  <div className="grid gap-8">
                    {currentPosts.map((post) => (
                      <BlogPostCard
                        key={post.id}
                        post={post}
                        onReadMore={handleReadMore}
                      />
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
                            <span className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors">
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
                      <h3 className="text-lg font-bold mb-3">📧 Newsletter Exclusiva</h3>
                      <p className="text-blue-100 text-sm mb-4">
                        Receba semanalmente dicas práticas de marketing digital direto no seu email.
                      </p>
                      <Button onClick={scrollToContact} className="bg-white text-blue-600 hover:bg-gray-100 w-full text-sm">
                        Quero Receber Dicas
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Popular Topics */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Tópicos Populares</h3>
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

                  {/* CTA */}
                  <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <CardContent className="p-6 text-center">
                      <h3 className="text-lg font-bold mb-3">Precisa de Ajuda?</h3>
                      <p className="text-green-100 text-sm mb-4">
                        Fale com nossos especialistas e receba uma consultoria gratuita.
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

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Quer Implementar Essas Estratégias no Seu Negócio?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Nossa equipe especializada pode implementar todas essas estratégias no seu negócio. 
              Sites em 24h, SEO local e campanhas que realmente geram resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={scrollToContact} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
                Quero Uma Consultoria
                <User className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={scrollToContact} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4">
                Ver Nossos Serviços
                <Search className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>

      <WhatsAppButton />
    </>
  );
};

export default Blog;