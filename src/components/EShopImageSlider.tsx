import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Layers, Tag } from 'lucide-react';
import { EShopSliderConfig } from '../data/eshopData';

interface EShopImageSliderProps {
  images?: string[];
  fallbackImage?: string;
  alt: string;
  className?: string;
  aspectRatioClass?: string;
  autoSlideIntervalMs?: number;
  showDots?: boolean;
  showCounter?: boolean;
  showCaption?: boolean;
  allowManualControls?: boolean;
  enableAutoPlay?: boolean;
  objectFitClass?: string;
  sliderConfig?: EShopSliderConfig;
  captions?: string[];
  onImageClick?: () => void;
}

export const EShopImageSlider: React.FC<EShopImageSliderProps> = ({
  images = [],
  fallbackImage,
  alt,
  className = '',
  aspectRatioClass = 'aspect-[4/3]',
  autoSlideIntervalMs = 3500,
  showDots = true,
  showCounter = true,
  showCaption = true,
  allowManualControls = true,
  enableAutoPlay = true,
  objectFitClass = 'object-cover',
  sliderConfig,
  captions,
  onImageClick
}) => {
  // Normalize and apply maxImages limit if configured
  const validImages = useMemo(() => {
    let list = (images || []).filter(img => typeof img === 'string' && img.trim().length > 0);
    if (list.length === 0 && fallbackImage) {
      list.push(fallbackImage);
    }
    if (list.length === 0) {
      list.push('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80');
    }

    // Apply maxImages limit from sliderConfig if configured
    if (sliderConfig?.maxImages && sliderConfig.maxImages > 0) {
      list = list.slice(0, sliderConfig.maxImages);
    }

    return list;
  }, [images, fallbackImage, sliderConfig?.maxImages]);

  // Determine aspect ratio class: prefer sliderConfig, then prop default
  const resolvedAspectRatioClass = useMemo(() => {
    if (sliderConfig?.aspectRatio) {
      switch (sliderConfig.aspectRatio) {
        case '1/1':
          return 'aspect-square';
        case '16/9':
          return 'aspect-video';
        case '3/4':
          return 'aspect-[3/4]';
        case '4/3':
          return 'aspect-[4/3]';
        default:
          return 'aspect-[4/3]';
      }
    }
    return aspectRatioClass;
  }, [sliderConfig?.aspectRatio, aspectRatioClass]);

  // Determine slide interval speed in ms: prefer sliderConfig.speedSeconds
  const effectiveIntervalMs = useMemo(() => {
    if (sliderConfig?.speedSeconds && sliderConfig.speedSeconds > 0) {
      return sliderConfig.speedSeconds * 1000;
    }
    return autoSlideIntervalMs;
  }, [sliderConfig?.speedSeconds, autoSlideIntervalMs]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Keep index within bounds if images array changes
  useEffect(() => {
    if (currentIndex >= validImages.length) {
      setCurrentIndex(0);
    }
  }, [validImages.length, currentIndex]);

  // Auto-slide effect
  useEffect(() => {
    if (!enableAutoPlay || validImages.length <= 1 || isHovered) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % validImages.length);
    }, effectiveIntervalMs);

    return () => clearInterval(timer);
  }, [validImages.length, isHovered, enableAutoPlay, effectiveIntervalMs]);

  const goToNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex(prev => (prev + 1) % validImages.length);
  };

  const goToPrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex(prev => (prev - 1 + validImages.length) % validImages.length);
  };

  const goToIndex = (idx: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex(idx);
  };

  // Mobile touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    setTouchStartX(null);
  };

  const hasMultiple = validImages.length > 1;

  // Retrieve caption for current slide (if configured)
  const currentCaption = useMemo(() => {
    if (sliderConfig?.captions && sliderConfig.captions[currentIndex]) {
      return sliderConfig.captions[currentIndex].trim();
    }
    if (captions && captions[currentIndex]) {
      return captions[currentIndex].trim();
    }
    return '';
  }, [sliderConfig?.captions, captions, currentIndex]);

  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-950 select-none group/slider ${resolvedAspectRatioClass} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={onImageClick}
    >
      {/* Stacked Images with crossfade transition */}
      {validImages.map((src, idx) => {
        const isActive = idx === currentIndex;
        return (
          <img
            key={`${src.slice(0, 32)}-${idx}`}
            src={src}
            alt={`${alt} - Foto ${idx + 1}`}
            className={`absolute inset-0 h-full w-full ${objectFitClass} transition-opacity duration-700 ease-in-out will-change-opacity ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
            }`}
            loading={idx === 0 ? 'eager' : 'lazy'}
            onError={(e: any) => {
              e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80';
            }}
          />
        );
      })}

      {/* Manual Previous Button */}
      {hasMultiple && allowManualControls && (
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Foto Sebelumnya"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-75 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all duration-200 cursor-pointer shadow-md active:scale-95 hover:scale-105"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}

      {/* Manual Next Button */}
      {hasMultiple && allowManualControls && (
        <button
          type="button"
          onClick={goToNext}
          aria-label="Foto Berikutnya"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-75 sm:opacity-0 sm:group-hover/slider:opacity-100 transition-all duration-200 cursor-pointer shadow-md active:scale-95 hover:scale-105"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}

      {/* Counter Badge on Top-Right */}
      {hasMultiple && showCounter && (
        <div className="absolute top-2.5 right-2.5 z-20 pointer-events-none">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold shadow-md">
            <Layers className="h-2.5 w-2.5 text-emerald-400" />
            <span>{currentIndex + 1}/{validImages.length}</span>
          </span>
        </div>
      )}

      {/* Slide Text Caption Badge (Positioned at bottom center, above dots) */}
      {showCaption && currentCaption && (
        <div className="absolute bottom-8 left-2 right-2 sm:left-3 sm:right-3 z-20 pointer-events-none flex justify-center">
          <div className="inline-flex items-center gap-1.5 max-w-[94%] px-2.5 py-1 rounded-lg bg-black/85 backdrop-blur-md border border-emerald-500/40 text-emerald-200 text-[10.5px] sm:text-xs font-semibold shadow-xl truncate animate-in fade-in slide-in-from-bottom-1 duration-200">
            <Tag className="h-3 w-3 text-emerald-400 shrink-0" />
            <span className="truncate">{currentCaption}</span>
          </div>
        </div>
      )}

      {/* Indicator Dots */}
      {hasMultiple && showDots && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
          {validImages.map((_, dotIdx) => {
            const isDotActive = dotIdx === currentIndex;
            return (
              <button
                key={dotIdx}
                type="button"
                onClick={(e) => goToIndex(dotIdx, e)}
                aria-label={`Lihat foto ${dotIdx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isDotActive
                    ? 'w-4 h-1.5 bg-emerald-400 shadow-sm shadow-emerald-400/50'
                    : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
