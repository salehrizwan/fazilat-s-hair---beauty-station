import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import OurWorkSection from './components/OurWorkSection';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FooterExtras from './components/FooterExtras';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Handler to open the booking modal from any section click (e.g. hero, navbar, specific service)
  const handleOpenBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingModalOpen(true);
  };

  return (
    <div className="bg-lux-bg font-sans leading-normal overflow-x-hidden min-h-screen flex flex-col justify-between">
      {/* 1. Introductory Luxury Loading screen */}
      <LoadingScreen />

      {/* 2. Global header navigation */}
      <Header onBookClick={() => handleOpenBooking('')} />

      {/* 3. Outer structure details */}
      <main className="flex-grow">
        {/* Banner with Slides & Location Highlights */}
        <Hero onBookClick={() => handleOpenBooking('')} />

        {/* Brand Mission & Statistics */}
        <About />

        {/* Multi-category Menu item details */}
        <ServicesSection onBookClick={(name) => handleOpenBooking(name)} />

        {/* Display Lookbook Gallery & Lightbox features */}
        <GallerySection />

        {/* Real Completed Hair/Skincare journals */}
        <OurWorkSection />

        {/* Value assertions & Hygiene commitments */}
        <WhyChooseUs />

        {/* Customer reviews and dynamic submission panel */}
        <TestimonialsSection />

        {/* Location Maps & contact messaging inputs */}
        <ContactSection />
      </main>

      {/* 4. Contact Footer with links */}
      <Footer />

      {/* 5. BackToTop and WhatsApp Floaters */}
      <FooterExtras />

      {/* 6. Step-by-Step scheduling popup modal */}
      <BookingModal 
        isOpen={bookingModalOpen} 
        onClose={() => setBookingModalOpen(false)} 
        preselectedService={selectedService}
      />
    </div>
  );
}
