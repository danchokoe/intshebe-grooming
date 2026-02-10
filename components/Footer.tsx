import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate?: (view: 'home' | 'support' | 'shipping' | 'faq' | 'track' | 'contact' | 'privacy') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, view: 'home' | 'support' | 'shipping' | 'faq' | 'track' | 'contact' | 'privacy') => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-white tracking-widest mb-4">
              INTSHEBE<span className="text-gold-500">.</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Premium grooming essentials for the modern gentleman. Elevate your daily ritual.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-6">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#products" className="hover:text-white transition-colors">Beard Oils</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Balms & Waxes</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Washes</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Accessories</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Kits & Gifts</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-6">Support</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" onClick={(e) => handleNavigation(e, 'shipping')} className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'faq')} className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'track')} className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'contact')} className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'privacy')} className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h3 className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-6">Stay Sharp</h3>
             <p className="text-gray-500 text-sm mb-4">Subscribe for grooming tips and exclusive offers.</p>
             <div className="flex">
               <input 
                 type="email" 
                 placeholder="Email Address" 
                 className="bg-white/5 border border-white/10 text-white px-4 py-2 text-sm w-full focus:outline-none focus:border-gold-500 rounded-l-sm"
               />
               <button className="bg-gold-500 text-black px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-gold-400 rounded-r-sm transition-colors">
                 Join
               </button>
             </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-600 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Intshebe Grooming. All rights reserved.
          </p>
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-xs text-gray-600">
              Developed by <a href="https://wokeowl.co.za" target="_blank" rel="noopener noreferrer" className="text-gold-500 hover:text-gold-400 transition-colors">Woke Owl</a> | Crafted by <a href="https://danchokoe.co.za" target="_blank" rel="noopener noreferrer" className="text-gold-500 hover:text-gold-400 transition-colors">Dan Chokoe</a>
            </p>
            <span className="text-xs text-gray-600">Secure Payment by PayFast</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;