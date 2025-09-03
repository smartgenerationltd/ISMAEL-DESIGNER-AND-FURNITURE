
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);


const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
          <img
            src={product.imageUrls[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm text-gray-500">{product.category}</h3>
        <Link to={`/product/${product.id}`} className="mt-1">
          <p className="text-lg font-medium text-gray-900 font-serif hover:text-gray-600 transition-colors">{product.name}</p>
        </Link>
        <p className="mt-2 text-gray-700 text-sm flex-grow">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-xl font-semibold text-gray-900">${product.price.toFixed(2)}</p>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center justify-center bg-gray-800 text-white rounded-full w-10 h-10 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-all duration-300 transform group-hover:scale-110"
            aria-label={`Add ${product.name} to cart`}
          >
            <PlusIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
