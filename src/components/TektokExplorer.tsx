import React, { useState } from 'react';
import { TektokMountain } from '../data/tektokMountains';
import {
  Zap,
  Clock,
  MapPin,
  Search,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Droplet,
  ChevronRight,
  Share2,
  X,
  Timer,
  ShieldCheck,
  Footprints,
  Sun,
  Flame,
  Scale,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';
import { MountainCardImage } from './MountainCardImage';
import { Pagination } from './Pagination';
import { useData } from '../GUIDE/DataContext';

interface TektokExplorerProps {
  onPlanTripWithMountain?: (name: string) => void;
}

export const TektokExplorer: React.FC<TektokExplorerProps> = () => {
  const { language, t } = useLanguage();
  const { tektokMountains } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [activeModalMountain, setActiveModalMountain] = useState<TektokMountain | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  // Keep active modal mountain reactive if its data (e.g. uploaded image) changes in state
  React.useEffect(() => {
    if (activeModalMountain) {
      const refreshed = tektokMountains.find((m) => m.id === activeModalMountain.id);
      if (refreshed && refreshed.image !== activeModalMountain.image) {
        setActiveModalMountain(refreshed);
      }
    }
  }, [tektokMountains]);

  // Pace Calculator State
  const [calcMountainId, setCalcMountainId] = useState<string>(() => tektokMountains[0]?.id || 'munara');
  const [targetSummitTime, setTargetSummitTime] = useState<string>('05:30'); // WIB
  const [hikingPace, setHikingPace] = useState<'santai' | 'standar' | 'cepat'>('standar');

  // Filter mountains
  const filteredMountains = tektokMountains.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.trailName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.highlights.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRegion = selectedRegion === 'all' || m.region === selectedRegion;
    const matchesDiff =
      selectedDifficulty === 'all' ||
      (selectedDifficulty === 'pemanasan' && m.elevation < 2000 && m.avgTimeRoundTripHours >= 1.5 && m.avgTimeRoundTripHours <= 5.0) ||
      (selectedDifficulty === 'pemula' && m.difficulty.includes('Pemula')) ||
      (selectedDifficulty === 'menengah' && m.difficulty.includes('Menengah')) ||
      (selectedDifficulty === 'mahir' && (m.difficulty.includes('Mahir') || m.difficulty.includes('Ultra')));

    return matchesSearch && matchesRegion && matchesDiff;
  });

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedRegion, selectedDifficulty]);

  const paginatedMountains = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMountains.slice(start, start + pageSize);
  }, [filteredMountains, currentPage, pageSize]);

  // Calculate Pace and Cut-off time for the selected calculator mountain
  const calcMountain =
    tektokMountains.find(m => m.id === calcMountainId) || tektokMountains[0] || {} as TektokMountain;

  const paceMultiplier = hikingPace === 'santai' ? 1.25 : hikingPace === 'cepat' ? 0.75 : 1.0;
  const estimatedOneWayAscentHours = (calcMountain.avgTimeRoundTripHours * 0.58) * paceMultiplier;
  const estimatedOneWayDescentHours = (calcMountain.avgTimeRoundTripHours * 0.42) * paceMultiplier;
  const totalTripHours = estimatedOneWayAscentHours + estimatedOneWayDescentHours + 1.0; // +1 hr summit rest

  // Parse targetSummitTime (e.g. "05:30")
  const [summitHour, summitMin] = targetSummitTime.split(':').map(Number);
  const summitTotalMins = summitHour * 60 + summitMin;

  // Calculate Start Time from Basecamp
  const startMins = Math.round(summitTotalMins - estimatedOneWayAscentHours * 60);
  const normalizedStartMins = (startMins + 1440) % 1440;
  const startHourStr = String(Math.floor(normalizedStartMins / 60)).padStart(2, '0');
  const startMinStr = String(normalizedStartMins % 60).padStart(2, '0');
  const recommendedStartTimeStr = `${startHourStr}:${startMinStr} WIB`;

  // Calculate Basecamp Return Time
  const returnMins = Math.round(summitTotalMins + (1.0 + estimatedOneWayDescentHours) * 60);
  const normalizedReturnMins = returnMins % 1440;
  const returnHourStr = String(Math.floor(normalizedReturnMins / 60)).padStart(2, '0');
  const returnMinStr = String(normalizedReturnMins % 60).padStart(2, '0');
  const estimatedReturnTimeStr = `${returnHourStr}:${returnMinStr} WIB`;

  // Minimum Water Needed
  const estimatedWaterLiters = (Math.ceil(totalTripHours * 0.35 * 2) / 2).toFixed(1);

  const handleCopyTektokPlan = async (mountain: TektokMountain) => {
    const text = `⚡ *GUNUNGREADY - ITINERARY TEKTOK / ONE DAY TRIP*
Gunung: ${mountain.name} (${mountain.elevation} mdpl)
Wilayah: ${mountain.city} · ${mountain.region}
Jalur Terbaik: ${mountain.trailName}

⏱️ *ESTIMASI WAKTU & MEDAN:*
• Total Jarak PP: ${mountain.roundTripDistanceKm} km
• Durasi Total PP: ±${mountain.avgTimeRoundTripHours} Jam
• Kenaikan Elevasi: +${mountain.elevationGainMeters} meter
• Rekomendasi Jam Mulai: ${mountain.recommendedStartTime}
• ⚠️ Hard Turnaround Time (Wajib Putar Balik): ${mountain.turnaroundTime}

🎒 *LOGISTIK & PERALATAN TEKTOK:*
• Status Warung/Air: ${mountain.waterAndWarung}
• Perizinan: ${mountain.simaksiType} (${mountain.ticketPriceEst})
• Tips Ransel Daypack: ${mountain.tektokGearTips}

_Dihasilkan via Modul Tektok Jawa - GunungReady Safety Platform._`;

    if (!(await copyToClipboard(text))) return;
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-orange-600 uppercase tracking-wider">
          <span>{t('tektok.badge')}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>{language === 'en' ? '1-Day Hikes & Trail Runs (Java & Bali)' : '1-Day Hike & Light Trail Run Se-Pulau Jawa & Bali'}</span>
        </div>
        <div className="mt-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 flex items-center gap-2.5 tracking-tight">
              <span>{t('tektok.title')}</span>
              <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-bold text-orange-800 border border-orange-200">
                {language === 'en' ? '30+ Hikes' : '30+ Pilihan'}
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
              {t('tektok.desc')}
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder={t('tektok.search_placeholder')}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* Interactive Tektok Pace & Turnaround Time Calculator */}
      <div className="mt-8 rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/40 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-orange-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-xs">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Kalkulator Pace & Jam Start Tektok
              </h3>
              <p className="text-xs text-slate-500">
                Hitung jam mulai dari basecamp dan batas jam putar balik aman (*Hard Cut-Off Time*).
              </p>
            </div>
          </div>
          <span className="text-xs text-orange-800 font-bold px-3 py-1 rounded-full bg-orange-100 border border-orange-200">
            SOP Keselamatan Tektok
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Select Mountain */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Pilih Gunung Tektok:
            </label>
            <select
              value={calcMountainId}
              onChange={e => setCalcMountainId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer shadow-2xs"
            >
              {tektokMountains.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.elevation} mdpl) · {m.avgTimeRoundTripHours} Jam PP
                </option>
              ))}
            </select>
          </div>

          {/* Target Summit Time */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Target Jam Tiba di Puncak:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={targetSummitTime}
                onChange={e => setTargetSummitTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer shadow-2xs"
              />
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap">WIB</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1 font-medium">
              {summitHour < 7 ? '☀️ Berburu Golden Sunrise' : '🌤️ Pendakian Siang/Pagi'}
            </div>
          </div>

          {/* Hiking Pace */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Kecepatan Langkah (Pace):
            </label>
            <select
              value={hikingPace}
              onChange={e => setHikingPace(e.target.value as any)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer shadow-2xs"
            >
              <option value="santai">Santai (Banyak foto & istirahat)</option>
              <option value="standar">Standar (Irama stabil konstan)</option>
              <option value="cepat">Cepat / Trail Running (Fisik prima)</option>
            </select>
          </div>
        </div>

        {/* Calculation Output Cards */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-orange-100">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-center">
            <div className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider">
              Jam Start Basecamp
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-emerald-900 mt-1 tabular-nums">
              {recommendedStartTimeStr}
            </div>
            <div className="text-[10px] text-emerald-700 font-medium mt-0.5">
              Waktu naik: ±{estimatedOneWayAscentHours.toFixed(1)} jam
            </div>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-3 text-center">
            <div className="text-[11px] text-teal-800 font-bold uppercase tracking-wider">
              Kembali ke Basecamp
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-teal-900 mt-1 tabular-nums">
              {estimatedReturnTimeStr}
            </div>
            <div className="text-[10px] text-teal-700 font-medium mt-0.5">
              Turun santai: ±{estimatedOneWayDescentHours.toFixed(1)} jam
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-center">
            <div className="text-[11px] text-rose-800 font-bold uppercase tracking-wider">
              Batas Putar Balik
            </div>
            <div className="text-base sm:text-lg font-extrabold text-rose-700 mt-1 tabular-nums">
              {calcMountain.turnaroundTime}
            </div>
            <div className="text-[10px] text-rose-600 font-medium mt-0.5">
              Hard Cut-off demi keselamatan
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3 text-center">
            <div className="text-[11px] text-sky-800 font-bold uppercase tracking-wider">
              Minimal Bawa Air
            </div>
            <div className="text-lg sm:text-xl font-extrabold text-sky-900 mt-1 tabular-nums">
              {estimatedWaterLiters} Liter
            </div>
            <div className="text-[10px] text-sky-700 font-medium mt-0.5">
              Berdasarkan durasi {totalTripHours.toFixed(1)} jam
            </div>
          </div>
        </div>
      </div>

      {/* Region and Difficulty Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        {/* Region Filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl text-xs max-w-full overflow-x-auto">
          {[
            { id: 'all', label: language === 'en' ? 'All Regions' : 'Semua Wilayah' },
            { id: 'Pulau Bali', label: language === 'en' ? 'Bali Island' : 'Pulau Bali' },
            { id: 'Jawa Barat & Banten', label: language === 'en' ? 'West Java & Banten' : 'Jawa Barat & Banten' },
            { id: 'Jawa Tengah & DIY', label: language === 'en' ? 'Central Java & D.I.Y' : 'Jawa Tengah & D.I.Y' },
            { id: 'Jawa Timur', label: language === 'en' ? 'East Java' : 'Jawa Timur' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedRegion(tab.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-colors cursor-pointer shrink-0 ${
                selectedRegion === tab.id
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl text-xs max-w-full overflow-x-auto">
          {[
            { id: 'all', label: language === 'en' ? 'All Durations' : 'Semua Durasi' },
            {
              id: 'pemanasan',
              label: language === 'en' ? '🟢 Beginner & Warm-Up (< 2,000 m · 2-5 Hrs)' : '🟢 Pemula & Pemanasan (< 2.000 mdpl · 2-5 Jam)',
              count: tektokMountains.filter(m => m.elevation < 2000 && m.avgTimeRoundTripHours >= 1.5 && m.avgTimeRoundTripHours <= 5.0).length
            },
            { id: 'menengah', label: language === 'en' ? 'Intermediate (4 - 6 Hrs RT)' : 'Menengah (4 - 6 Jam PP)' },
            { id: 'mahir', label: language === 'en' ? 'Endurance (7+ Hrs RT)' : 'Endurance / Mahir (7+ Jam PP)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedDifficulty(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-colors cursor-pointer ${
                selectedDifficulty === tab.id
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              <span>{tab.label}</span>
              {'count' in tab && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  selectedDifficulty === tab.id ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-200 text-slate-700'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Category Banner for Pemula & Pemanasan */}
      {selectedDifficulty === 'pemanasan' && (
        <div className="mt-6 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50 p-4 sm:p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-sm sm:text-base text-emerald-950">
                  Klasifikasi: Gunung Tektok Pemula & Pemanasan (Warm-Up Hike)
                </span>
                <span className="rounded-full bg-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                  {filteredMountains.length} Gunung Ditemukan
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                Kategori ini cocok untuk pendaki yang baru pertama kali mencoba tektok atau ingin pemanasan (*shakeout hike*). Jalurnya relatif jelas, landai, dan tidak memakan waktu lama.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-emerald-900 font-medium border-t border-emerald-200/60 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span><strong>Durasi Total:</strong> 2 – 5 jam (naik-turun / PP).</span>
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

      {/* Grid of Tektok Mountains */}
      <div id="tektok-grid" className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedMountains.map(mountain => (
          <div
            key={mountain.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-orange-300 hover:shadow-xl min-w-0"
          >
            <div>
              {/* Mountain Image Banner */}
              <div
                onClick={() => setActiveModalMountain(mountain)}
                className="relative aspect-[16/10] sm:aspect-auto sm:h-48 w-full overflow-hidden bg-slate-950 cursor-pointer group/banner"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveModalMountain(mountain);
                  }
                }}
                aria-label={`Buka panduan tektok ${mountain.name}`}
              >
                <MountainCardImage
                  src={mountain.image}
                  mountainId={mountain.id}
                  alt={mountain.name}
                  mountainName={mountain.name}
                  elevation={mountain.elevation}
                  aspectRatioClass="h-full w-full group-hover/banner:scale-105 transition-transform duration-500"
                />
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-black/20 pointer-events-none" />

                {/* Badges on Top of Image */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="flex items-center gap-1 rounded-lg bg-black/65 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-emerald-300 border border-white/10 min-w-0 truncate">
                    <MapPin className="h-3 w-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{mountain.city}</span>
                  </span>
                  <span className="rounded-lg bg-black/65 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white tabular-nums border border-white/20 shrink-0">
                    {mountain.elevation.toLocaleString('id-ID')} mdpl
                  </span>
                </div>

                {/* Difficulty & Region badge bottom left of image */}
                <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 flex-wrap pointer-events-none">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md ${
                      mountain.difficulty.includes('Pemula')
                        ? 'bg-emerald-600/90 text-white'
                        : mountain.difficulty.includes('Menengah')
                        ? 'bg-amber-600/90 text-white'
                        : 'bg-rose-600/90 text-white'
                    }`}
                  >
                    {mountain.difficulty}
                  </span>

                  {mountain.elevation < 2000 && mountain.avgTimeRoundTripHours <= 5.0 && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/85 text-emerald-300 border border-emerald-400/50 backdrop-blur-md shadow-xs">
                      ✓ Pemula & Pemanasan
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 pt-3">
                {/* Title & Trail Link */}
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveModalMountain(mountain)}
                    className="text-left font-bold text-lg text-slate-900 hover:text-orange-600 transition-colors cursor-pointer flex items-center gap-1.5 group/link focus:outline-none"
                    title={language === 'en' ? 'Click for full tektok guide' : 'Klik untuk melihat informasi penuh panduan tektok'}
                  >
                    <span className="group-hover/link:underline decoration-orange-500 decoration-2 underline-offset-2">
                      {mountain.name}
                    </span>
                    <ExternalLink className="h-4 w-4 text-orange-500 opacity-75 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 transition-transform shrink-0" />
                  </button>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Jalur Tektok: <span className="text-slate-800 font-semibold">{mountain.trailName}</span>
                  </div>
                </div>

                {/* Stat Highlights Badges */}
                <div className="mt-3.5 grid grid-cols-3 gap-2 text-center rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                  <div>
                    <div className="text-[10px] text-slate-500 font-medium">Total Jarak</div>
                    <div className="text-xs font-bold text-slate-900 tabular-nums">
                      {mountain.roundTripDistanceKm} km PP
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-medium">Estimasi Waktu</div>
                    <div className="text-xs font-bold text-orange-600 tabular-nums">
                      ±{mountain.avgTimeRoundTripHours} Jam PP
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 font-medium">Elevasi Gain</div>
                    <div className="text-xs font-bold text-teal-700 tabular-nums">
                      +{mountain.elevationGainMeters} m
                    </div>
                  </div>
                </div>

                {/* Cut-off and Start Time Banner */}
                <div className="mt-3 space-y-1.5 rounded-xl bg-orange-50/70 p-2.5 text-xs border border-orange-100">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Mulai Ideal:</span>
                    <span className="text-slate-900 font-bold">{mountain.recommendedStartTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="text-rose-700 font-semibold flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                      <span>Wajib Putar Balik:</span>
                    </span>
                    <span className="font-extrabold text-rose-700">{mountain.turnaroundTime}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-3 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {mountain.description}
                </p>

                {/* Highlight Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {mountain.highlights.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="px-5 pb-5 pt-1">
              <button
                onClick={() => setActiveModalMountain(mountain)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 py-2.5 text-xs font-bold text-white shadow-xs transition-colors cursor-pointer"
              >
                <span>Panduan Lengkap Tektok</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredMountains.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        pageSizeOptions={[6, 12, 18]}
        onPageSizeChange={setPageSize}
        theme="light"
        itemLabel={language === 'en' ? '1-day hike routes' : 'jalur tektok'}
        scrollTargetId="tektok-grid"
      />

      {filteredMountains.length === 0 && (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <p className="text-sm text-slate-600">
            Tidak ada gunung tektok yang cocok dengan kata kunci atau filter pencarian Anda.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedRegion('all');
              setSelectedDifficulty('all');
            }}
            className="mt-3 text-xs font-bold text-orange-600 hover:underline cursor-pointer"
          >
            Reset filter pencarian
          </button>
        </div>
      )}

      {/* Golden Rules of Tektok Section */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <span>5 Prinsip Keselamatan Tektok (Zero Camping)</span>
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Meskipun membawa ransel ringan tanpa tenda, mendaki tektok menuntut disiplin waktu dan kebugaran yang tinggi.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-4">
            <div className="font-bold text-orange-900 text-sm mb-1">
              1. Disiplin Turnaround Time
            </div>
            <p className="text-slate-700 leading-relaxed">
              Jika waktu putar balik (cut-off time) telah tiba dan Anda belum mencapai puncak, <strong>segera putar balik turun</strong>. Jangan memaksakan diri agar tidak terjebak malam di hutan tanpa tenda dan sleeping bag.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="font-bold text-emerald-900 text-sm mb-1">
              2. Ultralight Bukan Berarti Ceroboh
            </div>
            <p className="text-slate-700 leading-relaxed">
              Meskipun hanya day hike, 4 benda penyelamat nyawa wajib ada di ransel 15L Anda: <strong>Headlamp baterai penuh, jas hujan ponco, jaket windproof, dan emergency thermal blanket</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
            <div className="font-bold text-teal-900 text-sm mb-1">
              3. Lapor Status Tektok ke Pos Basecamp
            </div>
            <p className="text-slate-700 leading-relaxed">
              Selalu laporkan kepada petugas pos jaga bahwa Anda mendaki PP/Tektok beserta estimasi jam kepulangan, agar petugas mengetahui Anda tidak sedang tersesat jika belum kembali saat maghrib.
            </p>
          </div>
        </div>
      </div>

      {/* Modal Detail Gunung Tektok */}
      {activeModalMountain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl p-0">
            <button
              onClick={() => setActiveModalMountain(null)}
              className="sticky sm:absolute top-3 right-3 float-right sm:float-none z-20 m-3 sm:m-0 rounded-full p-2 bg-black/65 text-white hover:bg-black/85 transition-colors cursor-pointer backdrop-blur-md"
              aria-label="Tutup modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Image Banner - full-bleed without negative-margin overflow bug */}
            <div className="relative aspect-[16/10] sm:aspect-auto sm:h-56 w-full overflow-hidden rounded-t-2xl bg-slate-950 -mt-14 sm:mt-0">
              <MountainCardImage
                src={activeModalMountain.image}
                mountainId={activeModalMountain.id}
                alt={activeModalMountain.name}
                mountainName={activeModalMountain.name}
                elevation={activeModalMountain.elevation}
                aspectRatioClass="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6 pointer-events-none">
                <div className="text-[11px] sm:text-xs uppercase font-bold text-orange-300">
                  {activeModalMountain.region} · {activeModalMountain.city}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white drop-shadow-md leading-snug">
                  {activeModalMountain.name} ({activeModalMountain.elevation.toLocaleString('id-ID')} mdpl)
                </h2>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {/* Header info */}
              <div className="border-b border-slate-200 pb-4">
                {!activeModalMountain.image && (
                  <>
                    <div className="text-xs uppercase font-bold text-orange-600">
                      {activeModalMountain.region} · {activeModalMountain.city}
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                      {activeModalMountain.name} ({activeModalMountain.elevation.toLocaleString('id-ID')} mdpl)
                    </h2>
                  </>
                )}
                <div className="text-xs text-slate-500 mt-1">
                  Jalur Resmi Tektok: <strong className="text-slate-900">{activeModalMountain.trailName}</strong>
                </div>
              </div>

            {/* Technical Specifications */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-slate-500 font-medium">Jarak Tempuh PP</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                  {activeModalMountain.roundTripDistanceKm} km
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-slate-500 font-medium">Waktu Tempuh PP</div>
                <div className="text-sm font-bold text-orange-600 mt-0.5 tabular-nums">
                  ±{activeModalMountain.avgTimeRoundTripHours} Jam
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-slate-500 font-medium">Elevasi Gain</div>
                <div className="text-sm font-bold text-teal-700 mt-0.5 tabular-nums">
                  +{activeModalMountain.elevationGainMeters} m
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-slate-500 font-medium">Tingkat Fisik</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">
                  {activeModalMountain.difficulty.split(' ')[0]}
                </div>
              </div>
            </div>

            {/* Time Management */}
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-xs">
              <div className="font-bold text-rose-900 flex items-center gap-1.5 mb-2 uppercase tracking-wide">
                <Clock className="h-4 w-4 text-rose-600" />
                <span>Manajemen Waktu Tektok:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-600 font-medium">Rekomendasi Waktu Mulai:</span>
                  <p className="font-bold text-slate-900 mt-0.5">{activeModalMountain.recommendedStartTime}</p>
                </div>
                <div>
                  <span className="text-rose-700 font-medium">Wajib Putar Balik (Turnaround Time):</span>
                  <p className="font-extrabold text-rose-700 mt-0.5 text-sm">{activeModalMountain.turnaroundTime}</p>
                </div>
              </div>
            </div>

            {/* Warung & Simaksi */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500 font-medium">Ketersediaan Air & Warung:</span>
                <p className="font-bold text-slate-800 mt-0.5">{activeModalMountain.waterAndWarung}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500 font-medium">Sistem SIMAKSI & Tiket:</span>
                <p className="font-bold text-slate-800 mt-0.5">
                  {activeModalMountain.simaksiType} ({activeModalMountain.ticketPriceEst})
                </p>
              </div>
            </div>

            {/* Ransel Daypack Gear Tips */}
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
              <div className="font-bold text-emerald-950 flex items-center gap-1.5 mb-1.5 uppercase tracking-wide">
                <Footprints className="h-4 w-4 text-emerald-700" />
                <span>Rekomendasi Perlengkapan Daypack Tektok (10 - 20 Liter):</span>
              </div>
              <p className="text-slate-700 leading-relaxed font-normal">
                {activeModalMountain.tektokGearTips}
              </p>
            </div>

            {/* Highlights List */}
            <div className="mt-4 text-xs">
              <span className="text-slate-500 font-medium">Daya Tarik Utama:</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {activeModalMountain.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs text-slate-700 font-semibold"
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => handleCopyTektokPlan(activeModalMountain)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer shadow-2xs"
              >
                <Share2 className="h-3.5 w-3.5 text-slate-500" />
                <span>{copiedNotification ? 'Itinerary Tersalin!' : 'Salin Rencana Tektok ke WhatsApp'}</span>
              </button>

              <button
                onClick={() => setActiveModalMountain(null)}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2 text-xs font-bold text-white transition-colors cursor-pointer shadow-xs"
              >
                Tutup
              </button>
            </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
