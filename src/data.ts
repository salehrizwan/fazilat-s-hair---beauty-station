import { ServiceCategory, GalleryItem, ProjectCardItem, Testimonial } from './types';

// Import local generated premium assets
import salonInterior from './assets/images/salon_interior_luxury_1781960733140.jpg';
import bridalMakeup from './assets/images/bridal_makeup_elegant_1781960753142.jpg';
import hairStyling from './assets/images/hair_styling_expert_1781960776390.jpg';
import hennaArt from './assets/images/henna_art_mehndi_1781960793872.jpg';

export const HERO_SLIDES = [
  {
    image: salonInterior,
    title: "Where Elegance Meets Perfection",
    subtitle: "Experience luxury beauty treatments tailored to reveal your inner radiance.",
  },
  {
    image: bridalMakeup,
    title: "Your Signature Bridal Look",
    subtitle: "Exquisite bridal makeups designed with absolute precision and premium products.",
  },
  {
    image: hairStyling,
    title: "Masterclass Hair Artistry",
    subtitle: "Stunning colors, custom haircuts, and luxurious nourishing treatments.",
  }
];

export { salonInterior, bridalMakeup, hairStyling, hennaArt };

export const SALON_INFO = {
  name: "Fazilat's Hair & Beauty Station",
  tagline: "Enhancing Your Beauty with Elegance and Style",
  address: "Main GT Road, near Old Wild Taste, Nizampura, Lalamusa, Pakistan",
  phone: "+92 312 6813951",
  whatsapp: "923126813951",
  hours: "Sunday – Saturday (10:00 AM – 6:00 PM)",
  about: "Fazilat's Hair & Beauty Station is one of the leading beauty salons in Lalamusa, dedicated to providing high-quality beauty and hair care services. Our mission is to make every client feel confident, beautiful, and special through professional treatments and exceptional customer care."
};

export const INSTANT_STATS = [
  { value: "500+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "1000+", label: "Beauty Treatments" },
  { value: "4.9★", label: "Customer Rating" }
];

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "hair",
    title: "Hair Services",
    description: "Expert hair transformations, styling, and revitalizing care.",
    icon: "Scissors",
    services: [
      { id: "h1", name: "Hair Cutting", description: "Precision layering, high-fashion cuts, and elegant split-end removal suited to your face shape." },
      { id: "h2", name: "Hair Styling", description: "Luxurious blowouts, voluminous waves, glamorous curls, pageants, and high-ups." },
      { id: "h3", name: "Hair Coloring", description: "Premium French balayage, subtle highlights, full-coverage rich tints, and glossing." },
      { id: "h4", name: "Hair Treatment", description: "Deep keratin infusion, repairing protein shields, hair Botox, and intense hydration therapy." }
    ]
  },
  {
    id: "bridal",
    title: "Bridal Services",
    description: "Exceptional luxury makeup packages designed for your special day.",
    icon: "Sparkles",
    services: [
      { id: "b1", name: "Bridal Makeup", description: "The ultimate royal bridal transformation featuring flawless skin prep, HD airbrush look, and detailed eye definition." },
      { id: "b2", name: "Party Makeup", description: "Chic, radiant makeup perfectly tailored for festive parties, celebrations, and evening events." },
      { id: "b3", name: "Engagement Makeup", description: "A elegant, soft-dewy look emphasizing delicate floral notes and romantic elegance." },
      { id: "b4", name: "Mehndi Makeup", description: "Vibrant, playful face-detailing with long-lasting moisture-lock finish for energetic celebrations." }
    ]
  },
  {
    id: "skincare",
    title: "Skin Care",
    description: "Advanced botanical facials and deep hydrating treatments.",
    icon: "Heart",
    services: [
      { id: "s1", name: "Facials", description: "Custom organic pore-cleansing, soothing extracts, and firming collagen masks." },
      { id: "s2", name: "Clean-up", description: "Quick refreshing impurities removal, delicate exfoliation, and cooling cellular hydration." },
      { id: "s3", name: "Whitening Treatment", description: "Deluxe brightening cocktail serums infused with high-potency antioxidants for glowing luster." },
      { id: "s4", name: "Hydra Facial", description: "State-of-the-art multi-step skin resurfacing, deep blackhead extraction, and intense peptide hydration." }
    ]
  },
  {
    id: "hairremoval",
    title: "Hair Removal",
    description: "Gentle, hygienic face and body hair shaping services.",
    icon: "Flower",
    services: [
      { id: "hr1", name: "Waxing", description: "Ultra-soothing organic honey wax formulated for extremely sensitive skin types." },
      { id: "hr2", name: "Threading", description: "High-precision face threading including forehead and upper-lip grooming." },
      { id: "hr3", name: "Eyebrow Shaping", description: "Delicate symmetry alignment designed to frame and lift your natural eyes perfectly." }
    ]
  },
  {
    id: "henna",
    title: "Henna Services",
    description: "Original handcrafted premium organic mehndi art.",
    icon: "Brush",
    services: [
      { id: "hn1", name: "Mehndi Designs", description: "Exquisite contemporary patterns customized for modern geometric or floral styles." },
      { id: "hn2", name: "Hand Henna", description: "Full front-and-back delicate detailing with premium, deep-staining organic henna paste." },
      { id: "hn3", name: "Bridal Henna", description: "Grand high-density traditional royal henna stories extending gracefully up the arms." }
    ]
  },
  {
    id: "spa",
    title: "Spa Services",
    description: "Ultimate indulgence, relaxing massage therapy and nail luxury.",
    icon: "Waves",
    services: [
      { id: "sp1", name: "Manicure", description: "Nurturing hand soak, gentle cuticle shaping, exfoliating golden scrub, and polished topwear." },
      { id: "sp2", name: "Pedicure", description: "Relaxing floral herbal bath, pumice massage, deep heels hydration, and relaxing massage oil." },
      { id: "sp3", name: "Massage", description: "Aromatherapy back and shoulder release massage using customized premium essential oils." },
      { id: "sp4", name: "Hair Spa", description: "Steam hair therapy, intense root treatment, and stress-releasing scalp massage." }
    ]
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g1",
    category: "interior",
    image: salonInterior,
    title: "Luxury Lounge",
    description: "Our high-end, comfortable salon interior with modern golden highlights."
  },
  {
    id: "g2",
    category: "bridal",
    image: bridalMakeup,
    title: "Royal Bride",
    description: "Exquisite Pakistani bridal makeup with flawless gold details."
  },
  {
    id: "g3",
    category: "hair",
    image: hairStyling,
    title: "Signature Blowout",
    description: "Voluminous caramel highlights with bouncy, silky finish."
  },
  {
    id: "g4",
    category: "henna",
    image: hennaArt,
    title: "Bridal Henna Art",
    description: "Intricate, rich deep red mehndi layout on hands."
  },
  // High-quality public placeholders representing salon vibe for secondary items
  {
    id: "g5",
    category: "party",
    image: "https://picsum.photos/seed/makeup-party/800/800",
    title: "Glamorous Evening Makeup",
    description: "Radiant, high-contrast evening look with smoky eyes."
  },
  {
    id: "g6",
    category: "transform",
    image: "https://picsum.photos/seed/haircare/800/800",
    title: "Damaged to Silk",
    description: "Botox therapy transforming dry hair to sleek, mirror-shine silk."
  },
  {
    id: "g7",
    category: "interior",
    image: "https://picsum.photos/seed/salon-station/800/800",
    title: "Beauty Station",
    description: "Mirror alignments and pristine white counter elegance."
  },
  {
    id: "g8",
    category: "henna",
    image: "https://picsum.photos/seed/henna-detail/800/800",
    title: "Hand Mandala Designs",
    description: "Classy circular modern mandala mehndi arts."
  }
];

export const PROJECTS_DATA: ProjectCardItem[] = [
  {
    id: "p1",
    image: bridalMakeup,
    serviceName: "Royal Bridal Transformation",
    description: "Flawless HD airbrush makeup paired with majestic crimson lipstick, high-fashion contour, and traditional heavy jewelry layout.",
    date: "June 15, 2026",
    satisfaction: "100% Satisfied Bride"
  },
  {
    id: "p2",
    image: hairStyling,
    serviceName: "Keratin & Balayage Infusion",
    description: "A gorgeous caramel ombre blend combined with premium deep-conditioning keratin shields for unparalleled luster and bounce.",
    date: "June 12, 2026",
    satisfaction: "Radiant Golden Waves"
  },
  {
    id: "p3",
    image: hennaArt,
    serviceName: "Intricate Bridal Mehndi Suite",
    description: "Custom hand-drawn delicate peacock and mandala patterns extending three-quarters of the arm in traditional crimson dyes.",
    date: "June 10, 2026",
    satisfaction: "Deep Rose Stain Achieved"
  },
  {
    id: "p4",
    image: "https://picsum.photos/seed/glow-facial/800/600",
    serviceName: "Deluxe Hydra-Facial Treatment",
    description: "Advanced peptide infusion, vacuum pore clearing, and high-concentration antioxidant brighteners for a healthy, youthful glow.",
    date: "June 08, 2026",
    satisfaction: "Instant Hydrated Glow"
  }
];

export const REVIEWS_DATA: Testimonial[] = [
  { id: "r1", name: "Ayesha Khan", rating: 5, text: "Amazing bridal makeup and very professional staff. Highly recommend them for your wedding day!", tag: "Verified Bride", date: "June 19, 2026" },
  { id: "r2", name: "Ali Hassan", rating: 5, text: "Excellent service and neat environment. The ambiance is incredibly peaceful and luxurious.", tag: "Regular Client", date: "June 18, 2026" },
  { id: "r3", name: "Sana Fatima", rating: 5, text: "Highly recommended for bridal makeup. They list and tailor every details to your outfit.", tag: "Verified Bride", date: "June 15, 2026" },
  { id: "r4", name: "Muhammad Bilal", rating: 5, text: "Friendly staff and quality services. Cleanliness and hygiene are top-notch.", tag: "Local Guide", date: "June 14, 2026" },
  { id: "r5", name: "Hira Malik", rating: 5, text: "Wonderful experience and beautiful salon. Their high-end hair colors are marvelous.", tag: "Verified Hair Client", date: "June 12, 2026" },
  { id: "r6", name: "Zain Ali", rating: 5, text: "Very professional and affordable prices. Great value for some highly premium care.", tag: "Regular Client", date: "June 09, 2026" },
  { id: "r7", name: "Komal Shah", rating: 5, text: "Outstanding hair treatment services. My damaged strands feels silk-smooth now.", tag: "Hair Botox Client", date: "June 07, 2026" },
  { id: "r8", name: "Ahmad Raza", rating: 5, text: "Excellent customer service. The staff offered welcome beverages and has high courtesy.", tag: "Local Guide", date: "June 04, 2026" },
  { id: "r9", name: "Maryam Noor", rating: 5, text: "Loved the makeup and atmosphere. Very aesthetic place for photography too!", tag: "Party Makeover", date: "June 01, 2026" },
  { id: "r10", name: "Usman Tariq", rating: 5, text: "Highly recommended beauty salon in Lalamusa. Professionalism speaks for itself.", tag: "Regular Patron", date: "May 28, 2025" },
  { id: "r11", name: "Fatima Ahmed", rating: 5, text: "Best beauty salon experience. The customized hydra-facial did wonders to my dry skin.", tag: "Skin Glow Client", date: "May 25, 2025" },
  { id: "r12", name: "Hamza Khan", rating: 5, text: "Great service and skilled staff. Always gentle and clean with grooming procedures.", tag: "Regular Client", date: "May 22, 2025" },
  { id: "r13", name: "Mahnoor Ali", rating: 5, text: "Beautiful interior and excellent makeup. The perfect spot in Lalamusa for party looks.", tag: "Party Makeup", date: "May 19, 2025" },
  { id: "r14", name: "Hassan Javed", rating: 5, text: "Very satisfied with hair styling. Highly attentive barbers and hair masters.", tag: "Groom Care", date: "May 14, 2025" },
  { id: "r15", name: "Eman Sheikh", rating: 5, text: "Professional team and quality products. They didn't compromise on anything.", tag: "Verified Patron", date: "May 10, 2025" }
];
