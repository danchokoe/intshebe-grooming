import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu, X, Settings } from 'lucide-react';

interface NavbarProps {
  onAdminClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminClick }) => {
  const { itemCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-900/95 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-serif font-bold text-white tracking-widest">
              INTSHEBE<span className="text-gold-500">.</span>
            </h1>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-wider">Shop</a>
            <a href="#about" className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-wider">Our Story</a>
            <a href="#reviews" className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-wider">Reviews</a>
            
            {onAdminClick && (
              <button 
                onClick={onAdminClick}
                className="p-2 text-gray-300 hover:text-gold-400 transition-colors"
                title="Admin Settings"
              >
                <Settings className="h-5 w-5" />
              </button>
            )}
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-300 hover:text-gold-400 transition-colors"
            >
              <ShoppingBag className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-gold-500 rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-300 hover:text-gold-400 transition-colors"
            >
              <ShoppingBag className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-gold-500 rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-dark-900 border-b border-white/10">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#" className="block px-3 py-2 text-base font-medium text-white hover:text-gold-400">Shop</a>
            <a href="#about" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-gold-400">Our Story</a>
            <a href="#reviews" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-gold-400">Reviews</a>
            {onAdminClick && (
              <button 
                onClick={onAdminClick}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-300 hover:text-gold-400"
              >
                Admin Settings
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;