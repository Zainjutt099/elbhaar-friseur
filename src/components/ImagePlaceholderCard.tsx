import React, { useRef, useState } from 'react';
import { Camera, Upload, Image as ImageIcon, Sparkles, Trash2, Maximize2, Check, RefreshCw } from 'lucide-react';
import { useImageContext } from '../context/ImageContext';

interface ImagePlaceholderCardProps {
  id: string;
  label: string;
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/4' | '2/1' | 'auto';
  recommendedDimensions?: string;
  description?: string;
  className?: string;
  variant?: 'light' | 'dark' | 'card';
  showUploadTrigger?: boolean;
  altText?: string;
}

export const ImagePlaceholderCard: React.FC<ImagePlaceholderCardProps> = ({
  id,
  label,
  aspectRatio = '16/9',
  recommendedDimensions = '1920 × 1080 px',
  description = 'Hier wird das Originalfoto des Elbhaar Salons eingefügt.',
  className = '',
  variant = 'card',
  showUploadTrigger = true,
  altText
}) => {
  const { getImageUrl, setImageUrl, removeImage, openModal } = useImageContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);

  const customUrl = getImageUrl(id);

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '16/9':
        return 'aspect-[16/9]';
      case '4/3':
        return 'aspect-[4/3]';
      case '1/1':
        return 'aspect-square';
      case '3/4':
        return 'aspect-[3/4]';
      case '2/1':
        return 'aspect-[2/1]';
      default:
        return 'min-h-[280px]';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('Die Datei ist zu groß (max. 10MB). Bitte wählen Sie ein kleineres Bild.');
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        setImageUrl(id, result);
      }
      setIsUploading(false);
    };
    reader.onerror = () => {
      alert('Fehler beim Lesen der Datei.');
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div
        className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${getAspectClass()} ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
        />

        {customUrl ? (
          /* Custom Photo Displayed */
          <div className="relative w-full h-full bg-[#111111]">
            <img
              src={customUrl}
              alt={altText || label}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Active Badge */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111111]/80 backdrop-blur-md text-[#C9A76A] border border-[#C9A76A]/40 text-xs font-medium shadow-sm">
              <Check className="w-3.5 h-3.5 text-[#C9A76A]" />
              <span>Originalfoto aktiv</span>
            </div>

            {/* Hover Actions Overlay */}
            <div
              className={`absolute inset-0 z-20 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent flex flex-col justify-between p-4 transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLightbox(true)}
                  className="p-2 rounded-lg bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-[#111111] transition-colors"
                  title="Vorschau im Großformat"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeImage(id)}
                  className="p-2 rounded-lg bg-red-500/20 backdrop-blur-md hover:bg-red-500 text-red-200 hover:text-white transition-colors"
                  title="Foto entfernen"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between text-white">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C9A76A] font-semibold">{label}</p>
                  <p className="text-sm font-medium opacity-90">Kundenbild hochgeladen</p>
                </div>

                {showUploadTrigger && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9A76A] hover:bg-[#b89558] text-[#111111] text-xs font-semibold transition-colors shadow-md"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Foto wechseln</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Premium Placeholder Design */
          <div
            className={`w-full h-full relative flex flex-col items-center justify-center p-6 text-center border-2 border-dashed transition-all duration-300 ${
              variant === 'dark'
                ? 'bg-[#181818] border-[#C9A76A]/40 text-white'
                : 'bg-white/80 border-[#C9A76A]/30 text-[#111111] hover:border-[#C9A76A]'
            } shadow-sm group-hover:shadow-md`}
          >
            {/* Background Decorative Grid/Patterns */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A76A]/5 via-transparent to-[#111111]/5 pointer-events-none" />
            
            {/* Shimmer light effect */}
            <div className="absolute inset-0 animate-shimmer opacity-30 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center max-w-sm">
              {/* Icon Container with subtle gold glow */}
              <div className="mb-3 p-3.5 rounded-full bg-[#F8F8F8] dark:bg-[#222222] border border-[#C9A76A]/40 text-[#C9A76A] shadow-inner group-hover:scale-110 transition-transform duration-300">
                <Camera className="w-6 h-6" />
              </div>

              {/* Category Tag */}
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C9A76A]/15 text-[#C9A76A] text-[11px] font-semibold tracking-wider uppercase mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Kundenfoto Platzhalter</span>
              </div>

              {/* Main Label */}
              <h4 className="text-base font-serif font-bold tracking-wide text-[#111111] dark:text-white mb-1">
                {label}
              </h4>

              {/* Technical Spec */}
              <p className="text-xs text-[#777777] dark:text-gray-400 font-mono mb-2">
                Format: <span className="text-[#C9A76A] font-semibold">{recommendedDimensions}</span>
              </p>

              {/* Description */}
              <p className="text-xs text-[#555555] dark:text-gray-300 mb-4 line-clamp-2 leading-relaxed">
                {description}
              </p>

              {/* Action Buttons */}
              {showUploadTrigger && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#C9A76A] text-white hover:text-[#111111] text-xs font-medium transition-all shadow-sm hover:shadow-md"
                  >
                    {isUploading ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C9A76A]" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{isUploading ? 'Lädt hoch...' : 'Foto einfügen'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openModal(id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-gray-200 hover:border-[#C9A76A] text-gray-700 hover:text-[#111111] text-xs font-medium transition-colors"
                    title="Vorschau-Manager öffnen"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#C9A76A]" />
                    <span>Manager</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {showLightbox && customUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowLightbox(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-[#C9A76A]/40 bg-[#111111]">
            <img src={customUrl} alt={label} className="w-full h-full object-contain max-h-[85vh]" />
            <div className="p-4 bg-[#111111] text-white flex items-center justify-between border-t border-gray-800">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#C9A76A]">{label}</h3>
                <p className="text-xs text-gray-400">Elbhaar Originalfoto Vorschau</p>
              </div>
              <button
                type="button"
                onClick={() => setShowLightbox(false)}
                className="px-4 py-2 rounded-full bg-[#C9A76A] text-[#111111] font-semibold text-xs hover:bg-white transition-colors"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
