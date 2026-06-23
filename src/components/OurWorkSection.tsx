import { motion } from 'motion/react';
import { Sparkles, Calendar, Heart, ShieldCheck } from 'lucide-react';
import { PROJECTS_DATA } from '../data';

export default function OurWorkSection() {
  return (
    <section className="py-24 bg-lux-cream/25 border-y border-gold-200/10 relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-200/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
            Real Transformations
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
            Our Work Showcase
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-2 mb-4" />
          <p className="text-sm md:text-base text-lux-muted leading-relaxed">
            Take a look at handpicked client journals highlighting recently completed, professional makeovers and hair care solutions designed on GT Road, Lalamusa.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: "easeOut" }}
              className="group flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gold-200/20"
            >
              {/* Left Column: Landscape or Portrait Picture container */}
              <div className="w-full md:w-5/12 relative aspect-[4/3] md:aspect-auto min-h-[220px] overflow-hidden bg-lux-cream">
                <img 
                  src={project.image} 
                  alt={project.serviceName} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Satisfaction Badge directly in the image */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-full px-4 py-1.5 shadow-sm border border-gold-200 flex items-center gap-1.5 z-10 animate-pulse-slow">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-gold-800 font-bold">
                    {project.satisfaction}
                  </span>
                </div>
              </div>

              {/* Right Column: Informative text card metadata */}
              <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  {/* Date line */}
                  <div className="flex items-center gap-1.5 text-lux-muted mb-2 font-mono text-[10px] tracking-wider uppercase">
                    <Calendar className="w-3.5 h-3.5 text-gold-500" />
                    <span>{project.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-lux-text group-hover:text-gold-700 transition-colors mb-3.5">
                    {project.serviceName}
                  </h3>

                  {/* Snippet summary */}
                  <p className="font-sans text-xs md:text-sm text-lux-muted leading-relaxed line-clamp-3 mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Foot indicators */}
                <div className="pt-4 border-t border-gold-100 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="font-sans text-[11px] font-medium text-emerald-700 uppercase tracking-widest">
                    Verified Signature Makeover
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
