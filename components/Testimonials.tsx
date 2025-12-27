import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-koliko-surface-50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-16">
          Community Voices
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white dark:bg-[#0A0A0A] p-8 border border-gray-200 dark:border-gray-900 rounded-sm relative shadow-sm dark:shadow-none transition-colors duration-300">
              <div className="absolute -top-4 left-8 text-6xl text-gray-200 dark:text-koliko-gold dark:opacity-20 font-serif">"</div>
              <div className="flex text-koliko-gold mb-4 text-xs">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fas fa-star ${i < testimonial.rating ? '' : 'text-gray-300 dark:text-gray-800'}`}></i>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm leading-7 italic relative z-10">
                {testimonial.text}
              </p>
              <div>
                <h4 className="text-gray-900 dark:text-white font-bold">{testimonial.name}</h4>
                <p className="text-gray-500 text-xs uppercase tracking-wider">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;