import React, { useState } from 'react';
import {
  Palette,
  Sparkles,
  Type,
  RotateCcw,
  Check,
  Eye,
  Sliders,
  SlidersHorizontal,
  Flame,
  Trees,
  Mountain as MountainIcon,
  Copy,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  THEME_PRESETS,
  HEADING_FONT_OPTIONS,
  BODY_FONT_OPTIONS,
  HEADING_WEIGHT_OPTIONS,
  ThemeColors,
  HeadingFontOption,
  BodyFontOption,
  HeadingWeightOption
} from '../data/themeData';

interface AdminThemeManagerProps {
  onShowToast?: (msg: string) => void;
}

function toValidColorPickerHex(hex: string): string {
  if (!hex) return '#10b981';
  let c = hex.replace('#', '').trim();
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  if (c.length === 6 && /^[0-9a-fA-F]{6}$/.test(c)) {
    return `#${c.toLowerCase()}`;
  }
  return '#10b981';
}

export const AdminThemeManager: React.FC<AdminThemeManagerProps> = ({ onShowToast }) => {
  const {
    themeConfig,
    activePresetId,
    isCustom,
    colors,
    typography,
    selectPreset,
    setCustomColor,
    setHeadingFont,
    setBodyFont,
    setFontSizeScale,
    setHeadingWeight,
    resetToDefaultTheme
  } = useTheme();

  const [activeTab, setActiveTab] = useState<'presets' | 'colors' | 'typography' | 'preview'>('presets');
  const [copied, setCopied] = useState(false);

  const handleCopyJson = () => {
    try {
      navigator.clipboard.writeText(JSON.stringify(themeConfig, null, 2));
      setCopied(true);
      if (onShowToast) onShowToast('Konfigurasi tema JSON berhasil disalin!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handlePresetSelect = (id: string, name: string) => {
    selectPreset(id);
    if (onShowToast) onShowToast(`Tema "${name}" berhasil diterapkan ke seluruh aplikasi!`);
  };

  const handleSaveTheme = () => {
    if (onShowToast) {
      onShowToast(`Pengaturan tema (${isCustom ? 'Kustom' : activePresetId}) berhasil disimpan & langsung aktif di website!`);
    }
  };

  const handleReset = () => {
    if (confirm('Kembalikan tema ke standar awal (Alpine Emerald)?')) {
      resetToDefaultTheme();
      if (onShowToast) onShowToast('Tema dikembalikan ke default awal (Alpine Emerald).');
    }
  };

  const quickColorSwatches = [
    { label: 'Emerald', hex: '#10b981' },
    { label: 'Teal', hex: '#14b8a6' },
    { label: 'Cyan', hex: '#06b6d4' },
    { label: 'Orange', hex: '#f97316' },
    { label: 'Amber', hex: '#f59e0b' },
    { label: 'Rose', hex: '#f43f5e' },
    { label: 'Violet', hex: '#8b5cf6' },
    { label: 'Indigo', hex: '#6366f1' },
    { label: 'Lime', hex: '#84cc16' },
    { label: 'Sky', hex: '#0284c7' }
  ];

  const quickBackgroundSwatches = [
    { label: 'Alpine Forest', hex: '#030d08' },
    { label: 'Volcanic Magma', hex: '#140804' },
    { label: 'Midnight Glacier', hex: '#030c17' },
    { label: 'Nordic Slate', hex: '#090e13' },
    { label: 'Pure Obsidian', hex: '#000000' },
    { label: 'Modern Navy', hex: '#0f172a' }
  ];

  const colorFields: { key: keyof ThemeColors; label: string; desc: string }[] = [
    {
      key: 'primary',
      label: 'Warna Utama (Primary / Tombol CTA)',
      desc: 'Warna tombol audit, pencarian, menu aktif, dan ikon sorotan'
    },
    {
      key: 'accent',
      label: 'Warna Aksen (Secondary Highlight)',
      desc: 'Warna badge sekunder, rating bintang, dan transisi gradien'
    },
    {
      key: 'highlight',
      label: 'Warna Highlight / Badge Siaga',
      desc: 'Warna status buka/tutup, peringatan cuaca, dan indikator penting'
    },
    {
      key: 'bgMain',
      label: 'Latar Belakang Utama (Main Background)',
      desc: 'Warna dasar background seluruh halaman publik dan hero section'
    },
    {
      key: 'bgCard',
      label: 'Permukaan Kartu / Container (Card Surface)',
      desc: 'Warna kotak kartu gunung, panel filter, dan dropdown'
    },
    {
      key: 'textPrimary',
      label: 'Warna Teks Utama',
      desc: 'Warna teks judul dan informasi esensial'
    },
    {
      key: 'textMuted',
      label: 'Warna Teks Muted / Subtitle',
      desc: 'Warna keterangan waktu, metadata mdpl, dan deskripsi jalur'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div
            className="h-12 w-12 rounded-2xl flex items-center justify-center font-black shadow-lg border border-white/10 shrink-0"
            style={{ backgroundColor: colors.primary, color: '#020b07' }}
          >
            <Palette className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black text-white font-brand">
                Pengaturan Tema & Font Aplikasi
              </h3>
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: `${colors.primary}25`,
                  color: colors.primary,
                  border: `1px solid ${colors.primary}50`
                }}
              >
                {isCustom ? 'Mode Kustom' : 'Preset: ' + activePresetId}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Kelola tampilan warna dan tipografi secara sentral dari Admin Dashboard. Perubahan langsung aktif di sisi pengunjung.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={handleSaveTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>Simpan Perubahan Tema</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer border border-slate-700"
            title="Salin konfigurasi tema saat ini dalam format JSON"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
            <span>{copied ? 'Tersalin' : 'Salin JSON'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 border border-rose-500/40 text-rose-300 font-bold text-xs transition-colors cursor-pointer"
            title="Kembalikan semua warna & font ke tema default Alpine Emerald"
          >
            <RotateCcw className="h-3.5 w-3.5 text-rose-400" />
            <span>Reset Bawaan</span>
          </button>
        </div>
      </div>

      {/* Live Active Status Bar */}
      <div
        className="px-4 py-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all shadow-md"
        style={{
          backgroundColor: `${colors.primary}12`,
          borderColor: `${colors.primary}35`,
          color: colors.primary
        }}
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: colors.primary }}
            />
            <span
              className="relative inline-flex rounded-full h-2.5 w-2.5"
              style={{ backgroundColor: colors.primary }}
            />
          </span>
          <span className="font-bold text-white font-brand">
            Sinkronisasi Tema Aktif:
          </span>
          <span className="text-slate-300 text-[11px]">
            Warna <code className="font-mono font-bold" style={{ color: colors.primary }}>{colors.primary}</code>, Font Judul: <span className="font-semibold text-white">{typography.headingFont}</span>, Font Isi: <span className="font-semibold text-white">{typography.bodyFont}</span> ({Math.round(typography.fontSizeScale * 100)}%)
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-black/40 border border-white/10 text-white">
            Tersimpan Otomatis
          </span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-900/60 rounded-2xl p-1 gap-1 flex-wrap">
        <button
          type="button"
          onClick={() => setActiveTab('presets')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'presets'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Preset Tema Gunung</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('colors')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'colors'
              ? 'bg-teal-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Palette className="h-3.5 w-3.5" />
          <span>Warna Kustom Presisi</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('typography')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'typography'
              ? 'bg-cyan-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Type className="h-3.5 w-3.5" />
          <span>Font & Tipografi</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'preview'
              ? 'bg-amber-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Simulasi Komponen</span>
        </button>
      </div>

      {/* TAB 1: PRESETS */}
      {activeTab === 'presets' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <MountainIcon className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white block">7 Preset Estetika Gunung Nusantara Siap Pakai</span>
              <span className="text-slate-400 text-[11px] mt-0.5 block">
                Pilih palet terpadu yang telah dikalibrasi kontrasnya untuk keterbacaan outdoor dan nuansa petualangan gunung.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {THEME_PRESETS.map(preset => {
              const isSelected = !isCustom && activePresetId === preset.id;
              return (
                <div
                  key={preset.id}
                  onClick={() => handlePresetSelect(preset.id, preset.name)}
                  className={`group relative rounded-2xl p-4.5 transition-all border cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-950/30 shadow-lg shadow-emerald-950/40 ring-2 ring-emerald-500/30'
                      : 'border-slate-800 bg-slate-900/90 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-extrabold text-white font-brand">
                            {preset.name}
                          </h4>
                          {isSelected && (
                            <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.2 text-[10px] font-black uppercase">
                              <Check className="h-2.5 w-2.5" /> Aktif
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                          {preset.description}
                        </p>
                      </div>

                      {/* Swatch dots */}
                      <div className="flex items-center -space-x-1.5 shrink-0 bg-black/60 p-1.5 rounded-xl border border-white/10">
                        <span
                          className="h-5 w-5 rounded-full border border-white/20 shadow-xs"
                          style={{ backgroundColor: preset.colors.primary }}
                          title={`Primary: ${preset.colors.primary}`}
                        />
                        <span
                          className="h-5 w-5 rounded-full border border-white/20 shadow-xs"
                          style={{ backgroundColor: preset.colors.accent }}
                          title={`Accent: ${preset.colors.accent}`}
                        />
                        <span
                          className="h-5 w-5 rounded-full border border-white/20 shadow-xs"
                          style={{ backgroundColor: preset.colors.bgMain }}
                          title={`Background: ${preset.colors.bgMain}`}
                        />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[11px]">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Font Judul:</span>
                        <span className="font-semibold text-white">{preset.typography.headingFont}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Font Paragraf:</span>
                        <span className="font-semibold text-slate-300">{preset.typography.bodyFont}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Ketebalan:</span>
                        <span className="font-mono text-emerald-400 font-bold">{preset.typography.headingWeight}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      Filosofi: <strong className="text-slate-300">{preset.tagline}</strong>
                    </span>
                    <button
                      type="button"
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950 font-black'
                          : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {isSelected ? 'Tema Aktif' : 'Pilih Tema'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CUSTOM COLORS */}
      {activeTab === 'colors' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <Sliders className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white block">Pengaturan Warna Kustom Presisi</span>
              <span className="text-slate-400 text-[11px] mt-0.5 block">
                Sesuaikan kode Hex warna tombol, latar belakang, dan border secara independen. Setiap perubahan langsung tersinkronisasi ke seluruh aplikasi.
              </span>
            </div>
          </div>

          {/* Quick Swatches Section */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">
                Rekomendasi Warna Tombol & Aksen Utama:
              </label>
              <div className="flex flex-wrap gap-2">
                {quickColorSwatches.map(swatch => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => {
                      setCustomColor('primary', swatch.hex);
                      if (onShowToast) onShowToast(`Warna utama diubah ke ${swatch.label} (${swatch.hex})`);
                    }}
                    className="group flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs hover:border-slate-500 transition-all cursor-pointer"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full shadow-xs"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-[11px] text-slate-300 group-hover:text-white font-medium">
                      {swatch.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">
                Pilihan Latar Belakang Cepat (Nuansa Gelap Gunung):
              </label>
              <div className="flex flex-wrap gap-2">
                {quickBackgroundSwatches.map(swatch => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => {
                      setCustomColor('bgMain', swatch.hex);
                      if (onShowToast) onShowToast(`Background utama diubah ke ${swatch.label} (${swatch.hex})`);
                    }}
                    className="group flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs hover:border-slate-500 transition-all cursor-pointer"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full shadow-xs border border-white/20"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-[11px] text-slate-300 group-hover:text-white font-medium">
                      {swatch.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Color Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {colorFields.map(item => (
              <div
                key={item.key}
                className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 flex items-center justify-between gap-4"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-bold text-white truncate">{item.label}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-1">{item.desc}</div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {/* HTML5 Native Color Picker */}
                  <label className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 shadow-inner cursor-pointer overflow-hidden group">
                    <span
                      className="absolute inset-0"
                      style={{ backgroundColor: colors[item.key] }}
                    />
                    <input
                      type="color"
                      value={toValidColorPickerHex(colors[item.key])}
                      onChange={e => setCustomColor(item.key, e.target.value)}
                      className="opacity-0 absolute inset-0 cursor-pointer w-full h-full"
                      aria-label={item.label}
                    />
                  </label>

                  {/* Hex Text Box */}
                  <div className="flex items-center rounded-xl bg-black/60 border border-slate-700 px-2.5 py-1.5 focus-within:border-emerald-500">
                    <span className="text-xs text-slate-400 font-mono">#</span>
                    <input
                      type="text"
                      value={colors[item.key].replace('#', '')}
                      onChange={e => {
                        const val = e.target.value.trim().replace('#', '');
                        if (val.length <= 6) {
                          setCustomColor(item.key, `#${val}`);
                        }
                      }}
                      className="w-18 bg-transparent text-xs font-mono font-semibold text-white focus:outline-none uppercase"
                      maxLength={6}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Save CTA for Colors */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400">
              Palet warna kustom akan otomatis diaplikasikan ke seluruh komponen website.
            </span>
            <button
              type="button"
              onClick={handleSaveTheme}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 stroke-[3]" />
              <span>Simpan Warna Kustom</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: TYPOGRAPHY & FONT SETTINGS */}
      {activeTab === 'typography' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <Type className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white block">Pengaturan Tipografi & Skala Pembacaan</span>
              <span className="text-slate-400 text-[11px] mt-0.5 block">
                Atur jenis font judul (Heading), font paragraf (Body), bobot font, dan skala ukuran font agar nyaman dibaca di smartphone maupun desktop.
              </span>
            </div>
          </div>

          {/* Heading Font Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 block">
              Pilihan Font Judul (Heading Font Family):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {HEADING_FONT_OPTIONS.map(fontOpt => {
                const isSelected = typography.headingFont === fontOpt.value;
                return (
                  <button
                    key={fontOpt.value}
                    type="button"
                    onClick={() => {
                      setHeadingFont(fontOpt.value as HeadingFontOption);
                      if (onShowToast) onShowToast(`Font judul diubah ke ${fontOpt.label}`);
                    }}
                    className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-950/40 shadow-md ring-1 ring-emerald-500/30'
                        : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-base text-white font-bold"
                        style={{ fontFamily: fontOpt.value }}
                      >
                        {fontOpt.label}
                      </span>
                      {isSelected && <Check className="h-4 w-4 text-emerald-400" />}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{fontOpt.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Body Font Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 block">
              Pilihan Font Isi & Paragraf (Body Font Family):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {BODY_FONT_OPTIONS.map(fontOpt => {
                const isSelected = typography.bodyFont === fontOpt.value;
                return (
                  <button
                    key={fontOpt.value}
                    type="button"
                    onClick={() => {
                      setBodyFont(fontOpt.value as BodyFontOption);
                      if (onShowToast) onShowToast(`Font isi diubah ke ${fontOpt.label}`);
                    }}
                    className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-950/40 shadow-md ring-1 ring-emerald-500/30'
                        : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-sm text-white font-medium"
                        style={{ fontFamily: fontOpt.value }}
                      >
                        {fontOpt.label}
                      </span>
                      {isSelected && <Check className="h-4 w-4 text-emerald-400" />}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{fontOpt.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Heading Weight Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300 block">
              Ketebalan Font Judul (Heading Weight):
            </label>
            <div className="grid grid-cols-3 gap-3 max-w-md">
              {HEADING_WEIGHT_OPTIONS.map(weightOpt => {
                const isSelected = typography.headingWeight === weightOpt.value;
                return (
                  <button
                    key={weightOpt.value}
                    type="button"
                    onClick={() => {
                      setHeadingWeight(weightOpt.value as HeadingWeightOption);
                      if (onShowToast) onShowToast(`Ketebalan judul diubah ke ${weightOpt.label} (${weightOpt.value})`);
                    }}
                    className={`rounded-xl py-2.5 px-3 text-center border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-950/50 text-emerald-300 font-black'
                        : 'border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-bold" style={{ fontWeight: weightOpt.value }}>
                      {weightOpt.label}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {weightOpt.value}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Size Scale Slider */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold text-white">Skala Ukuran Teks (Font Size Scale):</span>
              </div>
              <span className="rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-mono font-bold">
                {Math.round(typography.fontSizeScale * 100)}%
              </span>
            </div>

            <input
              type="range"
              min={0.85}
              max={1.20}
              step={0.01}
              value={typography.fontSizeScale}
              onChange={e => setFontSizeScale(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />

            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>85% (Kecil/Kompak)</span>
              <span>100% (Standar Normal)</span>
              <span>120% (Besar/Keterbacaan Tinggi)</span>
            </div>

            {/* Quick buttons */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
              {[
                { label: 'Ringkas (90%)', val: 0.90 },
                { label: 'Standar (100%)', val: 1.00 },
                { label: 'Nyaman (108%)', val: 1.08 },
                { label: 'Besar (115%)', val: 1.15 }
              ].map(btn => (
                <button
                  key={btn.val}
                  type="button"
                  onClick={() => {
                    setFontSizeScale(btn.val);
                    if (onShowToast) onShowToast(`Skala font diubah ke ${btn.label}`);
                  }}
                  className={`text-[11px] px-3 py-1.5 rounded-xl transition-all cursor-pointer font-bold ${
                    Math.abs(typography.fontSizeScale - btn.val) < 0.02
                      ? 'bg-emerald-500 text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Save CTA for Typography */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400">
              Font judul ({typography.headingFont}), font teks ({typography.bodyFont}), dan bobot huruf akan langsung diaktifkan di seluruh UI.
            </span>
            <button
              type="button"
              onClick={handleSaveTheme}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4 stroke-[3]" />
              <span>Simpan Tipografi & Font</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: LIVE PREVIEW */}
      {activeTab === 'preview' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <Eye className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white block">Simulasi Komponen Langsung</span>
              <span className="text-slate-400 text-[11px] mt-0.5 block">
                Tampilan di bawah ini memproyeksikan langsung warna, ketebalan judul, dan skala font yang sedang aktif pada elemen kartu dan tombol.
              </span>
            </div>
          </div>

          <div
            className="rounded-3xl p-6 sm:p-8 border shadow-2xl space-y-6 transition-all"
            style={{
              backgroundColor: colors.bgCard,
              borderColor: colors.borderColor,
              color: colors.textPrimary
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: `${colors.primary}25`,
                    color: colors.primary,
                    border: `1px solid ${colors.primary}50`
                  }}
                >
                  Kartu Simulasi Gunung
                </span>
                <span
                  className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold"
                  style={{
                    backgroundColor: `${colors.accent}20`,
                    color: colors.accent
                  }}
                >
                  3.142 mdpl
                </span>
              </div>

              <span className="text-xs" style={{ color: colors.textMuted }}>
                {typography.headingFont} + {typography.bodyFont}
              </span>
            </div>

            <div className="space-y-2">
              <h2
                className="text-2xl sm:text-3xl leading-tight"
                style={{
                  fontFamily: typography.headingFont,
                  fontWeight: typography.headingWeight
                }}
              >
                Gunung Merbabu 3.142 MDPL
              </h2>
              <p
                className="leading-relaxed max-w-3xl"
                style={{
                  fontFamily: typography.bodyFont,
                  color: colors.textMuted,
                  fontSize: `calc(15px * ${typography.fontSizeScale})`
                }}
              >
                Jalur pendakian Selo dan Suwanting menyajikan panorama sabana berundak yang memukau. Sistem tema ini memastikan seluruh informasi jalur, status simaksi, dan waktu wilayah terlihat tajam dan mudah dipahami oleh pendaki.
              </p>
            </div>

            {/* Simulated Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black shadow-lg transition-transform hover:scale-105 cursor-pointer uppercase tracking-wider"
                style={{
                  backgroundColor: colors.primary,
                  color: '#020b07'
                }}
              >
                <Trees className="h-4 w-4" />
                <span>Mulai Audit Kesiapan</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer"
                style={{
                  borderColor: `${colors.accent}60`,
                  color: colors.accent,
                  backgroundColor: `${colors.accent}15`
                }}
              >
                <Flame className="h-4 w-4" />
                <span>Mode Tektok 1-Day</span>
              </button>
            </div>

            {/* Simulated Badge Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: colors.borderColor }}>
              <div className="rounded-xl p-3 bg-black/30 border border-white/5 text-center">
                <div className="text-[10px]" style={{ color: colors.textMuted }}>Estimasi Durasi</div>
                <div className="text-sm font-bold mt-0.5" style={{ color: colors.primary }}>6 - 8 Jam</div>
              </div>
              <div className="rounded-xl p-3 bg-black/30 border border-white/5 text-center">
                <div className="text-[10px]" style={{ color: colors.textMuted }}>Kebutuhan Cairan</div>
                <div className="text-sm font-bold mt-0.5" style={{ color: colors.accent }}>3.0 Liter</div>
              </div>
              <div className="rounded-xl p-3 bg-black/30 border border-white/5 text-center">
                <div className="text-[10px]" style={{ color: colors.textMuted }}>Status PVMBG</div>
                <div className="text-sm font-bold mt-0.5" style={{ color: colors.highlight }}>Buka Normal</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Save Bar */}
      <div className="sticky bottom-4 z-30 p-4 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-3 w-3 relative shrink-0">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: colors.primary }}
            />
            <span
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ backgroundColor: colors.primary }}
            />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white font-brand">Konfigurasi Tema Aktif</span>
              <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-black/50 text-slate-300 border border-white/10 uppercase font-bold">
                {isCustom ? 'Kustom' : activePresetId}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Warna Utama: <span className="font-mono text-white font-bold">{colors.primary}</span> • Font Judul: <span className="text-white font-semibold">{typography.headingFont}</span> ({Math.round(typography.fontSizeScale * 100)}%)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleSaveTheme}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>Simpan Perubahan Tema</span>
          </button>
        </div>
      </div>
    </div>
  );
};
