import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Menu, X, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="w-full z-40 relative">
      {/* Top Bar for Contact & Address */}
      <div className="bg-lux-cream text-lux-text border-b border-gold-100 py-2.5 px-4 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Address & Hours */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
            <span className="flex items-center gap-1.5 text-lux-muted">
              <MapPin className="w-3.5 h-3.5 text-gold-500" />
              <span>{SALON_INFO.address}</span>
            </span>
            <span className="flex items-center gap-1.5 text-lux-muted">
              <Clock className="w-3.5 h-3.5 text-gold-500" />
              <span>Hours: 10:00 AM – 6:00 PM</span>
            </span>
          </div>
          {/* Quick Call */}
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1.5 font-medium hover:text-gold-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600 animate-pulse" />
              <span>{SALON_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav 
        id="main-nav"
        className={`w-full transition-all duration-300 ${
          scrolled 
            ? 'fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-gold-100 py-3' 
            : 'absolute top-full left-0 bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full border border-gold-300 flex items-center justify-center bg-gold-50/50 group-hover:border-gold-500 transition-colors">
              <Sparkles className="w-5 h-5 text-gold-600" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-semibold tracking-wider text-lux-text uppercase">
                Fazilat's
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-gold-600 uppercase -mt-1 font-medium">
                Hair & Beauty Station
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className="font-sans font-medium text-sm text-lux-muted hover:text-gold-600 transition-colors py-2 relative group uppercase tracking-wider"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Booking CTA Button */}
          <div className="hidden md:block">
            <button 
              id="cta-book-appointment-header"
              onClick={onBookClick}
              className="bg-gold-500 hover:bg-gold-600 text-white font-sans font-semibold text-xs tracking-widest uppercase px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-lux-text hover:text-gold-600 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 w-full bg-white border-b border-gold-100 shadow-lg md:hidden overflow-hidden"
            >
              <ul className="flex flex-col px-6 py-6 gap-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-base font-semibold text-lux-muted hover:text-gold-600 transition-colors uppercase tracking-wider"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <button 
                    id="cta-book-appointment-mobile"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onBookClick();
                    }}
                    className="w-full text-center bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm tracking-widest uppercase py-3 rounded-full shadow-md"
                  >
                    Book Appointment
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
