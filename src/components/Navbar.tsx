import React, { useState, useEffect } from 'react';
import { Phone, Calendar, MapPin, Clock, Menu, X, Sparkles, Scissors, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import { useImageContext } from '../context/ImageContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openModal, uploadedCount } = useImageContext();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Start', href: '#hero' },
    { label: 'Vorteile', href: '#vorteile' },
    { label: 'Über Uns', href: '#about' },
    { label: 'Leistungen & Preise', href: '#services' },
    { label: 'Bewertungen', href: '#reviews' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Kontakt & Anfahrt', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement & Quick Info Bar */}
      <div className="bg-[#111111] text-white text-xs border-b border-[#C9A76A]/20 py-2 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#C9A76A] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C9A76A]" />
              <span>{BUSINESS_INFO.address}, {BUSINESS_INFO.city}</span>
            </a>

            <div className="flex items-center gap-1.5 text-gray-300">
              <Clock className="w-3.5 h-3.5 text-[#C9A76A]" />
              <span>{BUSINESS_INFO.businessHours}</span>
            </div>

            <div className="flex items-center gap-1 text-[#C9A76A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>L'Oréal Professionnel Partner Salon</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-1.5 font-semibold text-white hover:text-[#C9A76A] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A76A]" />
              <span>{BUSINESS_INFO.phoneFormatted}</span>
            </a>

            <button
              onClick={() => openModal()}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C9A76A]/20 border border-[#C9A76A]/40 text-[#C9A76A] hover:bg-[#C9A76A] hover:text-[#111111] font-medium transition-all"
            >
              <Sparkles className="w-3 h-3" />
              <span>Foto-Platzhalter ({uploadedCount}/8 belegt)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white/80 dark:bg-[#111111]/80 backdrop-blur-sm py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="p-2 rounded-xl bg-[#111111] text-[#C9A76A] group-hover:bg-[#C9A76A] group-hover:text-[#111111] transition-all duration-300 shadow-sm">
              <Scissors className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#111111] uppercase leading-none">
                Elbhaar
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#C9A76A] font-semibold mt-0.5">
                Friseur Hamburg
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-wider text-[#111111] hover:text-[#C9A76A] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C9A76A] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-300 hover:border-[#111111] text-[#111111] text-xs font-semibold transition-all hover:bg-gray-50"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A76A]" />
              <span>Anrufen</span>
            </a>

            <a
              href={BUSINESS_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-semibold uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C9A76A] group-hover:text-[#111111]" />
              <span>Termin buchen</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          </div>

          {/* Mobile Menu Trigger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={BUSINESS_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden px-3 py-1.5 rounded-full bg-[#111111] text-[#C9A76A] text-xs font-semibold"
            >
              Buchen
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-gray-100 text-[#111111] hover:bg-gray-200 focus:outline-none"
              aria-label="Hauptmenü"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200 shadow-xl">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#111111] hover:text-[#C9A76A] py-2 border-b border-gray-100"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#111111] text-white font-semibold text-xs uppercase tracking-wider"
              >
                <Calendar className="w-4 h-4 text-[#C9A76A]" />
                <span>Online Termin Buchen (Treatwell)</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-300 text-[#111111] font-semibold text-xs"
              >
                <Phone className="w-4 h-4 text-[#C9A76A]" />
                <span>Anrufen: {BUSINESS_INFO.phoneFormatted}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#C9A76A]/15 text-[#C9A76A] text-xs font-semibold"
              >
                <Sparkles className="w-4 h-4" />
                <span>Kunden-Foto-Manager öffnen</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
