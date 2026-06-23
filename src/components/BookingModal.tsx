import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Smile, CheckCircle, Sparkles, Send } from 'lucide-react';
import { SALON_INFO } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedService = "" }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Bridal Makeup');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:30 AM');
  const [notes, setNotes] = useState('');
  
  const [success, setSuccess] = useState(false);

  // Set selected service whenever modal opens or preset changes
  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService, isOpen]);

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) return;

    // Simulate database booking record hook
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      onClose();
      // Clear values
      setName('');
      setPhone('');
      setDate('');
      setTime('11:30 AM');
      setNotes('');
    }, 4500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Semi-transparent dark blur backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-2xl border border-gold-200/50 shadow-2xl max-w-lg w-full overflow-hidden z-20"
        >
          {/* Header Banner */}
          <div className="bg-lux-cream px-6 py-5 border-b border-gold-200/30 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-gold-400 text-white flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-lux-text uppercase tracking-wider">Book Treatment</h3>
                <p className="text-[10px] text-lux-muted tracking-widest font-mono uppercase">Signature Station</p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gold-50 text-lux-muted hover:text-gold-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 relative">
            
            {/* Show success animation screen */}
            <AnimatePresence>
              {success && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center p-6 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-lux-text mb-2">Appointment Scheduled!</h3>
                  <p className="text-xs md:text-sm text-lux-muted leading-relaxed max-w-xs mb-6">
                    Congratulations, <strong>{name}</strong>! Your luxury treatment session has been registered for:
                  </p>
                  
                  {/* Appointment receipt metadata block */}
                  <div className="bg-lux-cream/70 border border-gold-200/35 p-4 rounded-xl w-full max-w-xs space-y-1 text-xs text-left mb-4">
                    <p className="font-medium text-lux-text"><strong>Service:</strong> {service}</p>
                    <p className="font-medium text-lux-text"><strong>Date:</strong> {date}</p>
                    <p className="font-medium text-lux-text"><strong>Time Slots:</strong> {time}</p>
                    <p className="font-medium text-lux-text"><strong>Phone Number:</strong> {phone}</p>
                  </div>

                  <p className="text-[10px] text-gold-600 font-medium animate-pulse">
                    Our coordinator will call you shortly to authorize final slot timing details!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Form Fields */}
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Select Service Vibe</label>
                <select 
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400"
                >
                  <option value="Hair Cutting">Hair Cutting (Precision layering)</option>
                  <option value="Hair Styling">Hair Styling (Curls / Blowout)</option>
                  <option value="Hair Coloring">Hair Coloring (Balayage highlights)</option>
                  <option value="Hair Treatment">Hair Botox / Keratin therapies</option>
                  <option value="Bridal Makeup">Royal Bridal Transformation</option>
                  <option value="Party Makeup">Glamorous Party Makeup</option>
                  <option value="Engagement Makeup">Soft Engagement Makeovers</option>
                  <option value="Mehndi Makeup">Flawless Mehndi makeups</option>
                  <option value="Hydra Facial">Advanced Hydra Facial treatment</option>
                  <option value="Whitening Facials">High-luminosity Brightening facials</option>
                  <option value="Eyebrow Shaping">Precision Eyebrow & waxing</option>
                  <option value="Traditional Henna Art">Royal Bridal Henna / Mehndi</option>
                  <option value="Manicure Pedicure Spa">Luxurious Mani & Pedi Spa</option>
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Sana Fatima"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* Phone Line */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="e.g. +92 312 6813951"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Preferred Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]} // prevent book in past dates!
                      className="w-full px-4 py-2.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400 text-lux-text"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Preferred Time Slit</label>
                  <select 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400 text-lux-text"
                  >
                    <option value="10:00 AM">10:00 AM (Early slots)</option>
                    <option value="11:30 AM">11:30 AM (Morning slots)</option>
                    <option value="01:00 PM">01:00 PM (Midday slots)</option>
                    <option value="02:30 PM">02:30 PM (Afternoon slots)</option>
                    <option value="04:00 PM">04:00 PM (Sunset slots)</option>
                    <option value="05:30 PM">05:30 PM (Closing slots)</option>
                  </select>
                </div>
              </div>

              {/* Notes / Special queries */}
              <div>
                <label className="block text-xs font-semibold text-lux-text uppercase tracking-wider mb-1">Special Queries (Optional)</label>
                <textarea 
                  rows={2}
                  placeholder="Need custom jewel or veil alignment? Or planning a multi-person bridesmaid booking? Let us know here..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2 bg-lux-cream/20 border border-gold-200/30 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2 pointer-events-auto cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirm Appointment Slot</span>
              </button>

            </form>

            <p className="text-[9px] text-center text-lux-muted leading-normal mt-4 italic">
              * Note: Opening Hours are between 10:00 AM – 6:00 PM. No charges paid on online simulation scheduling.
            </p>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
