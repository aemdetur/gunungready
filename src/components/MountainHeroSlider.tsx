import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MapPin,
  Compass,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../GUIDE/DataContext';

export interface MountainHeroSliderProps {
  onExploreMountain?: (mountainId: string) => void;
  onAuditMountain?: (mountainId: string) => void;
}

export const MountainHeroSlider: React.FC<MountainHeroSliderProps> = ({
  onExploreMountain,
  onAuditMountain
}) => {
  const { language, t } = useLanguage();
  const { heroSliderConfig, mountains } = useData();

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Active slides based on user configuration and max slide limit
  const activeSlides = useMemo(() => {
    const list = heroSliderConfig.slides.filter((s) => s.isActive);
    const max = heroSliderConfig.maxSlidesToShow || 7;
    const sliced = list.slice(0, max);
    // If empty fallback
    return sliced.length > 0 ? sliced : heroSliderConfig.slides.slice(0, 3);
  }, [heroSliderConfig.slides, heroSliderConfig.maxSlidesToShow]);

  // Keep current index bounded
  useEffect(() => {
    if (currentSlideIndex >= activeSlides.length) {
      setCurrentSlideIndex(0);
    }
  }, [activeSlides.length, currentSlideIndex]);

  // Autoplay loop timer with configurable speed and pause-on-hover
  useEffect(() => {
    if (!heroSliderConfig.isAutoplay || activeSlides.length <= 1) return;
    if (isHovered && heroSliderConfig.pauseOnHover) return;

    const intervalMs = (heroSliderConfig.autoplaySpeed || 4.5) * 1000;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % activeSlides.length);
      setCycleKey((k) => k + 1);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [
    heroSliderConfig.isAutoplay,
    heroSliderConfig.autoplaySpeed,
    heroSliderConfig.pauseOnHover,
    isHovered,
    activeSlides.length,
    cycleKey
  ]);

  const handleManualSelect = useCallback((index: number) => {
    setCurrentSlideIndex(index);
    setCycleKey((k) => k + 1);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % activeSlides.length);
    setCycleKey((k) => k + 1);
  }, [activeSlides.length]);

  const handlePrev = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
    setCycleKey((k) => k + 1);
  }, [activeSlides.length]);

  // Height / Aspect ratio class (mobile uses proportional 16:10 so wide photos aren't cropped sideways; sm+ uses configured sliderHeight)
  const heightClass = useMemo(() => {
    switch (heroSliderConfig.sliderHeight) {
      case 'compact':
        return 'aspect-[16/10] sm:aspect-auto sm:h-[380px] md:h-[420px] lg:h-[460px]';
      case 'cinematic':
        return 'aspect-[16/10] sm:aspect-auto sm:h-[540px] md:h-[600px] lg:h-[660px]';
      case 'ultrawide':
        return 'aspect-[16/10] sm:aspect-[21/9] sm:min-h-[340px] sm:max-h-[640px]';
      case 'standard':
      default:
        return 'aspect-[16/10] sm:aspect-auto sm:h-[440px] md:h-[500px] lg:h-[540px]';
    }
  }, [heroSliderConfig.sliderHeight]);

  const currentSlide = activeSlides[currentSlideIndex] || activeSlides[0];

  const handleActionClick = (slide: typeof currentSlide) => {
    if (!slide) return;
    if (slide.actionType === 'audit') {
      if (onAuditMountain) onAuditMountain(slide.mountainId || slide.id);
    } else if (slide.actionType === 'explore') {
      if (onExploreMountain) onExploreMountain(slide.mountainId || slide.id);
    } else if (slide.actionType === 'custom' && slide.customUrl) {
      window.location.href = slide.customUrl;
    } else {
      if (onExploreMountain) onExploreMountain(slide.mountainId || slide.id);
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-emerald-500/25 bg-[#04120c] shadow-2xl group select-none"
      role="region"
      aria-label="Slider Hero Informasi Gunung Indonesia"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slide Frame with responsive height */}
      <div className={`relative ${heightClass} w-full overflow-hidden bg-black`}>
          {activeSlides.map((slide, idx) => {
            const isActive = idx === currentSlideIndex;

            // Transition Classes based on animationType
            let animClasses = '';
            if (heroSliderConfig.animationType === 'slide') {
              animClasses = `transition-all duration-700 ease-in-out ${
                isActive
                  ? 'translate-x-0 opacity-100 z-10'
                  : idx < currentSlideIndex
                  ? '-translate-x-full opacity-0 z-0 pointer-events-none'
                  : 'translate-x-full opacity-0 z-0 pointer-events-none'
              }`;
            } else if (heroSliderConfig.animationType === 'ken-burns') {
              animClasses = `transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`;
            } else if (heroSliderConfig.animationType === 'zoom') {
              animClasses = `transition-all duration-1000 ease-out ${
                isActive
                  ? 'scale-100 opacity-100 z-10'
                  : 'scale-110 opacity-0 z-0 pointer-events-none'
              }`;
            } else if (heroSliderConfig.animationType === 'blur-fade') {
              animClasses = `transition-all duration-1000 ease-in-out ${
                isActive
                  ? 'blur-0 opacity-100 z-10'
                  : 'blur-md opacity-0 z-0 pointer-events-none'
              }`;
            } else {
              // 'fade' default
              animClasses = `transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`;
            }

            return (
              <div key={slide.id} className={`absolute inset-0 ${animClasses}`}>
                {/* Photo Element */}
                <img
                  src={slide.image}
                  alt={slide.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes('bromo.jpg')) {
                      target.src = '/images/mountains/bromo.jpg';
                    }
                  }}
                  className={`h-full w-full ${
                    heroSliderConfig.objectFit === 'contain'
                      ? 'object-contain bg-black'
                      : 'object-cover object-center'
                  } filter brightness-[0.94] contrast-[1.04] ${
                    heroSliderConfig.animationType === 'ken-burns' && isActive
                      ? 'animate-ken-burns'
                      : ''
                  }`}
                />

                {/* Subtle edge vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 pointer-events-none" />

                {/* Text Information Overlay on Tablet/Desktop (Hidden on narrow mobile so image & text don't clip) */}
                {heroSliderConfig.showTextOverlay && (
                  <div
                    className={`hidden sm:flex absolute z-20 ${
                      heroSliderConfig.textPosition === 'center'
                        ? 'inset-0 flex-col justify-center items-center text-center p-8 sm:p-10'
                        : heroSliderConfig.textPosition === 'bottom-center'
                        ? 'bottom-10 sm:bottom-12 left-0 right-0 flex-col items-center text-center px-6 max-w-2xl mx-auto'
                        : heroSliderConfig.textPosition === 'top-left'
                        ? 'top-10 sm:top-12 left-8 sm:left-10 max-w-xl flex-col text-left'
                        : 'bottom-10 sm:bottom-12 left-8 sm:left-10 max-w-xl flex-col text-left'
                    }`}
                  >
                    <div
                      className={`${
                        heroSliderConfig.textStyle === 'glass-card'
                          ? 'p-5 sm:p-6 rounded-3xl bg-black/65 backdrop-blur-md border border-emerald-500/35 shadow-2xl shadow-black/80'
                          : heroSliderConfig.textStyle === 'minimal-glow'
                          ? 'p-2 text-white drop-shadow-[0_2px_10px_rgba(16,185,129,0.7)]'
                          : 'p-3 sm:p-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]'
                      }`}
                    >
                      {/* Badge status / location */}
                      {slide.badge && (
                        <div className="mb-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider font-brand shadow-md ${
                              slide.badgeColor || 'bg-emerald-500 text-slate-950 font-black'
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />
                            <span>{slide.badge}</span>
                          </span>
                        </div>
                      )}

                      {/* Main Title */}
                      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white font-brand leading-tight drop-shadow-md">
                        {slide.name}
                      </h2>

                      {/* Subtitle / Tagline */}
                      {slide.subtitle && (
                        <p className="mt-1 text-xs sm:text-sm md:text-base font-bold text-emerald-300 drop-shadow-sm flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                          <span>{slide.subtitle}</span>
                        </p>
                      )}

                      {/* Description Text */}
                      {slide.description && (
                        <p className="mt-2 text-xs sm:text-sm text-slate-200 line-clamp-2 md:line-clamp-3 leading-relaxed max-w-lg drop-shadow-sm">
                          {slide.description}
                        </p>
                      )}

                      {/* Action Button CTA */}
                      {slide.actionText && slide.actionType !== 'none' && (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => handleActionClick(slide)}
                            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm font-brand uppercase tracking-wider shadow-xl shadow-emerald-950/80 transition-all hover:scale-105 cursor-pointer"
                          >
                            <span>{slide.actionText}</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Mobile badge pill at top-left of image (clean, non-overlapping) */}
          {heroSliderConfig.showTextOverlay && currentSlide?.badge && (
            <div className="sm:hidden absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider font-brand shadow-md truncate max-w-[85%] ${
                  currentSlide.badgeColor || 'bg-emerald-500 text-slate-950'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current shrink-0 animate-ping" />
                <span className="truncate">{currentSlide.badge}</span>
              </span>
            </div>
          )}

          {/* Minimal Navigation Arrows (Toggleable in Config) */}
          {heroSliderConfig.showArrows && activeSlides.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto Sebelumnya"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer opacity-85 sm:opacity-75 group-hover:opacity-100 shadow-xl"
              >
                <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto Berikutnya"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-8 w-8 sm:h-11 sm:w-11 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/25 text-white flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer opacity-85 sm:opacity-75 group-hover:opacity-100 shadow-xl"
              >
                <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
              </button>
            </>
          )}

          {/* Bottom Minimal Indicator Pills with Progress Bar */}
          {heroSliderConfig.showIndicators && activeSlides.length > 1 && (
            <div className="absolute bottom-2.5 sm:bottom-4 left-0 right-0 z-20 flex justify-center items-center gap-1.5 sm:gap-2">
              {activeSlides.map((slide, idx) => {
                const isActive = idx === currentSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleManualSelect(idx)}
                    aria-label={slide.name}
                    className={`relative overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-10 sm:w-16 h-2 sm:h-2.5 bg-white/40 shadow-lg'
                        : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/50 hover:bg-white/80'
                    }`}
                  >
                    {isActive && heroSliderConfig.showProgressBar && (
                      <span
                        key={`bar-${cycleKey}`}
                        style={{
                          animationDuration: `${heroSliderConfig.autoplaySpeed || 4.5}s`
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-amber-300 rounded-full animate-slider-progress"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

      {/* Mobile-only slide info panel below photo so image and text never clip or collide */}
      {heroSliderConfig.showTextOverlay && currentSlide && (
        <div className="sm:hidden p-4 bg-gradient-to-b from-[#04160e] to-[#020c08] border-t border-emerald-500/20 space-y-2">
          <h2 className="text-lg font-black text-white font-brand leading-snug">
            {currentSlide.name}
          </h2>
          {currentSlide.subtitle && (
            <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>{currentSlide.subtitle}</span>
            </p>
          )}
          {currentSlide.description && (
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentSlide.description}
            </p>
          )}
          {currentSlide.actionText && currentSlide.actionType !== 'none' && (
            <div className="pt-1.5">
              <button
                type="button"
                onClick={() => handleActionClick(currentSlide)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg cursor-pointer"
              >
                <span>{currentSlide.actionText}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
