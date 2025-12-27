import React, { useEffect, useRef, useState } from 'react';

const features = [
  {
    icon: "fa-gem",
    title: "Premium Quality",
    desc: "Hand-crafted with ethically sourced leather and sustainable materials."
  },
  {
    icon: "fa-shipping-fast",
    title: "Fast Delivery",
    desc: "3-5 day secure shipping via DHL and Speedaf partners globally."
  },
  {
    icon: "fa-shield-alt",
    title: "Secure Payments",
    desc: "100% secure checkout with Visa, Mobile Money, and Google Pay."
  },
  {
    icon: "fa-undo",
    title: "Easy Returns",
    desc: "Shop with confidence. 30-day hassle-free return policy on all orders."
  }
];

const Features: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger only once
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50 dark:bg-koliko-surface-100 border-y border-gray-200 dark:border-koliko-surface-200 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 mx-auto bg-white dark:bg-black border border-gray-200 dark:border-koliko-surface-300 rounded-full flex items-center justify-center mb-6 group-hover:border-koliko-gold transition-colors shadow-sm">
                  <i className={`fas ${feature.icon} text-2xl text-koliko-gold`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;