import React, { useState } from 'react';
import { MapPin, Phone, Calendar, Clock, Mail, Send, Check, ExternalLink, Navigation, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Damen Haarschnitt',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', service: 'Damen Haarschnitt', message: '' });
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8F8F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C9A76A]/30 text-[#C9A76A] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Kontakt & Anfahrt</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight">
            Besuchen Sie Elbhaar Friseur
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
            Zentral gelegen in Hamburg-Eimsbüttel. Wir freuen uns auf Ihren Besuch in der Fruchtallee 108.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Box */}
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#C9A76A] transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#111111] text-[#C9A76A] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#111111] mb-1">Adresse</h4>
                  <p className="text-sm text-gray-700 font-medium">{BUSINESS_INFO.address}</p>
                  <p className="text-xs text-gray-500">{BUSINESS_INFO.city}</p>
                  <p className="text-xs text-gray-500">{BUSINESS_INFO.country}</p>

                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A76A] hover:underline mt-3"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Route in Google Maps öffnen</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Box */}
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#C9A76A] transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#111111] text-[#C9A76A] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#111111] mb-1">Telefonische Beratung</h4>
                  <p className="text-sm font-bold text-[#111111]">{BUSINESS_INFO.phoneFormatted}</p>
                  <p className="text-xs text-gray-500 mt-1">Für Fragen zu Behandlungen oder Terminen</p>

                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A76A] hover:underline mt-3"
                  >
                    <span>Jetzt anrufen</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hours & Booking Box */}
            <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-[#C9A76A] transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#111111] text-[#C9A76A] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h4 className="font-serif font-bold text-base text-[#111111] mb-1">Öffnungszeiten</h4>
                  <p className="text-xs font-bold text-[#C9A76A] mb-2">{BUSINESS_INFO.businessHours}</p>
                  
                  <div className="text-xs text-gray-600 space-y-1 pt-2 border-t border-gray-100">
                    <div className="flex justify-between">
                      <span>Montag – Samstag:</span>
                      <span className="font-semibold text-[#111111]">09:00 – 19:00 Uhr</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sonntag:</span>
                      <span className="font-semibold text-gray-400">Nach Vereinbarung</span>
                    </div>
                  </div>

                  <a
                    href={BUSINESS_INFO.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#C9A76A]" />
                    <span>Termin Buchen (Treatwell)</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Card & Quick Inquiry */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Google Maps Visual Card */}
            <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C9A76A]" />
                  <h4 className="font-serif font-bold text-base text-[#111111]">
                    Standort Fruchtallee 108
                  </h4>
                </div>
                <span className="text-xs text-gray-500 font-mono">Hamburg-Eimsbüttel</span>
              </div>

              {/* Map Canvas Frame */}
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 flex flex-col items-center justify-center text-center p-6">
                <iframe
                  title="Elbhaar Friseur Hamburg Location"
                  src="https://maps.google.com/maps?q=Fruchtallee%20108%2020259%20Hamburg&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0 rounded-xl"
                  loading="lazy"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-gray-600">
                <span>Gut erreichbar mit U-Bahn (U2 Emilienstraße / Christuskirche) & Bus</span>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C9A76A] font-bold hover:underline flex items-center gap-1"
                >
                  <span>Anfahrt planen</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Quick Inquiry Form */}
            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-md">
              <h4 className="font-serif font-bold text-xl text-[#111111] mb-2">
                Schnelle Beratung anfragen
              </h4>
              <p className="text-xs text-gray-500 mb-6">
                Senden Sie uns Ihre Frage direkt. Wir melden uns umgehend bei Ihnen zurück.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-2 animate-in fade-in">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h5 className="font-serif font-bold text-base">Vielen Dank für Ihre Nachricht!</h5>
                  <p className="text-xs text-emerald-700">
                    Wir haben Ihre Anfrage erhalten und werden uns schnellstmöglich bei Ihnen melden.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                        Ihr Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="z.B. Maria Schmidt"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F8F8] border border-gray-200 text-xs text-[#111111] focus:outline-none focus:border-[#C9A76A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                        Telefonnummer
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+49 170 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F8F8F8] border border-gray-200 text-xs text-[#111111] focus:outline-none focus:border-[#C9A76A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                      Wunschbehandlung
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F8F8] border border-gray-200 text-xs text-[#111111] focus:outline-none focus:border-[#C9A76A]"
                    >
                      <option value="Damen – Ansatz Strähnen Folien">Damen – Ansatz Strähnen Folien inkl. L'Oréal</option>
                      <option value="Damen – Ansatz färben Cut & Go">Damen – Ansatz färben Cut & Go</option>
                      <option value="Damen Haarschnitt">Damen Haarschnitt & Styling</option>
                      <option value="Herren Haarschnitt">Herren Haarschnitt</option>
                      <option value="Balayage & Glossing">Balayage & Glossing</option>
                      <option value="Sonstige Beratung">Sonstige Beratung / Frage</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                      Ihre Nachricht
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ihre Fragen, Wunschtermin oder Besonderheiten..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8F8F8] border border-gray-200 text-xs text-[#111111] focus:outline-none focus:border-[#C9A76A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] font-bold text-xs uppercase tracking-widest transition-all shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Anfrage Absenden</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
