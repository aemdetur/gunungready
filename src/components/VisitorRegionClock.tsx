import React, { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VisitorRegionClockProps {
  className?: string;
  showDate?: boolean;
}

export const VisitorRegionClock: React.FC<VisitorRegionClockProps> = ({
  className = '',
  showDate = true
}) => {
  const { language } = useLanguage();
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Detect visitor's local timezone abbreviation (e.g. WIB, WITA, WIT or system tz)
  const timeZoneCode = React.useMemo(() => {
    try {
      const resolvedTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Check standard Indonesian zones
      if (resolvedTz.includes('Jakarta') || resolvedTz.includes('Pontianak') || resolvedTz.includes('Bangkok') || resolvedTz === 'Asia/Jakarta') {
        return 'WIB';
      }
      if (resolvedTz.includes('Makassar') || resolvedTz.includes('Ujung_Pandang') || resolvedTz.includes('Bali') || resolvedTz.includes('Singapore') || resolvedTz === 'Asia/Makassar') {
        return 'WITA';
      }
      if (resolvedTz.includes('Jayapura') || resolvedTz === 'Asia/Jayapura') {
        return 'WIT';
      }

      // Try short timeZoneName from formatter
      const parts = new Intl.DateTimeFormat('id-ID', { timeZoneName: 'short' }).formatToParts(currentTime);
      const tzPart = parts.find(p => p.type === 'timeZoneName')?.value;
      if (tzPart) {
        if (tzPart === 'GMT+7') return 'WIB';
        if (tzPart === 'GMT+8') return 'WITA';
        if (tzPart === 'GMT+9') return 'WIT';
        return tzPart;
      }

      // Fallback by UTC offset
      const offsetHours = -currentTime.getTimezoneOffset() / 60;
      if (offsetHours === 7) return 'WIB';
      if (offsetHours === 8) return 'WITA';
      if (offsetHours === 9) return 'WIT';
      return `UTC${offsetHours >= 0 ? `+${offsetHours}` : offsetHours}`;
    } catch {
      return 'Lokal';
    }
  }, [currentTime]);

  if (!mounted) {
    return (
      <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#03130d]/80 border border-emerald-500/20 text-slate-400 text-xs ${className}`}>
        <Clock className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
        <span className="font-mono text-xs">--:--:--</span>
      </div>
    );
  }

  // Format date according to visitor language
  const formattedDate = currentTime.toLocaleDateString(language === 'en' ? 'en-US' : 'id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  // Format time with 2-digit seconds
  const formattedTime = currentTime.toLocaleTimeString(language === 'en' ? 'en-US' : 'id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  return (
    <div
      className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#03130d] via-[#041a12] to-[#03130d] border border-emerald-500/35 text-slate-200 text-xs shadow-inner shadow-black/60 select-none ${className}`}
      title={`Waktu Wilayah Pengunjung: ${formattedDate} ${formattedTime} ${timeZoneCode}`}
    >
      {/* Date Part */}
      {showDate && (
        <>
          <div className="hidden sm:flex items-center gap-1.5">
            <Calendar className="h-3 w-3 text-emerald-400 shrink-0" />
            <span className="font-semibold text-slate-300 text-[11px] whitespace-nowrap capitalize">
              {formattedDate}
            </span>
          </div>
          <span className="hidden sm:inline text-white/20 select-none">•</span>
        </>
      )}

      {/* Time Part */}
      <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold text-emerald-300 whitespace-nowrap">
        <span className="flex h-1.5 w-1.5 relative shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
        <Clock className="h-3 w-3 text-emerald-400/90 shrink-0" />
        <span className="tracking-tight">{formattedTime}</span>
        <span className="text-[9.5px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono font-black border border-emerald-500/30">
          {timeZoneCode}
        </span>
      </div>
    </div>
  );
};
