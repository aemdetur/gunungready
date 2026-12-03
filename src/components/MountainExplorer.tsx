import React, { useState } from 'react';
import { Mountain, Trail } from '../data/mountains';
import { ElevationProfile } from './ElevationProfile';
import {
  Search,
  MapPin,
  Compass,
  Thermometer,
  Wind,
  ShieldCheck,
  Phone,
  ChevronRight,
  Clock,
  Flame,
  CheckCircle2,
  X,
  Bus,
  Train,
  Car,
  Coins,
  Navigation,
  ArrowRight,
  Info,
  Sparkles,
  Users,
  ExternalLink,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MountainCardImage } from './MountainCardImage';
import { Pagination } from './Pagination';
import { useData } from '../GUIDE/DataContext';

interface MountainExplorerProps {
  onSelectMountainForAudit: (mountain: Mountain) => void;
  onSelectMountainForGear: (mountain: Mountain) => void;
  focusMountainId?: string | null;
}

export const MountainExplorer: React.FC<MountainExplorerProps> = ({
  onSelectMountainForAudit,
  onSelectMountainForGear,
  focusMountainId
}) => {
  const { language, t, tr } = useLanguage();
  const { mountains } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIsland, setSelectedIsland] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [activeModalMountain, setActiveModalMountain] = useState<Mountain | null>(null);
  const [activeTrailIndex, setActiveTrailIndex] = useState<number>(0);
  const [activeModalTab, setActiveModalTab] = useState<'jalur' | 'transport' | 'simaksi' | 'kontak'>('jalur');

  // Keep active modal mountain reactive if its data (e.g. uploaded image) changes in state
  React.useEffect(() => {
    if (activeModalMountain) {
      const refreshed = mountains.find((m) => m.id === activeModalMountain.id);
      if (refreshed && (refreshed.image !== activeModalMountain.image || refreshed.statusJalur !== activeModalMountain.statusJalur)) {
        setActiveModalMountain(refreshed);
      }
    }
  }, [mountains]);

  React.useEffect(() => {
    if (focusMountainId) {
      const found = mountains.find((m) => m.id === focusMountainId);
      if (found) {
        setActiveModalMountain(found);
        setActiveTrailIndex(0);
        setActiveModalTab('jalur');
      }
    }
  }, [focusMountainId, mountains]);

  const filteredMountains = mountains.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.transport &&
        (m.transport.nearestStations.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
          m.transport.nearestTerminals.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))));

    const matchesIsland =
      selectedIsland === 'all' ||
      m.island === selectedIsland;
    const matchesDifficulty =
      selectedDifficulty === 'all' ||
      (selectedDifficulty === 'TektokPemula' && m.elevation < 2000 && (m.trails.some(t => t.avgHoursAscent <= 3.5) || m.recommendedDays.includes('1') || m.recommendedDays.toLowerCase().includes('tektok'))) ||
      m.difficulty === selectedDifficulty;
    return matchesSearch && matchesIsland && matchesDifficulty;
  });

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedIsland, selectedDifficulty]);

  const paginatedMountains = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMountains.slice(start, start + pageSize);
  }, [filteredMountains, currentPage, pageSize]);

  const activeTrail: Trail | undefined = activeModalMountain
    ? activeModalMountain.trails[activeTrailIndex] || activeModalMountain.trails[0]
    : undefined;

  const openMountainModal = (mountain: Mountain, tab: 'jalur' | 'transport' = 'jalur') => {
    setActiveModalMountain(mountain);
    setActiveTrailIndex(0);
    setActiveModalTab(tab);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-700/60 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            <span>{t('exp.badge')}</span>
            <span aria-hidden="true" className="text-emerald-500">·</span>
            <span className="text-teal-400">{language === 'en' ? 'Complete 2026 Guide' : 'Panduan Lengkap 2026'}</span>
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('exp.title')}
          </h2>
          <p className="mt-1 text-sm text-white font-normal">
            {t('exp.desc')}
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search mountain, location, or transit hub...' : 'Cari gunung, lokasi, atau stasiun...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {/* Island filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs max-w-full overflow-x-auto">
          {[
            { id: 'all', label: t('exp.tab_all'), count: mountains.length },
            { id: 'Pulau Jawa', label: t('exp.tab_jawa'), count: mountains.filter(m => m.island === 'Pulau Jawa').length },
            { id: 'Pulau Sumatera', label: t('exp.tab_sumatera'), count: mountains.filter(m => m.island === 'Pulau Sumatera').length },
            { id: 'Pulau Bali', label: t('exp.tab_bali'), count: mountains.filter(m => m.island === 'Pulau Bali').length },
            { id: 'NTB/NTT', label: t('exp.tab_ntb'), count: mountains.filter(m => m.island === 'NTB/NTT').length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedIsland(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-colors cursor-pointer shrink-0 ${
                selectedIsland === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                selectedIsland === tab.id ? 'bg-emerald-700/80 text-white' : 'bg-slate-700 text-slate-300'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Difficulty filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs max-w-full overflow-x-auto">
          {[
            { id: 'all', label: t('exp.diff_all') },
            { id: 'TektokPemula', label: language === 'en' ? '🟢 Beginner Tektok (< 2,000 m)' : '🟢 Tektok Pemula (< 2.000 mdpl)' },
            { id: 'Pemula', label: t('exp.diff_beginner') },
            { id: 'Menengah', label: t('exp.diff_intermediate') },
            { id: 'Mahir', label: t('exp.diff_advanced') },
            { id: 'Ekstrem', label: t('exp.diff_extreme') }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedDifficulty(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-colors cursor-pointer ${
                selectedDifficulty === tab.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Banner for Tektok Pemula */}
      {selectedDifficulty === 'TektokPemula' && (
        <div className="mt-6 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50 p-4 sm:p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-sm sm:text-base text-emerald-950 font-brand">
                  Klasifikasi: Gunung Yang Cocok Tektok Pemula & Pemanasan
                </span>
                <span className="rounded-full bg-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                  {filteredMountains.length} Gunung Terpilih
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                Kategori ini cocok untuk pendaki yang baru pertama kali mencoba tektok atau ingin pemanasan (*shakeout hike*). Jalurnya relatif jelas, landai, dan tidak memakan waktu lama.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-emerald-900 font-medium border-t border-emerald-200/60 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Durasi Total:</strong> 2 – 5 jam (naik-turun).</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Karakteristik:</strong> Ketinggian di bawah 2.000 mdpl (&lt; 2.000 mdpl).</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mountains Cards Grid */}
      <div id="explore-grid" className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedMountains.map((mountain) => {
          const mainOption = mountain.transport?.options[0];
          const nearestStation = mountain.transport?.nearestStations[0];
          const nearestTerminal = mountain.transport?.nearestTerminals[0];

          return (
            <div
              key={mountain.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all duration-300 min-w-0"
            >
              <div>
                {/* Mountain Image Header & Interactive Top */}
                <div
                  onClick={() => openMountainModal(mountain, 'jalur')}
                  className="relative aspect-[16/10] sm:aspect-auto sm:h-52 w-full overflow-hidden bg-slate-950 cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openMountainModal(mountain, 'jalur');
                    }
                  }}
                  aria-label={`${language === 'en' ? 'Open details for' : 'Buka detail'} ${mountain.name}`}
                >
                  <MountainCardImage
                    src={mountain.image}
                    mountainId={mountain.id}
                    alt={mountain.name}
                    mountainName={mountain.name}
                    elevation={mountain.elevation}
                    aspectRatioClass="h-full w-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-black/25 pointer-events-none" />

                  {/* Top Badges - uncluttered on mobile (status left, elevation right) */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2 pointer-events-none">
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full text-[10.5px] sm:text-[11px] font-bold backdrop-blur-md shadow-xs ${
                          mountain.pvmbgLevel === 'DITUTUP' || mountain.statusJalur === 'Ditutup'
                            ? 'bg-rose-600/95 text-white ring-1 ring-rose-400'
                            : mountain.statusJalur === 'Tutup Musiman'
                            ? 'bg-rose-500/90 text-white'
                            : mountain.statusJalur === 'Kuota Terbatas' || mountain.pvmbgLevel === 'Level III (Siaga)' || mountain.pvmbgLevel === 'Level IV (Awas)'
                            ? 'bg-purple-600/90 text-white'
                            : mountain.statusJalur === 'Waspada Cuaca' || mountain.pvmbgLevel === 'Level II (Waspada)'
                            ? 'bg-amber-500/90 text-slate-950'
                            : 'bg-emerald-500/90 text-white'
                        }`}
                      >
                        {mountain.pvmbgLevel === 'DITUTUP'
                          ? (language === 'en' ? 'Closed (PVMBG)' : 'Ditutup')
                          : (language === 'en' ? tr(mountain.statusJalur) : mountain.statusJalur)}
                      </span>
                      {mountain.pvmbgLevel === 'DITUTUP' && (
                        <span className="font-mono text-[10px] font-extrabold text-rose-200 bg-rose-950/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-rose-500/50">
                          ⚠️ PVMBG
                        </span>
                      )}
                    </div>

                    <span className="font-mono text-[11px] sm:text-xs font-bold text-amber-300 bg-black/70 backdrop-blur-md px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-white/20 shrink-0">
                      {mountain.elevation.toLocaleString(language === 'en' ? 'en-US' : 'id-ID')} {language === 'en' ? 'm' : 'mdpl'}
                    </span>
                  </div>

                  {/* Bottom Image Overlay: Clickable Mountain Name Link */}
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openMountainModal(mountain, 'jalur');
                      }}
                      className="text-left font-brand font-black text-lg sm:text-xl text-white hover:text-emerald-300 drop-shadow-sm leading-tight transition-colors cursor-pointer group/title flex items-center gap-1.5 focus:outline-none max-w-full"
                      title={language === 'en' ? 'Click to view full mountain guide & details' : 'Klik untuk melihat informasi lengkap & panduan gunung ini'}
                    >
                      <span className="group-hover/title:underline decoration-emerald-400 decoration-2 underline-offset-2 truncate">
                        {mountain.name}
                      </span>
                      <ExternalLink className="h-4 w-4 text-emerald-300 opacity-80 group-hover/title:opacity-100 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-slate-200 drop-shadow-xs mt-1">
                      <div className="flex items-center gap-1 min-w-0 flex-1">
                        <MapPin className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{mountain.location}</span>
                      </div>
                      <span className="text-[10px] text-emerald-300 font-semibold bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded-md shrink-0">
                        {language === 'en' ? 'Full Info' : 'Info Penuh'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3">
                  {/* Column Mountain Name Link (Clickable link to full mountain info) */}
                  <div className="border-b border-slate-100 pb-2.5">
                    <button
                      type="button"
                      onClick={() => openMountainModal(mountain, 'jalur')}
                      className="text-left w-full group/cardtitle flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 text-slate-900 hover:text-emerald-700 transition-colors focus:outline-none cursor-pointer"
                      title={language === 'en' ? `Open full information and guide for ${mountain.name}` : `Buka informasi lengkap dan panduan ${mountain.name}`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-emerald-700 tracking-wide uppercase">
                          <span>{language === 'en' ? tr(mountain.island) : mountain.island}</span>
                          <span className="text-slate-300">•</span>
                          <span>{language === 'en' ? tr(mountain.difficulty) : mountain.difficulty}</span>
                          {mountain.elevation < 2000 && (
                            <span className="font-mono text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-full border border-emerald-300 normal-case">
                              ⚡ Bisa Tektok
                            </span>
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-black font-brand text-slate-900 group-hover/cardtitle:text-emerald-700 transition-colors flex items-center gap-1.5 mt-0.5">
                          <span className="group-hover/cardtitle:underline decoration-emerald-500 decoration-2 underline-offset-2">
                            {mountain.name}
                          </span>
                          <ExternalLink className="h-4 w-4 text-emerald-600 opacity-70 group-hover/cardtitle:opacity-100 group-hover/cardtitle:translate-x-0.5 group-hover/cardtitle:-translate-y-0.5 transition-all shrink-0" />
                        </h3>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-1 rounded-lg group-hover/cardtitle:bg-emerald-600 group-hover/cardtitle:text-white transition-colors">
                        {language === 'en' ? 'Full Guide' : 'Panduan Lengkap'}
                      </span>
                    </button>
                  </div>

                  {/* Transport & Fare Highlight Box */}
                  {mountain.transport && (
                    <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50/80 border border-emerald-200/80 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold text-emerald-950 border-b border-emerald-200/60 pb-1.5 mb-2">
                        <div className="flex items-center gap-1.5">
                          <Bus className="h-4 w-4 text-emerald-700" />
                          <span>{language === 'en' ? 'Public Transit & Fares' : 'Angkutan Terdekat & Tarif'}</span>
                        </div>
                        <span className="text-[11px] text-emerald-700 bg-white/80 px-2 py-0.5 rounded-md font-mono border border-emerald-200/60">
                          {mainOption?.totalEstTime || '±2 jam'}
                        </span>
                      </div>

                      <div className="space-y-1 text-slate-700">
                        <div className="flex items-start gap-1.5">
                          <Train className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span className="line-clamp-1 text-[11px]">
                            <strong className="text-slate-900">Hub:</strong>{' '}
                            {nearestStation || nearestTerminal}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] text-slate-600 flex items-center gap-1">
                            <Coins className="h-3 w-3 text-amber-600" /> {language === 'en' ? 'One-Way Fare:' : 'Tarif Sekali Jalan:'}
                          </span>
                          <span className="font-mono font-black text-emerald-800 text-xs bg-emerald-100/90 px-2 py-0.5 rounded-md">
                            {mainOption?.totalEstFare.split(' (')[0]}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Weather snapshot */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Thermometer className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-500 leading-none">{language === 'en' ? 'Summit Temp' : 'Suhu Puncak'}</div>
                        <div className="font-bold text-slate-800 tabular-nums mt-0.5">
                          {mountain.weather.tempSummitMin}° - {mountain.weather.tempSummitMax}°C
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Wind className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-500 leading-none">{language === 'en' ? 'Wind' : 'Angin'}</div>
                        <div className="font-bold text-slate-800 tabular-nums mt-0.5">
                          {mountain.weather.windKmh} km/h
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-500 leading-none">{language === 'en' ? 'Hypothermia' : 'Hipotermia'}</div>
                        <div className="font-bold text-orange-700 mt-0.5">
                          {language === 'en' ? tr(mountain.weather.hypothermiaRisk) : mountain.weather.hypothermiaRisk}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description snippet */}
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {language === 'en' ? tr(mountain.description) : mountain.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => openMountainModal(mountain, 'transport')}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 py-2.5 px-2 text-xs font-bold text-teal-900 transition-colors cursor-pointer"
                >
                  <Bus className="h-3.5 w-3.5 text-teal-700" />
                  <span>{language === 'en' ? 'Transit & Fares' : 'Rute & Tarif'}</span>
                </button>

                <button
                  onClick={() => openMountainModal(mountain, 'jalur')}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 px-2 text-xs font-bold text-white transition-colors cursor-pointer shadow-xs"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{language === 'en' ? 'Trail Profile' : 'Profil Jalur'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredMountains.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        pageSizeOptions={[6, 12, 18]}
        onPageSizeChange={setPageSize}
        theme="light"
        itemLabel={language === 'en' ? 'mountains' : 'gunung'}
        scrollTargetId="explore-grid"
      />

      {filteredMountains.length === 0 && (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <p className="text-sm text-slate-600">
            Tidak ada gunung yang sesuai dengan kata kunci atau filter pencarian Anda.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedIsland('all');
              setSelectedDifficulty('all');
            }}
            className="mt-3 text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
          >
            Reset filter pencarian
          </button>
        </div>
      )}

      {/* Mountain Detail Modal with Dedicated Transport & Fare Tab */}
      {activeModalMountain && activeTrail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl p-4 sm:p-7">
            {/* Close Button */}
            <button
              onClick={() => setActiveModalMountain(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 rounded-full p-2 bg-white/90 hover:bg-white text-slate-700 shadow-md transition-colors cursor-pointer"
              aria-label="Tutup detail modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Mountain Visual Banner */}
            <div className="relative aspect-[16/9] sm:aspect-auto sm:h-52 w-full overflow-hidden rounded-2xl mb-4 bg-slate-950 border border-slate-200">
              <MountainCardImage
                src={activeModalMountain.image}
                mountainId={activeModalMountain.id}
                alt={activeModalMountain.name}
                mountainName={activeModalMountain.name}
                elevation={activeModalMountain.elevation}
                aspectRatioClass="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 text-white pointer-events-none">
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-xs ${
                  activeModalMountain.pvmbgLevel === 'DITUTUP' || activeModalMountain.statusJalur === 'Ditutup' || activeModalMountain.statusJalur === 'Tutup Musiman'
                    ? 'bg-rose-600/95 text-white ring-1 ring-rose-400 font-extrabold'
                    : activeModalMountain.statusJalur === 'Kuota Terbatas' || activeModalMountain.pvmbgLevel === 'Level III (Siaga)' || activeModalMountain.pvmbgLevel === 'Level IV (Awas)'
                    ? 'bg-purple-600/95 text-white'
                    : activeModalMountain.statusJalur === 'Waspada Cuaca' || activeModalMountain.pvmbgLevel === 'Level II (Waspada)'
                    ? 'bg-amber-600/95 text-white'
                    : 'bg-emerald-600/95 text-white'
                }`}>
                  {activeModalMountain.pvmbgLevel === 'DITUTUP'
                    ? 'Ditutup · PVMBG DITUTUP'
                    : `${activeModalMountain.statusJalur} · ${activeModalMountain.pvmbgLevel}`}
                </span>
              </div>
            </div>

            {/* Modal Header */}
            <div className="border-b border-slate-200 pb-4 pr-10">
              <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold uppercase tracking-wider">
                <span>{activeModalMountain.location}</span>
                <span aria-hidden="true">·</span>
                <span>{activeModalMountain.island}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                {activeModalMountain.name} ({activeModalMountain.elevation.toLocaleString('id-ID')} mdpl)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-normal">
                {activeModalMountain.description}
              </p>

              {/* PVMBG DITUTUP Banner Notice */}
              {activeModalMountain.pvmbgLevel === 'DITUTUP' && (
                <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-300 flex items-start gap-2.5 text-rose-900">
                  <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <span className="font-extrabold text-rose-950 block text-sm">Status: Ditutup (PVMBG DITUTUP)</span>
                    Aktivitas pendakian gunung ini ditutup total berdasarkan rekomendasi PVMBG. Dilarang melakukan pendakian demi keselamatan jiwa.
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Tabs in Modal */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
              <button
                onClick={() => setActiveModalTab('jalur')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeModalTab === 'jalur'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Trails & Elevation Profile' : 'Profil Jalur & Elevasi'}</span>
              </button>

              <button
                onClick={() => setActiveModalTab('transport')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeModalTab === 'transport'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
                }`}
              >
                <Bus className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Public Transit & Fares' : 'Angkutan Umum & Tarif'}</span>
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] uppercase font-mono">
                  {language === 'en' ? 'Complete' : 'Lengkap'}
                </span>
              </button>

              <button
                onClick={() => setActiveModalTab('simaksi')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeModalTab === 'simaksi'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Permits & SOP' : 'SIMAKSI & SOP'}</span>
              </button>

              <button
                onClick={() => setActiveModalTab('kontak')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeModalTab === 'kontak'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{language === 'en' ? 'Emergency & SAR' : 'Pos Darurat & SAR'}</span>
              </button>
            </div>

            {/* TAB 1: PROFIL JALUR & ELEVASI */}
            {activeModalTab === 'jalur' && (
              <div className="mt-4 space-y-6">
                {/* Trail Selector Buttons */}
                {activeModalMountain.trails.length > 1 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-500 mb-1.5">
                      Pilih Jalur Pendakian:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeModalMountain.trails.map((tr, idx) => (
                        <button
                          key={tr.id}
                          onClick={() => setActiveTrailIndex(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            activeTrailIndex === idx
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                          }`}
                        >
                          {tr.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Elevation Profile Component */}
                <div>
                  <ElevationProfile
                    waypoints={activeTrail.waypoints}
                    trailName={activeTrail.name}
                    mountainName={activeModalMountain.name}
                  />
                </div>

                {/* Trail Specifications Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500 font-medium">Basecamp Awal</div>
                    <div className="font-bold text-slate-800 mt-0.5">{activeTrail.basecamp}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500 font-medium">Estimasi Waktu Naik</div>
                    <div className="font-bold text-slate-800 mt-0.5 tabular-nums">
                      ±{activeTrail.avgHoursAscent} Jam
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500 font-medium">Ketersediaan Air</div>
                    <div className="font-bold text-emerald-700 mt-0.5">
                      {activeTrail.waterAvailability}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500 font-medium">Musim Terbaik</div>
                    <div className="font-bold text-slate-800 mt-0.5">
                      {activeModalMountain.bestSeason}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INFORMASI ANGKUTAN UMUM & TARIF MENUJU BASECAMP */}
            {activeModalTab === 'transport' && activeModalMountain.transport && (
              <div className="mt-4 space-y-6">
                {/* Hub Summary Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <div className="flex items-center gap-2 font-bold text-emerald-950 text-xs uppercase tracking-wider mb-2">
                      <Train className="h-4 w-4 text-emerald-700" />
                      <span>Stasiun Kereta Api / Bandara Terdekat</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800">
                      {activeModalMountain.transport.nearestStations.map((st, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
                    <div className="flex items-center gap-2 font-bold text-teal-950 text-xs uppercase tracking-wider mb-2">
                      <Bus className="h-4 w-4 text-teal-700" />
                      <span>Terminal Bus & Hub Transit</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800">
                      {activeModalMountain.transport.nearestTerminals.map((tm, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                          <span>{tm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Transport Options & Step-by-Step Breakdown */}
                <div className="space-y-5">
                  {activeModalMountain.transport.options.map((option, optIdx) => (
                    <div
                      key={optIdx}
                      className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-4"
                    >
                      {/* Option Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700 bg-teal-100/80 px-2.5 py-0.5 rounded-md mb-1">
                            <Navigation className="h-3 w-3" />
                            <span>{option.nearestCity}</span>
                          </div>
                          <h4 className="font-brand font-black text-base sm:text-lg text-slate-900">
                            {option.name}
                          </h4>
                          <div className="text-xs text-slate-600 mt-0.5">
                            Titik Awal: <strong>{option.startingHub}</strong>
                          </div>
                        </div>

                        <div className="text-left sm:text-right bg-white sm:bg-transparent p-2 sm:p-0 rounded-xl border sm:border-0 border-slate-200">
                          <div className="text-[11px] text-slate-500 uppercase tracking-wider">
                            Total Estimasi Tarif
                          </div>
                          <div className="font-mono font-black text-base text-emerald-700">
                            {option.totalEstFare}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            Estimasi Waktu: {option.totalEstTime}
                          </div>
                        </div>
                      </div>

                      {/* Step-by-step Timeline */}
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Tahapan Transit & Moda Angkutan:</span>
                        </div>

                        <div className="space-y-3 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-emerald-200">
                          {option.steps.map((step, stepIdx) => (
                            <div key={stepIdx} className="relative flex items-start gap-3 pl-1">
                              {/* Step circle */}
                              <div className="h-6 w-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 z-10 shadow-xs">
                                {stepIdx + 1}
                              </div>

                              {/* Step Detail */}
                              <div className="flex-1 rounded-xl bg-white border border-slate-200 p-3 shadow-2xs">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                  <div className="font-bold text-xs sm:text-sm text-slate-900">
                                    {step.from} <ArrowRight className="inline h-3 w-3 text-emerald-600 mx-1" /> {step.to}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono font-bold text-emerald-800 text-xs bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                      {step.fare}
                                    </span>
                                    <span className="text-[11px] text-slate-500 font-mono">
                                      ({step.duration})
                                    </span>
                                  </div>
                                </div>

                                <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-600">
                                  <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                                    Moda: {step.vehicle}
                                  </span>
                                  {step.notes && (
                                    <span className="text-slate-500 italic text-[11px]">
                                      · {step.notes}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Carter & Ojek Options */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {option.carterOption && (
                          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs">
                            <div className="flex items-center gap-1.5 font-bold text-amber-950 mb-1">
                              <Users className="h-3.5 w-3.5 text-amber-700" />
                              <span>Opsi Carter Rombongan ({option.carterOption.vehicle})</span>
                            </div>
                            <div className="font-mono font-bold text-amber-900 text-sm">
                              {option.carterOption.fare}
                            </div>
                            <div className="text-[11px] text-slate-700 mt-1">
                              Kapasitas: <strong>{option.carterOption.capacity}</strong>
                            </div>
                            <div className="text-[11px] text-slate-600 mt-0.5 italic">
                              {option.carterOption.notes}
                            </div>
                          </div>
                        )}

                        {option.ojekOption && (
                          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs">
                            <div className="flex items-center gap-1.5 font-bold text-blue-950 mb-1">
                              <Car className="h-3.5 w-3.5 text-blue-700" />
                              <span>Opsi Ojek Pangkalan Lokal</span>
                            </div>
                            <div className="font-mono font-bold text-blue-900 text-sm">
                              {option.ojekOption.fare}
                            </div>
                            <div className="text-[11px] text-slate-600 mt-1 italic">
                              {option.ojekOption.notes}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Tips */}
                      <div className="rounded-xl bg-emerald-950 text-emerald-100 p-3 text-xs flex items-start gap-2">
                        <Sparkles className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-amber-300">Tips Lapangan & Anti Calo:</strong>{' '}
                          <span>{option.tips}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SIMAKSI & PERSYARATAN */}
            {activeModalTab === 'simaksi' && (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 font-bold text-emerald-900 uppercase tracking-wide">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    <span>Sistem Perizinan & SIMAKSI Resmi</span>
                  </div>
                  <div className="mt-1 text-xs text-emerald-800">
                    Portal Resmi:{' '}
                    <span className="font-bold text-emerald-950">
                      {activeModalMountain.simaksiPortal}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    {activeModalMountain.simaksiRequirements.map((req, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: KONTAK DARURAT & POS SAR */}
            {activeModalTab === 'kontak' && (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-xs">
                  <div className="flex items-center gap-2 font-bold text-orange-900 uppercase tracking-wide">
                    <Phone className="h-4 w-4 text-orange-700" />
                    <span>Kontak Pos Darurat & Evakuasi Lapangan</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-xl border border-orange-200/80">
                      <span className="text-slate-600 text-[11px]">Pos Pengelola / Basecamp:</span>
                      <p className="font-bold text-slate-900 mt-0.5">
                        {activeModalMountain.emergencyContact.basecampName}
                      </p>
                      <p className="font-extrabold text-orange-700 font-mono mt-1">
                        {activeModalMountain.emergencyContact.phone}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-orange-200/80">
                      <span className="text-slate-600 text-[11px]">Kantor SAR Terdekat:</span>
                      <p className="font-bold text-slate-900 mt-0.5">
                        {activeModalMountain.emergencyContact.sarLocal}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-orange-200/80">
                      <span className="text-slate-600 text-[11px]">Rumah Sakit Rujukan:</span>
                      <p className="font-bold text-slate-900 mt-0.5">
                        {activeModalMountain.emergencyContact.nearestHospital}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Bottom Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-500 hidden sm:block">
                Pusat data kesiapan & logistik GunungReady 2026
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    onSelectMountainForAudit(activeModalMountain);
                    setActiveModalMountain(null);
                  }}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer shadow-xs"
                >
                  <span>Audit Kesiapan {activeModalMountain.name}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  onClick={() => {
                    onSelectMountainForGear(activeModalMountain);
                    setActiveModalMountain(null);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                >
                  <span>Siapkan Ransel</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
