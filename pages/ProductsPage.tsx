import React from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

const ProductsPage: React.FC = () => {
  const { products } = useProducts();

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 font-serif">Our Collection</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
            At ISMAEL DESIGNERS AND FURNITURE, we provide innovative furniture solutions for modern living. Every piece is thoughtfully designed to blend style, functionality, and quality craftsmanship, transforming your home or office into a space that reflects your taste and lifestyle. From contemporary designs to timeless classics, our furniture brings comfort, elegance, and innovation together, creating environments where you can live, work, and relax in complete harmony.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;