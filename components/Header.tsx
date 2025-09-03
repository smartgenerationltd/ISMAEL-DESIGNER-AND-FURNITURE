import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { useCart } from '../hooks/useCart';

const ShoppingBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);


const Header: React.FC = () => {
  const { itemCount } = useCart();
  
  return (
    <header className="bg-green-700 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="grid grid-cols-3 items-center">
          
          <nav className="hidden md:flex items-center space-x-8 justify-self-start">
            {NAV_LINKS.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-green-200 hover:text-white transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:bg-white after:transition-all after:duration-300 ${
                    isActive ? 'text-white after:w-full' : 'after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* This empty div acts as a placeholder on mobile to keep the title centered in the 3-column grid */}
          <div className="md:hidden justify-self-start"></div>

          <div className="text-center">
            <Link to="/" className="text-lg md:text-xl lg:text-2xl font-bold font-serif text-white tracking-wider whitespace-nowrap">
              ISMAEL DESIGNERS AND FURNITURE
            </Link>
          </div>
          
          <div className="flex items-center justify-self-end">
            <Link to="/cart" className="relative text-green-200 hover:text-white transition-colors duration-300">
              <ShoppingBagIcon className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-green-700 font-semibold text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;