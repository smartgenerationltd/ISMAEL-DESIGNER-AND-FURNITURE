
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.033-2.134H8.533c-1.124 0-2.033.954-2.033 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);

const AdminPage: React.FC = () => {
  const { products, deleteProduct } = useProducts();
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();

  const handleDelete = (productId: number, productName: string) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      deleteProduct(productId);
    }
  };
  
  const handleLogout = () => {
    logout();
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-4xl font-bold font-serif">Manage Products</h1>
        <div className="flex items-center space-x-4">
            <Link 
              to="/admin/new" 
              className="bg-gray-800 text-white font-bold py-2 px-6 rounded-md hover:bg-gray-700 transition-colors"
            >
              Add New Product
            </Link>
            <button
                onClick={handleLogout}
                className="bg-white text-gray-800 font-bold py-2 px-6 rounded-md border border-gray-300 hover:bg-gray-100 transition-colors"
            >
                Logout
            </button>
        </div>
      </div>
       {currentUser && (
          <p className="text-lg text-gray-600 mb-8">
              Welcome, <span className="font-semibold">{currentUser.username}</span>.
          </p>
      )}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {products.map(product => (
            <li key={product.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center">
                <img src={product.imageUrls[0]} alt={product.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <p className="text-lg font-semibold font-serif text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => navigate(`/admin/edit/${product.id}`)}
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(product.id, product.name)}
                  className="text-red-600 hover:text-red-800"
                  aria-label={`Delete ${product.name}`}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPage;