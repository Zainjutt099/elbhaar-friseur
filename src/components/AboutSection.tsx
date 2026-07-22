import React from 'react';
import { Sparkles, Check, Heart, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import { ImagePlaceholderCard } from './ImagePlaceholderCard';

export const AboutSection: React.FC = () => {
  const highlights = [
    "Frische, moderne Wohlfühl-Atmosphäre",
    "Erfahrene & zertifizierte Stylisten",
    "Herzliche & ehrliche Kommunikation",
    "Liebe zu feinsten Details bei jedem Schnitt",
    "Hochwertige L'Oréal Professionnel Produkte",
    "Ausführliche persönliche Erstberatung"
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F8F8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Salon Interior Image Placeholder */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-[#C9A76A]/15 border border-[#C9A76A]/30 -z-10" />
            
            <ImagePlaceholderCard
              id="salon-interior"
              label="Salon Interior Photo"
              aspectRatio="4/3"
              recommendedDimensions="1200 × 900 px"
              description="Echtes Foto der modernen Einrichtung des Elbhaar Friseursalons in der Fruchtallee 108."
              className="shadow-2xl rounded-2xl border border-white"
            />

            {/* Floating Info Overlay Box */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-[#111111] text-white p-5 rounded-2xl border border-[#C9A76A]/40 shadow-xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-[#C9A76A] text-[#111111]">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#C9A76A]">Willkommen bei Elbhaar</h4>
                  <p className="text-[11px] text-gray-300">Ihr Wohlfühl-Salon in Eimsbüttel</p>
                </div>
              </div>
              <p className="text-xs text-gray-300 leading-normal">
                Erleben Sie entspannendes Styling ohne Zeitdruck und mit vollendeter Perfektion.
              </p>
            </div>
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C9A76A]/30 text-[#C9A76A] text-xs font-bold uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Über Elbhaar Friseur</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight leading-tight">
              Ihr Friseursalon für zeitlose Eleganz & echte Handwerkskunst
            </h2>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              Bei <strong>Elbhaar Friseur</strong> in der Fruchtallee 108 in Hamburg-Eimsbüttel dreht sich alles um das Wohlergehen Ihres Haares. Wir verstehen Haare nicht nur als Beruf, sondern als gelebte Leidenschaft.
            </p>

            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              Unser lichtdurchfluteter Salon besticht durch ein frisches, skandinavisch-modernes Ambiente, in dem Sie vom ersten Moment an den Alltag hinter sich lassen können. Ob natürliche Balayage, frische Strähnen oder ein präziser Damen- oder Herrenhaarschnitt – wir nehmen uns Zeit für Sie.
            </p>

            {/* Key Value Points Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="p-1 rounded-full bg-[#C9A76A]/20 text-[#C9A76A] mt-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#111111]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Address & Booking Callout */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                <MapPin className="w-4 h-4 text-[#C9A76A]" />
                <span>{BUSINESS_INFO.address}, {BUSINESS_INFO.city}</span>
              </div>

              <a
                href={BUSINESS_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-semibold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Termin Vereinbaren</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
