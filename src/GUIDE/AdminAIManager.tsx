import React, { useState, useEffect } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  PlusCircle,
  MinusCircle,
  Sliders,
  Trash2,
  RotateCcw,
  Save,
  Megaphone,
  Layers,
  ToggleLeft,
  ToggleRight,
  Wand2,
  X
} from 'lucide-react';
import {
  CoreFeatureKey,
  CORE_FEATURE_META,
  CustomFeatureModule,
  FeatureRegistryConfig,
  getFeatureRegistry,
  saveFeatureRegistry,
  resetFeatureRegistry,
  sanitizeCustomFeature,
  FEATURE_REGISTRY_UPDATED_EVENT
} from '../utils/featureFlagsStorage';
import { getLogoConfig, saveLogoConfig, LogoConfig } from '../utils/logoConfigStorage';
import {
  getSocialMediaConfig,
  saveSocialMediaConfig,
  normalizeSocialUrl,
  SocialMediaPlatformKey
} from '../utils/socialMediaStorage';
import { useTheme } from '../context/ThemeContext';
import { THEME_PRESETS } from '../data/themeData';
import { CustomFeatureIcon } from '../components/CustomFeaturePage';

interface AdminAIAction {
  type:
    | 'toggle_core_feature'
    | 'add_custom_feature'
    | 'remove_custom_feature'
    | 'update_logo_config'
    | 'update_social_config'
    | 'update_site_announcement'
    | 'select_theme_preset';
  description: string;
  featureKey?: CoreFeatureKey;
  enabled?: boolean;
  customFeatureIdOrName?: string;
  presetId?: string;
  announcementText?: string;
  announcementTone?: 'emerald' | 'amber' | 'rose' | 'sky';
  logoPatch?: Partial<LogoConfig>;
  socialPatch?: {
    sectionTitle?: string;
    sectionSubtitle?: string;
    platform?: SocialMediaPlatformKey;
    label?: string;
    handle?: string;
    url?: string;
    enabled?: boolean;
  };
  customFeature?: Partial<CustomFeatureModule>;
}

interface AdminAIPlanResult {
  reply: string;
  summaryTitle: string;
  actions: AdminAIAction[];
}

interface ChatMessage {
  id: string;
  role: 'admin' | 'ai';
  text: string;
  plan?: AdminAIPlanResult;
  applied?: boolean;
  dismissed?: boolean;
  timestamp: number;
}

interface AdminAIManagerProps {
  onShowToast?: (msg: string) => void;
}

const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  {
    label: '+ Tambah Fitur Panduan Foto Gunung',
    prompt:
      'Tambahkan fitur baru bernama "Foto Gunung" berisi checklist perlengkapan fotografi pendakian, panduan setting kamera untuk Milky Way & sunrise puncak, dan tips menjaga baterai di suhu dingin.'
  },
  {
    label: '+ Tambah Fitur Latihan Fisik 30 Hari',
    prompt:
      'Tambahkan fitur baru bernama "Latihan Fisik" berisi program persiapan fisik pendaki 30 hari (steps), checklist tes kebugaran sebelum mendaki, dan tips pencegahan kram.'
  },
  {
    label: '− Sembunyikan eShop & Blog',
    prompt: 'Nonaktifkan sementara fitur eShop Gear dan menu Blog dari halaman depan.'
  },
  {
    label: '✓ Aktifkan Semua Fitur Utama',
    prompt: 'Aktifkan kembali seluruh fitur utama aplikasi agar semua menu tampil lengkap.'
  },
  {
    label: '📢 Buat Pengumuman Cuaca',
    prompt:
      'Aktifkan banner pengumuman atas website bernada peringatan amber: "Waspada hujan badai & angin kencang di puncak gunung Pulau Jawa. Cek prakiraan BMKG sebelum mendaki."'
  },
  {
    label: '✨ Atur Logo Shimmer + Safe Color',
    prompt:
      'Ubah pengaturan efek logo menjadi Kilau Shimmer (shimmer-sweep) intensitas sedang warna emerald #10b981, dan pastikan mode pengaman warna otomatis (adaptive-auto) aktif.'
  }
];

export const AdminAIManager: React.FC<AdminAIManagerProps> = ({ onShowToast }) => {
  const { activePresetId, selectPreset } = useTheme();
  const [registry, setRegistry] = useState<FeatureRegistryConfig>(() => getFeatureRegistry());
  const [hasUnsavedRegistry, setHasUnsavedRegistry] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteCustomId, setConfirmDeleteCustomId] = useState<string | null>(null);

  const [promptInput, setPromptInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'ai-welcome',
      role: 'ai',
      text: 'Halo Admin! Saya Asisten AI Pengatur Aplikasi. Ketik perintah untuk menambah fitur interaktif baru (langsung tampil di Navbar & Footer), menonaktifkan/mengurangi fitur yang tidak diperlukan, atau mengubah pengaturan tema, logo, sosmed, dan banner pengumuman.',
      timestamp: Date.now()
    }
  ]);

  useEffect(() => {
    const sync = () => {
      setRegistry(getFeatureRegistry());
      setHasUnsavedRegistry(false);
    };
    window.addEventListener(FEATURE_REGISTRY_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(FEATURE_REGISTRY_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const buildCurrentStateSnapshot = () => {
    const logoCfg = getLogoConfig();
    const socialCfg = getSocialMediaConfig();
    return {
      activeThemePreset: activePresetId,
      availableThemePresets: THEME_PRESETS.map((p) => ({ id: p.id, name: p.name })),
      coreFeatures: registry.coreFeatures,
      customFeatures: registry.customFeatures.map((cf) => ({
        id: cf.id,
        menuTitle: cf.menuTitle,
        enabled: cf.enabled,
        blocksCount: cf.blocks.length
      })),
      siteAnnouncement: registry.siteAnnouncement,
      logoSummary: {
        brandPrimary: logoCfg.brandPrimary,
        brandSecondary: logoCfg.brandSecondary,
        taglineText: logoCfg.taglineText,
        effect: logoCfg.effect,
        safeMode: logoCfg.safeMode,
        autoSafeTextColor: logoCfg.autoSafeTextColor
      },
      activeSocialPlatforms: socialCfg.items.filter((i) => i.enabled).map((i) => ({
        platform: i.platform,
        label: i.label,
        handle: i.handle
      }))
    };
  };

  const handleSendCommand = async (customPrompt?: string) => {
    const text = (customPrompt ?? promptInput).trim();
    if (!text || isLoading) return;

    setErrorMsg(null);
    const adminMsg: ChatMessage = {
      id: `msg_admin_${Date.now()}`,
      role: 'admin',
      text,
      timestamp: Date.now()
    };
    setMessages((prev) => [...prev, adminMsg]);
    if (!customPrompt) setPromptInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin-ai/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          currentState: buildCurrentStateSnapshot()
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message =
          typeof data?.error === 'string'
            ? data.error
            : `Gagal memproses perintah AI (HTTP ${response.status}).`;
        setErrorMsg(message);
        return;
      }

      const plan = data?.result as AdminAIPlanResult | undefined;
      if (!plan || typeof plan.reply !== 'string') {
        setErrorMsg('Respons AI tidak lengkap. Silakan coba ulangi perintah.');
        return;
      }

      const aiMsg: ChatMessage = {
        id: `msg_ai_${Date.now()}`,
        role: 'ai',
        text: plan.reply,
        plan: {
          reply: plan.reply,
          summaryTitle: plan.summaryTitle || 'Rencana Perubahan AI',
          actions: Array.isArray(plan.actions) ? plan.actions : []
        },
        applied: false,
        dismissed: false,
        timestamp: Date.now()
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setErrorMsg(
        'Tidak dapat terhubung ke endpoint server AI (/api/admin-ai/command). Pastikan server berjalan dengan baik.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPlan = (msgId: string, plan: AdminAIPlanResult) => {
    let nextRegistry: FeatureRegistryConfig = {
      ...getFeatureRegistry(),
      coreFeatures: { ...getFeatureRegistry().coreFeatures },
      customFeatures: [...getFeatureRegistry().customFeatures],
      siteAnnouncement: { ...getFeatureRegistry().siteAnnouncement }
    };
    let registryChanged = false;
    let appliedCount = 0;

    for (const action of plan.actions) {
      switch (action.type) {
        case 'toggle_core_feature': {
          if (action.featureKey && action.featureKey in nextRegistry.coreFeatures && typeof action.enabled === 'boolean') {
            nextRegistry.coreFeatures[action.featureKey] = action.enabled;
            registryChanged = true;
            appliedCount++;
          }
          break;
        }
        case 'add_custom_feature': {
          if (action.customFeature) {
            const created = sanitizeCustomFeature(action.customFeature, 'ai');
            nextRegistry.customFeatures = [created, ...nextRegistry.customFeatures];
            registryChanged = true;
            appliedCount++;
          }
          break;
        }
        case 'remove_custom_feature': {
          const target = (action.customFeatureIdOrName || '').trim().toLowerCase();
          if (target) {
            const beforeLen = nextRegistry.customFeatures.length;
            nextRegistry.customFeatures = nextRegistry.customFeatures.filter(
              (cf) =>
                cf.id.toLowerCase() !== target &&
                cf.menuTitle.toLowerCase() !== target &&
                !cf.menuTitle.toLowerCase().includes(target)
            );
            if (nextRegistry.customFeatures.length !== beforeLen) {
              registryChanged = true;
              appliedCount++;
            }
          }
          break;
        }
        case 'update_site_announcement': {
          const validTones = ['emerald', 'amber', 'rose', 'sky'] as const;
          const tone = validTones.includes(action.announcementTone as typeof validTones[number])
            ? (action.announcementTone as typeof validTones[number])
            : nextRegistry.siteAnnouncement.tone;
          nextRegistry.siteAnnouncement = {
            enabled: typeof action.enabled === 'boolean' ? action.enabled : Boolean(action.announcementText),
            text: typeof action.announcementText === 'string' ? action.announcementText : nextRegistry.siteAnnouncement.text,
            tone
          };
          registryChanged = true;
          appliedCount++;
          break;
        }
        case 'update_logo_config': {
          if (action.logoPatch && typeof action.logoPatch === 'object') {
            const currentLogo = getLogoConfig();
            saveLogoConfig({ ...currentLogo, ...action.logoPatch });
            appliedCount++;
          }
          break;
        }
        case 'update_social_config': {
          if (action.socialPatch) {
            const sp = action.socialPatch;
            const currentSocial = getSocialMediaConfig();
            const updatedItems = [...currentSocial.items];
            if (sp.platform) {
              const idx = updatedItems.findIndex((i) => i.platform === sp.platform);
              const resolvedUrl = sp.url
                ? normalizeSocialUrl(sp.url, sp.platform)
                : sp.handle
                  ? normalizeSocialUrl(sp.handle, sp.platform)
                  : '';
              if (idx >= 0) {
                updatedItems[idx] = {
                  ...updatedItems[idx],
                  label: sp.label || updatedItems[idx].label,
                  handle: sp.handle !== undefined ? sp.handle : updatedItems[idx].handle,
                  url: resolvedUrl || updatedItems[idx].url,
                  enabled: typeof sp.enabled === 'boolean' ? sp.enabled : updatedItems[idx].enabled
                };
              } else {
                updatedItems.push({
                  id: `sm_ai_${Date.now()}`,
                  platform: sp.platform,
                  label: sp.label || sp.platform,
                  handle: sp.handle || '',
                  url: resolvedUrl,
                  enabled: sp.enabled ?? true,
                  isCustom: true
                });
              }
            }
            saveSocialMediaConfig({
              ...currentSocial,
              sectionTitle: sp.sectionTitle || currentSocial.sectionTitle,
              sectionSubtitle: sp.sectionSubtitle !== undefined ? sp.sectionSubtitle : currentSocial.sectionSubtitle,
              items: updatedItems
            });
            appliedCount++;
          }
          break;
        }
        case 'select_theme_preset': {
          if (action.presetId && THEME_PRESETS.some((p) => p.id === action.presetId)) {
            selectPreset(action.presetId);
            appliedCount++;
          }
          break;
        }
      }
    }

    if (registryChanged) {
      const saved = saveFeatureRegistry(nextRegistry);
      setRegistry(saved);
      setHasUnsavedRegistry(false);
    }

    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, applied: true, dismissed: false } : m))
    );

    if (onShowToast) {
      onShowToast(
        `${appliedCount} perubahan dari AI berhasil diterapkan & disimpan langsung ke aplikasi!`
      );
    }
  };

  const handleDismissPlan = (msgId: string) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, dismissed: true } : m)));
  };

  const handleToggleCore = (key: CoreFeatureKey) => {
    setRegistry((prev) => ({
      ...prev,
      coreFeatures: {
        ...prev.coreFeatures,
        [key]: !prev.coreFeatures[key]
      }
    }));
    setHasUnsavedRegistry(true);
  };

  const handleToggleCustomFeature = (id: string) => {
    setRegistry((prev) => ({
      ...prev,
      customFeatures: prev.customFeatures.map((cf) =>
        cf.id === id ? { ...cf, enabled: !cf.enabled } : cf
      )
    }));
    setHasUnsavedRegistry(true);
  };

  const handleDeleteCustomFeature = (id: string) => {
    const target = registry.customFeatures.find((cf) => cf.id === id);
    const updated = saveFeatureRegistry({
      ...registry,
      customFeatures: registry.customFeatures.filter((cf) => cf.id !== id)
    });
    setRegistry(updated);
    setHasUnsavedRegistry(false);
    setConfirmDeleteCustomId(null);
    if (onShowToast) {
      onShowToast(`Fitur tambahan "${target?.menuTitle || ''}" berhasil dihapus.`);
    }
  };

  const handleSaveRegistryManual = () => {
    const saved = saveFeatureRegistry(registry);
    setRegistry(saved);
    setHasUnsavedRegistry(false);
    if (onShowToast) {
      onShowToast('Pengaturan aktif/nonaktif fitur & pengumuman berhasil disimpan!');
    }
  };

  const handleResetRegistry = () => {
    const fresh = resetFeatureRegistry();
    setRegistry(fresh);
    setHasUnsavedRegistry(false);
    setConfirmReset(false);
    if (onShowToast) {
      onShowToast('Seluruh fitur dikembalikan ke setelan standar bawaan.');
    }
  };

  const getActionBadge = (action: AdminAIAction) => {
    switch (action.type) {
      case 'add_custom_feature':
        return { label: '+ Tambah Fitur', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
      case 'remove_custom_feature':
        return { label: '✕ Hapus Fitur', cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40' };
      case 'toggle_core_feature':
        return action.enabled
          ? { label: '✓ Aktifkan Fitur', cls: 'bg-teal-500/20 text-teal-300 border-teal-500/40' }
          : { label: '− Kurangi / Sembunyikan', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
      case 'update_site_announcement':
        return { label: '📢 Pengumuman', cls: 'bg-sky-500/20 text-sky-300 border-sky-500/40' };
      case 'update_logo_config':
        return { label: '✨ Pengaturan Logo', cls: 'bg-purple-500/20 text-purple-300 border-purple-500/40' };
      case 'select_theme_preset':
        return { label: '🎨 Tema Aplikasi', cls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' };
      case 'update_social_config':
      default:
        return { label: '⚙ Pengaturan', cls: 'bg-slate-700 text-slate-200 border-slate-600' };
    }
  };

  const enabledCoreCount = Object.values(registry.coreFeatures).filter(Boolean).length;
  const totalCoreCount = Object.keys(registry.coreFeatures).length;

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-[#0e152b] to-[#071c16] border border-purple-500/35 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-purple-500/30 to-emerald-500/30 border border-purple-400/40 flex items-center justify-center text-purple-300">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white font-brand">
                AI Studio Admin · Pengatur, Penambah &amp; Pengurang Fitur
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-200 border border-purple-400/40">
                <Sparkles className="h-3 w-3" />
                <span>AI Aktif</span>
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              Perintahkan AI dengan bahasa sehari-hari untuk <strong className="text-emerald-300">menambah fitur interaktif baru</strong> (otomatis muncul di Navbar &amp; Footer), <strong className="text-amber-300">mengurangi / menyembunyikan fitur</strong>, atau mengatur tema, logo, sosmed, dan banner pengumuman — setiap rencana dapat ditinjau sebelum disimpan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-mono text-slate-300">
              Fitur Utama: <strong className="text-emerald-400">{enabledCoreCount}/{totalCoreCount}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-purple-500/30 text-xs font-mono text-purple-200">
              Fitur Kustom AI: <strong className="text-purple-300">{registry.customFeatures.length}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace: Left = AI Command Console, Right = Live Feature Switchboard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT (7 cols): AI Command Console */}
        <div className="xl:col-span-7 rounded-2xl bg-slate-900/95 border border-purple-500/30 shadow-xl flex flex-col overflow-hidden">
          {/* Quick Command Chips */}
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <Wand2 className="h-3.5 w-3.5" />
              <span>Contoh Perintah Cepat (Klik untuk Jalankan)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.label}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleSendCommand(qp.prompt)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-purple-950/60 border border-slate-700 hover:border-purple-400/50 text-[11px] font-semibold text-slate-200 hover:text-purple-200 transition-all cursor-pointer disabled:opacity-50"
                >
                  {qp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation & Action Plan Feed */}
          <div className="p-4 sm:p-5 space-y-4 max-h-[540px] overflow-y-auto bg-slate-950/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'admin' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed space-y-3 ${
                    msg.role === 'admin'
                      ? 'bg-emerald-600/25 border border-emerald-500/40 text-emerald-50'
                      : 'bg-slate-900 border border-slate-700/80 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider opacity-75">
                    {msg.role === 'admin' ? (
                      <span>Admin</span>
                    ) : (
                      <>
                        <Bot className="h-3.5 w-3.5 text-purple-400" />
                        <span className="text-purple-300">Asisten AI Admin</span>
                      </>
                    )}
                  </div>
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Proposed Executable Action Plan */}
                  {msg.plan && msg.plan.actions.length > 0 && (
                    <div className="rounded-xl bg-slate-950/90 border border-purple-500/35 p-3.5 space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                        <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                          <span>{msg.plan.summaryTitle}</span>
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {msg.plan.actions.length} aksi
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {msg.plan.actions.map((act, idx) => {
                          const badge = getActionBadge(act);
                          return (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs bg-slate-900/90 border border-slate-800 p-2.5 rounded-lg"
                            >
                              <span
                                className={`shrink-0 px-2 py-0.5 rounded-md border text-[10px] font-bold ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="text-slate-200 font-medium">{act.description}</div>
                                {act.type === 'add_custom_feature' && act.customFeature && (
                                  <div className="text-[11px] text-emerald-300/90 bg-emerald-950/40 border border-emerald-500/25 rounded-md px-2 py-1">
                                    Menu: <strong>{act.customFeature.menuTitle}</strong> ·{' '}
                                    {act.customFeature.blocks?.length || 0} blok konten interaktif
                                  </div>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>

                      {msg.applied ? (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3 py-2 rounded-lg">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>Perubahan telah diterapkan &amp; disimpan ke aplikasi!</span>
                        </div>
                      ) : msg.dismissed ? (
                        <div className="text-xs text-slate-500 italic">Rencana dibatalkan oleh admin.</div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleApplyPlan(msg.id, msg.plan!)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black cursor-pointer shadow-md transition-all hover:scale-[1.02]"
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>Terapkan &amp; Simpan Perubahan</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDismissPlan(msg.id)}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                            <span>Batalkan</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2.5 text-xs text-purple-300 bg-purple-950/40 border border-purple-500/30 px-3.5 py-2.5 rounded-xl w-fit">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>AI sedang menyusun rencana pengaturan &amp; fitur...</span>
              </div>
            )}
          </div>

          {/* Error Display */}
          {errorMsg && (
            <div className="mx-4 mb-2 flex items-start gap-2 p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs">
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Prompt Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendCommand();
            }}
            className="p-4 border-t border-slate-800 bg-slate-950/80 flex gap-2"
          >
            <input
              type="text"
              maxLength={2000}
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              disabled={isLoading}
              placeholder="Ketik perintah AI (cth: Tambah fitur Info Cuaca, atau Sembunyikan eShop, atau Ganti tema Volcanic)..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
            />
            <button
              type="submit"
              disabled={isLoading || !promptInput.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-emerald-600 hover:from-purple-500 hover:to-emerald-500 text-white text-xs font-black uppercase tracking-wider cursor-pointer disabled:opacity-50 shrink-0 transition-all"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span>Kirim</span>
            </button>
          </form>
        </div>

        {/* RIGHT (5 cols): Live Feature Switchboard + Custom AI Features + Announcement */}
        <div className="xl:col-span-5 space-y-5">
          {/* Custom Features Created by AI */}
          <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4 text-emerald-400" />
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300">
                  Fitur Tambahan (Buatan AI)
                </h4>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {registry.customFeatures.length} Modul
              </span>
            </div>

            {registry.customFeatures.length === 0 ? (
              <div className="rounded-xl bg-slate-950/60 border border-dashed border-slate-700 p-4 text-center space-y-1">
                <Layers className="h-6 w-6 text-slate-600 mx-auto" />
                <p className="text-xs font-semibold text-slate-400">Belum ada fitur tambahan.</p>
                <p className="text-[11px] text-slate-500">
                  Minta AI di sebelah kiri untuk membuat fitur baru — akan otomatis muncul di Navbar &amp; Footer.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {registry.customFeatures.map((cf) => (
                  <div
                    key={cf.id}
                    className={`rounded-xl p-3 border transition-all flex items-start justify-between gap-3 ${
                      cf.enabled
                        ? 'bg-emerald-950/25 border-emerald-500/35'
                        : 'bg-slate-950/60 border-slate-800 opacity-70'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-emerald-400 shrink-0">
                        <CustomFeatureIcon icon={cf.icon} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-bold text-white truncate">{cf.menuTitle}</span>
                          {cf.badge && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">
                              {cf.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {cf.blocks.length} blok interaktif · {cf.enabled ? 'Aktif di Menu' : 'Disembunyikan'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleCustomFeature(cf.id)}
                        className="p-1 text-slate-300 hover:text-emerald-400 cursor-pointer"
                        title={cf.enabled ? 'Sembunyikan fitur' : 'Tampilkan fitur'}
                      >
                        {cf.enabled ? (
                          <ToggleRight className="h-5 w-5 text-emerald-400" />
                        ) : (
                          <ToggleLeft className="h-5 w-5 text-slate-500" />
                        )}
                      </button>

                      {confirmDeleteCustomId === cf.id ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomFeature(cf.id)}
                            className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCustomId(null)}
                            className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-[10px] cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCustomId(cf.id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 cursor-pointer"
                          title="Hapus permanen fitur tambahan"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Core Features Switchboard */}
          <div className="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-amber-400" />
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Saklar Fitur Utama (Aktif / Kurangi)
                </h4>
              </div>
              {hasUnsavedRegistry && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/35">
                  Belum Disimpan
                </span>
              )}
            </div>

            <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
              {CORE_FEATURE_META.map((meta) => {
                const isOn = registry.coreFeatures[meta.key];
                return (
                  <div
                    key={meta.key}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-xl border transition-colors ${
                      isOn
                        ? 'bg-slate-950/70 border-slate-800'
                        : 'bg-rose-950/15 border-rose-500/25 opacity-75'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                        {!isOn && <MinusCircle className="h-3 w-3 text-rose-400 shrink-0" />}
                        <span className="truncate">{meta.label}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{meta.description}</div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isOn}
                      onClick={() => handleToggleCore(meta.key)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer shrink-0 ${
                        isOn ? 'bg-emerald-500' : 'bg-slate-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          isOn ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Site Announcement Quick Control */}
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-sky-300 flex items-center gap-1.5">
                  <Megaphone className="h-3.5 w-3.5" />
                  <span>Banner Pengumuman Atas Website</span>
                </span>
                <input
                  type="checkbox"
                  checked={registry.siteAnnouncement.enabled}
                  onChange={(e) => {
                    setRegistry((prev) => ({
                      ...prev,
                      siteAnnouncement: { ...prev.siteAnnouncement, enabled: e.target.checked }
                    }));
                    setHasUnsavedRegistry(true);
                  }}
                  className="h-4 w-4 accent-emerald-500 cursor-pointer"
                />
              </div>
              <input
                type="text"
                maxLength={200}
                value={registry.siteAnnouncement.text}
                onChange={(e) => {
                  setRegistry((prev) => ({
                    ...prev,
                    siteAnnouncement: { ...prev.siteAnnouncement, text: e.target.value }
                  }));
                  setHasUnsavedRegistry(true);
                }}
                placeholder="Teks pengumuman penting (atau minta AI membuatkannya)..."
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            {/* Save & Reset Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {confirmReset ? (
                <div className="inline-flex items-center gap-1.5 text-xs">
                  <span className="text-rose-300 font-semibold">Reset semua?</span>
                  <button
                    type="button"
                    onClick={handleResetRegistry}
                    className="px-2 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Bawaan</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleSaveRegistryManual}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black uppercase tracking-wider cursor-pointer shadow-md"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Simpan Pengaturan Fitur</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
