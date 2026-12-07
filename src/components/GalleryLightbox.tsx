import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/cafeData';
import type { TranslationBundle } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  t: TranslationBundle['gallery'];
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  t,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null) return null;

  const current = items[activeIndex];
  if (!current) return null;

  const translatedItem = t.items[current.id];
  const displayTitle = translatedItem?.title ?? current.title;
  const displayCaption = translatedItem?.caption ?? current.caption;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141312]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.lightbox.close}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() =>
          onNavigate((activeIndex - 1 + items.length) % items.length)
        }
        aria-label={t.lightbox.previous}
        className="hidden sm:inline-flex absolute left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="max-w-4xl w-full flex flex-col items-center">
        <div className="w-full max-h-[72vh] overflow-hidden rounded-lg bg-[#1E1C1A]">
          <ResilientImage
            src={current.src}
            alt={current.alt}
            fallbackTitle={displayTitle}
            className="w-full h-full max-h-[72vh] object-contain mx-auto"
          />
        </div>
        <div className="mt-4 text-center text-[#F8F8F6] max-w-xl">
          <p className="font-serif text-2xl font-medium">{displayTitle}</p>
          <p className="text-sm text-[#D6D3CD] mt-1">{displayCaption}</p>
          <div className="flex items-center justify-center gap-4 mt-3 sm:hidden">
            <button
              type="button"
              onClick={() =>
                onNavigate((activeIndex - 1 + items.length) % items.length)
              }
              className="px-3 py-1.5 text-xs bg-white/10 text-white rounded-md"
            >
              {t.lightbox.prevMobile}
            </button>
            <span className="text-xs text-[#A8A39B] tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              className="px-3 py-1.5 text-xs bg-white/10 text-white rounded-md"
            >
              {t.lightbox.nextMobile}
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate((activeIndex + 1) % items.length)}
        aria-label={t.lightbox.next}
        className="hidden sm:inline-flex absolute right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

export default GalleryLightbox;
