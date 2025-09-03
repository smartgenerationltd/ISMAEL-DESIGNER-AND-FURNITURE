
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Product } from '../types';
import { PRODUCTS as initialProducts } from '../constants';

interface ProductsContextType {
  products: Product[];
  getProductById: (id: number) => Product | undefined;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const getProductById = useCallback((id: number) => {
    return products.find(p => p.id === id);
  }, [products]);

  const addProduct = useCallback((productData: Omit<Product, 'id'>) => {
    setProducts(prev => {
      const newId = prev.length > 0 ? Math.max(...prev.map(p => p.id)) + 1 : 1;
      const newProduct: Product = { id: newId, ...productData };
      return [...prev, newProduct];
    });
  }, []);

  const updateProduct = useCallback((updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  }, []);

  const deleteProduct = useCallback((productId: number) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  }, []);

  return (
    <ProductsContext.Provider value={{ products, getProductById, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = (): ProductsContextType => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};
