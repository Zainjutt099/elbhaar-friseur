import React from 'react';
import { Scissors, Phone, MapPin, Calendar, Clock, Instagram, Facebook, Sparkles, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import { useImageContext } from '../context/ImageContext';

export const Footer: React.FC = () => {
  const { openModal, uploadedCount } = useImageContext();

  return (
    <footer className="bg-[#111111] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#C9A76A] text-[#111111]">
                <Scissors className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-white uppercase leading-none">
                  Elbhaar
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C9A76A] font-semibold mt-0.5">
                  Friseur Hamburg
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Exklusive Friseurkunst, professionelle Farbtechniken und ehrliche Typberatung in Hamburg-Eimsbüttel. L'Oréal Professionnel Partner Salon.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#C9A76A] text-gray-300 hover:text-[#111111] transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#C9A76A] text-gray-300 hover:text-[#111111] transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#C9A76A] text-gray-300 hover:text-[#111111] transition-colors"
                title="Treatwell Profil"
              >
                <Calendar className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C9A76A] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Startseite</a></li>
              <li><a href="#vorteile" className="hover:text-white transition-colors">Ihre Vorteile</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Über Uns</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Leistungen & Preise</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Bewertungen</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Kontakt & Anfahrt</a></li>
            </ul>
          </div>

          {/* Col 3: Business Info */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C9A76A] uppercase tracking-wider">
              Kontakt
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A76A] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}, {BUSINESS_INFO.city}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A76A] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phoneFormatted}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C9A76A] shrink-0" />
                <a
                  href={BUSINESS_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline"
                >
                  Treatwell Online-Buchung
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Opening Hours & Client Photo Mode */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#C9A76A] uppercase tracking-wider">
              Öffnungszeiten
            </h4>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-gray-800 text-xs text-gray-300 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#C9A76A] font-semibold mb-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{BUSINESS_INFO.businessHours}</span>
              </div>
              <p>Mo – Sa: 09:00 – 19:00 Uhr</p>
              <p className="text-gray-500">So: Nach Vereinbarung</p>
            </div>

            <button
              onClick={() => openModal()}
              className="w-full mt-2 flex items-center justify-center gap-1.5 p-2.5 rounded-xl bg-[#C9A76A]/20 hover:bg-[#C9A76A] border border-[#C9A76A]/40 text-[#C9A76A] hover:text-[#111111] text-xs font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Foto-Manager ({uploadedCount}/8 Fotos belegt)</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Elbhaar Friseur Hamburg. Alle Rechte vorbehalten.</p>

          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-gray-300 transition-colors">Impressum</a>
            <a href="#hero" className="hover:text-gray-300 transition-colors">Datenschutz</a>
            <a href="#hero" className="hover:text-gray-300 transition-colors">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
