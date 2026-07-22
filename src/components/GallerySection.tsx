import React, { useState } from 'react';
import { Sparkles, Camera, Filter, CheckCircle, Info } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';
import { ImagePlaceholderCard } from './ImagePlaceholderCard';
import { useImageContext } from '../context/ImageContext';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { openModal } = useImageContext();

  const categories = [
    { id: 'all', label: 'Alle Galerie-Fotos' },
    { id: 'salon', label: 'Salon Interior' },
    { id: 'coloring', label: 'Haarfärbung' },
    { id: 'cuts', label: 'Haarschnitte' },
    { id: 'before_after', label: 'Vorher / Nachher' },
    { id: 'products', label: 'L\'Oréal Produkte' },
    { id: 'team', label: 'Team' },
    { id: 'result', label: 'Kundenergebnisse' }
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F8F8F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C9A76A]/30 text-[#C9A76A] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
            <Camera className="w-3.5 h-3.5" />
            <span>Foto Galerie & Inspiration</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Eindrücke aus dem Elbhaar Salon
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
            Hier fügt der Salon-Inhaber in Kürze die echten Originalfotos von Räumlichkeiten, Frisuren und Farbergebnissen ein. Sie können diese Platzhalter schon jetzt interaktiv testen!
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A76A]/10 text-[#C9A76A] text-xs font-semibold">
            <Info className="w-4 h-4" />
            <span>Klicken Sie auf ein Foto, um eigene Bilder hochzuladen oder im Manager zu verwalten.</span>
            <button
              onClick={() => openModal()}
              className="underline hover:text-[#111111] transition-colors ml-1"
            >
              Manager öffnen
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#111111] text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-[#C9A76A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex flex-col space-y-2">
              <ImagePlaceholderCard
                id={item.id}
                label={item.placeholderLabel}
                aspectRatio={item.recommendedAspect}
                recommendedDimensions={item.recommendedResolution}
                description={item.description}
                className="shadow-md rounded-2xl bg-white border border-gray-200"
              />
              <div className="px-1">
                <h4 className="font-serif font-bold text-sm text-[#111111]">{item.title}</h4>
                <p className="text-[11px] text-gray-500">{item.defaultCaption}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
