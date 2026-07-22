import React from 'react';
import { Calendar, Phone, Star, MapPin, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import { ImagePlaceholderCard } from './ImagePlaceholderCard';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative pt-8 pb-16 lg:py-24 overflow-hidden bg-[#F8F8F8]">
      {/* Soft Luxury Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A76A]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#111111]/5 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C9A76A]/30 text-[#111111] shadow-sm text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C9A76A] animate-pulse" />
              <span className="tracking-wider uppercase text-[11px] text-[#C9A76A] font-bold">
                Elbhaar Friseur Hamburg-Eimsbüttel
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#111111] leading-[1.1]">
              Your Hair. <br />
              <span className="italic font-normal text-[#C9A76A] relative inline-block">
                Our Passion.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#C9A76A]/30" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,15 Q50,0 100,15" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-gray-700 max-w-xl leading-relaxed font-normal">
              Professional Hair Styling, Coloring and Personal Consultation in Hamburg-Eimsbüttel.
            </p>

            {/* Buttons Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 group"
              >
                <Calendar className="w-4 h-4 text-[#C9A76A] group-hover:text-[#111111] transition-colors" />
                <span>Book Appointment</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9A76A] group-hover:text-[#111111] transition-colors" />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-gray-100 text-[#111111] border border-gray-300 hover:border-[#111111] text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#C9A76A]" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-gray-200/80 w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Rating Badge */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="flex flex-col items-center justify-center w-10 h-10 rounded-xl bg-[#C9A76A]/15 text-[#C9A76A] font-bold text-sm">
                  4.9
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-600 font-medium mt-0.5">379 Bewertungen</p>
                </div>
              </div>

              {/* L'Oréal Partner */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#111111] text-[#C9A76A]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111111]">L'Oréal Partner</p>
                  <p className="text-[11px] text-gray-500">Exklusive Salonpflege</p>
                </div>
              </div>

              {/* Location Badge */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#C9A76A]/20 text-[#111111]">
                  <MapPin className="w-5 h-5 text-[#C9A76A]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111111]">Fruchtallee 108</p>
                  <p className="text-[11px] text-gray-500">Hamburg-Eimsbüttel</p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Hero Image Placeholder */}
          <div className="lg:col-span-5 relative">
            {/* Soft decorative golden outline frame */}
            <div className="absolute -inset-3 rounded-3xl border border-[#C9A76A]/40 rotate-1 pointer-events-none" />
            
            <ImagePlaceholderCard
              id="hero-image"
              label="Hero Image (Client Photo)"
              aspectRatio="4/3"
              recommendedDimensions="1920 × 1080 px"
              description="Kundenfoto-Platzhalter für das Haupt-Bannermotiv des Elbhaar Salons in Hamburg-Eimsbüttel."
              className="shadow-2xl rounded-2xl border border-white"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
