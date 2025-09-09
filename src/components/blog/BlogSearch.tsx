import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from 'lucide-react';

interface BlogSearchProps {
  onSearch: (query: string) => void;
  onClear: () => void;
  currentQuery: string;
}

const BlogSearch: React.FC<BlogSearchProps> = ({ onSearch, onClear, currentQuery }) => {
  const [searchQuery, setSearchQuery] = useState(currentQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery.trim());
  };

  const handleClear = () => {
    setSearchQuery('');
    onClear();
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Buscar por artigos, categorias ou palavras-chave..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          <Search className="w-4 h-4 mr-2" />
          Buscar
        </Button>
      </form>
      
      {currentQuery && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
          <span>Buscando por:</span>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md font-medium">
            "{currentQuery}"
          </span>
          <button
            onClick={handleClear}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Limpar busca
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogSearch;