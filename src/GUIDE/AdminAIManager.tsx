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
  X,
  Newspaper,
  ShoppingBag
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
import { useData } from './DataContext';
import { BLOG_CATEGORIES, BlogCategory, BlogPost } from '../data/blogPosts';
import { EShopItem, JacketType } from '../data/eshopData';

interface AIBlogPostDraft {
  title?: string;
  category?: string;
  mountainId?: string;
  mountainName?: string;
  summary?: string;
  content?: string;
  coverImage?: string;
  author?: string;
  readTimeMinutes?: number;
  tags?: string[];
  isFeatured?: boolean;
}

interface AIEShopProductDraft {
  name?: string;
  brand?: string;
  category?: string;
  categoryLabel?: string;
  jacketType?: string;
  typeDetail?: string;
  price?: number;
  originalPrice?: number;
  discountPercent?: number;
  rating?: number;
  reviewsCount?: number;
  image?: string;
  badge?: string;
  description?: string;
  specs?: string[];
  affiliateUrl?: string;
  storePlatform?: string;
  inStock?: boolean;
}

interface AdminAIAction {
  type:
    | 'toggle_core_feature'
    | 'add_custom_feature'
    | 'remove_custom_feature'
    | 'update_logo_config'
    | 'update_social_config'
    | 'update_site_announcement'
    | 'select_theme_preset'
    | 'create_blog_post'
    | 'add_eshop_product';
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
  blogPost?: AIBlogPostDraft;
  eshopProduct?: AIEShopProductDraft;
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

const VALID_BLOG_CATEGORIES: BlogCategory[] = [
  'karhutla',
  'mitos',
  'fakta',
  'sejarah',
  'flora_fauna',
  'tips'
];

const VALID_JACKET_TYPES: JacketType[] = [
  'Waterproof Hardshell',
  'Windproof Windbreaker',
  'Down Jacket (Bulu Angsa)',
  'Thermal Fleece',
  'Softshell All-Weather'
];

const VALID_STORE_PLATFORMS: EShopItem['storePlatform'][] = [
  'Shopee Official',
  'Tokopedia Official',
  'Brand Official Store',
  'Lazada Mall'
];

const BLOG_CATEGORY_DEFAULT_IMAGES: Record<BlogCategory, string> = {
  karhutla: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1200&q=80',
  mitos: '/images/mountains/lawu.jpg',
  fakta: '/images/mountains/rinjani.jpg',
  sejarah: '/images/mountains/semeru.jpg',
  flora_fauna: '/images/mountains/merbabu.jpg',
  tips: '/images/mountains/prau.jpg'
};

const ESHOP_CATEGORY_DEFAULT_IMAGES: Record<string, string> = {
  backpack: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
  jacket: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80',
  sepatu: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80',
  tenda: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
  tracking_pole: 'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80',
  topi: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80',
  accessories: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=800&q=80'
};

const VERIFIED_LOCAL_MOUNTAIN_PATHS = new Set([
  '/images/mountains/rinjani.jpg',
  '/images/mountains/semeru.jpg',
  '/images/mountains/bromo.jpg',
  '/images/mountains/merbabu.jpg',
  '/images/mountains/lawu.jpg',
  '/images/mountains/arjuno.jpg',
  '/images/mountains/prau.jpg',
  '/images/mountains/gede.jpg',
  '/images/mountains/slamet.jpg',
  '/images/mountains/sumbing.jpg',
  '/images/mountains/sindoro.jpg',
  '/images/mountains/kerinci.jpg',
  '/images/mountains/ijen.jpg',
  '/images/mountains/ciremai.jpg',
  '/images/mountains/papandayan.jpg'
]);

const VERIFIED_IMAGE_URLS = new Set([
  ...Object.values(BLOG_CATEGORY_DEFAULT_IMAGES),
  ...Object.values(ESHOP_CATEGORY_DEFAULT_IMAGES),
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1525811902-f2342640856e?auto=format&fit=crop&w=800&q=80'
]);

function resolveSafeHttpsUrl(rawUrl: string | undefined, fallbackUrl: string): string {
  const candidate = (rawUrl || '').trim();
  if (/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(candidate)) {
    return candidate;
  }
  return fallbackUrl;
}

function resolveSafeCatalogImage(
  rawUrl: string | undefined,
  fallbackUrl: string,
  adminPromptText: string
): string {
  const candidate = (rawUrl || '').trim();
  if (!candidate) return fallbackUrl;
  if (VERIFIED_LOCAL_MOUNTAIN_PATHS.has(candidate) || VERIFIED_IMAGE_URLS.has(candidate)) {
    return candidate;
  }
  if (
    adminPromptText.includes(candidate) &&
    (/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(candidate) || candidate.startsWith('/images/'))
  ) {
    return candidate;
  }
  return fallbackUrl;
}

const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  {
    label: '📰 Posting Berita Gunung Terbaru',
    prompt:
      'Buatkan dan terbitkan artikel berita baru di Blog kategori warta & mitigasi (karhutla/tips) tentang kewaspadaan kebakaran hutan dan badai gunung di musim peralihan untuk pendaki Gunung Merbabu & Rinjani.'
  },
  {
    label: '🛍️ Tambah Produk Jaket ke eShop',
    prompt:
      'Tambahkan produk baru ke eShop Gear: Jaket Waterproof EIGER Storm Shield 3L untuk pendakian hujan badai, harga promo Rp 899.000 (harga normal Rp 1.050.000), lengkap dengan spesifikasi teknis.'
  },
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
  const {
    mountains,
    blogPosts,
    addBlogPost,
    eshopItems,
    eshopCategories,
    eshopBrands,
    addEShopItem,
    addEShopCategory,
    addEShopBrand
  } = useData();

  const [registry, setRegistry] = useState<FeatureRegistryConfig>(() => getFeatureRegistry());
  const [hasUnsavedRegistry, setHasUnsavedRegistry] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteCustomId, setConfirmDeleteCustomId] = useState<string | null>(null);

  const [promptInput, setPromptInput] = useState('');
  const [lastSubmittedPrompt, setLastSubmittedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'ai-welcome',
      role: 'ai',
      text: 'Halo Admin! Saya Asisten AI Pengatur Aplikasi. Ketik perintah untuk menerbitkan berita/artikel ke Blog, menambahkan produk gear ke eShop, menambah fitur interaktif baru (langsung tampil di Navbar & Footer), menonaktifkan/mengurangi fitur, atau mengubah tema, logo, sosmed, dan banner pengumuman.',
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
      })),
      blogSummary: {
        totalPosts: blogPosts.length,
        availableCategories: BLOG_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
        recentTitles: blogPosts.slice(0, 6).map((b) => b.title)
      },
      availableMountains: mountains.slice(0, 40).map((m) => ({
        id: m.id,
        name: m.name,
        location: m.location
      })),
      eshopSummary: {
        totalProducts: eshopItems.length,
        availableEshopCategories: eshopCategories
          .filter((c) => c.id !== 'all')
          .map((c) => ({ id: c.id, label: c.label })),
        availableEshopBrands: eshopBrands.filter((b) => b !== 'Semua Brand')
      }
    };
  };

  const handleSendCommand = async (customPrompt?: string) => {
    const text = (customPrompt ?? promptInput).trim();
    if (!text || isLoading) return;

    setLastSubmittedPrompt(text);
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
        case 'create_blog_post': {
          const bp = action.blogPost;
          if (bp && bp.title?.trim() && bp.summary?.trim() && bp.content?.trim()) {
            const rawCat = (bp.category || '').trim().toLowerCase() as BlogCategory;
            const category: BlogCategory = VALID_BLOG_CATEGORIES.includes(rawCat) ? rawCat : 'fakta';
            const catMeta = BLOG_CATEGORIES.find((c) => c.id === category);

            const matchedMountain = bp.mountainId
              ? mountains.find((m) => m.id === bp.mountainId)
              : undefined;
            const mountainFallbackImg = matchedMountain?.image;
            const fallbackCover =
              mountainFallbackImg ||
              BLOG_CATEGORY_DEFAULT_IMAGES[category] ||
              '/images/mountains/rinjani.jpg';

            const coverImage = resolveSafeCatalogImage(
              bp.coverImage,
              fallbackCover,
              lastSubmittedPrompt
            );

            const cleanTitle = bp.title.trim().slice(0, 180);
            const cleanContent = bp.content.trim();
            const wordCount = cleanContent.split(/\s+/).filter(Boolean).length;
            const estimatedMinutes = Math.max(1, Math.min(30, Math.round(bp.readTimeMinutes || Math.ceil(wordCount / 180))));

            const slug =
              cleanTitle
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '') || `berita-${Date.now()}`;

            const nowFormatted = new Intl.DateTimeFormat('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            }).format(new Date());

            const cleanTags = Array.isArray(bp.tags)
              ? bp.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 6)
              : ['GunungReady', catMeta?.label || 'Pendakian'];

            const newPost: BlogPost = {
              id: `post-ai-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
              title: cleanTitle,
              slug,
              category,
              categoryLabel: catMeta?.label || 'Fakta Menarik',
              mountainId: matchedMountain?.id || undefined,
              mountainName:
                bp.mountainName?.trim() ||
                (matchedMountain ? `${matchedMountain.name} (${matchedMountain.location})` : undefined),
              summary: bp.summary.trim().slice(0, 400),
              content: cleanContent,
              coverImage,
              author: bp.author?.trim() || 'Tim Redaksi GunungReady',
              publishedAt: nowFormatted,
              readTimeMinutes: estimatedMinutes,
              tags: cleanTags.length > 0 ? cleanTags : ['Pendakian', 'Gunung Indonesia'],
              isFeatured: Boolean(bp.isFeatured)
            };

            addBlogPost(newPost);
            if (!nextRegistry.coreFeatures.blog) {
              nextRegistry.coreFeatures.blog = true;
              registryChanged = true;
            }
            appliedCount++;
          }
          break;
        }
        case 'add_eshop_product': {
          const ep = action.eshopProduct;
          if (ep && ep.name?.trim() && ep.brand?.trim() && ep.description?.trim()) {
            const rawCat = (ep.category || 'accessories')
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9_]+/g, '_')
              .replace(/^_+|_+$/g, '') || 'accessories';

            const existingCat = eshopCategories.find(
              (c) =>
                c.id === rawCat ||
                c.label.toLowerCase() === (ep.categoryLabel || ep.category || '').trim().toLowerCase()
            );
            const resolvedCategoryId = existingCat?.id || rawCat;
            if (!existingCat) {
              addEShopCategory({
                id: resolvedCategoryId,
                label: (ep.categoryLabel || ep.category || 'Kategori Baru').trim(),
                icon: 'ShoppingBag'
              });
            }

            const cleanBrand = ep.brand.trim().slice(0, 60);
            if (cleanBrand.toLowerCase() !== 'semua brand') {
              addEShopBrand(cleanBrand);
            }

            const numericPrice = Math.max(1000, Math.round(Number(ep.price) || 150000));
            const rawOriginal = Number(ep.originalPrice) || 0;
            const originalPrice = rawOriginal > numericPrice ? Math.round(rawOriginal) : undefined;
            const discountPercent = originalPrice
              ? Math.max(
                  1,
                  Math.min(
                    85,
                    Math.round(
                      Number(ep.discountPercent) ||
                        ((originalPrice - numericPrice) / originalPrice) * 100
                    )
                  )
                )
              : undefined;

            const jacketType =
              resolvedCategoryId === 'jacket' &&
              ep.jacketType &&
              VALID_JACKET_TYPES.includes(ep.jacketType as JacketType)
                ? (ep.jacketType as JacketType)
                : resolvedCategoryId === 'jacket'
                  ? 'Waterproof Hardshell'
                  : undefined;

            const storePlatform = VALID_STORE_PLATFORMS.includes(
              ep.storePlatform as EShopItem['storePlatform']
            )
              ? (ep.storePlatform as EShopItem['storePlatform'])
              : 'Shopee Official';

            const fallbackAffiliateUrl = `https://shopee.co.id/search?keyword=${encodeURIComponent(
              `${cleanBrand} ${ep.name.trim()}`.slice(0, 60)
            )}`;
            const affiliateUrl = resolveSafeHttpsUrl(ep.affiliateUrl, fallbackAffiliateUrl);

            const fallbackProductImage =
              ESHOP_CATEGORY_DEFAULT_IMAGES[resolvedCategoryId] ||
              ESHOP_CATEGORY_DEFAULT_IMAGES.accessories;
            const productImage = resolveSafeCatalogImage(
              ep.image,
              fallbackProductImage,
              lastSubmittedPrompt
            );

            const cleanSpecs = Array.isArray(ep.specs)
              ? ep.specs.map((s) => String(s).trim()).filter(Boolean).slice(0, 8)
              : [];

            const newItem: EShopItem = {
              id: `eshop-ai-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
              name: ep.name.trim().slice(0, 140),
              brand: cleanBrand,
              category: resolvedCategoryId,
              jacketType,
              typeDetail: ep.typeDetail?.trim().slice(0, 120) || 'Perlengkapan Outdoor Berkualitas',
              price: numericPrice,
              originalPrice,
              discountPercent,
              rating: Math.max(4.0, Math.min(5.0, Number(ep.rating) || 4.8)),
              reviewsCount: Math.max(1, Math.round(Number(ep.reviewsCount) || 120)),
              image: productImage,
              images: [productImage],
              sliderConfig: {
                speedSeconds: 3,
                aspectRatio: '4/3',
                captions: [ep.name.trim().slice(0, 60)]
              },
              badge: ep.badge?.trim().slice(0, 40) || '✨ Rekomendasi AI',
              description: ep.description.trim().slice(0, 800),
              specs:
                cleanSpecs.length > 0
                  ? cleanSpecs
                  : ['Material tangguh standar pendakian gunung Indonesia', 'Desain ergonomis & siap ekspedisi'],
              affiliateUrl,
              storePlatform,
              inStock: ep.inStock ?? true
            };

            addEShopItem(newItem);
            if (!nextRegistry.coreFeatures.eshop) {
              nextRegistry.coreFeatures.eshop = true;
              registryChanged = true;
            }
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
      case 'create_blog_post':
        return { label: '📰 Terbitkan Blog', cls: 'bg-orange-500/20 text-orange-300 border-orange-500/40' };
      case 'add_eshop_product':
        return { label: '🛍️ Tambah eShop', cls: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' };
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
              Perintahkan AI dengan bahasa sehari-hari untuk <strong className="text-orange-300">membuat &amp; menerbitkan berita Blog</strong>, <strong className="text-cyan-300">menambahkan produk gear ke eShop</strong>, <strong className="text-emerald-300">menambah fitur interaktif baru</strong>, <strong className="text-amber-300">mengurangi / menyembunyikan fitur</strong>, atau mengatur tema, logo, sosmed, dan banner pengumuman — setiap rencana dapat ditinjau sebelum disimpan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-mono text-slate-300">
              Fitur Utama: <strong className="text-emerald-400">{enabledCoreCount}/{totalCoreCount}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-purple-500/30 text-xs font-mono text-purple-200">
              Kustom AI: <strong className="text-purple-300">{registry.customFeatures.length}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-orange-500/30 text-xs font-mono text-orange-200">
              Blog: <strong className="text-orange-300">{blogPosts.length}</strong>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs font-mono text-cyan-200">
              eShop: <strong className="text-cyan-300">{eshopItems.length}</strong>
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
                                {act.type === 'create_blog_post' && act.blogPost && (
                                  <div className="text-[11px] text-orange-200 bg-orange-950/40 border border-orange-500/25 rounded-md px-2.5 py-1.5 space-y-0.5">
                                    <div className="flex items-center gap-1.5 font-bold text-orange-300">
                                      <Newspaper className="h-3.5 w-3.5 shrink-0" />
                                      <span className="line-clamp-1">{act.blogPost.title}</span>
                                    </div>
                                    <div className="text-[10px] text-slate-300">
                                      Kategori: <strong className="uppercase">{act.blogPost.category || 'fakta'}</strong>
                                      {act.blogPost.mountainName ? ` · ${act.blogPost.mountainName}` : ''} ·{' '}
                                      {act.blogPost.readTimeMinutes || 5} menit baca
                                    </div>
                                  </div>
                                )}
                                {act.type === 'add_eshop_product' && act.eshopProduct && (
                                  <div className="text-[11px] text-cyan-200 bg-cyan-950/40 border border-cyan-500/25 rounded-md px-2.5 py-1.5 space-y-0.5">
                                    <div className="flex items-center gap-1.5 font-bold text-cyan-300">
                                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                                      <span className="line-clamp-1">{act.eshopProduct.name}</span>
                                    </div>
                                    <div className="text-[10px] text-slate-300">
                                      Brand: <strong>{act.eshopProduct.brand}</strong> · Harga:{' '}
                                      <strong className="text-emerald-300">
                                        Rp {(Number(act.eshopProduct.price) || 0).toLocaleString('id-ID')}
                                      </strong>{' '}
                                      · {act.eshopProduct.storePlatform || 'Shopee Official'}
                                    </div>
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
              placeholder="Ketik perintah AI (cth: Posting berita gunung, Tambah produk ke eShop, Tambah fitur baru, atau Sembunyikan fitur)..."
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
