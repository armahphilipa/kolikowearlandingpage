import React, { useState, useEffect } from 'react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-koliko-surface-50/90 backdrop-blur-md py-4 border-b border-gray-200 dark:border-koliko-surface-200 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-serif font-bold tracking-tighter transition-colors ${scrolled ? 'text-black dark:text-white' : 'text-white'}`}>
          KOLIKO <span className="text-koliko-gold">WEAR</span>
        </div>

        <div className={`hidden md:flex space-x-8 text-sm font-medium tracking-wide ${scrolled ? 'text-gray-800 dark:text-gray-200' : 'text-gray-200'}`}>
          <a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">NEW ARRIVALS</a>
          <a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">MEN</a>
          <a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">WOMEN</a>
          <a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">ACCESSORIES</a>
        </div>

        <div className={`hidden md:flex items-center space-x-6 ${scrolled ? 'text-black dark:text-white' : 'text-white'}`}>
          <button 
            onClick={toggleTheme} 
            className="hover:text-koliko-gold transition-colors focus:outline-none"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <a href="https://kolikowear.netlify.app/">
          <button className="hover:text-koliko-gold transition-colors"><i className="fas fa-search"></i></button>
          </a>
          <a href="https://kolikowear.netlify.app/">
          <button className="hover:text-koliko-gold transition-colors"><i className="fas fa-shopping-bag"></i></button>
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
            <button 
                onClick={toggleTheme} 
                className={`focus:outline-none ${scrolled ? 'text-black dark:text-white' : 'text-white'}`}
            >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button 
              className={`focus:outline-none ${scrolled ? 'text-black dark:text-white' : 'text-white'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-koliko-surface-50 border-t border-gray-200 dark:border-koliko-surface-200 p-6 flex flex-col space-y-4 shadow-xl">
          <a href="https://kolikowear.netlify.app/" className="block py-2 text-gray-800 dark:text-gray-200 hover:text-koliko-gold">New Arrivals</a>
          <a href="https://kolikowear.netlify.app/" className="block py-2 text-gray-800 dark:text-gray-200 hover:text-koliko-gold">Men</a>
          <a href="https://kolikowear.netlify.app/" className="block py-2 text-gray-800 dark:text-gray-200 hover:text-koliko-gold">Women</a>
          <a href="https://kolikowear.netlify.app/" className="block py-2 text-gray-800 dark:text-gray-200 hover:text-koliko-gold">Accessories</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;