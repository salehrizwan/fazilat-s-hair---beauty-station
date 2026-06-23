import { motion } from 'motion/react';
import { Award, Heart, Sparkles, Smile, ShieldCheck, Flame, Layers } from 'lucide-react';

export default function WhyChooseUs() {
  const values = [
    {
      icon: <Award className="w-6 h-6 text-gold-600" />,
      title: "Professional Staff",
      description: "Our certified hair masters and seasoned skincare cosmetologists undergo global beauty masterclasses continuously."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-gold-600" />,
      title: "Premium Products",
      description: "We strictly apply premium, imported, toxic-free cosmetic suites, healthy natural extracts, and sulfate-free hair cocktails."
    },
    {
      icon: <Flame className="w-6 h-6 text-gold-600" />,
      title: "Affordable Pricing",
      description: "Experience premium, royal, high-class beauty grooming customized precisely to Lalamusa community price comfort lines."
    },
    {
      icon: <Smile className="w-6 h-6 text-gold-600" />,
      title: "Friendly Environment",
      description: "A tranquil sanctuary filled with elegant pastel themes, cozy setups, high hospitality, and stress-releasing music tracks."
    },
    {
      icon: <Heart className="w-6 h-6 text-gold-600" />,
      title: "Customer Satisfaction",
      description: "Every single makeup shade, hair curl bounce, or facial step is previewed and approved strictly with you."
    },
    {
      icon: <Layers className="w-6 h-6 text-gold-600" />,
      title: "Modern Equipment",
      description: "Advanced, safe-certified Hydra facial machinery, steam micro-misters, and high-frequency hair recovery units."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-600" />,
      title: "Clean and Hygienic",
      description: "Disposable facial sheets, hot-oven sterilized cutting scissors, fresh wraps, and continuous salon ozone air sanitizing."
    }
  ];

  return (
    <section className="py-24 bg-lux-bg relative overflow-hidden">
      {/* Visual backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold-50/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-600 font-semibold block mb-2">
            Our Commitments
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-lux-text tracking-tight mb-4">
            Why Choose Our Station?
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-2 mb-4" />
          <p className="text-sm md:text-base text-lux-muted leading-relaxed">
            Discover why Fazilat's is the absolute leading choice of premium bridal beauty and hair care salon excellence in the Nizampura, Lalamusa region.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6.5">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              className="group p-7 bg-white rounded-2xl shadow-sm border border-gold-200/20 hover:border-gold-300 card-luxury flex flex-col justify-between"
            >
              <div>
                <span className="w-12 h-12 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:border-gold-500 transition-colors duration-400 shrink-0">
                  <div className="group-hover:text-white group-hover:scale-110 transition-all duration-400">
                    {item.icon}
                  </div>
                </span>

                <h4 className="font-sans font-bold text-base text-lux-text group-hover:text-gold-700 transition-colors mb-3">
                  {item.title}
                </h4>

                <p className="font-sans text-xs md:text-sm text-lux-muted leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Little bottom accent line */}
              <div className="w-6 h-[2px] bg-gold-300 group-hover:w-12 transition-all duration-300 mt-6" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
