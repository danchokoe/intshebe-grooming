import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] w-full bg-dark-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/prod1.jpg"
          alt="Intshebe Beard Butter"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl">
          <h2 className="text-gold-500 font-medium tracking-[0.2em] uppercase mb-4 animate-fadeIn">
            Est. 2024 • South Africa
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6 animate-slideUp">
            Refine Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-white">
              Signature Look
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed animate-slideUp delay-100">
            Premium beard care engineered for the modern man. 
            Small batch, natural ingredients, uncompromising quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-slideUp delay-200">
            <a href="#shop" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold text-black bg-gold-500 hover:bg-gold-400 transition-all uppercase tracking-widest rounded-sm">
              Shop Collection
            </a>
            <a href="#about" className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-base font-medium text-white hover:bg-white/10 transition-all uppercase tracking-widest rounded-sm">
              Our Story <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;