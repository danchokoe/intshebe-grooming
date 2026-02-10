import React, { useState } from 'react';
import { PRODUCTS, CURRENCY_SYMBOL, PRODUCT_IMAGES } from '../constants';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check, Star, Package, Shield, Truck } from 'lucide-react';

const ProductList: React.FC = () => {
  const product = PRODUCTS[0]; // Single product
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="shop" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-500 font-semibold tracking-wide uppercase">Premium Grooming</h2>
          <p className="mt-2 text-3xl leading-8 font-serif font-bold tracking-tight text-white sm:text-4xl">
            Our Signature Product
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative group overflow-hidden rounded-lg border border-white/10">
              <img
                src={PRODUCT_IMAGES[selectedImage]}
                alt={product.name}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-gold-500 text-black px-4 py-2 rounded-full font-bold text-sm">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </div>
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-2 gap-4">
              {PRODUCT_IMAGES.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === index 
                      ? 'border-gold-500' 
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </button>
              ))}
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                <Shield className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <p className="text-white/70 text-xs">100% Natural</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                <Package className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <p className="text-white/70 text-xs">Premium Quality</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                <Truck className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <p className="text-white/70 text-xs">Fast Delivery</p>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-serif font-bold text-white mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <span className="text-white/60 text-sm">(127 reviews)</span>
              </div>
              <p className="text-3xl font-bold text-gold-500">{CURRENCY_SYMBOL}{product.price.toFixed(2)}</p>
              {product.weight && (
                <p className="text-white/60 text-sm mt-1">{product.weight}</p>
              )}
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-white/80 leading-relaxed">{product.description}</p>
            </div>

            {/* Ingredients */}
            {product.ingredients && (
              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h3 className="text-white font-bold mb-3">Key Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="bg-gold-500/10 text-gold-500 px-3 py-1 rounded-full text-sm border border-gold-500/20"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-white/20 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 hover:bg-white/10 text-white transition-colors"
                    >
                      -
                    </button>
                    <span className="px-6 py-3 text-white font-medium border-x border-white/20">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 hover:bg-white/10 text-white transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-white/60 text-sm">
                    Total: {CURRENCY_SYMBOL}{(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-gold-500 text-black py-4 rounded-lg font-bold text-lg hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {added ? (
                  <>
                    <Check className="w-6 h-6" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-6 h-6" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Benefits */}
            <div className="bg-gradient-to-r from-gold-500/10 to-transparent border border-gold-500/20 rounded-lg p-6">
              <h3 className="text-white font-bold mb-3">Benefits</h3>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>Deep moisturization for soft, manageable beard</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>Reduces itchiness and beardruff</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>Promotes healthy beard growth</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>Light hold for styling without stiffness</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductList;