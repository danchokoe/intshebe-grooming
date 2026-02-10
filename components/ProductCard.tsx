import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';
import { CURRENCY_SYMBOL } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-dark-800 rounded-lg overflow-hidden border border-white/5 hover:border-gold-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-gold-900/10">
      <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden bg-gray-800 lg:aspect-none lg:h-80 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center lg:h-full lg:w-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        
        {/* Quick Add Button - Visible on Hover */}
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 bg-gold-500 text-black p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-gold-400 shadow-lg"
          aria-label="Add to cart"
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>

      <div className="p-6">
        <p className="text-xs text-gold-500 uppercase tracking-wider font-semibold mb-2">{product.category}</p>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
            <a href="#">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
          <p className="text-lg font-medium text-gray-200">{CURRENCY_SYMBOL}{product.price}</p>
        </div>
        <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;