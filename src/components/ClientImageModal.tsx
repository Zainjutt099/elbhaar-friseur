import React, { useState } from 'react';
import { X, Upload, Trash2, Check, RefreshCw, Image as ImageIcon, Sparkles, AlertCircle, Info } from 'lucide-react';
import { useImageContext } from '../context/ImageContext';
import { IMAGE_SPECS } from '../data/salonData';

export const ClientImageModal: React.FC = () => {
  const {
    isModalOpen,
    closeModal,
    customImages,
    setImageUrl,
    removeImage,
    resetAllImages,
    uploadedCount
  } = useImageContext();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [urlInputs, setUrlInputs] = useState<{ [key: string]: string }>({});

  if (!isModalOpen) return null;

  const handleUrlSubmit = (id: string) => {
    const url = urlInputs[id]?.trim();
    if (url) {
      setImageUrl(id, url);
      setUrlInputs((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const handleBatchUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Map files sequentially to placeholders without custom images
    const emptySpecs = IMAGE_SPECS.filter((spec) => !customImages[spec.id]);
    Array.from(files).forEach((file: File, index: number) => {
      if (index < emptySpecs.length) {
        const spec = emptySpecs[index];
        const reader = new FileReader();
        reader.onload = (event) => {
          const result = event.target?.result as string;
          if (result) {
            setImageUrl(spec.id, result);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#F8F8F8] text-[#111111] rounded-3xl shadow-2xl border border-[#C9A76A]/40 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-[#111111] text-white flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-[#C9A76A]/20 text-[#C9A76A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-xl text-[#C9A76A] flex items-center gap-2">
                Elbhaar Foto-Manager
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white font-sans font-normal">
                  Kunden-Modus
                </span>
              </h2>
              <p className="text-xs text-gray-400">
                Laden Sie hier Ihre echten Salon-Fotos hoch. Alle Plätze aktualisieren sich sofort live.
              </p>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-[#C9A76A]/10 border-b border-[#C9A76A]/30 px-6 py-3 flex items-start sm:items-center justify-between gap-4 text-xs text-[#111111]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#C9A76A] shrink-0" />
            <span>
              <strong>Status:</strong> {uploadedCount} von {IMAGE_SPECS.length} Foto-Platzhaltern mit Originalbildern belegt.
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {uploadedCount > 0 && (
              <button
                onClick={resetAllImages}
                className="flex items-center gap-1 text-red-600 hover:text-red-700 font-semibold underline"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Alle zurücksetzen
              </button>
            )}
          </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {IMAGE_SPECS.map((spec) => {
              const currentImage = customImages[spec.id];

              return (
                <div
                  key={spec.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    currentImage
                      ? 'bg-white border-[#C9A76A] shadow-md'
                      : 'bg-white/60 border-gray-200 hover:border-[#C9A76A]/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A76A]">
                        {spec.category}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-[#111111]">{spec.label}</h4>
                      <p className="text-[11px] text-gray-500 font-mono">Empfohlen: {spec.dimensions}</p>
                    </div>

                    {currentImage ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                        <Check className="w-3 h-3" />
                        Aktiv
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">
                        <AlertCircle className="w-3 h-3" />
                        Platzhalter
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Preview if uploaded */}
                  {currentImage ? (
                    <div className="relative my-3 aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 border">
                      <img src={currentImage} alt={spec.label} className="w-full h-full object-cover" />
                      <button
                        onClick={() => removeImage(spec.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors shadow"
                        title="Foto entfernen"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-600 my-2 line-clamp-2 leading-relaxed">
                      {spec.description}
                    </p>
                  )}

                  {/* Input Controls */}
                  <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2">
                    <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-semibold transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{currentImage ? 'Neues Foto hochladen' : 'Foto hochladen'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (ev) => {
                              const res = ev.target?.result as string;
                              if (res) setImageUrl(spec.id, res);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>

                    <div className="flex gap-1 flex-1">
                      <input
                        type="url"
                        placeholder="Bild-URL einfügen..."
                        value={urlInputs[spec.id] || ''}
                        onChange={(e) => setUrlInputs({ ...urlInputs, [spec.id]: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-[#C9A76A]"
                      />
                      <button
                        onClick={() => handleUrlSubmit(spec.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-gray-200 hover:bg-[#C9A76A] hover:text-white text-xs font-semibold transition-colors"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-gray-200 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Alle hochgeladenen Fotos bleiben lokal in Ihrem Browser gespeichert.
          </p>
          <button
            onClick={closeModal}
            className="px-6 py-2 rounded-full bg-[#C9A76A] hover:bg-[#b89558] text-[#111111] font-semibold text-xs transition-colors shadow-md"
          >
            Fertig & Vorschau prüfen
          </button>
        </div>

      </div>
    </div>
  );
};
