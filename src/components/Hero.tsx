import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Calendar, ArrowRight, MessageSquare, MapPin, Clock } from 'lucide-react';
import { HERO_SLIDES, SALON_INFO } from '../data';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto rotate slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-neutral-900/35 z-10" /> {/* Transparent darkened tint for readability */}
            {/* Soft gradient bottom overlay to blend with beige background */}
            <div className="absolute inset-0 bg-gradient-to-t from-lux-bg via-transparent to-neutral-900/10 z-20" />
            
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt={HERO_SLIDES[currentSlide].title}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Container */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center flex flex-col items-center">
        {/* Sparkle Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full px-5 py-1.5 uppercase text-[10px] md:text-xs tracking-[0.25em] font-medium mb-6 font-mono"
        >
          Premium Hair & Skin Experience
        </motion.div>

        {/* Salon Brand Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="max-w-4xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-semibold leading-none tracking-tight mb-4 drop-shadow-sm">
            Fazilat's
            <span className="block text-3xl md:text-4xl lg:text-5xl font-sans font-light tracking-[0.2em] text-gold-100 uppercase mt-2">
              Hair & Beauty Station
            </span>
          </h1>

          <p className="font-serif italic text-lg md:text-2xl text-gold-50/90 tracking-wide max-w-2xl mx-auto mb-8 font-light leading-relaxed">
            "{SALON_INFO.tagline}"
          </p>
        </motion.div>

        {/* Call to Actions Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-16 w-full max-w-lg px-4"
        >
          <button 
            id="hero-book-appointment-btn"
            onClick={onBookClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-white font-sans font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 pointer-events-auto"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a 
            href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/95 hover:bg-white text-lux-text font-sans font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4 text-gold-600" />
            <span>Call Now</span>
          </a>

          <a 
            href={`https://wa.me/${SALON_INFO.whatsapp}?text=Hi,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20salon%20service%20at%20Fazilat's.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 fill-white text-emerald-500" />
            <span>WhatsApp Us</span>
          </a>
        </motion.div>

        {/* Carousel Slide Indicators */}
        <div className="flex gap-2.5 z-30">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                currentSlide === idx 
                  ? 'bg-gold-400 border-gold-400 scale-110' 
                  : 'bg-white/40 border-transparent hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Embedded Location & Timing floating overlay on desktop */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 hidden lg:flex items-center gap-12 bg-white/90 backdrop-blur-md border border-gold-200/50 rounded-2xl shadow-xl py-4.5 px-10 max-w-4xl w-11/12 animate-bounce-slow">
        <div className="flex items-start gap-3.5 flex-1">
          <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
          <div className="text-left">
            <h4 className="font-serif font-medium text-xs text-gold-800 uppercase tracking-wider">Our Location</h4>
            <p className="text-xs text-lux-muted mt-0.5 line-clamp-1">{SALON_INFO.address}</p>
          </div>
        </div>

        <div className="w-[1px] h-10 bg-gold-200" />

        <div className="flex items-start gap-3.5 flex-1">
          <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
          <div className="text-left">
            <h4 className="font-serif font-medium text-xs text-gold-800 uppercase tracking-wider">Business Timings</h4>
            <p className="text-xs text-lux-muted mt-0.5">{SALON_INFO.hours}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
