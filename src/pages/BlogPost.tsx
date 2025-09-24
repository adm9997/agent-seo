import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, User, Share2, Tag, MessageCircle } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { getBlogPostBySlug, getRecentPosts } from '@/data/blogPosts';
import BlogPostCard from '@/components/blog/BlogPostCard';
import LeadCaptureForm from '@/components/LeadCaptureForm';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const post = slug ? getBlogPostBySlug(slug) : null;
  const recentPosts = getRecentPosts(3);

  const scrollToContact = () => {
    window.open('https://wa.me/5547997194857?text=Olá%20gostaria%20de%20colocar%20meu%20site%20no%20ar%20com%20a%20IAC%20Marketing%20Digital', '_blank');
  };

  const handleBackToBlog = () => {
    navigate('/blog');
  };

  const handleReadMore = (postSlug: string) => {
    navigate(`/blog/${postSlug}`);
    window.scrollTo(0, 0);
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-white pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Artigo não encontrado</h1>
          <p className="text-gray-600 mb-8">O artigo que você procura não existe ou foi removido.</p>
          <Button onClick={handleBackToBlog} className="bg-blue-600 hover:bg-blue-700">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Blog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.seoTitle || post.title} – Blog IAC Marketing</title>
        <meta name="description" content={`${post.seoDescription || post.excerpt} Leia o artigo completo no blog da IAC Marketing e aprenda a melhorar seu negócio.`} />
        <meta name="keywords" content={post.tags.join(', ')} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://iacmarketing.digital/blog/${post.slug}`} />
        <meta name="author" content={post.author} />
        <link rel="canonical" href={`https://iacmarketing.digital/blog/${post.slug}`} />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "${post.title}",
            "description": "${post.excerpt}",
            "author": {
              "@type": "Organization",
              "name": "${post.author}"
            },
            "publisher": {
              "@type": "Organization",
              "name": "IAC Marketing Digital",
              "url": "https://iacmarketing.digital/"
            },
            "datePublished": "${post.date}",
            "url": "https://iacmarketing.digital/blog/${post.slug}",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://iacmarketing.digital/blog/${post.slug}"
            }
          }`}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-4xl mx-auto">
            <Button 
              variant="outline" 
              onClick={handleBackToBlog}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Blog
            </Button>
            
            <div className="mb-6">
              <Badge className="bg-blue-600 text-white mb-4">
                {post.category}
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  {post.author}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {post.date}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {post.readTime} de leitura
                </div>
              </div>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <div 
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-5 h-5 text-gray-500" />
              <span className="font-semibold text-gray-700">Tags:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Share */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-gray-500" />
                <span className="font-semibold text-gray-700">Compartilhar:</span>
              </div>
              <Button
                onClick={() => {
                  const url = `https://iacmarketing.digital/blog/${post.slug}`;
                  const text = `Confira este artigo: ${post.title}`;
                  window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
                }}
                variant="outline"
                size="sm"
                className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </article>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Coloque Seu Site no Ar Hoje Mesmo e Fortaleça Sua Identidade Online
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Gostou das estratégias? Nossa equipe especializada pode implementar tudo isso no seu negócio. 
              Sites profissionais em 24h que realmente convertem clientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={scrollToContact} size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4">
                <MessageCircle className="mr-2 w-5 h-5" />
                Quero Meu Site Hoje
              </Button>
              <Button onClick={scrollToContact} size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4">
                Solicitar Orçamento Grátis
              </Button>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Artigos Relacionados
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {recentPosts
                .filter(relatedPost => relatedPost.id !== post.id)
                .slice(0, 3)
                .map((relatedPost) => (
                  <BlogPostCard
                    key={relatedPost.id}
                    post={relatedPost}
                    onReadMore={handleReadMore}
                  />
                ))}
            </div>
            <div className="text-center mt-12">
              <Button onClick={handleBackToBlog} variant="outline" size="lg">
                Ver Todos os Artigos
              </Button>
            </div>
          </div>
        </section>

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

export default BlogPost;