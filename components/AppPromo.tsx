import React from 'react';

const Mockup = "https://cdn.dribbble.com/userupload/46028756/file/329256f43dde5dad5ac950c2fa10749f.png?resize=752x1368&vertical=center";

const AppPromo: React.FC = () => {
  return (
    <section className="py-0 bg-gray-900 dark:bg-[#050505] overflow-hidden relative transition-colors duration-300">
      <div className="container mx-auto px-6 pt-24 pb-0">
        <div className="flex flex-col md:flex-row items-center">
          
          <div className="w-full md:w-1/2 mb-12 md:mb-24 z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Exclusive Drops. <br/>
              <span className="text-koliko-gold">Right in your pocket.</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              Download the Koliko Wear app for early access to new releases, app-only discounts, and seamless order tracking.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-black px-3 md:px-6 py-3 rounded-md flex items-center gap-3 hover:bg-gray-200 transition-colors shadow-lg">
                <i className="fab fa-apple text-2xl"></i>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold tracking-wider">Download on the</div>
                  <div className="text-sm font-bold leading-none">App Store</div>
                </div>
              </button>
              <button className="border border-gray-500 text-white px-3 md:px-6 py-3 rounded-md flex items-center gap-3 hover:bg-gray-800 transition-colors">
                <i className="fab fa-google-play text-xl"></i>
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold tracking-wider">Get it on</div>
                  <div className="text-sm font-bold leading-none">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative flex justify-center md:justify-end">
            <div className="relative w-64 md:w-80 transform translate-y-10 md:translate-y-0 hover:scale-105 transition-transform duration-500">
               {/* Phone Mockup Representation */}
               <div className="bg-gray-800 border-[12px] border-gray-700 rounded-[3rem] overflow-hidden h-[500px] w-full shadow-2xl relative">
                  <div className="absolute top-0 w-full h-full bg-koliko-black flex flex-col">
                    <img src={Mockup} className="h-full w-full object-contain" alt="App Screen" />
                    
                    {/* Fake UI Elements for Realism */}
                    <div className="absolute top-0 w-full h-8 bg-black/50 z-10 flex justify-between items-center px-4">
                        <div className="text-[10px] text-white font-bold">9:41</div>
                        <div className="flex gap-1">
                            <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                            <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                        </div>
                    </div>
                    <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-black to-transparent z-10 flex flex-col items-center justify-end pb-4">
                        <div className="w-32 h-1 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
               </div>
            </div>
             {/* Decorative blob behind phone */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-koliko-gold rounded-full filter blur-[100px] opacity-20 pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AppPromo;