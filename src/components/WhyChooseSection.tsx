import React from 'react';
import {
  MessageSquare,
  Sparkles,
  Award,
  Scissors,
  UserCheck,
  Heart,
  ShieldCheck,
  CheckCircle,
  LucideIcon
} from 'lucide-react';
import { ADVANTAGES } from '../data/salonData';

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  Sparkles,
  Award,
  Scissors,
  UserCheck,
  Heart,
  ShieldCheck,
  CheckCircle
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="vorteile" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C9A76A]/15 text-[#C9A76A] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ihre Vorteile bei Elbhaar</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Warum Kunden Elbhaar Friseur lieben
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed font-normal">
            Exzellente Handwerkskunst, ehrliche Typberatung und wohlthuendes Wohlfühl-Ambiente im Herzen von Hamburg-Eimsbüttel.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES.map((item, idx) => {
            const IconComponent = iconMap[item.iconName] || Sparkles;

            return (
              <div
                key={item.id}
                className="group relative p-7 rounded-2xl bg-[#F8F8F8] border border-gray-100 hover:border-[#C9A76A]/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Top Corner Card Number */}
                <div className="absolute top-5 right-5 text-2xl font-serif font-bold text-gray-200 group-hover:text-[#C9A76A]/30 transition-colors">
                  0{idx + 1}
                </div>

                <div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-xl bg-white text-[#C9A76A] border border-[#C9A76A]/20 flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#111111] group-hover:text-[#C9A76A] transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg font-bold text-[#111111] mb-2 group-hover:text-[#C9A76A] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Gold Line */}
                <div className="w-8 h-0.5 bg-[#C9A76A]/40 group-hover:w-full transition-all duration-500 mt-6" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
