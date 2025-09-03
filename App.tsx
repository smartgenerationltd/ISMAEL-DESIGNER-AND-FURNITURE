
import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './hooks/useCart';
import { ProductsProvider } from './hooks/useProducts';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import AIDesignerPage from './pages/AIDesignerPage';
import AdminPage from './pages/AdminPage';
import ProductEditorPage from './pages/ProductEditorPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <ProductsProvider>
          <CartProvider>
            <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
              <Header />
              <main className="flex-grow">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/ai-designer" element={<AIDesignerPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignUpPage />} />

                  {/* Protected Admin Routes */}
                  <Route 
                    path="/admin" 
                    element={<ProtectedRoute><AdminPage /></ProtectedRoute>} 
                  />
                  <Route 
                    path="/admin/new" 
                    element={<ProtectedRoute><ProductEditorPage /></ProtectedRoute>} 
                  />
                  <Route 
                    path="/admin/edit/:id" 
                    element={<ProtectedRoute><ProductEditorPage /></ProtectedRoute>} 
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </CartProvider>
        </ProductsProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;