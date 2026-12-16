import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Map as MapIcon,
  Navigation,
  ShieldAlert,
  Smartphone,
  WifiOff
} from 'lucide-react';
import { MAP_APPS, MapAppItem } from '../data/mapAppsData';
import { useLanguage } from '../context/LanguageContext';

type FilterType = 'all' | 'android' | 'ios' | 'free' | 'geopdf';

const ACCENT_STYLES: Record<
  MapAppItem['accentColor'],
  {
    border: string;
    badge: string;
    iconBg: string;
    tag: string;
  }
> = {
  emerald: {
    border: 'hover:border-emerald-400/50 border-emerald-500/25',
    badge: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40',
    iconBg: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400',
    tag: 'bg-emerald-950/60 text-emerald-200 border-emerald-500/25'
  },
  sky: {
    border: 'hover:border-sky-400/50 border-sky-500/25',
    badge: 'bg-sky-950/90 text-sky-300 border-sky-500/40',
    iconBg: 'bg-sky-500/15 border-sky-500/35 text-sky-400',
    tag: 'bg-sky-950/60 text-sky-200 border-sky-500/25'
  },
  amber: {
    border: 'hover:border-amber-400/50 border-amber-500/25',
    badge: 'bg-amber-950/90 text-amber-300 border-amber-500/40',
    iconBg: 'bg-amber-500/15 border-amber-500/35 text-amber-400',
    tag: 'bg-amber-950/60 text-amber-200 border-amber-500/25'
  },
  teal: {
    border: 'hover:border-teal-400/50 border-teal-500/25',
    badge: 'bg-teal-950/90 text-teal-300 border-teal-500/40',
    iconBg: 'bg-teal-500/15 border-teal-500/35 text-teal-400',
    tag: 'bg-teal-950/60 text-teal-200 border-teal-500/25'
  },
  orange: {
    border: 'hover:border-orange-400/50 border-orange-500/25',
    badge: 'bg-orange-950/90 text-orange-300 border-orange-500/40',
    iconBg: 'bg-orange-500/15 border-orange-500/35 text-orange-400',
    tag: 'bg-orange-950/60 text-orange-200 border-orange-500/25'
  },
  indigo: {
    border: 'hover:border-indigo-400/50 border-indigo-500/25',
    badge: 'bg-indigo-950/90 text-indigo-300 border-indigo-500/40',
    iconBg: 'bg-indigo-500/15 border-indigo-500/35 text-indigo-400',
    tag: 'bg-indigo-950/60 text-indigo-200 border-indigo-500/25'
  }
};

export const MapAppsExplorer: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredApps = useMemo(() => {
    return MAP_APPS.filter((app) => {
      if (filter === 'android') return app.supportsAndroid;
      if (filter === 'ios') return app.supportsIos;
      if (filter === 'free') return app.isFreeFriendly;
      if (filter === 'geopdf') return app.supportsGeoPdf;
      return true;
    });
  }, [filter]);

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: isEn ? `All Apps (${MAP_APPS.length})` : `Semua (${MAP_APPS.length})` },
    { id: 'android', label: 'Android' },
    { id: 'ios', label: 'iOS / iPhone' },
    { id: 'free', label: isEn ? 'Free Friendly' : 'Gratis' },
    { id: 'geopdf', label: 'GeoPDF' }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-[#071f15] via-[#04140d] to-[#020a07] p-5 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider font-mono">
            <Download className="h-3.5 w-3.5" />
            <span>{isEn ? 'Offline Maps Download' : 'Unduh Aplikasi Peta Offline'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white font-brand tracking-tight leading-tight">
            {isEn
              ? 'Recommended Mountain Navigation Apps'
              : 'Aplikasi Peta & Navigasi Gunung Terbaik'}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isEn
              ? 'Install at least one offline GPS map app before heading to basecamp. Choose from AlpineQuest, Avenza Maps, MDPL, Gaia GPS, AllTrails, or FO Maps.'
              : 'Pasang minimal satu aplikasi peta GPS offline sebelum berangkat ke basecamp agar Anda tetap aman saat jalur berkabut atau tanpa sinyal seluler.'}
          </p>
        </div>

        {/* Quick stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-6 relative z-10">
          <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {isEn ? 'Curated Apps' : 'Aplikasi Pilihan'}
            </div>
            <div className="text-lg sm:text-xl font-black text-emerald-400 font-mono mt-0.5">
              {MAP_APPS.length}
            </div>
          </div>
          <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {isEn ? 'Offline Ready' : 'Mode Tanpa Sinyal'}
            </div>
            <div className="text-sm sm:text-base font-black text-sky-300 mt-1 flex items-center gap-1.5">
              <WifiOff className="h-4 w-4 shrink-0" />
              <span>100% GPS</span>
            </div>
          </div>
          <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400">GeoPDF</div>
            <div className="text-sm sm:text-base font-black text-amber-300 mt-1">
              Avenza & FO Maps
            </div>
          </div>
          <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
            <div className="text-[10px] font-mono uppercase text-slate-400">
              {isEn ? 'Indonesia Trails' : 'Jalur Nusantara'}
            </div>
            <div className="text-sm sm:text-base font-black text-teal-300 mt-1">
              MDPL & AlpineQuest
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                active
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-950/60'
                  : 'bg-[#061811] text-slate-300 border-emerald-500/20 hover:border-emerald-400/40 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filteredApps.map((app) => {
          const style = ACCENT_STYLES[app.accentColor];
          return (
            <article
              key={app.id}
              className={`rounded-3xl border bg-[#061811]/90 p-5 flex flex-col justify-between gap-4 transition-all shadow-lg ${style.border}`}
            >
              <div className="space-y-3.5">
                {/* Top Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`h-11 w-11 rounded-2xl border flex items-center justify-center shrink-0 ${style.iconBg}`}
                    >
                      {app.supportsGeoPdf ? (
                        <Layers className="h-5 w-5" />
                      ) : app.id === 'mdpl' ? (
                        <Compass className="h-5 w-5" />
                      ) : app.id === 'alltrails' ? (
                        <Navigation className="h-5 w-5" />
                      ) : (
                        <MapIcon className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-black text-white font-brand leading-snug">
                        {app.name}
                      </h2>
                      <p className="text-[11px] text-slate-400 font-mono truncate">
                        {app.developer}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 whitespace-nowrap ${style.badge}`}
                  >
                    {isEn ? app.badgeEn : app.badgeId}
                  </span>
                </div>

                {/* Tagline & Description */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-slate-100 leading-snug">
                    {isEn ? app.taglineEn : app.taglineId}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isEn ? app.descriptionEn : app.descriptionId}
                  </p>
                </div>

                {/* Platform & Pricing Meta */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {app.supportsAndroid && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/45 border border-white/10 text-emerald-300 font-mono font-bold">
                      <Smartphone className="h-3 w-3" />
                      Android
                    </span>
                  )}
                  {app.supportsIos && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/45 border border-white/10 text-sky-300 font-mono font-bold">
                      <Smartphone className="h-3 w-3" />
                      iOS
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded-lg border font-semibold ${style.tag}`}>
                    {isEn ? app.pricingEn : app.pricingId}
                  </span>
                </div>

                {/* Offline Formats */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {app.offlineFormats.map((fmt) => (
                    <span
                      key={fmt}
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700/70 text-slate-300"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 pt-2 border-t border-white/5">
                  {(isEn ? app.highlightsEn : app.highlightsId).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-snug">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Best for note */}
                <div className="rounded-xl bg-black/35 border border-white/5 px-3 py-2 text-[11px] text-slate-400">
                  <span className="text-slate-200 font-bold">
                    {isEn ? 'Best for: ' : 'Cocok untuk: '}
                  </span>
                  {isEn ? app.bestForEn : app.bestForId}
                </div>
              </div>

              {/* Download Links */}
              <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
                {app.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                      link.type === 'android'
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-md'
                        : link.type === 'ios'
                        ? 'bg-sky-600/90 hover:bg-sky-500 text-white shadow-md'
                        : 'bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0 truncate">
                      {link.type === 'web' ? (
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Download className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span className="truncate">{link.label}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" />
                  </a>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Offline Safety Tips */}
      <div className="rounded-3xl border border-amber-500/30 bg-amber-950/20 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
        <div className="h-11 w-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div className="space-y-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <h3 className="font-extrabold text-amber-300 font-brand text-sm sm:text-base">
            {isEn ? 'Offline Navigation Safety Checklist' : 'Tips Wajib Sebelum Naik Gunung'}
          </h3>
          <p>
            {isEn
              ? 'Always download the map tiles or GeoPDF and GPX tracks while still on Wi-Fi. Switch your phone to Airplane Mode on the trail to save battery (GPS still works without cellular signal), carry a power bank, and keep a backup compass or printed map.'
              : 'Selalu unduh peta area gunung (GeoPDF/MBTiles) dan file jalur GPX saat masih terhubung Wi-Fi. Aktifkan Mode Pesawat saat mendaki agar baterai awet (sinyal satelit GPS tetap aktif tanpa internet), bawa power bank, serta tetap siapkan kompas dan peta cetak sebagai cadangan.'}
          </p>
        </div>
      </div>
    </section>
  );
};
