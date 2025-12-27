import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-black text-gray-600 dark:text-white border-t border-gray-200 dark:border-gray-900 pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-serif font-bold tracking-tighter text-gray-900 dark:text-white mb-6">
              KOLIKO <span className="text-koliko-gold">WEAAR</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Elevating your daily stride with premium craftsmanship and timeless design. Based in fashion capitals, delivered globally.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-koliko-gold hover:border-koliko-gold transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-koliko-gold hover:border-koliko-gold transition-all">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-koliko-gold hover:border-koliko-gold transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">New Arrivals</a></li>
              <li><a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">Best Sellers</a></li>
              <li><a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">Men</a></li>
              <li><a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">Women</a></li>
              <li><a href="https://kolikowear.netlify.app/" className="hover:text-koliko-gold transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-koliko-gold transition-colors">Order Status</a></li>
              <li><a href="#" className="hover:text-koliko-gold transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-koliko-gold transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-koliko-gold transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-koliko-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold uppercase tracking-widest text-xs mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4 py-3 w-full border border-gray-300 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-koliko-gold text-sm"
              />
              <button className="bg-koliko-gold text-black px-6 font-bold uppercase text-xs hover:bg-gray-200 transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200 dark:border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Koliko Wears. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Terms of Service</a>
            <a href="#" className="hover:text-gray-400">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;