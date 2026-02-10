import React, { useState, useEffect } from 'react';

const LOADING_TEXTS = [
  "Crafting Excellence...",
  "Grooming Tradition...",
  "Beauty in the Eyes of the Beholder...",
  "Preparing Your Experience..."
];

const Preloader: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % LOADING_TEXTS.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-gray-900 via-black to-gray-800 flex flex-col items-center justify-center transition-opacity duration-1000">
      <div className="relative">
        {/* Glowing effect behind logo */}
        <div className="absolute inset-0 bg-amber-600/30 blur-3xl rounded-full animate-pulse"></div>
        
        {/* Logo Animation */}
        <div className="relative w-56 h-56 md:w-72 md:h-72 animate-float">
          <img 
            src="/preloader.jpg" 
            alt="Intshebe Grooming Logo" 
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      <div className="mt-12 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-widest">
          INTSHEBE<span className="text-amber-500">.</span>
        </h1>
        
        <div className="flex flex-col items-center space-y-3">
          <p className="text-amber-500/90 text-sm uppercase tracking-[0.3em] font-semibold h-5 animate-pulse">
            {LOADING_TEXTS[textIndex]}
          </p>
          
          {/* Loading bar */}
          <div className="w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 animate-loading-bar"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;