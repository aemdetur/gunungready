import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Compass,
  Zap,
  Scale,
  Thermometer,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  MapPin,
  ArrowRight,
  Activity,
  Flame,
  Search,
  Filter,
  Bus,
  Train,
  ShoppingBag
} from 'lucide-react';
import { MountainHeroSlider } from './MountainHeroSlider';
import { VisitorRegionClock } from './VisitorRegionClock';
import { Pagination } from './Pagination';
import { Mountain } from '../data/mountains';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../GUIDE/DataContext';

interface HeroSectionProps {
  onStartAudit: (mountainId?: string) => void;
  onExploreMountains: (mountainId?: string) => void;
  onOpenGear?: () => void;
  onOpenTektok?: () => void;
  onOpenEShop?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartAudit,
  onExploreMountains,
  onOpenGear,
  onOpenTektok,
  onOpenEShop
}) => {
  const { language, t } = useLanguage();
  const { mountains, sponsors } = useData();
  const activeSponsors = useMemo(() => (sponsors || []).filter(s => s.isActive), [sponsors]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'buka' | 'waspada' | 'siaga' | 'ditutup'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  // Helper to determine if a mountain is closed
  const isMountainClosed = (m: Mountain) => {
    return (
      m.statusJalur === 'Ditutup' ||
      m.statusJalur === 'Tutup Musiman' ||
      m.pvmbgLevel === 'DITUTUP' ||
      (typeof m.pvmbgLevel === 'string' && m.pvmbgLevel.trim().toUpperCase() === 'DITUTUP') ||
      (typeof m.statusJalur === 'string' && m.statusJalur.trim().toLowerCase() === 'ditutup')
    );
  };

  // Helper to determine if a mountain is in siaga/kuota status
  const isMountainSiagaOrKuota = (m: Mountain) => {
    if (isMountainClosed(m)) return false;
    return m.statusJalur === 'Kuota Terbatas' || m.pvmbgLevel === 'Level III (Siaga)' || m.pvmbgLevel === 'Level IV (Awas)';
  };

  // Helper to determine if a mountain is in waspada cuaca status
  const isMountainWaspada = (m: Mountain) => {
    if (isMountainClosed(m) || isMountainSiagaOrKuota(m)) return false;
    return m.statusJalur === 'Waspada Cuaca';
  };

  // Statistics calculation for all mountains across 5 categories
  const stats = useMemo(() => {
    const total = mountains.length;
    const ditutup = mountains.filter(isMountainClosed).length;
    const siaga = mountains.filter(isMountainSiagaOrKuota).length;
    const waspada = mountains.filter(isMountainWaspada).length;
    const bukaNormal = mountains.filter((m) => !isMountainClosed(m) && !isMountainSiagaOrKuota(m) && !isMountainWaspada(m)).length;
    return { total, bukaNormal, waspada, siaga, ditutup };
  }, [mountains]);

  // Filtered mountains list
  const filteredMountains = useMemo(() => {
    return mountains.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.location.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (statusFilter === 'buka') {
        return !isMountainClosed(m) && !isMountainSiagaOrKuota(m) && !isMountainWaspada(m);
      }
      if (statusFilter === 'waspada') {
        return isMountainWaspada(m);
      }
      if (statusFilter === 'siaga') {
        return isMountainSiagaOrKuota(m);
      }
      if (statusFilter === 'ditutup') {
        return isMountainClosed(m);
      }
      return true;
    });
  }, [statusFilter, searchQuery, mountains]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, searchQuery]);

  const paginatedMountains = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMountains.slice(start, start + pageSize);
  }, [filteredMountains, currentPage, pageSize]);

  return (
    <section className="relative overflow-hidden bg-[#040e0a] border-b border-emerald-950 text-white pb-14 pt-4 sm:pt-6">
      {/* Ambient background glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. SLIDER BERGANTIAN GUNUNG KERINCI, BROMO & LAWU */}
        <div className="w-full mb-8">
          <MountainHeroSlider
            onExploreMountain={(id) => onExploreMountains(id)}
            onAuditMountain={(id) => onStartAudit(id)}
          />

          {/* Tanggal & Waktu Sesuai Wilayah Pengunjung (Tepat di Bawah Slider) */}
          <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#041710]/95 border border-emerald-500/30 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold text-white font-brand">Waktu Wilayah Pengunjung:</span>
              <span className="text-[11px] text-slate-400 hidden md:inline">
                Sinkronisasi waktu lokal pos pendakian & kesiapsiagaan jalur
              </span>
            </div>
            <VisitorRegionClock showDate={true} />
          </div>
        </div>

        {/* 2. INFORMASI STATUS SELURUH GUNUNG (REAL-TIME STATUS & PVMBG) - Tepat di bawah slider */}
        <div className="rounded-3xl bg-[#061812] border border-emerald-500/25 p-5 sm:p-7 md:p-8 shadow-2xl backdrop-blur-md mb-8">
          {/* Header Status Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/80 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30 shadow-sm mb-2.5">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="font-brand font-bold uppercase tracking-wider text-[11px]">
                  {t('hero.monitoring')}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-brand font-black text-white tracking-tight">
                {t('hero.title')}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                {t('hero.desc')}
              </p>
            </div>

            {/* Quick Status Counters Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5 w-full md:w-auto">
              <div className="col-span-2 sm:col-span-1 bg-[#030d08] border border-emerald-500/30 rounded-2xl px-3 py-2 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-400">{t('hero.total')}</div>
                <div className="text-lg font-black text-white font-mono">{stats.total}</div>
              </div>
              <div className="bg-[#030d08] border border-emerald-500/30 rounded-2xl px-3 py-2 text-center">
                <div className="text-[10px] uppercase font-bold text-emerald-400">{t('hero.open')}</div>
                <div className="text-lg font-black text-emerald-400 font-mono">{stats.bukaNormal}</div>
              </div>
              <div className="bg-[#030d08] border border-amber-500/30 rounded-2xl px-3 py-2 text-center">
                <div className="text-[10px] uppercase font-bold text-amber-400">{t('hero.weather_alert')}</div>
                <div className="text-lg font-black text-amber-400 font-mono">{stats.waspada}</div>
              </div>
              <div className="bg-[#030d08] border border-purple-500/30 rounded-2xl px-3 py-2 text-center">
                <div className="text-[10px] uppercase font-bold text-purple-300">{t('hero.standby')}</div>
                <div className="text-lg font-black text-purple-300 font-mono">{stats.siaga}</div>
              </div>
              <div className="bg-[#030d08] border border-rose-500/30 rounded-2xl px-3 py-2 text-center">
                <div className="text-[10px] uppercase font-bold text-rose-400">{t('hero.closed')}</div>
                <div className="text-lg font-black text-rose-400 font-mono">{stats.ditutup}</div>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder={t('hero.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#030c08] border border-emerald-500/30 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors"
              />
            </div>

            {/* Filter Status Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              <span className="text-xs text-slate-400 mr-1 hidden sm:inline-flex items-center gap-1">
                <Filter className="h-3 w-3" /> Filter:
              </span>
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-[#030c08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {t('hero.filter_all')} ({stats.total})
              </button>
              <button
                onClick={() => setStatusFilter('buka')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'buka'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-[#030c08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {t('hero.filter_open')} ({stats.bukaNormal})
              </button>
              <button
                onClick={() => setStatusFilter('waspada')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'waspada'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-[#030c08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {t('hero.filter_alert')} ({stats.waspada})
              </button>
              <button
                onClick={() => setStatusFilter('siaga')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'siaga'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-[#030c08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {t('hero.filter_standby')} ({stats.siaga})
              </button>
              <button
                onClick={() => setStatusFilter('ditutup')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  statusFilter === 'ditutup'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-[#030c08] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {t('hero.filter_closed')} ({stats.ditutup})
              </button>
            </div>
          </div>

          {/* Mountain Status Cards Grid */}
          <div id="hero-status-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedMountains.map((mountain) => {
              const isDitutup =
                mountain.statusJalur === 'Ditutup' ||
                mountain.statusJalur === 'Tutup Musiman' ||
                mountain.pvmbgLevel === 'DITUTUP';
              const isSiaga =
                !isDitutup &&
                (mountain.statusJalur === 'Kuota Terbatas' ||
                  mountain.pvmbgLevel === 'Level III (Siaga)' ||
                  mountain.pvmbgLevel === 'Level IV (Awas)');
              const isWaspada = !isDitutup && !isSiaga && mountain.statusJalur === 'Waspada Cuaca';
              const isBuka = !isDitutup && !isSiaga && !isWaspada && mountain.statusJalur === 'Buka Normal';

              return (
                <div
                  key={mountain.id}
                  className="rounded-2xl bg-[#04120c] border border-emerald-500/20 hover:border-emerald-500/50 p-4 transition-all duration-300 hover:shadow-xl flex flex-col justify-between group min-w-0"
                >
                  <div>
                    {/* Top Row: Mountain Name, Elevation & Badges */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-brand font-black text-base sm:text-lg text-white group-hover:text-emerald-300 transition-colors leading-snug">
                          {mountain.name}
                        </h3>
                        <div className="flex items-start gap-1.5 text-xs text-slate-400 mt-0.5">
                          <MapPin className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="break-words">{mountain.location}</span>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-amber-300 bg-amber-950/80 border border-amber-500/30 px-2 py-0.5 rounded-lg shrink-0">
                        {mountain.elevation} mdpl
                      </span>
                    </div>

                    {/* Status Badges Row */}
                    <div className="flex flex-wrap items-center gap-1.5 my-3">
                      {/* Status Jalur Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          isDitutup
                            ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                            : isSiaga
                            ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                            : isWaspada
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {isDitutup ? (
                          <XCircle className="h-3 w-3 text-rose-400" />
                        ) : isSiaga ? (
                          <AlertTriangle className="h-3 w-3 text-purple-400" />
                        ) : isWaspada ? (
                          <AlertTriangle className="h-3 w-3 text-amber-400" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        )}
                        <span>
                          {mountain.pvmbgLevel === 'DITUTUP'
                            ? 'Ditutup'
                            : isDitutup
                            ? mountain.statusJalur === 'Tutup Musiman'
                              ? 'Tutup Musiman'
                              : 'Ditutup'
                            : mountain.statusJalur}
                        </span>
                      </span>

                      {/* PVMBG Level Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          mountain.pvmbgLevel === 'DITUTUP' || mountain.pvmbgLevel === 'Level IV (Awas)' || mountain.pvmbgLevel === 'Level III (Siaga)'
                            ? 'bg-rose-950/90 text-rose-300 border border-rose-600'
                            : mountain.pvmbgLevel === 'Level II (Waspada)'
                            ? 'bg-amber-950/90 text-amber-300 border border-amber-700/40'
                            : 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/40'
                        }`}
                      >
                        <Activity className="h-3 w-3" />
                        <span>
                          {mountain.pvmbgLevel === 'DITUTUP'
                            ? 'PVMBG DITUTUP'
                            : `PVMBG ${mountain.pvmbgLevel.replace(/\s*\(.*\)/, '')}`}
                        </span>
                      </span>
                    </div>

                    {/* Quick Micro-Metrics */}
                    <div className="grid grid-cols-2 gap-2 text-xs bg-[#020906] rounded-xl p-2.5 border border-white/5 my-2">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Thermometer className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                        <div>
                          <div className="text-[10px] text-slate-400 leading-none">{t('hero.summit_temp')}</div>
                          <div className="font-mono font-semibold text-white mt-0.5">
                            {mountain.weather.tempSummitMin}°C - {mountain.weather.tempSummitMax}°C
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-slate-300">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <div>
                          <div className="text-[10px] text-slate-400 leading-none">{t('hero.difficulty')}</div>
                          <div className="font-semibold text-emerald-300 mt-0.5">
                            {language === 'en'
                              ? mountain.difficulty === 'Pemula'
                                ? 'Beginner'
                                : mountain.difficulty === 'Menengah'
                                ? 'Intermediate'
                                : mountain.difficulty === 'Mahir'
                                ? 'Advanced'
                                : 'Extreme'
                              : mountain.difficulty}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Transport & Fare Info Snippet */}
                    {mountain.transport && (
                      <div className="rounded-xl bg-[#03150d] border border-emerald-500/25 p-2 text-xs my-2 flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5 text-emerald-300 min-w-0 flex-1">
                          <Bus className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                          <span className="truncate text-[11px]">
                            {mountain.transport.nearestStations[0]?.split(' - ')[0] || mountain.transport.nearestTerminals[0]}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-black text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-md border border-amber-500/30 shrink-0">
                          {mountain.transport.options[0]?.totalEstFare.split(' (')[0]}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-12 gap-1.5">
                    <button
                      onClick={() => onExploreMountains(mountain.id)}
                      className="col-span-5 flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>{t('hero.btn_trails')}</span>
                    </button>
                    <button
                      onClick={() => onExploreMountains(mountain.id)}
                      className="col-span-5 flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-teal-900/80 hover:bg-teal-800 text-teal-100 text-xs font-bold transition-all cursor-pointer border border-teal-500/30"
                    >
                      <Bus className="h-3.5 w-3.5 text-amber-300" />
                      <span>{t('hero.btn_fare')}</span>
                    </button>
                    <button
                      onClick={() => onStartAudit(mountain.id)}
                      className="col-span-2 flex items-center justify-center py-1.5 px-1 rounded-xl bg-orange-600/80 hover:bg-orange-500 text-white text-xs font-bold transition-all cursor-pointer"
                      title={language === 'en' ? `Readiness audit for ${mountain.name}` : `Audit kesiapan untuk ${mountain.name}`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredMountains.length === 0 && (
            <div className="rounded-2xl border border-emerald-500/20 bg-[#04120c] p-8 text-center text-xs text-slate-400 space-y-2">
              <p>{language === 'en' ? 'No mountains match the selected filter.' : 'Tidak ada gunung yang cocok dengan filter atau kata kunci Anda.'}</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setSearchQuery('');
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
              >
                {language === 'en' ? 'Reset Filter' : 'Tampilkan Semua Gunung'}
              </button>
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalItems={filteredMountains.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            pageSizeOptions={[6, 12, 18]}
            onPageSizeChange={setPageSize}
            theme="dark"
            itemLabel={language === 'en' ? 'mountains' : 'gunung'}
            scrollTargetId="hero-status-grid"
          />

          {/* Quick Tool Navigation Shortcuts */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              {t('hero.quick_access')}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={onOpenTektok}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all cursor-pointer font-brand"
              >
                <Zap className="h-3.5 w-3.5 fill-current text-amber-300" />
                <span>30+ {language === 'en' ? '1-Day Hikes' : 'Jalur Tektok'}</span>
              </button>

              <button
                onClick={() => onStartAudit()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 text-white text-xs font-bold transition-all cursor-pointer font-brand"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{t('nav.audit')}</span>
              </button>

              <button
                onClick={onOpenGear}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold transition-all cursor-pointer"
              >
                <Scale className="h-3.5 w-3.5 text-emerald-400" />
                <span>{t('nav.gear')}</span>
              </button>

              {onOpenEShop && (
                <button
                  onClick={onOpenEShop}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
                  title="Beli perlengkapan pendakian resmi di eShop"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>eShop Gear Resmi</span>
                </button>
              )}

              <button
                onClick={() => onExploreMountains()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-200 text-xs font-semibold transition-all cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5 text-emerald-400" />
                <span>{language === 'en' ? 'Full Directory' : 'Semua Direktori'}</span>
                <ArrowRight className="h-3.5 w-3.5 ml-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Safety Standard Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-emerald-950/80">
          <div className="rounded-2xl bg-[#071b14] border border-emerald-500/20 p-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-orange-400 font-brand tabular-nums">
                30+ <span className="text-xs font-normal text-slate-400">{language === 'en' ? 'Peaks' : 'Gunung'}</span>
              </span>
              <Zap className="h-4 w-4 text-orange-400" />
            </div>
            <div className="text-xs text-white font-semibold mt-1">{t('hero.stat_1_title')}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{t('hero.stat_1_sub')}</div>
          </div>

          <div className="rounded-2xl bg-[#071b14] border border-emerald-500/20 p-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-emerald-400 font-brand tabular-nums">
                1.5 - 9 <span className="text-xs font-normal text-slate-400">{language === 'en' ? 'Hrs RT' : 'Jam PP'}</span>
              </span>
              <Compass className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-xs text-white font-semibold mt-1">{t('hero.stat_2_title')}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{t('hero.stat_2_sub')}</div>
          </div>

          <div className="rounded-2xl bg-[#071b14] border border-emerald-500/20 p-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-teal-400 font-brand tabular-nums">
                100%
              </span>
              <ShieldCheck className="h-4 w-4 text-teal-400" />
            </div>
            <div className="text-xs text-white font-semibold mt-1">{t('hero.stat_3_title')}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{t('hero.stat_3_sub')}</div>
          </div>

          <div className="rounded-2xl bg-[#071b14] border border-emerald-500/20 p-4 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-rose-400 font-brand tabular-nums">
                24/7
              </span>
              <Flame className="h-4 w-4 text-rose-400" />
            </div>
            <div className="text-xs text-white font-semibold mt-1">{t('hero.stat_4_title')}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{t('hero.stat_4_sub')}</div>
          </div>
        </div>

        {/* 4. Official Partners & Supported By Banner */}
        {activeSponsors.length > 0 && (
          <div className="mt-8 pt-6 border-t border-emerald-950/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-brand">
                  {language === 'en' ? 'Official Partners & Supported By' : 'Didukung & Disponsori Oleh'}
                </h4>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">
                {language === 'en' ? 'Outdoor Safety & Gear Collaboration' : 'Kolaborasi Perlengkapan & Keselamatan Pendakian'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 items-center">
              {activeSponsors.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.url || undefined}
                  target={sponsor.url ? '_blank' : undefined}
                  rel={sponsor.url ? 'noopener noreferrer' : undefined}
                  onClick={sponsor.url ? undefined : (e) => e.preventDefault()}
                  className={`group relative flex items-center justify-center p-3.5 sm:p-5 rounded-2xl bg-[#061811] hover:bg-[#0a261b] border border-emerald-500/20 hover:border-emerald-500/60 transition-all duration-300 shadow-xs hover:shadow-lg hover:-translate-y-0.5 ${
                    sponsor.url ? 'cursor-pointer' : 'cursor-default'
                  }`}
                  title={`${sponsor.name}${sponsor.category ? ` · ${sponsor.category}` : ''}`}
                >
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }}
                    className="h-8 sm:h-10 w-auto max-w-[130px] sm:max-w-[150px] object-contain filter brightness-95 group-hover:brightness-110 transition-all"
                  />
                  {sponsor.category && (
                    <span className="absolute bottom-1 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-[8.5px] font-mono font-bold text-emerald-400 bg-black/70 px-1.5 py-0.2 rounded pointer-events-none">
                      {sponsor.category}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
