import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, User, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { REVIEWS_DATA } from '../data';
import { Testimonial } from '../types';

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Testimonial[]>(REVIEWS_DATA);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [tag, setTag] = useState('Grooming Client');
  
  // Success states
  const [submitted, setSubmitted] = useState(false);
  
  // Custom slider indices
  const [activePage, setActivePage] = useState(0);
  const reviewsPerPage = 3;
  const pageCount = Math.ceil(reviews.length / reviewsPerPage);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newReview: Testimonial = {
      id: `r-custom-${Date.now()}`,
      name: name.trim(),
      rating: rating,
      text: text.trim(),
      tag: tag || 'Grooming Client',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      })
    };

    // Prepend custom review to our state list so they show up first!
    setReviews([newReview, ...reviews]);
    
    // Clear form inputs
    setName('');
    setText('');
    setRating(5);
    setTag('Grooming Client');
    
    // Show success modal or state
    setSubmitted(true);
    setActivePage(0); // Reset slider page to show the newly submitted review at the front!
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  // Get active reviews to show in the paginated grid
  const displayedReviews = reviews.slice(
    activePage * reviewsPerPage,
    (activePage + 1) * reviewsPerPage
  );

  return (
    <section id="reviews" className="py-24 bg-lux-cream/35 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Block: Interactive Testimonial Slider */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div>
              {/* Header Box */}
              <div className="text-left mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
                  Client Diaries
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
                  Loved & Endorsed
                </h2>
                <div className="w-16 h-[2.5px] bg-gold-400 mt-2 mb-4" />
                <p className="text-sm md:text-base text-lux-muted leading-relaxed">
                  Join our list of 500+ happy clients from Lalamusa, Nizampura, and Gujrat who trust us with their hair styling and bridal makeup.
                </p>
              </div>

              {/* Slider Grid */}
              <div className="relative min-h-[360px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePage}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-1 gap-6"
                  >
                    {displayedReviews.map((rev) => (
                      <div 
                        key={rev.id} 
                        className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gold-200/20 relative flex flex-col justify-between group hover:shadow-md transition-shadow"
                      >
                        {/* Quote icon banner background */}
                        <Quote className="w-10 h-10 text-gold-100 absolute top-6 right-6 opacity-60 group-hover:text-gold-200 group-hover:scale-110 transition-transform" />

                        <div>
                          {/* Rating Row */}
                          <div className="flex gap-1 mb-3.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} 
                              />
                            ))}
                          </div>

                          {/* Words */}
                          <p className="font-serif text-sm md:text-base italic text-lux-text leading-relaxed mb-6">
                            "{rev.text}"
                          </p>
                        </div>

                        {/* Customer Row Metadata */}
                        <div className="flex items-center gap-3.5 pt-4 border-t border-gold-100/50">
                          {/* Circular initial profile */}
                          <div className="w-10 h-10 rounded-full bg-gold-50 border border-gold-300 flex items-center justify-center font-serif text-sm font-bold text-gold-700">
                            {rev.name.charAt(0)}
                          </div>
                          <div className="text-left">
                            <h4 className="font-sans font-bold text-sm text-lux-text">{rev.name}</h4>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              {rev.tag && (
                                <span className="font-mono text-[9px] text-gold-600 bg-gold-50 px-2 py-0.5 rounded-full font-bold">
                                  {rev.tag}
                                </span>
                              )}
                              {rev.date && (
                                <span className="text-[10px] text-lux-muted font-sans italic">{rev.date}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Slider Dots */}
            {pageCount > 1 && (
              <div className="flex justify-center md:justify-start gap-2 mt-8 z-20">
                {Array.from({ length: pageCount }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePage(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      activePage === i 
                        ? 'bg-gold-500 w-6' 
                        : 'bg-gold-200 hover:bg-gold-300'
                    }`}
                    aria-label={`Go to reviews slide page ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Block: Interactive Submission Form */}
          <div className="lg:col-span-5 bg-white p-8 rounded-2xl shadow-md border border-gold-200/30 relative">
            
            {/* Form Success Animation */}
            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-lux-text mb-2">Review Published!</h3>
                  <p className="text-xs md:text-sm text-lux-muted leading-relaxed max-w-xs">
                    Thank you so much! Your premium feedback has been successfully published of our station lookbook.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <span className="font-mono text-[10px] tracking-widest text-gold-600 bg-gold-50 border border-gold-200/50 px-3 py-1 rounded-full uppercase font-bold inline-block mb-4">
              Write of our station
            </span>
            <h3 className="font-serif text-2xl font-semibold text-lux-text mb-2">Publish Your Experience</h3>
            <p className="text-xs text-lux-muted leading-relaxed mb-6">
              Your feedback means everything to us. Post your ratings and let Nizampura know about your styling!
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              
              {/* Star Selection Row */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-2">My Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-400 hover:scale-115 transition-transform"
                    >
                      <Star className={`w-7 h-7 ${rating >= star ? 'fill-amber-400' : 'text-gray-200'}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Name field */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1.5">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Ayesha Khan" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/30 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* Service choice tag */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1.5">Service Received</label>
                <select 
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/30 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400 text-lux-text"
                >
                  <option value="Bridal Client">Bridal Makeup</option>
                  <option value="Party Makeover">Party Makeup</option>
                  <option value="Hair Styling Client">Hair Styling / Color</option>
                  <option value="Skin Glow Client">Hydra Facial / Skincare</option>
                  <option value="Henna Client">Traditional Mehndi Designs</option>
                  <option value="Spa Patron">Manicure / Pedicure / Spa</option>
                </select>
              </div>

              {/* Thoughts text */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1.5">Your Thoughts</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Tell others what you loved about our makeup, cozy atmosphere, or staff hospitality..." 
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/30 border border-gold-200/30 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white font-sans font-bold text-xs tracking-wider uppercase py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 "
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Experience</span>
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
