import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Zap,
  PhoneCall,
  ShieldCheck,
  Scale,
  Droplets,
  Users,
  Menu,
  X,
  AlertTriangle,
  Radio,
  Flame,
  ChevronDown,
  CheckCircle2,
  Activity,
  Globe,
  BookOpen,
  ShoppingBag,
  MessageSquare,
  Megaphone,
  Download
} from 'lucide-react';
import { GunungReadyLogo } from './GunungReadyLogo';
import { CustomFeatureIcon } from './CustomFeaturePage';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../GUIDE/DataContext';
import {
  FeatureRegistryConfig,
  getFeatureRegistry,
  FEATURE_REGISTRY_UPDATED_EVENT
} from '../utils/featureFlagsStorage';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSelectMountain?: (mountainId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectMountain
}) => {
  const { mountains } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobilePraPendakianOpen, setMobilePraPendakianOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const [featureRegistry, setFeatureRegistry] = useState<FeatureRegistryConfig>(() => getFeatureRegistry());

  useEffect(() => {
    const syncFeatures = () => setFeatureRegistry(getFeatureRegistry());
    window.addEventListener(FEATURE_REGISTRY_UPDATED_EVENT, syncFeatures);
    window.addEventListener('storage', syncFeatures);
    return () => {
      window.removeEventListener(FEATURE_REGISTRY_UPDATED_EVENT, syncFeatures);
      window.removeEventListener('storage', syncFeatures);
    };
  }, []);

  const core = featureRegistry.coreFeatures;
  const activeCustomFeatures = featureRegistry.customFeatures.filter((cf) => cf.enabled && cf.showInNavbar);

  const isPraPendakianActive = ['audit', 'gear', 'logistics', 'planner', 'emergency', 'mapapps'].includes(activeTab);

  const praPendakianItems = [
    {
      id: 'audit' as const,
      num: '1',
      title: language === 'en' ? '1. Readiness Check' : '1. Cek Kesiapan',
      subtitle: language === 'en' ? 'Physical & gear safety audit' : 'Audit skor fisik & kelayakan gear',
      badge: language === 'en' ? 'Safety' : 'Skor Fisik',
      icon: ShieldCheck,
      iconColor: 'text-teal-400',
      hoverBg: 'hover:border-teal-500/40',
      activeBg: 'bg-teal-950/60 border-teal-500/50 text-teal-200'
    },
    {
      id: 'gear' as const,
      num: '2',
      title: language === 'en' ? '2. Pack & Weight' : '2. Ransel dan Beban',
      subtitle: language === 'en' ? 'Max pack weight & ultralight limits' : 'Batas aman berat carrier & ultralight',
      badge: language === 'en' ? 'Max Gram' : 'Beban Aman',
      icon: Scale,
      iconColor: 'text-emerald-400',
      hoverBg: 'hover:border-emerald-500/40',
      activeBg: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
    },
    {
      id: 'logistics' as const,
      num: '3',
      title: language === 'en' ? '3. Food & Water' : '3. Logistik Dan Air',
      subtitle: language === 'en' ? 'Hydration & calorie calculator' : 'Kalkulator liter air & ransum kalori',
      badge: language === 'en' ? 'Hydration' : 'Liter Air',
      icon: Droplets,
      iconColor: 'text-cyan-400',
      hoverBg: 'hover:border-cyan-500/40',
      activeBg: 'bg-cyan-950/60 border-cyan-500/50 text-cyan-200'
    },
    {
      id: 'planner' as const,
      num: '4',
      title: language === 'en' ? '4. Team Plan' : '4. Rencana Tim',
      subtitle: language === 'en' ? 'Itinerary, duties & budget sharing' : 'Susunan tugas tim, rundown & logistik',
      badge: language === 'en' ? 'Squad' : 'Tim & Biaya',
      icon: Users,
      iconColor: 'text-emerald-400',
      hoverBg: 'hover:border-emerald-500/40',
      activeBg: 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
    },
    {
      id: 'emergency' as const,
      num: '5',
      title: language === 'en' ? '5. Emergency SOP' : '5. SOP Darurat',
      subtitle: language === 'en' ? 'Hypothermia, injuries & SAR contacts' : 'Protokol darurat, hipotermia & pos SAR',
      badge: 'SIAGA 24/7',
      icon: AlertTriangle,
      iconColor: 'text-rose-400',
      hoverBg: 'hover:border-rose-500/40',
      activeBg: 'bg-rose-950/70 border-rose-500/50 text-rose-200'
    },
    {
      id: 'mapapps' as const,
      num: '6',
      title: language === 'en' ? '6. Download Maps' : '6. Unduh Maps',
      subtitle: language === 'en' ? 'AlpineQuest, Avenza, MDPL, Gaia, AllTrails, FO Maps' : 'AlpineQuest, Avenza, MDPL, Gaia, AllTrails, FO Maps',
      badge: language === 'en' ? '6 Apps' : '6 Aplikasi',
      icon: Download,
      iconColor: 'text-sky-400',
      hoverBg: 'hover:border-sky-500/40',
      activeBg: 'bg-sky-950/70 border-sky-500/50 text-sky-200'
    }
  ].filter((item) => item.id === 'mapapps' || core[item.id]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const announcementToneClasses: Record<string, string> = {
    emerald: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-100',
    amber: 'bg-amber-950/95 border-amber-500/45 text-amber-100',
    rose: 'bg-rose-950/95 border-rose-500/45 text-rose-100',
    sky: 'bg-sky-950/95 border-sky-500/45 text-sky-100'
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all">
      {/* Optional Admin/AI Site Announcement Banner */}
      {featureRegistry.siteAnnouncement.enabled && featureRegistry.siteAnnouncement.text && (
        <div
          className={`border-b px-3 py-1.5 text-[11px] font-semibold flex items-center justify-center gap-2 text-center ${
            announcementToneClasses[featureRegistry.siteAnnouncement.tone] || announcementToneClasses.amber
          }`}
        >
          <Megaphone className="h-3.5 w-3.5 shrink-0" />
          <span>{featureRegistry.siteAnnouncement.text}</span>
        </div>
      )}

      {/* 1. Continuous Live Running Text Ticker - Kondisi Gunung & SIMAKSI 2026 */}
      {core.ticker && (
      <div className="bg-[#020b07] border-b border-emerald-950/90 text-white text-[11px] font-medium tracking-wide overflow-hidden">
        <div className="flex h-8.5 w-full items-center justify-between">
          {/* Fixed Left Header Badge */}
          <div className="flex items-center gap-1.5 shrink-0 bg-[#03130d] border-r border-emerald-500/30 px-2 sm:px-4 h-full z-20 shadow-md">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-extrabold text-emerald-400 font-brand uppercase tracking-wider text-[9.5px] sm:text-[11px] whitespace-nowrap">
              {t('nav.condition')}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-[9px] bg-emerald-950/90 text-emerald-300 font-mono px-1.5 py-0.5 rounded border border-emerald-500/30 whitespace-nowrap">
              <Activity className="h-2.5 w-2.5 text-emerald-400" />
              <span>{t('nav.simaksi_live')}</span>
            </span>
          </div>

          {/* Running Text Marquee Track */}
          <div className="relative flex-1 overflow-hidden h-full flex items-center bg-[#020b07]">
            {/* Edge Blur / Fade Gradients */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#020b07] via-[#020b07]/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#020b07] via-[#020b07]/80 to-transparent z-10 pointer-events-none" />

            {/* Seamless Animated Marquee Content */}
            <div
              className="animate-marquee-infinite flex items-center gap-5 sm:gap-6 py-0.5 select-none"
              title="Arahkan kursor untuk menjeda · Klik gunung untuk melihat info lengkap SIMAKSI"
            >
              {[...mountains, ...mountains].map((mountain, idx) => {
                const isDitutup =
                  mountain.statusJalur === 'Ditutup' ||
                  mountain.statusJalur === 'Tutup Musiman' ||
                  mountain.pvmbgLevel === 'Level IV (Awas)' ||
                  mountain.pvmbgLevel === 'DITUTUP';
                const isBuka = !isDitutup && mountain.statusJalur === 'Buka Normal';
                const isWaspada = !isDitutup && (mountain.statusJalur === 'Kuota Terbatas' || mountain.statusJalur === 'Waspada Cuaca');

                const statusLabel =
                  language === 'en'
                    ? isDitutup
                      ? 'Closed'
                      : isBuka
                      ? 'Normal Open'
                      : mountain.statusJalur === 'Kuota Terbatas'
                      ? 'Limited Quota'
                      : mountain.statusJalur === 'Waspada Cuaca'
                      ? 'Weather Alert'
                      : 'Seasonal Closed'
                    : mountain.pvmbgLevel === 'DITUTUP'
                    ? 'Ditutup'
                    : isDitutup
                    ? mountain.statusJalur === 'Tutup Musiman'
                      ? 'Tutup Musiman'
                      : 'Ditutup'
                    : mountain.statusJalur;

                return (
                  <div
                    key={`${mountain.id}-${idx}`}
                    onClick={() => {
                      if (onSelectMountain) {
                        onSelectMountain(mountain.id);
                      } else {
                        handleNavClick('explore');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white hover:bg-emerald-950/80 border border-transparent hover:border-emerald-500/40 px-2 py-0.5 rounded-lg transition-all cursor-pointer group/item whitespace-nowrap"
                  >
                    {/* Pulsing Status Dot */}
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        isBuka
                          ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]'
                          : isWaspada
                          ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]'
                          : 'bg-rose-400 shadow-[0_0_6px_#f87171]'
                      }`}
                    />

                    {/* Mountain Name */}
                    <span className="font-bold text-white group-hover/item:text-emerald-300 transition-colors">
                      {mountain.name}
                    </span>

                    {/* Elevation */}
                    <span className="font-mono text-[10px] text-amber-300/90 font-medium">
                      ({mountain.elevation} {language === 'en' ? 'm ASL' : 'mdpl'})
                    </span>

                    {/* Island Tag */}
                    <span className="text-[9px] text-slate-400 bg-white/5 px-1 py-0.2 rounded hidden sm:inline">
                      {language === 'en' ? (mountain.island === 'Pulau Jawa' ? 'Java' : mountain.island === 'Pulau Sumatera' ? 'Sumatra' : mountain.island === 'Pulau Bali' ? 'Bali' : 'Lesser Sunda') : mountain.island}
                    </span>

                    {/* Status Jalur Badge */}
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${
                        isBuka
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                          : isWaspada
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                          : 'bg-rose-950/80 text-rose-300 border-rose-500/40'
                      }`}
                    >
                      {statusLabel}
                    </span>

                    {/* PVMBG Activity Level */}
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                        mountain.pvmbgLevel === 'Level IV (Awas)'
                          ? 'bg-rose-950 text-rose-300 border-rose-500 font-extrabold animate-pulse'
                          : mountain.pvmbgLevel === 'Level III (Siaga)'
                          ? 'bg-orange-950 text-orange-300 border-orange-500 font-bold'
                          : mountain.pvmbgLevel === 'Level II (Waspada)'
                          ? 'bg-amber-950/90 text-amber-300 border-amber-500/50'
                          : mountain.pvmbgLevel === 'DITUTUP'
                          ? 'bg-rose-950 text-rose-300 border-rose-500/50 font-bold'
                          : 'text-slate-300 bg-black/70 border-white/10'
                      }`}
                    >
                      {language === 'en'
                        ? mountain.pvmbgLevel.replace('Waspada', 'Alert').replace('Siaga', 'Standby').replace('Awas', 'Hazard').replace('DITUTUP', 'CLOSED')
                        : mountain.pvmbgLevel === 'DITUTUP'
                        ? 'PVMBG DITUTUP'
                        : `${mountain.pvmbgLevel.split(' ')[0]} ${mountain.pvmbgLevel.split(' ')[1] || ''}`}
                    </span>

                    {/* Synchronized SIMAKSI System Tag */}
                    <span className="inline-flex items-center gap-1 text-[9px] font-medium text-emerald-300/95 bg-emerald-950/70 px-1.5 py-0.2 rounded border border-emerald-500/30">
                      <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400 shrink-0" />
                      <span className="max-w-[130px] sm:max-w-[200px] truncate">
                        SIMAKSI: {mountain.simaksiPortal.split(' (')[0]}
                      </span>
                    </span>

                    {/* Summit Temp Indicator */}
                    <span className="text-[9px] text-slate-400 font-mono hidden md:inline">
                      🌡️ {mountain.weather.tempSummitMin}°C - {mountain.weather.tempSummitMax}°C
                    </span>

                    {/* Subtle Separator Dot */}
                    <span className="text-white/20 ml-2 font-bold select-none">·</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fixed Right Actions: Bilingual Mode Switcher & Emergency Action */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0 bg-[#03130d] border-l border-emerald-500/30 px-1.5 sm:px-3 h-full z-20">
            {/* Bilingual Switcher in Top Bar */}
            <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-[10px] font-bold shadow-xs">
              <Globe className="h-2.5 w-2.5 text-emerald-400 shrink-0 mr-0.5" />
              <button
                onClick={() => setLanguage('id')}
                className={`px-1.5 py-0.2 rounded transition-colors cursor-pointer ${
                  language === 'id'
                    ? 'text-emerald-300 font-black bg-emerald-800/60'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Pilih Bahasa Indonesia (ID)"
              >
                ID
              </button>
              <span className="text-white/20 text-[9px]">/</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.2 rounded transition-colors cursor-pointer ${
                  language === 'en'
                    ? 'text-amber-300 font-black bg-amber-900/60'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Select English Mode (EN)"
              >
                EN
              </button>
            </div>

            <button
              onClick={() => handleNavClick('emergency')}
              className="flex items-center gap-1 font-bold uppercase tracking-wider text-rose-200 bg-rose-950/90 hover:bg-rose-900 border border-rose-600/50 px-2 sm:px-2.5 py-0.5 rounded-full transition-all cursor-pointer text-[10px] shadow-xs whitespace-nowrap"
              title="Hotline Basarnas & SAR Nasional 115"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
              <PhoneCall className="h-2.5 w-2.5 text-rose-300" />
              <span>{t('nav.sar')}</span>
            </button>
          </div>
        </div>
      </div>
      )}

      {/* 2. Main Navigation Bar - Modern Alpine Luxury Dark Theme */}
      <div className="bg-[#071913]/95 backdrop-blur-xl border-b border-emerald-500/20 shadow-xl">
        <div className="mx-auto flex h-16 sm:h-17 max-w-7xl items-center justify-between px-2.5 sm:px-6 lg:px-8">
          {/* Brand Logo - Luxury Alpine Mark */}
          <button
            onClick={() => handleNavClick('explore')}
            className="text-left transition-transform hover:scale-[1.01] cursor-pointer group min-w-0 shrink"
            aria-label="GunungReady Beranda"
          >
            <div className="hidden sm:block">
              <GunungReadyLogo size="md" variant="horizontal" theme="dark" showTagline={true} />
            </div>
            <div className="block sm:hidden max-w-full overflow-hidden">
              <GunungReadyLogo size="sm" variant="horizontal" theme="dark" showTagline={false} className="max-w-full" />
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2">
            <button
              onClick={() => handleNavClick('explore')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                activeTab === 'explore'
                  ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>{t('nav.explore')}</span>
            </button>

            {core.tektok && (
            <button
              onClick={() => handleNavClick('tektok')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-extrabold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                activeTab === 'tektok'
                  ? 'text-white bg-gradient-to-r from-orange-600 to-amber-600 shadow-lg shadow-orange-950/50'
                  : 'text-amber-300 bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/30'
              }`}
            >
              <Zap className="h-3.5 w-3.5 fill-current text-amber-400 shrink-0" />
              <span>{t('nav.tektok')}</span>
              <span className="rounded-md bg-amber-500/30 text-amber-200 px-1 py-0.2 text-[9px] font-black uppercase">
                30+
              </span>
            </button>
            )}

            {/* Dropdown Menu: Pra Pendakian */}
            {praPendakianItems.length > 0 && (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1.5 xl:gap-2 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer select-none whitespace-nowrap ${
                  isPraPendakianActive
                    ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-500/50 shadow-inner shadow-emerald-950/50'
                    : dropdownOpen
                    ? 'text-white bg-white/10 border border-white/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                <span className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full shrink-0 ${isPraPendakianActive ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500/70'}`} />
                  <span>{t('nav.pre_climb')}</span>
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-emerald-400' : 'text-slate-400'
                  }`}
                />
              </button>

              {/* Dropdown Panel */}
              {dropdownOpen && (
                <div
                  className="absolute left-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 max-w-sm rounded-2xl bg-[#04160f]/95 backdrop-blur-xl border border-emerald-500/30 p-2 shadow-2xl shadow-black/80 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  role="menu"
                >
                  <div className="px-3 py-2 border-b border-emerald-900/60 mb-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 font-brand">
                        Menu Utama {t('nav.pre_climb')}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">1 s/d 5</span>
                  </div>

                  <div className="space-y-1">
                    {praPendakianItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            handleNavClick(item.id);
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all group cursor-pointer border ${
                            isActive
                              ? item.activeBg
                              : `bg-transparent border-transparent hover:bg-emerald-950/40 ${item.hoverBg}`
                          }`}
                          role="menuitem"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105 ${
                                isActive
                                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                                  : 'bg-black/40 border-white/10 text-slate-300 group-hover:text-white'
                              }`}
                            >
                              <Icon className={`h-4 w-4 ${item.iconColor}`} />
                            </div>
                            <div className="truncate">
                              <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                                <span>{item.title}</span>
                                {isActive && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0 animate-ping" />
                                )}
                              </div>
                              <div className="text-[10px] text-slate-400 group-hover:text-slate-300 line-clamp-1">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ml-2 ${
                              item.id === 'emergency'
                                ? 'bg-rose-950/60 text-rose-300 border-rose-500/30'
                                : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            )}

            {/* Menu BLOG (Same style as Menu Jelajah Gunung, without Mitos & Fakta badge) */}
            {core.blog && (
            <button
              onClick={() => handleNavClick('blog')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                activeTab === 'blog'
                  ? 'text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>{t('nav.blog')}</span>
            </button>
            )}

            {/* Menu eShop Gear Outdoor (Afiliasi Toko Resmi) */}
            {core.eshop && (
            <button
              onClick={() => handleNavClick('eshop')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                activeTab === 'eshop'
                  ? 'text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 border border-emerald-400 shadow-md shadow-emerald-950/60'
                  : 'text-emerald-300 hover:text-white hover:bg-emerald-950/60 border border-emerald-500/30'
              }`}
              title="eShop Gear Pendakian - Beli di Official Store Arei, Consina, EIGER, TNF dll"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>eShop Gear</span>
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-200 uppercase font-black">
                Resmi
              </span>
            </button>
            )}

            {/* Menu Visitor (Buku Tamu, Rating Bintang, Kritik & Saran) */}
            {core.visitor && (
            <button
              onClick={() => handleNavClick('visitor')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3.5 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                activeTab === 'visitor'
                  ? 'text-amber-200 bg-amber-950/70 border border-amber-400/50 shadow-inner'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
              title="Visitor - Beri Rating Bintang, Kritik & Saran untuk Aplikasi"
            >
              <MessageSquare className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>Visitor</span>
            </button>
            )}

            {/* Dynamic AI-Created Custom Features */}
            {activeCustomFeatures.map((cf) => {
              const tabKey = `custom:${cf.id}`;
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={cf.id}
                  onClick={() => handleNavClick(tabKey)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 xl:px-3 xl:py-2 text-[11.5px] xl:text-xs font-bold tracking-wide transition-all rounded-xl cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-purple-200 bg-purple-950/80 border border-purple-400/50 shadow-inner'
                      : 'text-purple-200/90 hover:text-white hover:bg-purple-950/40 border border-purple-500/25'
                  }`}
                  title={cf.heroTitle}
                >
                  <CustomFeatureIcon icon={cf.icon} className="h-3.5 w-3.5 text-purple-300 shrink-0" />
                  <span>{cf.menuTitle}</span>
                  {cf.badge && (
                    <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-purple-500/25 text-purple-200 uppercase font-black">
                      {cf.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {core.audit && (
            <button
              onClick={() => handleNavClick('audit')}
              className="hidden xl:flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 px-3.5 py-2 text-xs font-black text-slate-950 shadow-md shadow-emerald-950/60 transition-all hover:scale-105 cursor-pointer font-brand uppercase tracking-wider whitespace-nowrap"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{t('nav.audit_now')}</span>
            </button>
            )}

            {core.tektok && (
            <button
              onClick={() => handleNavClick('tektok')}
              className="hidden min-[375px]:flex sm:hidden items-center gap-1 rounded-lg bg-orange-600 px-2 py-1 text-[10px] font-bold text-white shadow-xs whitespace-nowrap"
            >
              <Zap className="h-2.5 w-2.5 fill-current" />
              <span>{t('nav.tektok')}</span>
            </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </button>
          </div>
        </div>

        {/* 3. Mobile Slide-down Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-emerald-900/50 bg-[#061811] px-4 pt-3 pb-8 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto overscroll-contain">
            {/* Mobile Language Switcher Row */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 mb-2">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Globe className="h-4 w-4 text-emerald-400" />
                <span>{language === 'id' ? 'Pilihan Bahasa:' : 'Select Language:'}</span>
              </span>
              <div className="flex items-center gap-1 p-0.5 bg-black/60 rounded-lg border border-white/10">
                <button
                  onClick={() => setLanguage('id')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                    language === 'id'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇮🇩 ID
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                    language === 'en'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇬🇧 EN
                </button>
              </div>
            </div>

            <button
              onClick={() => handleNavClick('explore')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-left ${
                activeTab === 'explore'
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Compass className="h-4 w-4 text-emerald-400" />
                {t('nav.explore')}
              </span>
              <span className="text-[10px] text-slate-400">Database & Simaksi</span>
            </button>

            {core.tektok && (
            <button
              onClick={() => handleNavClick('tektok')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold text-left ${
                activeTab === 'tektok'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'text-amber-300 bg-amber-950/30 border border-amber-500/20'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Zap className="h-4 w-4 fill-current text-amber-400" />
                {t('nav.tektok')}
              </span>
              <span className="text-[10px] bg-amber-500/30 text-amber-200 px-1.5 py-0.5 rounded font-bold">
                30+
              </span>
            </button>
            )}

            {/* Pra Pendakian Accordion Group */}
            {praPendakianItems.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/40 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobilePraPendakianOpen(!mobilePraPendakianOpen)}
                className="w-full flex items-center justify-between p-3.5 text-left transition-colors hover:bg-emerald-950/60"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${isPraPendakianActive ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500/70'}`} />
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-300 font-brand flex items-center gap-2">
                      <span>{t('nav.pre_climb')}</span>
                    </span>
                    <div className="text-[10px] text-slate-400">Toolkit persiapan wajib sebelum naik</div>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-emerald-400 transition-transform duration-200 ${
                    mobilePraPendakianOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobilePraPendakianOpen && (
                <div className="px-2 pb-2.5 space-y-1.5 border-t border-emerald-900/50 pt-2 bg-black/20">
                  {praPendakianItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all border ${
                          isActive
                            ? item.activeBg
                            : 'bg-black/30 border-white/5 text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                              isActive
                                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                                : 'bg-black/50 border-white/10 text-slate-400'
                            }`}
                          >
                            <Icon className={`h-3.5 w-3.5 ${item.iconColor}`} />
                          </div>
                          <div className="truncate">
                            <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                              <span>{item.title}</span>
                              {isActive && (
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0 animate-ping" />
                              )}
                            </div>
                            <div className="text-[10px] text-slate-400 line-clamp-1">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ml-2 ${
                            item.id === 'emergency'
                              ? 'bg-rose-950/60 text-rose-300 border-rose-500/30'
                              : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            )}

            {/* Mobile Blog Button */}
            {core.blog && (
            <button
              onClick={() => handleNavClick('blog')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'blog'
                  ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 text-emerald-400" />
                {t('nav.blog')}
              </span>
            </button>
            )}

            {/* Mobile eShop Gear Button */}
            {core.eshop && (
            <button
              onClick={() => handleNavClick('eshop')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'eshop'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-900/40'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-emerald-400" />
                <span>eShop Gear (Afiliasi Brand)</span>
              </span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono font-bold">
                Toko Resmi
              </span>
            </button>
            )}

            {/* Mobile Visitor Button */}
            {core.visitor && (
            <button
              onClick={() => handleNavClick('visitor')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                activeTab === 'visitor'
                  ? 'bg-amber-950/70 text-amber-200 border border-amber-400/50 shadow-md'
                  : 'text-amber-200 bg-amber-950/25 border border-amber-500/25 hover:bg-amber-950/50'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 text-amber-400" />
                <span>Visitor</span>
              </span>
              <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">
                Rating & Saran
              </span>
            </button>
            )}

            {/* Mobile Dynamic Custom AI Features */}
            {activeCustomFeatures.map((cf) => {
              const tabKey = `custom:${cf.id}`;
              return (
                <button
                  key={cf.id}
                  onClick={() => handleNavClick(tabKey)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all ${
                    activeTab === tabKey
                      ? 'bg-purple-950/80 text-purple-200 border border-purple-400/50 shadow-md'
                      : 'text-purple-200 bg-purple-950/25 border border-purple-500/25 hover:bg-purple-950/50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <CustomFeatureIcon icon={cf.icon} className="h-4 w-4 text-purple-300" />
                    <span>{cf.menuTitle}</span>
                  </span>
                  {cf.badge && (
                    <span className="text-[9px] bg-purple-500/25 text-purple-200 px-1.5 py-0.5 rounded font-mono font-bold">
                      {cf.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
