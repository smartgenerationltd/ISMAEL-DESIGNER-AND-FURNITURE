
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold font-serif text-gray-800">ISMAEL DESIGNERS AND FURNITURE</h3>
            <p className="text-gray-500 mt-1">Crafting spaces, inspiring lives.</p>
          </div>
          <div className="text-gray-500 space-y-2 md:space-y-0 md:space-x-4 flex flex-col md:flex-row items-center">
            <span>&copy; {new Date().getFullYear()} Ismael. All Rights Reserved.</span>
            <Link to="/admin" className="hover:text-gray-800 transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
