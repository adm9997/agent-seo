import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, Eye } from 'lucide-react';
import { BlogPost } from '@/data/blogPosts';

interface BlogPostCardProps {
  post: BlogPost;
  featured?: boolean;
  onReadMore: (slug: string) => void;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, featured = false, onReadMore }) => {
  const handleReadMore = () => {
    onReadMore(post.slug);
  };

  if (featured) {
    return (
      <Card className="hover:shadow-xl transition-shadow group cursor-pointer" onClick={handleReadMore}>
        <CardContent className="p-0">
          <div className="relative">
            <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-blue-600 mb-2">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-white font-bold text-lg">
                      {post.category.charAt(0)}
                    </span>
                  </div>
                </div>
                <Badge className="bg-blue-600 text-white">{post.category}</Badge>
              </div>
            </div>
            {post.featured && (
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  ⭐ Destaque
                </Badge>
              </div>
            )}
          </div>
          
          <div className="p-6">
            <div className="flex items-center text-sm text-gray-500 mb-3">
              <Calendar className="w-4 h-4 mr-2" />
              {post.date}
              <Clock className="w-4 h-4 ml-4 mr-2" />
              {post.readTime}
              <Eye className="w-4 h-4 ml-4 mr-2" />
              {post.views}
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
              {post.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-3">
              {post.excerpt}
            </p>
            
            <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
              Ler Artigo Completo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleReadMore}>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
          <Badge variant="outline" className="w-fit">
            {post.category}
          </Badge>
          <div className="flex items-center text-sm text-gray-500 mt-2 sm:mt-0">
            <Calendar className="w-4 h-4 mr-2" />
            {post.date}
            <Clock className="w-4 h-4 ml-4 mr-2" />
            {post.readTime}
            <Eye className="w-4 h-4 ml-4 mr-2" />
            {post.views}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
          {post.title}
        </h3>
        
        <p className="text-gray-600 mb-4">
          {post.excerpt}
        </p>
        
        <Button variant="outline" size="sm">
          Continuar Lendo
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default BlogPostCard;