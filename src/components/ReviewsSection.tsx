import React from 'react';
import { Star, MessageSquare, CheckCircle, ExternalLink, Sparkles, Quote } from 'lucide-react';
import { REVIEWS, REVIEW_HIGHLIGHTS, BUSINESS_INFO } from '../data/salonData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Background Soft Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A76A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C9A76A]/20 text-[#C9A76A] border border-[#C9A76A]/30 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kundenstimmen & Feedback</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Warum unsere Kunden uns vertrauen
          </h2>

          {/* Rating Hero Card */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-4 p-5 rounded-3xl bg-white/5 border border-[#C9A76A]/40 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="text-4xl font-serif font-bold text-[#C9A76A]">4.9</span>
              <div className="flex flex-col items-start">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-gray-300 font-medium">Basierend auf 379 verifizierten Bewertungen</span>
              </div>
            </div>

            <div className="h-8 w-px bg-gray-700 hidden sm:block" />

            <a
              href={BUSINESS_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9A76A] hover:bg-white text-[#111111] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Auf Treatwell ansehen</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Highlights Badges Row */}
        <div className="mb-14">
          <p className="text-xs text-gray-400 text-center uppercase tracking-widest mb-4 font-semibold">
            Was Kunden an Elbhaar Friseur besonders schätzen:
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto">
            {REVIEW_HIGHLIGHTS.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#C9A76A]/20 border border-white/15 text-xs text-gray-200 transition-colors"
              >
                <CheckCircle className="w-3.5 h-3.5 text-[#C9A76A]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-white/5 border border-gray-800 hover:border-[#C9A76A]/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-[#C9A76A] font-medium">
                    {review.source}
                  </span>
                </div>

                <Quote className="w-6 h-6 text-[#C9A76A]/40 mb-2" />

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">{review.author}</h4>
                  {review.service && (
                    <p className="text-[11px] text-[#C9A76A]">{review.service}</p>
                  )}
                </div>
                <span className="text-[10px] text-gray-500">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
