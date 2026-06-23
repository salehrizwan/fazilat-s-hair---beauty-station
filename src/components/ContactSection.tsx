import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2, BookmarkCheck } from 'lucide-react';
import { SALON_INFO } from '../data';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Bridal Makeup');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Simulate sending message to the salon server/database
    setSubmitted(true);
    
    // Clear
    setName('');
    setPhone('');
    setMessage('');
    
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-lux-bg relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
            Visit & Connect
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
            Contact & Location
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-2 mb-4" />
          <p className="text-sm md:text-base text-lux-muted leading-relaxed">
            Ready to experience professional pampering? Drop us a prompt message, call us directly, or walk in to our premium station.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Block: Quick Contact Info Details & Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8">
            <div className="bg-lux-cream/60 p-8 rounded-2xl border border-gold-200/30 space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-lux-text pb-4 border-b border-gold-200/20">
                Lalamusa Station
              </h3>

              {/* Phone Line */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold-600 shrink-0 shadow-xs border border-gold-200">
                  <Phone className="w-4.5 h-4.5" />
                </span>
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-lux-muted">Speak Directly</h4>
                  <p className="text-sm font-semibold text-lux-text mt-1">{SALON_INFO.phone}</p>
                </div>
              </div>

              {/* Address Line */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold-600 shrink-0 shadow-xs border border-gold-200">
                  <MapPin className="w-4.5 h-4.5" />
                </span>
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-lux-muted">Station Address</h4>
                  <p className="text-sm text-lux-text mt-1 leading-relaxed">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours Line */}
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gold-600 shrink-0 shadow-xs border border-gold-200">
                  <Clock className="w-4.5 h-4.5" />
                </span>
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-lux-muted">Opening Hours</h4>
                  <p className="text-sm text-lux-text mt-1">{SALON_INFO.hours}</p>
                </div>
              </div>

              {/* Click buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gold-200/20">
                <a 
                  href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`} 
                  className="bg-gold-500 hover:bg-gold-600 text-white text-xs font-bold tracking-widest uppercase px-5 py-3 rounded-full flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a 
                  href={`https://wa.me/${SALON_INFO.whatsapp}?text=Hello,%20I'd%20love%20to%20book%20an%20appointment!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold tracking-widest uppercase px-5 py-3 rounded-full flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white text-emerald-500" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="rounded-2xl overflow-hidden border border-gold-200/40 shadow-md h-72 md:h-80 relative bg-lux-cream">
              {/* Google Map Iframe pointing to Lalamusa Nizampura GT Road region */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13488.599676648792!2d73.951557!3d32.793617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f173b9fa76d49%3A0xe5a3e1444de0d2e!2sNizampura%2C%20Lalamusa%2C%20Gujrat%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1718873641234!5m2!1sen!2s" 
                className="w-full h-full border-0" 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Fazilat's Salon Map location"
              />
            </div>
          </div>

          {/* Right Block: Message Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gold-200/30 relative flex flex-col justify-between">
            {/* Success message banner */}
            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 rounded-2xl flex flex-col items-center justify-center p-8 text-center z-20"
                >
                  <BookmarkCheck className="w-18 h-18 text-gold-500 mb-4 animate-bounce" />
                  <h3 className="font-serif text-3xl font-bold text-lux-text mb-2.5">Inquiry Recorded!</h3>
                  <p className="text-sm text-lux-muted leading-relaxed max-w-sm">
                    Thank you, our styling coordinator will review your request and call your phone number shortly to lock in your luxury treatment slots.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <span className="font-mono text-[10px] tracking-widest text-gold-600 bg-gold-50 border border-gold-200/50 px-3.5 py-1 rounded-full uppercase font-bold inline-block mb-4">
                Rapid Reservation
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-lux-text mb-3">Leave a Message</h3>
              <p className="text-xs md:text-sm text-lux-muted leading-relaxed mb-8">
                Tell us which beauty treatment or makeup packages you are interested in. We respond prompt within business hours.
              </p>

              <form onSubmit={handleSubmitContact} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-2">My Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Sana Fatima" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4.5 py-3.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400 focus:bg-white transition-all text-lux-text"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-2">WhatsApp or Phone</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +92 3XX XXXXXXX" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4.5 py-3.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400 focus:bg-white transition-all text-lux-text"
                    />
                  </div>
                </div>

                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-2">Select Treatment Vibe</label>
                  <select 
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4.5 py-3.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400 focus:bg-white text-lux-text"
                  >
                    <option value="Bridal Makeup">Bridal Makeup / Makeover</option>
                    <option value="Party Makeover">Party Makeup</option>
                    <option value="Precision Hair Cutting">Hair Cutting / Styling</option>
                    <option value="Premium Keratin Color">Hair Color / Balancing</option>
                    <option value="Advanced Hydra-Facial">Hydra Facial Skin Treatment</option>
                    <option value="Traditional Henna Art">Royal Mehndi Henna Designs</option>
                    <option value="Manicure Pedicure Spa">Manicure & Pedicure Spa</option>
                  </select>
                </div>

                {/* Messages thoughts */}
                <div>
                  <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-2">My Message (Optional)</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide any custom dates, specific timings or details about family group makeups..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4.5 py-3.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400 focus:bg-white transition-all text-lux-text"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Salon Inquiry</span>
                </button>

              </form>
            </div>
            
            <p className="text-[10px] text-lux-muted mt-6 text-center italic">
              By submitting this message, you request immediate beauty coordination callback.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
