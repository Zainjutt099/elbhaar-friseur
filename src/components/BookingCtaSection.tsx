import React from 'react';
import { Calendar, ExternalLink, Sparkles, Phone, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const BookingCtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#111111] text-white p-8 sm:p-12 lg:p-16 overflow-hidden border border-[#C9A76A]/40 shadow-2xl">
          
          {/* Background Decorative Gold Radial Gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A76A]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A76A]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A76A]/20 text-[#C9A76A] border border-[#C9A76A]/40 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ihr neuer Wunschlook wartet auf Sie</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Ready for Your New Look?
            </h2>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
              Buchen Sie Ihren persönlichen Termin bei Elbhaar Friseur in Hamburg-Eimsbüttel ganz einfach online rund um die Uhr über Treatwell oder rufen Sie uns direkt im Salon an.
            </p>

            {/* Advantages Pills */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-300 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C9A76A]" />
                <span>24/7 Online-Buchung</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C9A76A]" />
                <span>Sofortige Bestätigung</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#C9A76A]" />
                <span>Keine Wartezeiten</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-[#C9A76A] hover:bg-white text-[#111111] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl hover:scale-105"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Online</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-widest transition-all"
              >
                <Phone className="w-4 h-4 text-[#C9A76A]" />
                <span>Telefonisch: {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
