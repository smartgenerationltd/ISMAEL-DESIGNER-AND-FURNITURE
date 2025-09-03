
import React, { useState, useCallback } from 'react';
import { getFurnitureRecommendations } from '../services/geminiService';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';

const AIDesignerPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { products } = useProducts();

  const examplePrompts = [
    "A cozy, minimalist living room with natural light and a touch of Scandinavian design.",
    "A dark, moody home office with industrial elements and comfortable seating.",
    "A bright and airy bedroom with bohemian decor and natural textures.",
    "A formal dining room for entertaining, featuring elegant and modern pieces.",
  ];

  const handleGetRecommendations = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please describe the room you want to design.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getFurnitureRecommendations(prompt, products);
      setRecommendations(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, products]);

  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-gray-900">AI Interior Designer</h1>
        <p className="mt-4 text-lg text-gray-600">
          Describe your dream room, and our AI assistant will curate a selection of furniture just for you. Let's bring your vision to life!
        </p>
      </div>

      <div className="mt-12 max-w-2xl mx-auto">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'A modern living room with a pop of color...'"
            className="w-full p-4 pr-32 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-gray-800 focus:border-gray-800 transition-shadow resize-none"
            rows={3}
            disabled={isLoading}
          />
          <button
            onClick={handleGetRecommendations}
            disabled={isLoading}
            className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-gray-800 text-white font-semibold py-2 px-6 rounded-md hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Designing...' : 'Design'}
          </button>
        </div>
         <div className="mt-4 text-sm text-gray-500">
            <span className="font-semibold">Need inspiration?</span> Try one of these:
            <div className="flex flex-wrap gap-2 mt-2">
                {examplePrompts.map((ex, i) => (
                    <button key={i} onClick={() => handleExampleClick(ex)} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-3 rounded-full transition-colors">
                        {ex}
                    </button>
                ))}
            </div>
        </div>

        {error && <p className="mt-4 text-center text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
      </div>

      <div className="mt-16">
        {isLoading && <Spinner />}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold font-serif text-center text-gray-900 mb-12">Your AI-Curated Collection</h2>
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
              {recommendations.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIDesignerPage;
