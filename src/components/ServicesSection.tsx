import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Heart, Zap, Brush, Waves, ArrowRight, Search, CheckCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data';

interface ServicesSectionProps {
  onBookClick: (serviceName?: string) => void;
}

export default function ServicesSection({ onBookClick }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState(SERVICES_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  // Map string name to Lucide Icon components
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors': return <Scissors className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Flower': return <Zap className="w-5 h-5" />; // Lucide flower sub
      case 'Brush': return <Brush className="w-5 h-5" />;
      case 'Waves': return <Waves className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  // Filter service items by search query
  const filteredCategories = SERVICES_DATA.map(category => {
    const matchingServices = category.services.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...category,
      services: matchingServices
    };
  }).filter(category => category.services.length > 0);

  // If searching, show all matched services, otherwise show current active tab services
  const currentCategoryDisplay = searchQuery 
    ? filteredCategories 
    : [SERVICES_DATA.find(c => c.id === activeTab)!];

  return (
    <section id="services" className="py-24 bg-lux-cream/40 relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e4c873_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
            Our Luxury Menu
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
            Services & Treatments
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-2 mb-4" />
          <p className="text-sm md:text-base text-lux-muted leading-relaxed">
            Every service is an artisanal treatment custom configured to pamper your hair, refresh your skin, and design a flawless bridal look.
          </p>
        </div>

        {/* Search Bar / Filters */}
        <div className="max-w-md mx-auto mb-12 relative">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search services (e.g., facials, balayage)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gold-200/30 rounded-full text-sm text-lux-text placeholder-lux-muted/70 focus:outline-none focus:ring-1 focus:ring-gold-400 focus:border-gold-400 shadow-sm transition-all"
            />
            <Search className="w-4 h-4 text-gold-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-gold-600 hover:text-gold-800"
            >
              Clear
            </button>
          )}
        </div>

        {/* Tab Navigation (Hidden when searching) */}
        {!searchQuery && (
          <div className="flex flex-wrap justify-center gap-1.5 md:gap-3 mb-16">
            {SERVICES_DATA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs md:text-sm font-sans font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeTab === cat.id 
                    ? 'bg-gold-500 text-white shadow-md' 
                    : 'bg-white text-lux-muted border border-gold-200/30 hover:bg-gold-50/50 hover:text-gold-700'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* Service items display */}
        <div className="space-y-16">
          <AnimatePresence mode="wait">
            {currentCategoryDisplay.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                {searchQuery && (
                  <h3 className="font-serif text-lg text-gold-700 font-semibold mb-6 border-b border-gold-200/20 pb-2">
                    Results in {category.title}
                  </h3>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
                  {category.services.map((service, sIndex) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: sIndex * 0.05, duration: 0.5 }}
                      className="card-luxury p-6 md:p-8 rounded-2xl flex flex-col justify-between h-full bg-white relative group overflow-hidden"
                    >
                      {/* Interactive golden hover gradient corner */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-100/10 to-transparent rounded-bl-full group-hover:scale-150 transition-transform duration-500 -z-0" />

                      <div className="relative z-10">
                        {/* Service Title */}
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <h4 className="font-serif text-xl font-semibold text-lux-text group-hover:text-gold-700 transition-colors">
                            {service.name}
                          </h4>
                          {/* Checked mark icon */}
                          <span className="text-gold-400 group-hover:text-gold-600 transition-colors pt-1">
                            <CheckCircle className="w-5 h-5 shrink-0" />
                          </span>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-xs md:text-sm text-lux-muted leading-relaxed mb-6 group-hover:text-lux-text transition-colors">
                          {service.description}
                        </p>
                      </div>

                      {/* CTA booking button for this specific service */}
                      <div className="relative z-10 pt-4 border-t border-gold-100/50 flex justify-between items-center sm:flex-row flex-col gap-3">
                        <span className="font-mono text-[10px] text-gold-600 uppercase tracking-widest font-semibold">
                          Premium Care Included
                        </span>
                        
                        <button
                          onClick={() => onBookClick(service.name)}
                          className="w-full sm:w-auto flex items-center justify-center gap-1.5 text-xs font-bold text-gold-600 hover:text-white hover:bg-gold-500 px-4.5 py-2.5 rounded-full border border-gold-300 group-hover:border-gold-500 transition-all duration-300 uppercase tracking-widest"
                        >
                          <span>Reserve Service</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Fallback when no search elements */}
          {searchQuery && filteredCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="font-serif italic text-base text-lux-muted">
                No beauty services match your search terms. Try searching "facial", "makeup" or "cutting".
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
