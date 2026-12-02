import React, { useState, useMemo } from 'react';
import {
  Share2,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Eye,
  Link as LinkIcon,
  AtSign,
  Sparkles
} from 'lucide-react';
import {
  SocialMediaConfig,
  SocialMediaItem,
  SocialMediaPlatformKey,
  getSocialMediaConfig,
  saveSocialMediaConfig,
  resetSocialMediaConfig,
  normalizeSocialUrl,
  isSafeSocialHref
} from '../utils/socialMediaStorage';
import { SocialBrandIcon, SOCIAL_PLATFORM_META } from '../components/SocialBrandIcon';

interface AdminSocialMediaManagerProps {
  onShowToast?: (msg: string) => void;
}

const PLATFORM_OPTIONS: { value: SocialMediaPlatformKey; label: string }[] = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'threads', label: 'Threads' },
  { value: 'whatsapp', label: 'WhatsApp / Saluran' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'website', label: 'Sosmed / Tautan Lainnya' }
];

export const AdminSocialMediaManager: React.FC<AdminSocialMediaManagerProps> = ({ onShowToast }) => {
  const [config, setConfig] = useState<SocialMediaConfig>(() => getSocialMediaConfig());
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Add custom social media form state
  const [newPlatform, setNewPlatform] = useState<SocialMediaPlatformKey>('website');
  const [newLabel, setNewLabel] = useState('');
  const [newHandle, setNewHandle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  const activePreviewItems = useMemo(() => {
    return config.items
      .filter((item) => item.enabled)
      .map((item) => ({
        ...item,
        resolvedUrl: normalizeSocialUrl(item.url || item.handle, item.platform)
      }))
      .filter((item) => isSafeSocialHref(item.resolvedUrl));
  }, [config.items]);

  const updateItemField = <K extends keyof SocialMediaItem>(
    id: string,
    field: K,
    value: SocialMediaItem[K]
  ) => {
    setConfig((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        // If user turns on toggle and url is empty but handle is filled, auto-suggest URL
        if (field === 'enabled' && value === true && !updated.url.trim() && updated.handle.trim()) {
          const suggested = normalizeSocialUrl(updated.handle, updated.platform);
          if (suggested) updated.url = suggested;
        }
        return updated;
      })
    }));
    setHasUnsavedChanges(true);
    setFormFeedback(null);
  };

  const handleAddCustomSocial = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);

    const trimmedLabel = newLabel.trim() || SOCIAL_PLATFORM_META[newPlatform].name;
    const trimmedHandle = newHandle.trim();
    const resolvedUrl = normalizeSocialUrl(newUrl.trim() || trimmedHandle, newPlatform);

    if (!trimmedLabel) {
      setAddError('Nama platform/tautan wajib diisi.');
      return;
    }
    if (!isSafeSocialHref(resolvedUrl)) {
      setAddError('Masukkan URL lengkap yang valid (contoh: https://instagram.com/akun_anda) atau username yang benar.');
      return;
    }

    const created: SocialMediaItem = {
      id: `sm_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      platform: newPlatform,
      label: trimmedLabel.slice(0, 40),
      handle: (trimmedHandle || trimmedLabel).slice(0, 60),
      url: resolvedUrl,
      enabled: true,
      isCustom: true
    };

    const nextConfig: SocialMediaConfig = {
      ...config,
      items: [...config.items, created]
    };
    const saved = saveSocialMediaConfig(nextConfig);
    setConfig(saved);
    setHasUnsavedChanges(false);
    setNewLabel('');
    setNewHandle('');
    setNewUrl('');
    setFormFeedback({
      type: 'success',
      text: `Akun "${created.label}" berhasil ditambahkan & langsung tampil di Footer!`
    });
    if (onShowToast) {
      onShowToast(`Akun sosmed "${created.label}" berhasil ditambahkan & disimpan!`);
    }
  };

  const handleDeleteItem = (id: string) => {
    const target = config.items.find((i) => i.id === id);
    const nextConfig: SocialMediaConfig = {
      ...config,
      items: config.items.filter((i) => i.id !== id)
    };
    const saved = saveSocialMediaConfig(nextConfig);
    setConfig(saved);
    setConfirmDeleteId(null);
    setHasUnsavedChanges(false);
    setFormFeedback({
      type: 'success',
      text: `Akun "${target?.label || 'Sosmed'}" berhasil dihapus dari daftar.`
    });
    if (onShowToast) {
      onShowToast(`Akun sosmed "${target?.label || ''}" telah dihapus.`);
    }
  };

  const handleSaveAll = () => {
    // Validate enabled items have usable URLs
    const invalidEnabled = config.items.filter((item) => {
      if (!item.enabled) return false;
      const resolved = normalizeSocialUrl(item.url || item.handle, item.platform);
      return !isSafeSocialHref(resolved);
    });

    if (invalidEnabled.length > 0) {
      setFormFeedback({
        type: 'error',
        text: `Harap lengkapi URL/link yang valid untuk akun aktif berikut: ${invalidEnabled.map((i) => i.label).join(', ')} (atau nonaktifkan sementara).`
      });
      return;
    }

    const saved = saveSocialMediaConfig(config);
    setConfig(saved);
    setHasUnsavedChanges(false);
    setFormFeedback({
      type: 'success',
      text: `Pengaturan Sosial Media (${activePreviewItems.length} akun aktif) berhasil disimpan & langsung tampil di bagian bawah Footer!`
    });
    if (onShowToast) {
      onShowToast(`Pengaturan Sosmed Aplikasi berhasil disimpan (${activePreviewItems.length} akun aktif di Footer)!`);
    }
  };

  const handleResetDefault = () => {
    const fresh = resetSocialMediaConfig();
    setConfig(fresh);
    setHasUnsavedChanges(false);
    setConfirmReset(false);
    setFormFeedback({
      type: 'success',
      text: 'Pengaturan sosial media dikembalikan ke setelan awal.'
    });
    if (onShowToast) {
      onShowToast('Pengaturan sosial media berhasil direset ke bawaan.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-[#071c15] to-slate-900 border border-emerald-500/30 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Share2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white font-brand">
                Pengaturan Akun Sosial Media Aplikasi
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {activePreviewItems.length} Aktif di Footer
              </span>
              {hasUnsavedChanges && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                  Belum Disimpan
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Atur tautan akun sosial media resmi aplikasi (Facebook, Instagram, TikTok, X, YouTube, Threads, WhatsApp, Telegram, atau platform lainnya). Semua akun yang diaktifkan akan otomatis tampil di bagian bawah Footer website.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {confirmReset ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-xs">
                <span className="text-rose-200 font-semibold">Reset bawaan?</span>
                <button
                  type="button"
                  onClick={handleResetDefault}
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
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Simpan Pengaturan Sosmed</span>
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {formFeedback && (
          <div
            className={`mt-4 flex items-start gap-2.5 p-3 rounded-xl text-xs border ${
              formFeedback.type === 'success'
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
            }`}
          >
            {formFeedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <span>{formFeedback.text}</span>
          </div>
        )}
      </div>

      {/* Footer Section Title & Subtitle Settings */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
        <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <span>Judul &amp; Keterangan Blok Sosmed di Footer</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Judul Seksi Sosial Media
            </label>
            <input
              type="text"
              maxLength={80}
              value={config.sectionTitle}
              onChange={(e) => {
                setConfig((prev) => ({ ...prev, sectionTitle: e.target.value }));
                setHasUnsavedChanges(true);
              }}
              placeholder="Contoh: Ikuti Sosial Media Resmi Kami"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Deskripsi Singkat (Opsional)
            </label>
            <input
              type="text"
              maxLength={160}
              value={config.sectionSubtitle}
              onChange={(e) => {
                setConfig((prev) => ({ ...prev, sectionSubtitle: e.target.value }));
                setHasUnsavedChanges(true);
              }}
              placeholder="Contoh: Info update jalur gunung, cuaca & komunitas pendaki"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Social Media Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {config.items.map((item) => {
          const meta = SOCIAL_PLATFORM_META[item.platform] || SOCIAL_PLATFORM_META.website;
          const previewUrl = normalizeSocialUrl(item.url || item.handle, item.platform);
          const urlValid = isSafeSocialHref(previewUrl);

          return (
            <div
              key={item.id}
              className={`rounded-2xl p-4 sm:p-5 border transition-all space-y-3.5 ${
                item.enabled
                  ? 'bg-slate-900/95 border-emerald-500/35 shadow-lg'
                  : 'bg-slate-950/60 border-slate-800 opacity-80'
              }`}
            >
              {/* Card Header: Icon + Label + Toggle */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${meta.footerIconBgClass}`}
                  >
                    <SocialBrandIcon platform={item.platform} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white truncate">{item.label}</span>
                      {item.isCustom && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          Kustom
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {item.enabled ? 'Tampil di Footer' : 'Disembunyikan'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.isCustom && (
                    confirmDeleteId === item.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item.id)}
                          className="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold cursor-pointer"
                        >
                          Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-semibold cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 transition-colors cursor-pointer"
                        title="Hapus akun kustom ini"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.enabled}
                    onClick={() => updateItemField(item.id, 'enabled', !item.enabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      item.enabled ? 'bg-emerald-500' : 'bg-slate-700'
                    }`}
                    title={item.enabled ? 'Nonaktifkan dari Footer' : 'Aktifkan di Footer'}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        item.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Nama Akun / Username (Tampil di Footer)
                  </label>
                  <div className="relative">
                    <AtSign className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      maxLength={60}
                      value={item.handle}
                      onChange={(e) => updateItemField(item.id, 'handle', e.target.value)}
                      placeholder={meta.placeholderHandle}
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-400">
                      Link / URL Profil {item.enabled && <span className="text-rose-400">*</span>}
                    </label>
                    {urlValid && (
                      <a
                        href={previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 hover:text-emerald-300"
                      >
                        <span>Tes Link</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                  <div className="relative">
                    <LinkIcon className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      maxLength={220}
                      value={item.url}
                      onChange={(e) => updateItemField(item.id, 'url', e.target.value)}
                      placeholder={meta.placeholderUrl}
                      className={`w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none ${
                        item.enabled && !urlValid
                          ? 'border-rose-500/60 focus:border-rose-400'
                          : 'border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                  </div>
                  {item.enabled && !urlValid && (
                    <p className="text-[10px] text-rose-400 mt-1">
                      Masukkan URL valid (https://...) atau username agar dapat ditampilkan di Footer.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Social Media Form */}
      <form
        onSubmit={handleAddCustomSocial}
        className="rounded-2xl bg-slate-900/90 border border-dashed border-emerald-500/40 p-5 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-emerald-400" />
          <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300">
            Tambah Akun Sosial Media / Komunitas Lainnya
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Ikon Platform
            </label>
            <select
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value as SocialMediaPlatformKey)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              {PLATFORM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Nama Platform / Label *
            </label>
            <input
              type="text"
              maxLength={40}
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Cth: Strava Club / LinkedIn / Discord"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              Username / Nama Tampilan
            </label>
            <input
              type="text"
              maxLength={60}
              value={newHandle}
              onChange={(e) => setNewHandle(e.target.value)}
              placeholder="Cth: @gunungready_club"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">
              URL Lengkap *
            </label>
            <input
              type="url"
              maxLength={220}
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {addError && (
          <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-950/60 border border-rose-500/30 px-3 py-2 rounded-xl">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{addError}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambahkan ke Daftar Sosmed</span>
          </button>
        </div>
      </form>

      {/* Live Footer Preview */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-3.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-teal-300">
            <Eye className="h-4 w-4" />
            <span>Pratinjau Tampilan di Footer Bagian Bawah</span>
          </div>
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer transition-colors"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Simpan Perubahan</span>
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 text-slate-800 shadow-inner">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                {config.sectionTitle || 'Ikuti Sosial Media Resmi Kami'}
              </div>
              {config.sectionSubtitle && (
                <p className="text-[11px] text-slate-500">{config.sectionSubtitle}</p>
              )}
            </div>

            {activePreviewItems.length === 0 ? (
              <span className="text-xs text-slate-400 italic">
                Belum ada akun sosmed yang diaktifkan. Aktifkan minimal 1 akun untuk ditampilkan di Footer.
              </span>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {activePreviewItems.map((item) => {
                  const meta = SOCIAL_PLATFORM_META[item.platform] || SOCIAL_PLATFORM_META.website;
                  return (
                    <a
                      key={item.id}
                      href={item.resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition-all ${meta.footerPillClass}`}
                    >
                      <span className={`h-6 w-6 rounded-lg flex items-center justify-center shrink-0 ${meta.footerIconBgClass}`}>
                        <SocialBrandIcon platform={item.platform} className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex flex-col leading-tight">
                        <span className="text-[11px] font-extrabold">{item.label}</span>
                        {item.handle && (
                          <span className="text-[10px] font-normal text-slate-500">{item.handle}</span>
                        )}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
