import React, { useState, useMemo } from 'react';
import {
  Quote,
  ShieldAlert,
  Sparkles,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Calendar,
  Compass,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { DAILY_SAFETY_TIPS, getDailySafetyTip, SafetyTip } from '../data/dailySafetyTips';
import { useLanguage } from '../context/LanguageContext';

interface DailySafetyTipCardProps {
  className?: string;
}

export const DailySafetyTipCard: React.FC<DailySafetyTipCardProps> = ({ className = '' }) => {
  const { language } = useLanguage();
  const todayData = useMemo(() => getDailySafetyTip(new Date()), []);

  const [currentIndex, setCurrentIndex] = useState<number>(todayData.index);
  const [copied, setCopied] = useState<boolean>(false);

  const currentTip: SafetyTip = DAILY_SAFETY_TIPS[currentIndex] || todayData.tip;
  const isToday = currentIndex === todayData.index;

  const todayDateStr = useMemo(() => {
    return new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }, [language]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DAILY_SAFETY_TIPS.length) % DAILY_SAFETY_TIPS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DAILY_SAFETY_TIPS.length);
  };

  const handleRandom = () => {
    let nextIdx = Math.floor(Math.random() * DAILY_SAFETY_TIPS.length);
    if (nextIdx === currentIndex) {
      nextIdx = (nextIdx + 1) % DAILY_SAFETY_TIPS.length;
    }
    setCurrentIndex(nextIdx);
  };

  const handleResetToToday = () => {
    setCurrentIndex(todayData.index);
  };

  const handleCopyQuote = async () => {
    try {
      const shareText = `"${currentTip.quote}"\n— ${currentTip.author} (${currentTip.role})\n\n💡 Poin Keselamatan: ${currentTip.practicalRule}\n(Tips Harian Keselamatan Pendakian GunungReady)`;
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // fallback ignore
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041a11] via-[#052417] to-[#02100a] border border-emerald-500/40 p-5 sm:p-7 shadow-2xl backdrop-blur-md ${className}`}
    >
      {/* Decorative mountain background glow & subtle quote watermark */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
      <Quote className="absolute right-4 bottom-3 h-28 w-28 text-emerald-500/5 -rotate-12 pointer-events-none select-none" />

      {/* Header bar: Badge, Date & Navigation */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-4 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Badge Tips Harian */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500/25 to-teal-500/25 border border-emerald-400/40 text-emerald-300 text-xs font-bold font-brand tracking-wide shadow-xs">
            <Lightbulb className="h-3.5 w-3.5 text-amber-400 fill-amber-400/30 shrink-0" />
            <span>TIPS HARIAN KESELAMATAN</span>
          </div>

          {/* Today vs Browse Indicator */}
          {isToday ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Kutipan Hari Ini</span>
            </span>
          ) : (
            <button
              onClick={handleResetToToday}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/40 text-amber-300 text-[11px] font-mono hover:bg-amber-900/60 transition-colors cursor-pointer"
              title="Klik untuk kembali ke tips hari ini"
            >
              <span>← Kembali ke Hari Ini</span>
            </button>
          )}

          {/* Date Label */}
          <span className="hidden md:inline-flex items-center gap-1 text-slate-400 text-xs font-medium pl-1">
            <Calendar className="h-3 w-3 text-slate-500" />
            <span className="capitalize">{todayDateStr}</span>
          </span>
        </div>

        {/* Index counter & Navigator controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-[11px] font-mono text-slate-400 bg-black/40 px-2 py-1 rounded-lg border border-white/10">
            {currentIndex + 1} / {DAILY_SAFETY_TIPS.length}
          </span>

          <button
            onClick={handlePrev}
            aria-label="Tips Sebelumnya"
            title="Tips Sebelumnya"
            className="p-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 text-slate-300 hover:text-white border border-emerald-500/30 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Tips Selanjutnya"
            title="Tips Selanjutnya"
            className="p-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 text-slate-300 hover:text-white border border-emerald-500/30 transition-all cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            onClick={handleRandom}
            aria-label="Acak Tips"
            title="Lihat Tips Acak"
            className="p-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 text-slate-300 hover:text-white border border-emerald-500/30 transition-all cursor-pointer hidden sm:inline-flex"
          >
            <Shuffle className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Quote Content */}
      <div className="relative z-10 space-y-4">
        {/* Category tag */}
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border font-mono ${currentTip.categoryColor}`}>
            {currentTip.categoryLabel}
          </span>
        </div>

        {/* The Quote Statement */}
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="p-2 sm:p-2.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 shrink-0 mt-1 shadow-inner">
            <Quote className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="flex-1">
            <blockquote className="text-base sm:text-lg md:text-xl font-bold font-brand text-white leading-relaxed tracking-normal italic drop-shadow-sm">
              &ldquo;{currentTip.quote}&rdquo;
            </blockquote>

            {/* Author Credential */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-extrabold text-emerald-300 font-brand">
                {currentTip.author}
              </span>
              <span className="text-slate-500 select-none">•</span>
              <span className="text-slate-300 text-xs font-medium">
                {currentTip.role}
              </span>
            </div>
          </div>
        </div>

        {/* Practical Action Note Box */}
        <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs text-slate-200">
            <ShieldAlert className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="text-emerald-300 font-bold uppercase tracking-wider text-[10.5px] block sm:inline sm:mr-1">
                Poin Kunci Lapangan:
              </strong>
              <span>{currentTip.practicalRule}</span>
            </div>
          </div>

          {/* Copy / Share Action Button */}
          <button
            onClick={handleCopyQuote}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none ${
              copied
                ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                : 'bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 border border-emerald-500/40 hover:text-white'
            }`}
            title="Salin kutipan tips harian ini untuk dibagikan ke rekan pendaki"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[3]" />
                <span>Tersalin!</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Salin Kutipan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
