import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { getProductById } = useProducts();
  const product = getProductById(parseInt(id || '0'));
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold font-serif">Product not found</h1>
        <p className="mt-4 text-gray-600">We couldn't find the product you're looking for.</p>
      </div>
    );
  }

  const activeImageUrl = product.imageUrls[activeImageIndex];

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16 sm:py-24">
        <button onClick={() => navigate(-1)} className="mb-8 flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Collection
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden border border-gray-200">
              <img src={activeImageUrl} alt={`${product.name} view ${activeImageIndex + 1}`} className="w-full h-full object-cover object-center" />
            </div>
            {product.imageUrls.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-4">
                {product.imageUrls.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`aspect-w-1 aspect-h-1 rounded-md overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 ${
                      index === activeImageIndex ? 'ring-2 ring-gray-800' : 'ring-1 ring-transparent hover:ring-gray-400'
                    }`}
                  >
                    <img src={url} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover object-center" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-gray-500">{product.category}</p>
            <h1 className="text-4xl font-bold font-serif text-gray-900 mt-2">{product.name}</h1>
            <p className="text-3xl text-gray-800 mt-4">${product.price.toFixed(2)}</p>
            <div className="mt-6 text-gray-600 space-y-4">
              <p>{product.description}</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                  {product.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                  ))}
              </ul>
            </div>
            <div className="mt-8">
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-gray-800 text-white font-bold py-4 px-8 rounded-md hover:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;