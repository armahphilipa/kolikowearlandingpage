import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900 dark:bg-koliko-black">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Luxury Shoes" 
          className="w-full h-full object-cover opacity-60 dark:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent dark:from-koliko-black dark:via-transparent"></div>
        {/* Additional overlay for light mode to ensure white text readability */}
        <div className="absolute inset-0 bg-black/30 dark:bg-transparent"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 animate-slide-up">
        <p className="text-koliko-gold text-sm md:text-base font-bold tracking-[0.2em] mb-4 uppercase">
          Premium Footwear
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Step Into <br/><span className="italic text-gray-200 dark:text-gray-300">Your Style</span>
        </h1>
        <p className="text-gray-100 dark:text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
          Designed for comfort, confidence, and everyday excellence. Experience the fusion of luxury and street culture.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="https://kolikowear.netlify.app/" >
          <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm hover:bg-koliko-gold hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            Shop Collection
          </button>
        </a>
          <button className="px-8 py-4 border border-white text-white font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
            Download App
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-koliko-gold">
        <i className="fas fa-chevron-down text-2xl"></i>
      </div>
    </section>
  );
};

export default Hero;