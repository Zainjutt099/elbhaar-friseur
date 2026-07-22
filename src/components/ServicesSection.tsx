import React, { useState } from 'react';
import { Calendar, Sparkles, Clock, ArrowRight, Search, CheckCircle2, Award } from 'lucide-react';
import { SERVICES, SPECIAL_HIGHLIGHT_SERVICES, BUSINESS_INFO } from '../data/salonData';
import { ServiceItem } from '../types';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Alle Leistungen' },
    { id: 'damen', label: 'Damen Styling' },
    { id: 'herren', label: 'Herren Cut' },
    { id: 'farbe', label: 'Farbe & Strähnen' },
    { id: 'pflege', label: 'Pflege & Kuren' }
  ];

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C9A76A]/15 text-[#C9A76A] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exklusive Behandlungen</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Unsere Leistungen & Preise
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
            Hochwertige Friseurkunst mit L'Oréal Professionnel Markenprodukten. Wählen Sie Ihre gewünschte Behandlung und buchen Sie direkt online über Treatwell.
          </p>
        </div>

        {/* SPECIAL HIGHLIGHT SERVICES BANNER */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-[#C9A76A]" />
            <h3 className="font-serif text-xl font-bold text-[#111111] uppercase tracking-wider">
              Besondere Highlight-Angebote
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPECIAL_HIGHLIGHT_SERVICES.map((highlight) => (
              <div
                key={highlight.id}
                className="relative overflow-hidden p-8 rounded-3xl bg-[#111111] text-white border-2 border-[#C9A76A] shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
              >
                {/* Background Golden Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A76A]/10 rounded-full blur-2xl pointer-events-none" />

                {/* Tag Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#C9A76A] text-[#111111] text-xs font-bold uppercase tracking-wider">
                    {highlight.highlightTag}
                  </span>
                  <span className="text-xs text-[#C9A76A] font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {highlight.duration}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#C9A76A] transition-colors">
                    {highlight.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
                    {highlight.description}
                  </p>
                </div>

                {/* Bottom Row: Price & Booking */}
                <div className="pt-6 border-t border-gray-800 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-medium">Preis</span>
                    <p className="text-2xl font-serif font-bold text-[#C9A76A]">{highlight.price}</p>
                  </div>

                  <a
                    href={BUSINESS_INFO.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A76A] hover:bg-white text-[#111111] text-xs font-bold uppercase tracking-wider transition-all shadow-md group-hover:scale-105"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Termin Buchen</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-200">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#111111] text-white shadow-md'
                    : 'bg-[#F8F8F8] text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Behandlung suchen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F8F8F8] border border-gray-200 text-xs text-[#111111] focus:outline-none focus:border-[#C9A76A]"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>

        </div>

        {/* All Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl bg-[#F8F8F8] border border-gray-100 hover:border-[#C9A76A]/40 transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <span className="uppercase tracking-wider font-semibold text-[#C9A76A]">
                    {service.category}
                  </span>
                  {service.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {service.duration}
                    </span>
                  )}
                </div>

                <h4 className="font-serif text-lg font-bold text-[#111111] mb-2 group-hover:text-[#C9A76A] transition-colors">
                  {service.title}
                </h4>

                <p className="text-xs text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-500 uppercase">Preis</span>
                  <p className="text-lg font-bold font-serif text-[#111111]">{service.price}</p>
                </div>

                <a
                  href={BUSINESS_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-semibold transition-all shadow-sm"
                >
                  <span>Buchen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
