import React from 'react';
import { Badge } from "@/components/ui/badge";
import { categories } from '@/data/blogPosts';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrar por Categoria</h3>
      <div className="flex flex-wrap gap-2">
        <Badge
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          className={`cursor-pointer transition-colors ${
            selectedCategory === 'all' 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'hover:bg-gray-100'
          }`}
          onClick={() => onCategoryChange('all')}
        >
          Todas as Categorias
        </Badge>
        {categories.map((category) => (
          <Badge
            key={category.slug}
            variant={selectedCategory === category.slug ? 'default' : 'outline'}
            className={`cursor-pointer transition-colors ${
              selectedCategory === category.slug 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'hover:bg-gray-100'
            }`}
            onClick={() => onCategoryChange(category.slug)}
          >
            {category.name} ({category.count})
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;