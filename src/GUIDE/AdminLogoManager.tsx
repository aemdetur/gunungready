import React, { useState, useRef, useEffect } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Save,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Eye,
  Sliders,
  Link as LinkIcon,
  Layers,
  Sun,
  Moon,
  Wand2
} from 'lucide-react';
import {
  LogoConfig,
  LogoEffectType,
  LogoEffectIntensity,
  LogoSafeMode,
  LogoSafeScope,
  LogoImageColorMode,
  LogoFrameShape,
  getLogoConfig,
  saveLogoConfigAsync,
  resetLogoConfigAsync,
  hydrateLogoConfigFromIDB,
  LOGO_CONFIG_UPDATED_EVENT,
  isSafeLogoSource,
  optimizeLogoFileToDataUrl,
  sanitizeHexColor
} from '../utils/logoConfigStorage';
import { GunungReadyLogo } from '../components/GunungReadyLogo';

interface AdminLogoManagerProps {
  onShowToast?: (msg: string) => void;
}

const EFFECT_OPTIONS: { id: LogoEffectType; title: string; desc: string }[] = [
  { id: 'none', title: 'Tanpa Efek', desc: 'Statis bersih, fokus pada ketajaman logo' },
  { id: 'ambient-glow', title: 'Aura Glow', desc: 'Cahaya berpendar lembut mengelilingi logo' },
  { id: 'shimmer-sweep', title: 'Kilau Shimmer', desc: 'Efek kilatan cahaya melintas berkala' },
  { id: 'float-gentle', title: 'Melayang Halus', desc: 'Animasi naik-turun lembut (floating)' },
  { id: 'pulse-aura', title: 'Denyut Cahaya', desc: 'Aura berdenyut halus di belakang emblem' },
  { id: '3d-elevation', title: 'Elevasi 3D', desc: 'Bayangan kedalaman & efek timbul elegan' },
  { id: 'hover-lift', title: 'Hover Zoom & Tilt', desc: 'Membesar & miring dinamis saat kursor lewat' }
];

const SAFE_MODE_OPTIONS: {
  id: LogoSafeMode;
  title: string;
  badge: string;
  desc: string;
}[] = [
  {
    id: 'adaptive-auto',
    title: 'Otomatis Adaptif',
    badge: 'Direkomendasikan',
    desc: 'Menyesuaikan pelindung & warna teks secara otomatis antara latar gelap (Navbar) & putih (Footer).'
  },
  {
    id: 'safe-plate-light',
    title: 'Pelat Latar Putih',
    badge: 'Aman untuk Logo Gelap',
    desc: 'Lencana putih bersih dengan border halus — ideal agar logo berwarna gelap tetap terbaca di mana saja.'
  },
  {
    id: 'safe-plate-dark',
    title: 'Pelat Latar Gelap',
    badge: 'Aman untuk Logo Terang',
    desc: 'Lencana gelap alpine dengan bingkai cahaya — ideal agar logo putih/emas tetap kontras di Footer putih.'
  },
  {
    id: 'glass-universal',
    title: 'Kaca Frosted Universal',
    badge: 'Modern Glass',
    desc: 'Lapisan kaca buram berkontras ganda yang aman di background gelap, terang, maupun foto.'
  },
  {
    id: 'contrast-halo',
    title: 'Halo Kontras (Tanpa Kotak)',
    badge: 'Transparan Aman',
    desc: 'Tanpa kotak latar; memberi garis pendar pelindung di tepi siluet logo PNG/SVG transparan.'
  },
  {
    id: 'none',
    title: 'Polos / Tanpa Pelat',
    badge: 'Raw',
    desc: 'Menampilkan logo mentah tanpa wadah pelindung latar belakang.'
  }
];

const IMAGE_COLOR_MODE_OPTIONS: { id: LogoImageColorMode; title: string; desc: string }[] = [
  { id: 'original', title: 'Warna Asli Logo', desc: 'Pertahankan warna asli gambar logo' },
  { id: 'auto-invert-on-dark', title: 'Auto Putih di Gelap', desc: 'Ubah logo hitam solid jadi putih di latar gelap' },
  { id: 'auto-invert-on-light', title: 'Auto Gelap di Terang', desc: 'Ubah logo putih solid jadi gelap di latar terang' },
  { id: 'vivid-boost', title: 'Pertajam Warna (Vivid)', desc: 'Naikkan kontras & saturasi agar lebih menonjol' }
];

const GLOW_SWATCHES = [
  { hex: '#10b981', name: 'Emerald Alpine' },
  { hex: '#f59e0b', name: 'Gold Summit' },
  { hex: '#06b6d4', name: 'Glacier Cyan' },
  { hex: '#ffffff', name: 'Pure White' },
  { hex: '#f97316', name: 'Sunset Orange' },
  { hex: '#a855f7', name: 'Aurora Violet' }
];

export const AdminLogoManager: React.FC<AdminLogoManagerProps> = ({ onShowToast }) => {
  const [config, setConfig] = useState<LogoConfig>(() => getLogoConfig());
  const [urlInput, setUrlInput] = useState<string>(() => {
    const initialUrl = getLogoConfig().logoUrl;
    return initialUrl.startsWith('data:') ? '' : initialUrl;
  });
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasUnsavedRef = useRef(hasUnsavedChanges);
  hasUnsavedRef.current = hasUnsavedChanges;

  // Hydrate persisted logo from IndexedDB on mount/reload so Admin form always reflects saved logo
  useEffect(() => {
    let active = true;
    hydrateLogoConfigFromIDB().then((hydrated) => {
      if (!active || hasUnsavedRef.current) return;
      setConfig(hydrated);
      setUrlInput(hydrated.logoUrl.startsWith('data:') ? '' : hydrated.logoUrl);
    });
    const onExternalUpdate = () => {
      if (hasUnsavedRef.current) return;
      const fresh = getLogoConfig();
      setConfig(fresh);
      setUrlInput(fresh.logoUrl.startsWith('data:') ? '' : fresh.logoUrl);
    };
    window.addEventListener(LOGO_CONFIG_UPDATED_EVENT, onExternalUpdate);
    return () => {
      active = false;
      window.removeEventListener(LOGO_CONFIG_UPDATED_EVENT, onExternalUpdate);
    };
  }, []);

  const updateField = <K extends keyof LogoConfig>(field: K, value: LogoConfig[K]) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
    setFeedback(null);
  };

  // Evaluate universal contrast safety across dark, light, and colored backgrounds
  const isFullyBackgroundSafe =
    config.autoSafeTextColor &&
    (config.safeMode !== 'none' ||
      config.imageColorMode === 'auto-invert-on-dark' ||
      config.imageColorMode === 'auto-invert-on-light');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);

    if (!file.type.startsWith('image/') && !file.name.toLowerCase().endsWith('.svg')) {
      setFeedback({ type: 'error', text: 'Mohon pilih file gambar logo (PNG, SVG, WebP, atau JPG).' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFeedback({ type: 'error', text: 'Ukuran file maksimal 5 MB.' });
      return;
    }

    setIsUploading(true);
    try {
      const optimizedDataUrl = await optimizeLogoFileToDataUrl(file, 384);
      setConfig((prev) => ({
        ...prev,
        logoUrl: optimizedDataUrl,
        badgeLogoUrl: ''
      }));
      setUrlInput('');
      setHasUnsavedChanges(true);
      setFeedback({
        type: 'success',
        text: `File "${file.name}" berhasil dimuat dengan transparansi terjaga. Cek pratinjau 4 latar belakang lalu klik Simpan!`
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses gambar logo.'
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleApplyUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setConfig((prev) => ({ ...prev, logoUrl: '', badgeLogoUrl: '' }));
      setHasUnsavedChanges(true);
      setFeedback({ type: 'success', text: 'Logo dikembalikan ke gambar bawaan. Klik Simpan untuk menerapkan.' });
      return;
    }
    if (!isSafeLogoSource(trimmed)) {
      setFeedback({
        type: 'error',
        text: 'URL logo tidak valid. Gunakan link https://... atau path lokal /images/...'
      });
      return;
    }
    setConfig((prev) => ({ ...prev, logoUrl: trimmed, badgeLogoUrl: '' }));
    setHasUnsavedChanges(true);
    setFeedback({ type: 'success', text: 'URL logo berhasil diterapkan ke pratinjau. Klik Simpan Pengaturan Logo!' });
  };

  const handleUseBuiltInLogo = () => {
    setConfig((prev) => ({ ...prev, logoUrl: '', badgeLogoUrl: '' }));
    setUrlInput('');
    setHasUnsavedChanges(true);
    setFeedback({ type: 'success', text: 'Menggunakan gambar logo bawaan GunungReady. Klik Simpan untuk menerapkan.' });
  };

  const handleEnableFullSafePreset = () => {
    setConfig((prev) => ({
      ...prev,
      safeMode: 'adaptive-auto',
      autoSafeTextColor: true,
      textStrokeEnabled: true
    }));
    setHasUnsavedChanges(true);
    setFeedback({
      type: 'success',
      text: 'Mode Pengaman Kontras Universal (Otomatis Adaptif + Proteksi Warna Teks) telah diaktifkan!'
    });
  };

  const handleSave = async () => {
    // Auto-apply URL input if admin typed/pasted a URL and clicked Save directly
    let nextConfig = { ...config };
    const trimmedUrl = urlInput.trim();
    if (trimmedUrl && trimmedUrl !== config.logoUrl) {
      if (!isSafeLogoSource(trimmedUrl)) {
        setFeedback({
          type: 'error',
          text: 'URL logo tidak valid. Gunakan link https://... atau path lokal /images/...'
        });
        return;
      }
      nextConfig = { ...nextConfig, logoUrl: trimmedUrl, badgeLogoUrl: '' };
    }

    if (nextConfig.logoUrl && !isSafeLogoSource(nextConfig.logoUrl)) {
      setFeedback({ type: 'error', text: 'Sumber gambar logo tidak valid.' });
      return;
    }

    setIsSaving(true);
    try {
      const result = await saveLogoConfigAsync({
        ...nextConfig,
        effectColor: sanitizeHexColor(nextConfig.effectColor)
      });

      setConfig(result.config);
      setHasUnsavedChanges(false);

      if (!result.persistedToLocalStorage && !result.persistedToIndexedDB) {
        setFeedback({
          type: 'error',
          text: 'Penyimpanan browser sedang diblokir atau penuh. Coba gunakan ukuran gambar lebih kecil atau matikan mode privat browser.'
        });
        return;
      }

      setFeedback({
        type: 'success',
        text: result.persistedToIndexedDB
          ? 'Pengaturan Logo, Efek & Pengaman Warna berhasil disimpan permanen (IndexedDB + LocalStorage) dan tetap aktif setelah muat ulang!'
          : 'Pengaturan Logo, Efek & Pengaman Warna berhasil disimpan dan langsung aktif di Navbar, Footer & seluruh aplikasi!'
      });
      if (onShowToast) {
        onShowToast('Logo, efek & pengaturan keamanan warna berhasil disimpan permanen!');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetAll = async () => {
    setIsSaving(true);
    try {
      const fresh = await resetLogoConfigAsync();
      setConfig(fresh);
      setUrlInput('');
      setHasUnsavedChanges(false);
      setConfirmReset(false);
      setFeedback({
        type: 'success',
        text: 'Seluruh pengaturan logo & efek telah dikembalikan ke standar awal.'
      });
      if (onShowToast) {
        onShowToast('Pengaturan logo berhasil direset ke bawaan.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Save Action */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-[#071d16] to-slate-900 border border-amber-500/35 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <ImageIcon className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white font-brand">
                Pengaturan Logo, Efek &amp; Pengaman Warna
              </h3>
              {isFullyBackgroundSafe ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Aman di Semua Background</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Periksa Kontras Latar</span>
                </span>
              )}
              {hasUnsavedChanges && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/40 animate-pulse">
                  Belum Disimpan
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 max-w-3xl">
              Ganti logo aplikasi (upload PNG transparan / SVG / JPG atau link URL), pilih efek visual animasi, dan aktifkan pengaman kontras agar warna logo &amp; teks selalu tajam di latar gelap, putih, maupun warna cerah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs">
                <span className="text-rose-200 font-semibold">Reset logo bawaan?</span>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
                >
                  Ya
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Bawaan</span>
              </button>
            )}

            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{isSaving ? 'Menyimpan...' : 'Simpan Pengaturan Logo'}</span>
            </button>
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-4 flex items-start gap-2.5 p-3 rounded-xl text-xs border ${
              feedback.type === 'success'
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* LIVE 4-SURFACE MULTI-BACKGROUND STRESS TEST PREVIEW */}
      <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-5 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-emerald-400" />
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300">
              Uji Pratinjau Langsung di 4 Jenis Background
            </h4>
          </div>
          {!isFullyBackgroundSafe && (
            <button
              type="button"
              onClick={handleEnableFullSafePreset}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Aktifkan Mode Aman Otomatis</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* 1. Dark Navbar Surface */}
          <div className="rounded-xl bg-[#04110b] border border-emerald-500/30 p-4 flex flex-col justify-between gap-3 min-h-[112px]">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Moon className="h-3 w-3 text-emerald-400" />
                1. Background Gelap (Navbar / Header)
              </span>
              <span className="font-mono text-emerald-400">#04110B</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <GunungReadyLogo size="md" variant="horizontal" theme="dark" overrideConfig={config} />
            </div>
          </div>

          {/* 2. Pure White Footer Surface */}
          <div className="rounded-xl bg-white border border-slate-300 p-4 flex flex-col justify-between gap-3 min-h-[112px]">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Sun className="h-3 w-3 text-amber-500" />
                2. Background Putih Polos (Footer)
              </span>
              <span className="font-mono text-slate-500">#FFFFFF</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <GunungReadyLogo size="md" variant="horizontal" theme="light" overrideConfig={config} />
            </div>
          </div>

          {/* 3. Emerald / Teal Vivid Banner Surface */}
          <div className="rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 border border-teal-300/40 p-4 flex flex-col justify-between gap-3 min-h-[112px]">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/90">
              <span>3. Background Warna Cerah / Gradien</span>
              <span className="font-mono text-white/80">Emerald-Cyan</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <GunungReadyLogo size="md" variant="horizontal" theme="dark" overrideConfig={config} />
            </div>
          </div>

          {/* 4. Warm Sunset / High-Contrast Photo Surface */}
          <div className="rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-600 border border-amber-300/50 p-4 flex flex-col justify-between gap-3 min-h-[112px]">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-white/95">
              <span>4. Background Kontras Tinggi / Foto Senja</span>
              <span className="font-mono text-white/85">Amber-Rose</span>
            </div>
            <div className="flex items-center justify-center py-2">
              <GunungReadyLogo size="md" variant="horizontal" theme="dark" overrideConfig={config} />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: GANTI GAMBAR LOGO & TEKS BRAND */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Upload className="h-4 w-4 text-amber-400" />
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-300">
              1. Ganti Gambar Logo &amp; Identitas Brand
            </h4>
          </div>
          {config.logoUrl && (
            <button
              type="button"
              onClick={handleUseBuiltInLogo}
              className="text-[11px] font-bold text-slate-300 hover:text-amber-300 underline cursor-pointer"
            >
              Pakai Gambar Logo Bawaan
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Upload & URL Source */}
          <div className="lg:col-span-6 space-y-3.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/svg+xml,image/webp,image/jpeg,image/gif"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full rounded-2xl border-2 border-dashed border-emerald-500/40 bg-emerald-950/20 hover:bg-emerald-950/40 hover:border-emerald-400 p-5 text-center transition-all cursor-pointer group"
            >
              <Upload className="h-7 w-7 text-emerald-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs sm:text-sm font-bold text-white">
                {isUploading ? 'Memproses gambar logo...' : 'Klik untuk Upload Logo Baru dari PC / HP'}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Mendukung PNG transparan, SVG, WebP, JPG (maks. 5 MB — latar transparan dijaga utuh)
              </p>
            </button>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                Atau Tempel Link URL Gambar Logo (Opsional)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://domain.com/logo-anda.png"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-emerald-300 cursor-pointer shrink-0"
                >
                  Terapkan URL
                </button>
              </div>
            </div>

            {/* Scale Slider */}
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-emerald-400" />
                  Skala Ukuran Ikon Logo
                </span>
                <span className="font-mono font-bold text-emerald-300">
                  {Math.round(config.logoScale * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={75}
                max={135}
                step={5}
                value={Math.round(config.logoScale * 100)}
                onChange={(e) => updateField('logoScale', Number(e.target.value) / 100)}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>75% (Kecil)</span>
                <span>100% (Standar)</span>
                <span>135% (Besar)</span>
              </div>
            </div>
          </div>

          {/* Brand Text & Tagline Controls */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Teks Brand Utama (Kata 1)
                </label>
                <input
                  type="text"
                  maxLength={28}
                  value={config.brandPrimary}
                  onChange={(e) => updateField('brandPrimary', e.target.value)}
                  placeholder="GUNUNG"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Teks Brand Aksen (Kata 2)
                </label>
                <input
                  type="text"
                  maxLength={28}
                  value={config.brandSecondary}
                  onChange={(e) => updateField('brandSecondary', e.target.value)}
                  placeholder="READY"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-bold text-amber-300 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Tagline / Slogan di Bawah Nama Brand
              </label>
              <input
                type="text"
                maxLength={64}
                value={config.taglineText}
                onChange={(e) => updateField('taglineText', e.target.value)}
                placeholder="INFORMASI AKURAT LANGKAH SELAMAT"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
                <span className="text-xs font-bold text-slate-200">Tampilkan Teks Brand</span>
                <input
                  type="checkbox"
                  checked={config.showBrandText}
                  onChange={(e) => updateField('showBrandText', e.target.checked)}
                  className="h-4 w-4 accent-emerald-500 cursor-pointer"
                />
              </label>
              <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/70 border border-slate-800 cursor-pointer">
                <span className="text-xs font-bold text-slate-200">Tampilkan Tagline</span>
                <input
                  type="checkbox"
                  checked={config.showTagline}
                  onChange={(e) => updateField('showTagline', e.target.checked)}
                  className="h-4 w-4 accent-emerald-500 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: PENGAMAN WARNA LOGO DI SEMUA BACKGROUND */}
      <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-5 space-y-5">
        <div className="border-b border-slate-800 pb-3 space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300">
              2. Pengaturan Keamanan Warna Logo di Semua Background
            </h4>
          </div>
          <p className="text-[11px] text-slate-400">
            Pastikan logo tidak pernah tenggelam atau menyatu dengan warna latar — baik di Navbar gelap, Footer putih, maupun banner berwarna cerah.
          </p>
        </div>

        {/* Safe Mode Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SAFE_MODE_OPTIONS.map((opt) => {
            const selected = config.safeMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('safeMode', opt.id)}
                className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                  selected
                    ? 'bg-emerald-950/60 border-emerald-400 ring-1 ring-emerald-400/40 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-white">{opt.title}</span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      selected
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {opt.badge}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{opt.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Scope, Frame Shape, Color Adaptation, and Text Contrast Guards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          {/* Scope */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2.5">
            <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-teal-400" />
              Area Pelat Pelindung
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'emblem-only', label: 'Hanya Ikon Logo' },
                  { id: 'full-lockup', label: 'Logo + Teks Brand' }
                ] as { id: LogoSafeScope; label: string }[]
              ).map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => updateField('safeScope', sc.id)}
                  className={`px-2.5 py-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    config.safeScope === sc.id
                      ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-bold text-slate-300 pt-1">Bentuk Sudut Pelat</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'rounded-xl', label: 'Rounded XL' },
                  { id: 'rounded-2xl', label: 'Rounded 2XL' },
                  { id: 'rounded-full', label: 'Bulat / Pill' },
                  { id: 'none', label: 'Kotak Tajam' }
                ] as { id: LogoFrameShape; label: string }[]
              ).map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => updateField('frameShape', sh.id)}
                  className={`px-2 py-1.5 rounded-lg text-[10.5px] font-bold border transition-all cursor-pointer ${
                    config.frameShape === sh.id
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {sh.label}
                </button>
              ))}
            </div>
          </div>

          {/* Image Color Mode */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2">
            <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <Wand2 className="h-3.5 w-3.5 text-amber-400" />
              Adaptasi Warna Gambar Logo
            </div>
            <div className="space-y-1.5">
              {IMAGE_COLOR_MODE_OPTIONS.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => updateField('imageColorMode', mode.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                    config.imageColorMode === mode.id
                      ? 'bg-amber-500/15 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-[11px] font-bold">{mode.title}</div>
                  <div className="text-[10px] opacity-80">{mode.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Auto-Safe Text Contrast Switches */}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-3">
            <div className="text-[11px] font-bold text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Proteksi Kontras Teks Brand
            </div>

            <label className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-white">Proteksi Warna Teks Otomatis</div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Otomatis mengubah teks jadi gelap di Footer putih &amp; putih cerah di Navbar gelap agar selalu terbaca.
                </div>
              </div>
              <input
                type="checkbox"
                checked={config.autoSafeTextColor}
                onChange={(e) => updateField('autoSafeTextColor', e.target.checked)}
                className="h-4 w-4 mt-0.5 accent-emerald-500 cursor-pointer shrink-0"
              />
            </label>

            <label className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 cursor-pointer">
              <div>
                <div className="text-xs font-bold text-white">Garis Tepi (Outline) Kontras</div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Menambahkan garis tepi tipis pada teks brand agar tetap tajam di atas background foto / gradien.
                </div>
              </div>
              <input
                type="checkbox"
                checked={config.textStrokeEnabled}
                onChange={(e) => updateField('textStrokeEnabled', e.target.checked)}
                className="h-4 w-4 mt-0.5 accent-emerald-500 cursor-pointer shrink-0"
              />
            </label>
          </div>
        </div>
      </div>

      {/* SECTION 3: EFEK VISUAL LOGO */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Sparkles className="h-4 w-4 text-purple-400" />
          <h4 className="text-xs font-black uppercase tracking-wider text-purple-300">
            3. Efek Visual &amp; Animasi Logo
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EFFECT_OPTIONS.map((eff) => {
            const active = config.effect === eff.id;
            return (
              <button
                key={eff.id}
                type="button"
                onClick={() => updateField('effect', eff.id)}
                className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1 ${
                  active
                    ? 'bg-purple-950/60 border-purple-400 ring-1 ring-purple-400/40 shadow-md'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="text-xs font-extrabold text-white">{eff.title}</div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{eff.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Effect Color & Intensity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Warna Cahaya / Aura Efek</span>
              <span className="text-[11px] font-mono text-slate-400 uppercase">{config.effectColor}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="color"
                value={sanitizeHexColor(config.effectColor)}
                onChange={(e) => updateField('effectColor', e.target.value)}
                className="h-8 w-10 rounded-lg border border-slate-700 bg-transparent cursor-pointer"
                title="Pilih warna kustom"
              />
              {GLOW_SWATCHES.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => updateField('effectColor', sw.hex)}
                  className={`h-7 px-2.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    config.effectColor.toLowerCase() === sw.hex.toLowerCase()
                      ? 'border-white bg-slate-800 text-white'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-white/30"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span>{sw.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2.5">
            <div className="text-xs font-bold text-slate-300">Intensitas Efek Logo</div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'soft', label: 'Halus (Soft)' },
                  { id: 'medium', label: 'Sedang' },
                  { id: 'strong', label: 'Kuat (Vivid)' }
                ] as { id: LogoEffectIntensity; label: string }[]
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => updateField('effectIntensity', lvl.id)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    config.effectIntensity === lvl.id
                      ? 'bg-purple-500/25 border-purple-400 text-purple-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Save Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-slate-900/95 border border-emerald-500/30 p-4">
        <div className="text-xs text-slate-300">
          Klik <strong className="text-emerald-300">Simpan Pengaturan Logo</strong> agar logo, efek, dan proteksi warna langsung diterapkan ke Navbar, Footer, dan halaman About.
        </div>
        <button
          type="button"
          disabled={isSaving}
          onClick={handleSave}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer transition-all hover:scale-[1.02] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{isSaving ? 'Menyimpan...' : 'Simpan Pengaturan Logo'}</span>
        </button>
      </div>
    </div>
  );
};
