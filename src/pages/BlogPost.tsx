import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, ArrowLeft, ArrowRight, Home, User, Shield } from 'lucide-react';
import { blogArticles, blogImageMap } from '@/data/blogArticles';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find(a => a.slug === slug);

  if (!article) return <Navigate to="/blog" replace />;

  const related = blogArticles
    .filter(a => a.id !== article.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  // Simple markdown-like rendering with link support
  const renderContent = (content: string) => {
    const renderInlineMarkdown = (text: string, keyPrefix: string) => {
      // Handle bold and links
      const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
      return parts.map((part, k) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={`${keyPrefix}-${k}`} className="text-gray-800">{part.replace(/\*\*/g, '')}</strong>;
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, linkText, href] = linkMatch;
          if (href.startsWith('/')) {
            return <Link key={`${keyPrefix}-${k}`} to={href} className="text-blue-600 hover:underline font-medium">{linkText}</Link>;
          }
          return <a key={`${keyPrefix}-${k}`} href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">{linkText}</a>;
        }
        return <span key={`${keyPrefix}-${k}`}>{part}</span>;
      });
    };

    return content.split('\n\n').map((block, i) => {
      // Skip H1 (already rendered as page title)
      if (block.startsWith('# ') && !block.startsWith('## ')) {
        return null;
      }
      if (block.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-bold text-gray-900 mt-10 mb-4">{block.replace('## ', '')}</h2>;
      }
      if (block.startsWith('### ')) {
        return <h3 key={i} className="text-xl font-semibold text-gray-800 mt-8 mb-3">{block.replace('### ', '')}</h3>;
      }
      if (block.startsWith('> ')) {
        return (
          <blockquote key={i} className="border-l-4 border-blue-500 pl-4 py-2 my-6 bg-blue-50 rounded-r-lg">
            <p className="text-gray-700 italic">{renderInlineMarkdown(block.replace(/^> /, ''), `bq-${i}`)}</p>
          </blockquote>
        );
      }
      if (block.startsWith('---')) {
        return <hr key={i} className="my-8 border-gray-200" />;
      }
      // Tables
      if (block.includes('|') && block.includes('---')) {
        const rows = block.split('\n').filter(r => r.trim() && !r.match(/^\|[\s-|]+\|$/));
        if (rows.length > 0) {
          const headers = rows[0].split('|').filter(c => c.trim()).map(c => c.trim());
          const dataRows = rows.slice(1);
          return (
            <div key={i} className="overflow-x-auto my-6">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    {headers.map((h, hi) => (
                      <th key={hi} className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-800">
                        {renderInlineMarkdown(h, `th-${i}-${hi}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataRows.map((row, ri) => {
                    const cells = row.split('|').filter(c => c.trim()).map(c => c.trim());
                    return (
                      <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {cells.map((cell, ci) => (
                          <td key={ci} className="border border-gray-200 px-4 py-2 text-gray-600">
                            {renderInlineMarkdown(cell, `td-${i}-${ri}-${ci}`)}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        }
      }
      if (block.startsWith('- ')) {
        const items = block.split('\n').filter(l => l.startsWith('- '));
        return (
          <ul key={i} className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
            {items.map((item, j) => (
              <li key={j}>{renderInlineMarkdown(item.replace(/^- /, ''), `ul-${i}-${j}`)}</li>
            ))}
          </ul>
        );
      }
      if (block.match(/^\d+\.\s/)) {
        const items = block.split('\n').filter(l => l.match(/^\d+\.\s/));
        return (
          <ol key={i} className="list-decimal pl-6 text-gray-600 space-y-2 mb-6">
            {items.map((item, j) => (
              <li key={j}>{renderInlineMarkdown(item.replace(/^\d+\.\s/, ''), `ol-${i}-${j}`)}</li>
            ))}
          </ol>
        );
      }
      if (block.startsWith('**') && block.endsWith('**')) {
        return <p key={i} className="text-gray-800 font-semibold mb-3">{block.replace(/\*\*/g, '')}</p>;
      }
      // Regular paragraph
      return (
        <p key={i} className="text-gray-600 leading-relaxed mb-6">
          {renderInlineMarkdown(block, `p-${i}`)}
        </p>
      );
    });
  };

  const schemaArticle = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.metaDescription,
    "author": {
      "@type": "Person",
      "name": article.author,
      "url": "https://iacmarketing.digital/sobre"
    },
    "publisher": {
      "@type": "Organization",
      "name": "IAC Marketing Digital",
      "logo": {
        "@type": "ImageObject",
        "url": "https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png"
      }
    },
    "datePublished": "2026-03-15",
    "dateModified": "2026-03-17",
    "mainEntityOfPage": `https://iacmarketing.digital/blog/${article.slug}`
  };

  return (
    <>
      <Helmet>
        <title>{article.title} | IAC Marketing Digital</title>
        <meta name="description" content={article.metaDescription} />
        <link rel="canonical" href={`https://iacmarketing.digital/blog/${article.slug}`} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.metaDescription} />
        <meta property="og:url" content={`https://iacmarketing.digital/blog/${article.slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title + " | IAC Marketing Digital"} />
        <meta name="twitter:description" content={article.metaDescription} />
        <meta name="twitter:image" content="https://iacmarketing.digital/lovable-uploads/5700f3fb-9fc2-4ea2-980e-215e677051d5.png" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">{JSON.stringify(schemaArticle)}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-28 pb-8 sm:pt-32 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-gray-50">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6 flex-wrap">
              <Link to="/" className="hover:text-gray-600 flex items-center gap-1"><Home className="w-3 h-3" /> Home</Link>
              <span>›</span>
              <Link to="/blog" className="hover:text-gray-600">Blog</Link>
              <span>›</span>
              <span className="text-gray-500">{article.category}</span>
              <span>›</span>
              <span className="text-gray-600 truncate max-w-[200px]">{article.title}</span>
            </nav>

            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Badge variant="secondary">{article.category}</Badge>
              <span className="text-sm text-gray-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {article.readTime} de leitura
              </span>
              <span className="text-sm text-gray-400">• {article.date}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-6">
              {article.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{article.author}</p>
                <p className="text-xs text-gray-500 line-clamp-1">{article.authorBio}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2">
          {blogImageMap[article.slug] ? (
            <div className="h-64 sm:h-80 rounded-2xl overflow-hidden mb-10">
              <img 
                src={blogImageMap[article.slug]} 
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="h-64 sm:h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-10">
              <span className="text-6xl opacity-40">📝</span>
            </div>
          )}
        </div>

        {/* Content */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12">
          <article className="max-w-4xl mx-auto">
            {renderContent(article.content)}
          </article>
        </section>

        {/* Trust Section */}
        <section className="px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-6 flex items-start gap-4">
              <Shield className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Sobre a autora</h3>
                <p className="text-sm text-gray-600 mb-2">{article.authorBio}</p>
                <p className="text-xs text-gray-400">Última atualização: {article.lastUpdated}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-blue-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Precisa de um site profissional? Fale conosco</h2>
            <p className="text-gray-500 mb-6">Receba um orçamento personalizado via WhatsApp em 3 minutos.</p>
            <Link to="/contato" className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
              Solicitar Orçamento <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Related Articles */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 tracking-tight">Artigos Relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(r => (
                <Link key={r.id} to={`/blog/${r.slug}`}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-5">
                      <Badge variant="secondary" className="mb-2 text-xs">{r.category}</Badge>
                      <h3 className="text-base font-semibold text-gray-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                        {r.title}
                      </h3>
                      <span className="text-xs text-gray-400">{r.readTime} • {r.date}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 px-4 bg-gray-50 text-center">
          <Link to="/blog" className="text-blue-600 hover:underline text-sm font-medium flex items-center justify-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Voltar para o Blog
          </Link>
        </section>
      </div>
    </>
  );
};

export default BlogPost;
