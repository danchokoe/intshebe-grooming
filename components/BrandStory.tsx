import React from 'react';

const BrandStory: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-dark-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative mb-12 lg:mb-0">
             <div className="absolute top-0 left-0 -ml-4 -mt-4 w-24 h-24 border-t-2 border-l-2 border-gold-500 opacity-50"></div>
             <img 
               src="/prod1.jpg" 
               alt="Barber applying oil" 
               className="rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover h-[500px]"
             />
             <div className="absolute bottom-0 right-0 -mr-4 -mb-4 w-24 h-24 border-b-2 border-r-2 border-gold-500 opacity-50"></div>
          </div>
          
          <div>
            <h2 className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Our Philosophy</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 leading-tight">
              We Don't Just Sell Oil. <br/> We Cultivate Confidence.
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Intshebe was born from a simple frustration: the lack of high-quality, locally tailored grooming products for the modern South African man.
              </p>
              <p>
                We believe that a beard is more than facial hair—it's a statement of patience, discipline, and masculinity. That's why we blend premium natural ingredients like Argan, Jojoba, and African essential oils.
              </p>
              <p>
                No fillers. No synthetics. Just pure, potent grooming essentials designed to help you look your best, every single day.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">100%</h4>
                <p className="text-gold-500 text-sm uppercase tracking-wider">Natural Ingredients</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">5000+</h4>
                <p className="text-gold-500 text-sm uppercase tracking-wider">Beards Tamed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;