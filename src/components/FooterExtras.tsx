import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp } from 'lucide-react';
import { SALON_INFO } from '../data';

export default function FooterExtras() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating WhatsApp Action Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <a
          href={`https://wa.me/${SALON_INFO.whatsapp}?text=Hello,%20I'd%20love%20to%20book%20a%20luxury%20beauty%20session%20at%20Fazilat's%20Hair%20%26%20Beauty%20Station!`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 bg-emerald-500 rounded-full shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all text-white group"
          aria-label="Contact us on WhatsApp"
        >
          {/* Animated pulsing WhatsApp ripple */}
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60 group-hover:opacity-40" />
          
          <MessageSquare className="w-6 h-6 fill-white text-emerald-500 relative z-10" />
          
          {/* Hover tool-tip */}
          <span className="absolute left-full ml-3 py-1.5 px-3.5 bg-neutral-900 border border-neutral-700/50 rounded-lg text-white font-sans text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Click to Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-12 h-12 bg-white border border-gold-300 text-gold-600 rounded-full shadow-md hover:shadow-lg hover:bg-gold-50 hover:scale-105 active:scale-95 transition-all outline-none cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
