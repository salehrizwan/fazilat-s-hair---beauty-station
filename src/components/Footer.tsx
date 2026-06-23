import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { SALON_INFO } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-lux-cream/90 text-lux-text border-t border-gold-200/40">
      
      {/* Upper Widget Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Col 1: Salon Brand Description */}
        <div className="space-y-4">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full border border-gold-400 flex items-center justify-center bg-white">
              <Sparkles className="w-4.5 h-4.5 text-gold-600" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base md:text-lg font-semibold tracking-wider text-lux-text uppercase">
                Fazilat's
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-gold-600 uppercase -mt-1 font-semibold">
                Hair & Beauty Station
              </span>
            </div>
          </a>
          <p className="font-sans text-xs md:text-sm text-lux-muted leading-relaxed">
            Enhancing your natural elegance with prestigious high-fashion colors, premium skincare therapies, and timeless traditional bridal makeups.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 pt-2">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold-300 flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-white transition-all shadow-2xs"
              aria-label="Facebook Link"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-gold-300 flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-white transition-all shadow-2xs"
              aria-label="Instagram Link"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Services Highlights list */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-800 uppercase">
            Grooming Menu
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href="#services" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Precision Hair Cutting & Styling
              </a>
            </li>
            <li>
              <a href="#services" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Royal Bridal Makeovers
              </a>
            </li>
            <li>
              <a href="#services" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Botanical Skincare & Hydra-Facials
              </a>
            </li>
            <li>
              <a href="#services" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Premium Organic Henna Arts
              </a>
            </li>
            <li>
              <a href="#services" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Manicure & Pedicure Spa
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-800 uppercase">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href="#home" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Home Banner
              </a>
            </li>
            <li>
              <a href="#about" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                About Our Vision
              </a>
            </li>
            <li>
              <a href="#gallery" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Lookbook Gallery
              </a>
            </li>
            <li>
              <a href="#reviews" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Client Reviews
              </a>
            </li>
            <li>
              <a href="#contact" className="font-sans text-xs md:text-sm text-lux-muted hover:text-gold-600 transition-colors">
                Address & Maps
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Timings & Timetable */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm font-semibold tracking-wider text-gold-800 uppercase">
            Business Hours
          </h4>
          <div className="text-lux-muted space-y-2.5 text-xs md:text-sm">
            <div className="flex justify-between items-center border-b border-gold-200/10 pb-1.5">
              <span>Monday – Sunday</span>
              <span className="font-semibold text-lux-text">10:00 AM – 6:00 PM</span>
            </div>
            <div className="flex justify-between items-center border-b border-gold-200/10 pb-1.5 text-emerald-600 font-medium">
              <span>All Week Status</span>
              <span>Open Daily</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 pt-2 text-xs text-lux-muted">
            <MapPin className="w-4 h-4 text-gold-600 shrink-0" />
            <span className="line-clamp-2">{SALON_INFO.address}</span>
          </div>
        </div>

      </div>

      {/* Lower Copyright Row */}
      <div className="bg-lux-text text-white/50 text-center py-6 px-4 border-t border-gold-200/10">
        <p className="font-sans text-xs text-center">
          &copy; {currentYear} Fazilat's Hair & Beauty Station. All Rights Reserved. Crafted for elegance in Lalamusa, Pakistan.
        </p>
      </div>

    </footer>
  );
}
