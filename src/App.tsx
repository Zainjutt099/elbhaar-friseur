import React from 'react';
import { ImageProvider, useImageContext } from './context/ImageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { BookingCtaSection } from './components/BookingCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ClientImageModal } from './components/ClientImageModal';
import { Sparkles, Calendar, Phone } from 'lucide-react';
import { BUSINESS_INFO } from './data/salonData';

const MainContent: React.FC = () => {
  const { openModal, uploadedCount } = useImageContext();

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#111111] flex flex-col font-sans selection:bg-[#C9A76A] selection:text-white">
      {/* Sticky Header Navbar */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-1">
        <HeroSection />
        <WhyChooseSection />
        <AboutSection />
        <ServicesSection />
        <ReviewsSection />
        <GallerySection />
        <BookingCtaSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Client Photo Assistant Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-2">
        <a
          href={BUSINESS_INFO.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-wider shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          <Calendar className="w-4 h-4 text-[#C9A76A]" />
          <span className="hidden sm:inline">Termin Buchen</span>
        </a>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white text-[#111111] border border-[#C9A76A] shadow-lg hover:bg-[#111111] hover:text-[#C9A76A] text-xs font-semibold transition-all group"
          title="Kunden-Foto-Manager öffnen"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C9A76A] group-hover:animate-spin" />
          <span className="text-[11px]">Kunden-Fotos ({uploadedCount}/8)</span>
        </button>
      </div>

      {/* Client Image Management Modal */}
      <ClientImageModal />
    </div>
  );
};

export default function App() {
  return (
    <ImageProvider>
      <MainContent />
    </ImageProvider>
  );
}
