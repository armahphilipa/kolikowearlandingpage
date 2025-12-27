import React from 'react';
import { PRODUCTS } from '../constants';

const ProductShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-koliko-surface-50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-2">Featured Collection</h2>
            <div className="w-20 h-1 bg-koliko-gold"></div>
          </div>
          <a href="https://kolikowear.netlify.app/" className="hidden md:block text-koliko-gold uppercase text-xs font-bold tracking-widest hover:text-black dark:hover:text-white transition-colors">
            View All <i className="fas fa-arrow-right ml-2"></i>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-koliko-surface-100 mb-4 shadow-sm dark:shadow-none">
                {product.isNew && (
                  <div className="absolute top-4 left-4 bg-koliko-gold text-koliko-black text-xs font-bold px-3 py-1 z-10">
                    NEW
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-95 dark:opacity-90 group-hover:opacity-100"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-koliko-gold transition-colors">{product.name}</h3>
                  <p className="text-gray-500 text-sm">{product.category}</p>
                </div>
                <span className="text-gray-900 dark:text-koliko-white font-semibold">₵{product.price.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <a href="https://kolikowear.netlify.app/" className="inline-block text-koliko-gold uppercase text-xs font-bold tracking-widest hover:text-black dark:hover:text-white transition-colors border-b border-koliko-gold pb-1">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;