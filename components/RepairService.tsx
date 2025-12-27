import React, { useState } from 'react';

const PRICING_TIERS = [
  { service: "Deep Cleaning", price: "₵450 - ₵675", time: "3-5 Days" },
  { service: "Stitch Repair", price: "₵375 - ₵750", time: "5-7 Days" },
  { service: "Color Restoration", price: "₵600 - ₵975", time: "5-7 Days" },
  { service: "Sole Replacement", price: "₵825 - ₵1,125", time: "7-10 Days" },
  { service: "Full Overhaul", price: "₵1,800", time: "10-14 Days" },
];

const RepairService: React.FC = () => {
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: PRICING_TIERS[0].service,
    image: null as File | null
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Dispatch custom event for ChatWidget to pick up
    const event = new CustomEvent('koliko-repair-request', {
      detail: {
        name: formData.name,
        service: formData.service,
        imageName: formData.image?.name || 'shoe_photo.jpg'
      }
    });
    window.dispatchEvent(event);

    setIsBookingOpen(false);
    // Reset form
    setFormData({
        name: '',
        email: '',
        service: PRICING_TIERS[0].service,
        image: null
    });
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-[#080808] text-gray-900 dark:text-white overflow-hidden border-t border-gray-200 dark:border-gray-900 relative transition-colors duration-300">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative group">
                     {/* Image */}
                     <div className="relative h-[370px] md:h-[600px] w-full overflow-hidden rounded-sm bg-gray-200 dark:bg-gray-900 shadow-xl">
                        <img 
                            src="https://images.unsplash.com/photo-1626964613814-945c5c13dbd1?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                            alt="Shoe Repair Cobbler" 
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter sepia-[.2] grayscale-[0.3]" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                     </div>
                     {/* Floating Badge */}
                     <div className="absolute bottom-10 right-10 bg-koliko-gold text-black p-6 max-w-[200px] hidden md:block shadow-2xl">
                        <p className="font-serif font-bold text-3xl mb-1">100%</p>
                        <p className="text-xs font-bold uppercase tracking-widest leading-relaxed">Hand-crafted restoration</p>
                     </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                    <p className="text-koliko-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
                        Sustainability & Care
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                        Don't Replace. <br/><span className="italic text-gray-500">Revive.</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                        Your Koliko shoes are built to last a lifetime. Our master cobblers provide premium restoration services to breathe new life into your worn favorites, reducing waste and keeping your style timeless.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6 mb-12">
                        <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 text-koliko-gold border border-gray-200 dark:border-gray-800 group-hover:border-koliko-gold transition-colors shadow-sm dark:shadow-none">
                                <i className="fas fa-shoe-prints text-sm"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Sole Replacement</h4>
                                <p className="text-xs text-gray-500">Full rubber or leather resoling.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 text-koliko-gold border border-gray-200 dark:border-gray-800 group-hover:border-koliko-gold transition-colors shadow-sm dark:shadow-none">
                                <i className="fas fa-magic text-sm"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Deep Cleaning</h4>
                                <p className="text-xs text-gray-500">Premium conditioning & stain removal.</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 text-koliko-gold border border-gray-200 dark:border-gray-800 group-hover:border-koliko-gold transition-colors shadow-sm dark:shadow-none">
                                <i className="fas fa-cut text-sm"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Stitching Repair</h4>
                                <p className="text-xs text-gray-500">Reinforcing seams and tears.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 group">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 text-koliko-gold border border-gray-200 dark:border-gray-800 group-hover:border-koliko-gold transition-colors shadow-sm dark:shadow-none">
                                <i className="fas fa-paint-brush text-sm"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Color Restoration</h4>
                                <p className="text-xs text-gray-500">Dyeing and scratch correction.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                         <button 
                            onClick={() => setIsBookingOpen(true)}
                            className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 uppercase text-xs font-bold tracking-widest hover:bg-koliko-gold dark:hover:bg-koliko-gold hover:text-white dark:hover:text-black transition-all duration-300 shadow-lg"
                        >
                            Book A Service
                        </button>
                         <button 
                            onClick={() => setIsPricingOpen(true)}
                            className="px-8 py-4 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white uppercase text-xs font-bold tracking-widest hover:border-koliko-gold hover:text-koliko-gold transition-all duration-300">
                            See Pricing
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Pricing Modal */}
        {isPricingOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fade-in">
                <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-800 max-w-lg w-full p-8 relative shadow-2xl animate-slide-up transition-colors duration-300">
                    <button 
                        onClick={() => setIsPricingOpen(false)}
                        className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                    >
                        <i className="fas fa-times text-xl"></i>
                    </button>
                    
                    <div className="text-center mb-8">
                        <p className="text-koliko-gold text-xs font-bold uppercase tracking-widest mb-2">Transparency</p>
                        <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">Service Menu</h3>
                    </div>

                    <div className="space-y-4">
                        {PRICING_TIERS.map((tier, idx) => (
                            <div key={idx} className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3 last:border-0">
                                <div>
                                    <h4 className="font-bold text-sm text-gray-800 dark:text-white">{tier.service}</h4>
                                    <p className="text-xs text-gray-500">Turnaround: {tier.time}</p>
                                </div>
                                <span className="text-koliko-gold font-bold text-sm">{tier.price}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-[10px] text-gray-500 mb-4">Prices may vary based on material condition and shoe type. Final quote provided upon inspection.</p>
                        <button 
                            onClick={() => setIsPricingOpen(false)}
                            className="w-full bg-black dark:bg-white text-white dark:text-black py-3 uppercase text-xs font-bold tracking-widest hover:bg-koliko-gold dark:hover:bg-koliko-gold hover:text-white dark:hover:text-black transition-colors"
                        >
                            Close Menu
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* Booking Modal */}
        {isBookingOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fade-in">
                <div className="bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-800 max-w-lg w-full p-8 relative shadow-2xl animate-slide-up transition-colors duration-300">
                    <button 
                        onClick={() => setIsBookingOpen(false)}
                        className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                    >
                        <i className="fas fa-times text-xl"></i>
                    </button>
                    
                    <div className="text-center mb-6">
                        <p className="text-koliko-gold text-xs font-bold uppercase tracking-widest mb-2">Restoration</p>
                        <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">Book Service</h3>
                    </div>

                    <form onSubmit={handleBookSubmit} className="space-y-4">
                        <div>
                            <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                            <input 
                                required 
                                name="name" 
                                value={formData.name} 
                                onChange={handleInputChange} 
                                className="w-full bg-gray-50 dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white px-4 py-3 text-sm focus:border-koliko-gold outline-none transition-colors placeholder-gray-400 dark:placeholder-gray-600" 
                                placeholder="John Doe" 
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                            <input 
                                required 
                                type="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleInputChange} 
                                className="w-full bg-gray-50 dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white px-4 py-3 text-sm focus:border-koliko-gold outline-none transition-colors placeholder-gray-400 dark:placeholder-gray-600" 
                                placeholder="john@example.com" 
                            />
                        </div>
                        <div>
                             <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Service Required</label>
                             <div className="relative">
                                <select 
                                    name="service" 
                                    value={formData.service} 
                                    onChange={handleInputChange} 
                                    className="w-full bg-gray-50 dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white px-4 py-3 text-sm focus:border-koliko-gold outline-none appearance-none transition-colors"
                                >
                                    {PRICING_TIERS.map(t => <option key={t.service} value={t.service}>{t.service}</option>)}
                                </select>
                                <i className="fas fa-chevron-down absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs pointer-events-none"></i>
                             </div>
                        </div>
                         <div>
                            <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Upload Photo</label>
                            <div className="relative border border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-[#1A1A1A] p-6 text-center hover:border-koliko-gold transition-colors cursor-pointer group">
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleFileChange} 
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                                />
                                <i className="fas fa-cloud-upload-alt text-2xl text-gray-400 group-hover:text-koliko-gold transition-colors"></i>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{formData.image ? formData.image.name : "Drag & drop or click to upload"}</p>
                            </div>
                        </div>
                        
                        <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-4 uppercase text-xs font-bold tracking-widest hover:bg-koliko-gold dark:hover:bg-koliko-gold hover:text-white dark:hover:text-black transition-colors mt-2 shadow-lg">
                            Submit Request
                        </button>
                    </form>
                </div>
            </div>
        )}
    </section>
  );
};

export default RepairService;