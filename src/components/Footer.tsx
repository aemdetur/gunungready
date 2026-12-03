import React, { useState, useEffect } from 'react';
import {
  Trees,
  Heart,
  Globe,
  MapPin,
  Activity,
  Wifi,
  Eye,
  EyeOff,
  RefreshCw,
  HelpCircle,
  FileText,
  Info,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  Radio,
  Share2,
  ExternalLink
} from 'lucide-react';
import { GunungReadyLogo } from './GunungReadyLogo';
import { useLanguage } from '../context/LanguageContext';
import {
  recordAndGetVisitorStats,
  fetchVisitorLocation,
  VisitorStats,
  VisitorLocationInfo
} from '../utils/visitorTracker';
import {
  SocialMediaConfig,
  getSocialMediaConfig,
  SOCIAL_MEDIA_UPDATED_EVENT,
  normalizeSocialUrl,
  isSafeSocialHref
} from '../utils/socialMediaStorage';
import { SocialBrandIcon, SOCIAL_PLATFORM_META } from './SocialBrandIcon';
import { FooterInfoModal, FooterInfoTab } from './FooterInfoModal';
import {
  FeatureRegistryConfig,
  getFeatureRegistry,
  FEATURE_REGISTRY_UPDATED_EVENT
} from '../utils/featureFlagsStorage';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const { language, t } = useLanguage();

  // Visitor Counter & Location state
  const [visitorStats, setVisitorStats] = useState<VisitorStats>(() => recordAndGetVisitorStats());
  const [visitorLoc, setVisitorLoc] = useState<VisitorLocationInfo | null>(null);
  const [isLoadingLoc, setIsLoadingLoc] = useState<boolean>(true);
  const [isMaskedIp, setIsMaskedIp] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // Footer Info Modal State (FAQ, TOS, About)
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalTab, setModalTab] = useState<FooterInfoTab>('faq');

  // Official Social Media Links (managed from Admin Dashboard)
  const [socialConfig, setSocialConfig] = useState<SocialMediaConfig>(() => getSocialMediaConfig());

  useEffect(() => {
    const syncSocials = () => setSocialConfig(getSocialMediaConfig());
    window.addEventListener(SOCIAL_MEDIA_UPDATED_EVENT, syncSocials);
    window.addEventListener('storage', syncSocials);
    return () => {
      window.removeEventListener(SOCIAL_MEDIA_UPDATED_EVENT, syncSocials);
      window.removeEventListener('storage', syncSocials);
    };
  }, []);

  const activeSocialLinks = socialConfig.items
    .filter((item) => item.enabled)
    .map((item) => ({
      ...item,
      resolvedUrl: normalizeSocialUrl(item.url || item.handle, item.platform)
    }))
    .filter((item) => isSafeSocialHref(item.resolvedUrl));

  // Dynamic Feature Registry (managed by Admin AI / Switchboard)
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
  const footerCustomFeatures = featureRegistry.customFeatures.filter((cf) => cf.enabled && cf.showInFooter);

  // Load visitor statistics & IP Geolocation
  useEffect(() => {
    let isMounted = true;
    setIsLoadingLoc(true);

    fetchVisitorLocation()
      .then((data) => {
        if (isMounted) {
          setVisitorLoc(data);
          setIsLoadingLoc(false);
        }
      })
      .catch((err) => {
        console.warn('Failed to load visitor location:', err);
        if (isMounted) setIsLoadingLoc(false);
      });

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  // Listen to hash changes (e.g. #faq, #tos, #about)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#faq') {
        setModalTab('faq');
        setModalOpen(true);
      } else if (hash === '#tos' || hash === '#terms') {
        setModalTab('tos');
        setModalOpen(true);
      } else if (hash === '#about') {
        setModalTab('about');
        setModalOpen(true);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openInfoModal = (tab: FooterInfoTab) => {
    setModalTab(tab);
    setModalOpen(true);
  };

  const handleManualRefreshLocation = () => {
    setIsLoadingLoc(true);
    setRefreshKey((prev) => prev + 1);
  };

  // Helper to format masked IP for privacy
  const formatIp = (ip: string) => {
    if (!ip) return '127.0.0.1';
    if (!isMaskedIp) return ip;
    const parts = ip.split('.');
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.***.***`;
    }
    return ip.slice(0, 8) + '***';
  };

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 text-xs relative">
      {/* Fresh Accent Ribbon */}
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-orange-500" />

      {/* TOP BAR: Realtime Visitor Counter & Location Tracker */}
      {core.footerVisitorCounter && (
      <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-3 text-xs">
          {/* Section 1: Sudah Dikunjungi Berapa Kali Pengunjung */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 w-full lg:w-auto">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-extrabold text-slate-800 text-[11px] sm:text-xs uppercase tracking-wider">
                Live Visitor Counter
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-emerald-300 shadow-2xs">
              <Users className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-slate-600 text-[11px]">Total Kunjungan:</span>
              <strong className="text-emerald-700 font-extrabold text-xs sm:text-sm font-mono tabular-nums">
                {visitorStats.totalVisits.toLocaleString('id-ID')}
              </strong>
              <span className="text-[10px] text-slate-400">kali</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-600">
              <Activity className="h-3 w-3 text-teal-600" />
              <span>Hari Ini:</span>
              <strong className="text-slate-800 font-bold font-mono">
                {visitorStats.todayVisits.toLocaleString('id-ID')}
              </strong>
            </div>

            <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 font-medium">
              <span>Kunjungan Anda:</span>
              <strong className="font-bold font-mono">ke-{visitorStats.userVisits}</strong>
            </div>
          </div>

          {/* Section 2: Informasi IP Pengunjung / Daerah / Lokasi */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 text-[11px] w-full lg:w-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs max-w-full">
              <div className="flex items-center gap-1 text-slate-700 font-semibold shrink-0">
                <Globe className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span className="hidden sm:inline">IP Pengunjung:</span>
                <span className="sm:hidden">IP:</span>
                <span className="font-mono font-bold text-slate-900 ml-0.5">
                  {isLoadingLoc ? (
                    <span className="text-slate-400 animate-pulse">Mendeteksi IP...</span>
                  ) : (
                    formatIp(visitorLoc?.ip || '114.122.204.85')
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMaskedIp(!isMaskedIp)}
                  className="text-slate-400 hover:text-slate-600 ml-0.5 p-0.5 cursor-pointer"
                  title={isMaskedIp ? 'Tampilkan IP Lengkap' : 'Samarkan IP'}
                >
                  {isMaskedIp ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </button>
              </div>

              <span className="text-slate-300 hidden sm:inline">|</span>

              <div className="flex flex-wrap items-center justify-center gap-1 text-slate-700 min-w-0">
                <MapPin className="h-3.5 w-3.5 text-orange-600 shrink-0" />
                <span className="text-slate-500 hidden sm:inline">Lokasi:</span>
                <strong className="text-slate-800 font-semibold text-center sm:text-left break-words">
                  {isLoadingLoc ? (
                    <span className="text-slate-400 animate-pulse">Mendeteksi Daerah...</span>
                  ) : (
                    `${visitorLoc?.city || 'Daerah Jawa'}, ${visitorLoc?.region || 'Indonesia'}`
                  )}
                </strong>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-medium shrink-0">
                  {visitorLoc?.countryCode || 'ID'} 🇮🇩
                </span>
              </div>

              <button
                type="button"
                onClick={handleManualRefreshLocation}
                disabled={isLoadingLoc}
                className="text-slate-400 hover:text-emerald-600 p-0.5 transition-colors cursor-pointer shrink-0"
                title="Perbarui Deteksi Lokasi & IP"
              >
                <RefreshCw className={`h-3 w-3 ${isLoadingLoc ? 'animate-spin text-emerald-600' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* MAIN FOOTER CONTENT */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 pb-8 border-b border-slate-100">
          {/* Col 1: Brand Wordmark & Mission (Span 4) */}
          <div className="md:col-span-4 space-y-3.5">
            <button
              onClick={() => setActiveTab('explore')}
              className="text-left cursor-pointer group block max-w-full overflow-hidden"
              aria-label="GunungReady Beranda"
            >
              <div className="sm:hidden">
                <GunungReadyLogo size="md" variant="horizontal" theme="light" showTagline={true} />
              </div>
              <div className="hidden sm:block">
                <GunungReadyLogo size="lg" variant="horizontal" theme="light" showTagline={true} />
              </div>
            </button>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              {t('footer.tagline') || 'Platform referensi keselamatan pendakian, kalkulasi beban logistik, SOP cuaca darurat, dan panduan tektok terintegrasi untuk pegiat alam bebas Indonesia.'}
            </p>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              {t('footer.disclaimer') || 'Sistem ini dikurasi secara independen berdasarkan standar operasional prosedur SAR, fisiologi ketinggian, dan etika konservasi alam bebas.'}
            </div>

            {/* Quick Badge info */}
            <div className="pt-2 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                <ShieldCheck className="h-3 w-3 text-emerald-600" />
                <span>Zero Accident Initiative</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-orange-800 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                <Compass className="h-3 w-3 text-orange-600" />
                <span>30+ Jalur Tektok Jawa</span>
              </span>
            </div>
          </div>

          {/* Col 2: Fitur Pendakian (Span 3) */}
          <div className="md:col-span-3">
            <div className="uppercase tracking-wider text-[11px] text-slate-900 font-bold mb-3 flex items-center gap-1.5">
              <span>Fitur & Modul Pendakian</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-emerald-500">•</span>
                  <span>Jelajah Gunung & Status SIMAKSI</span>
                </button>
              </li>
              {core.tektok && (
              <li>
                <button
                  onClick={() => setActiveTab('tektok')}
                  className="text-orange-700 hover:text-orange-800 transition-colors cursor-pointer font-bold flex items-center gap-1.5"
                >
                  <span>⚡</span>
                  <span>Gunung Tektok Jawa (1-Day)</span>
                </button>
              </li>
              )}
              {core.blog && (
              <li>
                <button
                  onClick={() => setActiveTab('blog')}
                  className="text-purple-700 hover:text-purple-800 transition-colors cursor-pointer font-bold flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">•</span>
                  <span>Blog</span>
                </button>
              </li>
              )}
              {core.eshop && (
              <li>
                <button
                  onClick={() => setActiveTab('eshop')}
                  className="text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer font-bold flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">🛒</span>
                  <span>eShop Gear (Afiliasi Brand)</span>
                </button>
              </li>
              )}
              {core.visitor && (
              <li>
                <button
                  onClick={() => {
                    setActiveTab('visitor');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-amber-700 hover:text-amber-800 transition-colors cursor-pointer font-bold flex items-center gap-1.5"
                >
                  <span className="text-amber-500 text-[11px]">★</span>
                  <span>Visitor (Rating & Masukan)</span>
                </button>
              </li>
              )}
              {footerCustomFeatures.map((cf) => (
                <li key={cf.id}>
                  <button
                    onClick={() => {
                      setActiveTab(`custom:${cf.id}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-purple-700 hover:text-purple-900 transition-colors cursor-pointer font-bold flex items-center gap-1.5 text-left"
                  >
                    <span className="text-purple-500 text-[10px]">✦</span>
                    <span>{cf.menuTitle}</span>
                  </button>
                </li>
              ))}
              {(core.audit || core.gear || core.logistics || core.planner || core.emergency) && (
              <li className="pt-1 border-t border-emerald-950/10">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 font-brand block mb-1">
                  Pra Pendakian
                </span>
              </li>
              )}
              {core.audit && (
              <li>
                <button
                  onClick={() => setActiveTab('audit')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">1.</span>
                  <span>Cek Kesiapan (Audit Fisik & Gear)</span>
                </button>
              </li>
              )}
              {core.gear && (
              <li>
                <button
                  onClick={() => setActiveTab('gear')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">2.</span>
                  <span>Ransel dan Beban (Kalkulator Carrier)</span>
                </button>
              </li>
              )}
              {core.logistics && (
              <li>
                <button
                  onClick={() => setActiveTab('logistics')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">3.</span>
                  <span>Logistik Dan Air (Kebutuhan Hidrasi)</span>
                </button>
              </li>
              )}
              {core.planner && (
              <li>
                <button
                  onClick={() => setActiveTab('planner')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-emerald-600 font-mono text-[10px] font-bold">4.</span>
                  <span>Rencana Tim (Itinerary & Biaya)</span>
                </button>
              </li>
              )}
              {core.emergency && (
              <li>
                <button
                  onClick={() => setActiveTab('emergency')}
                  className="text-rose-600 hover:text-rose-700 transition-colors cursor-pointer text-left font-semibold flex items-center gap-1.5"
                >
                  <span className="text-rose-600 font-mono text-[10px] font-bold">5.</span>
                  <span>SOP Darurat (Hipotermia & SAR 115)</span>
                </button>
              </li>
              )}
            </ul>
          </div>

          {/* Col 3: F.A.Q, TOS, About Links (Span 3) - USER REQUIREMENT */}
          <div className="md:col-span-3">
            <div className="uppercase tracking-wider text-[11px] text-slate-900 font-bold mb-3 flex items-center gap-1.5">
              <span>Bantuan, Regulasi & Info</span>
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => openInfoModal('faq')}
                  className="w-full text-left font-semibold text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer flex items-center justify-between p-1.5 rounded-lg hover:bg-emerald-50 border border-transparent hover:border-emerald-200"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-emerald-600" />
                    <span>F.A.Q (Tanya Jawab)</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                    10 Info
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => openInfoModal('tos')}
                  className="w-full text-left font-semibold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-100 border border-transparent hover:border-slate-200"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-slate-600" />
                    <span>TOS (Ketentuan & Risiko)</span>
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded-full font-mono">
                    Legal
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => openInfoModal('about')}
                  className="w-full text-left font-semibold text-teal-800 hover:text-teal-950 transition-colors cursor-pointer flex items-center justify-between p-1.5 rounded-lg hover:bg-teal-50 border border-transparent hover:border-teal-200"
                >
                  <span className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-teal-600" />
                    <span>About (Tentang Platform)</span>
                  </span>
                  <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.2 rounded-full font-mono">
                    v2.6
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: 7 Prinsip Leave No Trace (Span 2) */}
          <div className="md:col-span-2">
            <div className="uppercase tracking-wider text-[11px] text-slate-900 font-bold mb-3 flex items-center gap-1.5">
              <span>7 Prinsip Bebas Sampah</span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-slate-500">
              <li>1. Rencanakan & persiapkan</li>
              <li>2. Berkemah tanah kokoh</li>
              <li>3. Bawa turun SEMUA sampah</li>
              <li>4. Jangan ambil vegetasi</li>
              <li>5. Batasi dampak api</li>
              <li>6. Hormati satwa liar</li>
              <li>7. Hormati warga & adat</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM ACTION BAR: Highlight Quick Links for F.A.Q, TOS, About */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <HelpCircle className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="font-bold text-slate-900">Pusat Bantuan & Legalitas Pendakian:</span>
            <span className="text-slate-500 hidden md:inline">
              Pertanyaan seputar izin SIMAKSI, klasifikasi tektok, dan ketentuan keselamatan.
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
            <button
              onClick={() => openInfoModal('faq')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 font-bold border border-slate-300 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <HelpCircle className="h-3.5 w-3.5 text-emerald-600" />
              <span>F.A.Q</span>
            </button>

            <button
              onClick={() => openInfoModal('tos')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 hover:text-slate-900 font-bold border border-slate-300 hover:border-slate-400 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <FileText className="h-3.5 w-3.5 text-slate-600" />
              <span>TOS (Ketentuan)</span>
            </button>

            <button
              onClick={() => openInfoModal('about')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-teal-50 text-slate-800 hover:text-teal-900 font-bold border border-slate-300 hover:border-teal-300 transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <Info className="h-3.5 w-3.5 text-teal-600" />
              <span>About Platform</span>
            </button>
          </div>
        </div>

        {/* OFFICIAL SOCIAL MEDIA BAR (Configured from Admin Dashboard) */}
        {core.footerSocials && activeSocialLinks.length > 0 && (
          <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/70 via-white to-teal-50/70 p-4 sm:p-5 mb-6 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  <Share2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{socialConfig.sectionTitle || 'Ikuti Sosial Media Resmi Kami'}</span>
                </div>
                {socialConfig.sectionSubtitle && (
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {socialConfig.sectionSubtitle}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeSocialLinks.map((item) => {
                  const meta = SOCIAL_PLATFORM_META[item.platform] || SOCIAL_PLATFORM_META.website;
                  return (
                    <a
                      key={item.id}
                      href={item.resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-sm ${meta.footerPillClass}`}
                      title={`${item.label}${item.handle ? ` (${item.handle})` : ''}`}
                    >
                      <span
                        className={`h-6 w-6 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${meta.footerIconBgClass}`}
                      >
                        <SocialBrandIcon platform={item.platform} className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex flex-col leading-tight">
                        <span className="text-[11px] font-extrabold flex items-center gap-1">
                          <span>{item.label}</span>
                          <ExternalLink className="h-2.5 w-2.5 opacity-0 group-hover:opacity-70 transition-opacity" />
                        </span>
                        {item.handle && (
                          <span className="text-[10px] font-normal text-slate-500">
                            {item.handle}
                          </span>
                        )}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Bottom copyright and disclaimer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] pt-2">
          <div className="text-slate-500 flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span>© {new Date().getFullYear()} GunungReady.</span>
            <span>·</span>
            <span>Aplikasi dibuat oleh <strong className="text-emerald-800 font-bold">ND KREATIVA</strong></span>
            <span className="hidden md:inline">·</span>
            <span className="hidden md:inline">{language === 'en' ? 'Built for the safety of mountaineers across Indonesia.' : 'Dibuat untuk keselamatan pendaki gunung Indonesia.'}</span>
          </div>
          <div className="text-slate-500 text-center sm:text-right italic">
            {language === 'en'
              ? '"Reaching the summit is a bonus, returning home safely is the true objective."'
              : '"Mencapai puncak adalah bonus, pulang kembali ke rumah dengan selamat adalah tujuan utama."'}
          </div>
        </div>
      </div>

      {/* POPUP MODAL FOR F.A.Q, TOS, ABOUT */}
      <FooterInfoModal
        isOpen={modalOpen}
        initialTab={modalTab}
        onClose={() => setModalOpen(false)}
        onNavigateTab={setActiveTab}
      />
    </footer>
  );
};
