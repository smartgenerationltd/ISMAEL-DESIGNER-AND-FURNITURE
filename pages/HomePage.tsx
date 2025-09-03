
import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

const Hero: React.FC = () => (
  <div className="relative bg-gray-800 text-white">
    <img src="https://picsum.photos/seed/hero/1920/1080" alt="Elegant interior design" className="absolute inset-0 w-full h-full object-cover opacity-40" />
    <div className="relative container mx-auto px-6 py-32 md:py-48 text-center">
      <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight">Design Your Sanctuary</h1>
      <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
        Discover curated furniture and expert design services that transform your house into a home.
      </p>
      <div className="mt-8 space-x-4">
        <Link 
          to="/products" 
          className="inline-block bg-white text-gray-800 font-bold py-3 px-8 rounded-md hover:bg-gray-200 transition-colors duration-300 transform hover:scale-105"
        >
          Explore Collection
        </Link>
        <Link 
          to="/ai-designer" 
          className="inline-block bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white hover:text-gray-800 transition-colors duration-300 transform hover:scale-105"
        >
          AI Designer
        </Link>
      </div>
    </div>
  </div>
);

const HomePage: React.FC = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <Hero />
      <section className="py-16 sm:py-24 bg-blue-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold font-serif text-center text-gray-900 mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/products" className="text-lg font-semibold text-gray-800 border-b-2 border-gray-800 hover:border-gray-500 hover:text-gray-500 transition-all">
              View All Products &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;