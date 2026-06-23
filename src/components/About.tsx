import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Sparkles, Award, ShieldCheck, Heart } from 'lucide-react';
import { SALON_INFO, INSTANT_STATS, salonInterior } from '../data';

// Simple Counting hook for luxury animated counters
function AnimatedCount({ targetValue, suffix = "" }: { targetValue: string, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Extract numerical value from string e.g. "500+" -> 500, "5+" -> 5, "4.9" -> 4.9
    const num = parseFloat(targetValue.replace(/[^\d.]/g, ''));
    if (isNaN(num)) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;
    const increment = num / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [targetValue]);

  // Format output nicely
  if (targetValue.includes('★')) {
    return <span>{count.toFixed(1)}{suffix}★</span>;
  }
  return <span>{Math.floor(count)}{suffix}+</span>;
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-lux-bg relative overflow-hidden">
      {/* Decorative floral/golden glow background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-lux-blush/60 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Luxurious Image composition */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl border border-gold-200/40 group gold-border-glow"
            >
              <div className="absolute inset-0 bg-gold-900/10 z-10 group-hover:bg-transparent transition-all duration-500" />
              <img 
                src={salonInterior} 
                alt="Salon Interior" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Elegant floating tag */}
              <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-gold-200/50 shadow-lg text-center">
                <p className="font-serif italic text-gold-700 text-sm">"Exceptional care and professional pampering for your authentic hair and skin."</p>
              </div>
            </motion.div>
          </div>

          {/* Right Block: Content narrative and counters */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Header tags */}
            <div className="text-left mb-6">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
                Welcome to Fazilat's
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-lux-text tracking-tight mb-4">
                Redefining Elegance <br />
                <span className="italic font-light text-gold-600">and Modern Artistry</span>
              </h2>
              <div className="w-16 h-[2.5px] bg-gold-400 mt-2" />
            </div>

            {/* About Main Narrative */}
            <p className="font-sans text-lux-muted leading-relaxed text-sm md:text-base mb-8">
              {SALON_INFO.about} We believe hair styling, bridal makeup, skin nourishment, and henna are not just standard services—they are custom forms of personal expression. 
              Our salon is a sanctuary of pampering, designed to provide a serene experience where we use only international premium-grade cosmetics and advanced hair-nourishing serums.
            </p>

            {/* Crucial highlights with beautiful check icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0">
                  <Award className="w-4.5 h-4.5 text-gold-600" />
                </span>
                <div>
                  <h4 className="font-sans font-bold text-sm text-lux-text">Elite Salon Masters</h4>
                  <p className="text-xs text-lux-muted mt-0.5">Years of hair treatment & skincare expertise.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4.5 h-4.5 text-gold-600" />
                </span>
                <div>
                  <h4 className="font-sans font-bold text-sm text-lux-text">Hygienic Environment</h4>
                  <p className="text-xs text-lux-muted mt-0.5">Strict sanitized sets, disposable accessories.</p>
                </div>
              </div>
            </div>

            {/* Statistics Row - Animated counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-lux-cream/70 rounded-2xl border border-gold-200/20">
              {INSTANT_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-gold-700 tracking-tight">
                    <AnimatedCount targetValue={stat.value} />
                  </h3>
                  <p className="font-sans text-xs text-lux-muted uppercase tracking-wider mt-1.5 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
