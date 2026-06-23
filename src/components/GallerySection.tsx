import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_DATA } from '../data';

export default function GallerySection() {
  const [filter, setFilter] = useState<'all' | 'interior' | 'hair' | 'bridal' | 'party' | 'henna' | 'transform'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { label: 'All Works', id: 'all' },
    { label: 'Salon Interior', id: 'interior' },
    { label: 'Hair Styling', id: 'hair' },
    { label: 'Bridal Makeup', id: 'bridal' },
    { label: 'Party Makeup', id: 'party' },
    { label: 'Henna Designs', id: 'henna' },
    { label: 'Transformations', id: 'transform' },
  ];

  // Filter items matching selected category
  const filteredItems = filter === 'all' 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(item => item.category === filter);

  const openLightbox = (id: string) => {
    const idx = GALLERY_DATA.findIndex(item => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % GALLERY_DATA.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + GALLERY_DATA.length) % GALLERY_DATA.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-lux-bg relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
            Visual Exhibition
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
            Salon Lookbook
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-2 mb-4" />
          <p className="text-sm md:text-base text-lux-muted leading-relaxed">
            A beautiful glimpse of our exquisite bridal designs, signature hair coloring, immaculate transformations, and peaceful salon ambiance.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-gold-100 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs md:text-sm font-sans font-medium transition-all ${
                filter === cat.id 
                  ? 'bg-gold-100 text-gold-800 font-semibold border-gold-300 border shadow-xs' 
                  : 'text-lux-muted hover:text-gold-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md bg-lux-cream border border-gold-200/20 group"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image layer */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Shimmer golden overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gold-900/80 via-gold-900/30 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-5 z-10" />

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 z-20 flex flex-col items-start text-left">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-200 bg-white/10 px-2 py-0.5 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-white text-lg font-bold">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-white/80 text-xs mt-1 font-sans line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                  <div className="mt-3 text-gold-200 text-xs font-semibold flex items-center gap-1">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Fullscreen</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state fall-back */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="font-serif italic text-lux-muted">No lookbook photos uploaded under this category yet.</p>
          </div>
        )}

      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10 select-none"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button 
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-50"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Nav Button */}
            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-50"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Picture Wrapper */}
            <div className="relative max-w-4xl max-h-[80vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <motion.img 
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={GALLERY_DATA[lightboxIndex].image} 
                alt={GALLERY_DATA[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />

              {/* Subtitles inside lightbox */}
              <div className="text-center text-white mt-4 max-w-2xl px-4">
                <span className="font-mono text-[9px] text-gold-300 bg-white/10 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                  {GALLERY_DATA[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-xl font-semibold tracking-wide">
                  {GALLERY_DATA[lightboxIndex].title}
                </h3>
                {GALLERY_DATA[lightboxIndex].description && (
                  <p className="text-gray-300 text-sm mt-1.5 leading-relaxed font-sans font-light">
                    {GALLERY_DATA[lightboxIndex].description}
                  </p>
                )}
              </div>
            </div>

            {/* Right Nav Button */}
            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-50"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Indicators overlay at bottom */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 text-xs font-mono">
              {lightboxIndex + 1} / {GALLERY_DATA.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
