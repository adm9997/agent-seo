import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, ArrowRight } from 'lucide-react';
import { blogArticles, blogCategories, blogImageMap } from '@/data/blogArticles';

const ARTICLES_PER_PAGE = 6;

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (activeCategory === 'Todos') return blogArticles;
    return blogArticles.filter(a => a.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.ceil(filtered.length / ARTICLES_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ARTICLES_PER_PAGE, page * ARTICLES_PER_PAGE);

  return (
    <>
      <Helmet>
        <title>Blog — Marketing Digital, SEO e Criação de Sites | IAC</title>
        <meta name="description" content="Artigos sobre marketing digital, SEO, criação de sites e estratégias para crescer online. Conteúdo gratuito e atualizado." />
        <link rel="canonical" href="https://iacmarketing.digital/blog" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Blog — Marketing Digital, SEO e Criação de Sites | IAC" />
        <meta name="twitter:description" content="Artigos práticos sobre marketing digital, SEO e criação de sites. Conteúdo gratuito para empresas crescerem online." />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta property="og:title" content="Blog — IAC Marketing Digital" />
        <meta property="og:description" content="Artigos sobre marketing digital, SEO, criação de sites e estratégias para crescer online." />
        <meta property="og:url" content="https://iacmarketing.digital/blog" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
              Blog
            </h1>
            <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Artigos sobre marketing digital, SEO, criação de sites e estratégias para crescer online.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-100">
          <div className="max-w-5xl mx-auto flex flex-wrap gap-2 justify-center">
            {blogCategories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setPage(1); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map(article => (
                <Link key={article.id} to={`/blog/${article.slug}`}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 h-full group">
                    {blogImageMap[article.slug] ? (
                      <div className="h-48 rounded-t-lg overflow-hidden">
                        <img 
                          src={blogImageMap[article.slug]} 
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                        <span className="text-4xl opacity-50">📝</span>
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">{article.category}</Badge>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {article.readTime}
                        </span>
                      </div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-2 tracking-tight leading-snug group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-sm text-gray-500 leading-relaxed mb-3 line-clamp-2">
                        {article.metaDescription}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{article.date}</span>
                        <span className="text-blue-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                          Ler mais <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
                      page === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight">
              Precisa de um site profissional?
            </h2>
            <p className="text-blue-100 mb-8">Fale conosco e receba um orçamento em 3 minutos.</p>
            <Link to="/contato" className="inline-flex items-center bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl transition-colors">
              Fale Conosco <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="py-8 px-4 bg-gray-50 text-center">
          <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">← Voltar para a página inicial</Link>
        </section>
      </div>
    </>
  );
};

export default Blog;
