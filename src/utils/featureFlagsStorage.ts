export type CoreFeatureKey =
  | 'tektok'
  | 'audit'
  | 'gear'
  | 'logistics'
  | 'planner'
  | 'emergency'
  | 'blog'
  | 'eshop'
  | 'visitor'
  | 'ticker'
  | 'footerSocials'
  | 'footerVisitorCounter';

export type CustomFeatureIconKey =
  | 'sparkles'
  | 'compass'
  | 'mountain'
  | 'shield'
  | 'flame'
  | 'camera'
  | 'backpack'
  | 'map'
  | 'heart'
  | 'book'
  | 'calculator'
  | 'bell';

export type CustomFeatureAccent = 'emerald' | 'amber' | 'sky' | 'purple' | 'rose' | 'teal';

export interface CustomFeatureBlockItem {
  title: string;
  detail: string;
  tag?: string;
}

export interface CustomFeatureBlock {
  type: 'cards' | 'checklist' | 'steps' | 'tips';
  title: string;
  items: CustomFeatureBlockItem[];
}

export interface CustomFeatureModule {
  id: string;
  menuTitle: string;
  badge?: string;
  icon: CustomFeatureIconKey;
  accentColor: CustomFeatureAccent;
  heroTitle: string;
  heroSubtitle: string;
  enabled: boolean;
  showInNavbar: boolean;
  showInFooter: boolean;
  blocks: CustomFeatureBlock[];
  createdAt: number;
  createdBy: 'ai' | 'manual';
}

export interface SiteAnnouncementConfig {
  enabled: boolean;
  text: string;
  tone: 'emerald' | 'amber' | 'rose' | 'sky';
}

export interface FeatureRegistryConfig {
  coreFeatures: Record<CoreFeatureKey, boolean>;
  customFeatures: CustomFeatureModule[];
  siteAnnouncement: SiteAnnouncementConfig;
  updatedAt: number;
}

export const CORE_FEATURE_META: {
  key: CoreFeatureKey;
  label: string;
  group: 'menu' | 'pra' | 'ui';
  description: string;
}[] = [
  { key: 'tektok', label: 'Gunung Tektok (1-Day)', group: 'menu', description: 'Direktori 30+ jalur tektok pulang-hari Pulau Jawa' },
  { key: 'blog', label: 'Blog & Berita Gunung', group: 'menu', description: 'Artikel edukasi, tips & berita pendakian' },
  { key: 'eshop', label: 'eShop Gear (Afiliasi)', group: 'menu', description: 'Katalog perlengkapan outdoor official store' },
  { key: 'visitor', label: 'Visitor (Rating & Masukan)', group: 'menu', description: 'Form rating bintang, buku tamu & anti-spam' },
  { key: 'audit', label: '1. Cek Kesiapan (Audit)', group: 'pra', description: 'Evaluasi skor fisik & kelayakan perlengkapan' },
  { key: 'gear', label: '2. Ransel & Beban', group: 'pra', description: 'Kalkulator batas aman berat carrier' },
  { key: 'logistics', label: '3. Logistik & Air', group: 'pra', description: 'Kalkulator liter air & ransum kalori' },
  { key: 'planner', label: '4. Rencana Tim', group: 'pra', description: 'Susunan tugas tim, rundown & pembagian biaya' },
  { key: 'emergency', label: '5. SOP Darurat & SAR', group: 'pra', description: 'Protokol hipotermia, cedera & kontak SAR 115' },
  { key: 'ticker', label: 'Running Text Info Gunung', group: 'ui', description: 'Bar info berjalan status gunung di atas Navbar' },
  { key: 'footerSocials', label: 'Blok Sosmed di Footer', group: 'ui', description: 'Tautan akun sosial media resmi di Footer bawah' },
  { key: 'footerVisitorCounter', label: 'Live Visitor Counter & IP', group: 'ui', description: 'Bar statistik kunjungan & lokasi di Footer atas' }
];

const STORAGE_KEY = 'gunungready_feature_registry_v1';
export const FEATURE_REGISTRY_UPDATED_EVENT = 'gunungready_feature_registry_updated';

export const DEFAULT_FEATURE_REGISTRY: FeatureRegistryConfig = {
  coreFeatures: {
    tektok: true,
    audit: true,
    gear: true,
    logistics: true,
    planner: true,
    emergency: true,
    blog: true,
    eshop: true,
    visitor: true,
    ticker: true,
    footerSocials: true,
    footerVisitorCounter: true
  },
  customFeatures: [],
  siteAnnouncement: {
    enabled: false,
    text: '',
    tone: 'amber'
  },
  updatedAt: Date.now()
};

let memoryCache: FeatureRegistryConfig | null = null;

function notifyUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(FEATURE_REGISTRY_UPDATED_EVENT));
  }
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

export function sanitizeCustomFeature(raw: Partial<CustomFeatureModule>, createdBy: 'ai' | 'manual' = 'ai'): CustomFeatureModule {
  const validIcons: CustomFeatureIconKey[] = [
    'sparkles',
    'compass',
    'mountain',
    'shield',
    'flame',
    'camera',
    'backpack',
    'map',
    'heart',
    'book',
    'calculator',
    'bell'
  ];
  const validAccents: CustomFeatureAccent[] = ['emerald', 'amber', 'sky', 'purple', 'rose', 'teal'];
  const validBlockTypes: CustomFeatureBlock['type'][] = ['cards', 'checklist', 'steps', 'tips'];

  const menuTitle = sanitizeText(raw.menuTitle, 26) || 'Fitur Baru';
  const slugBase = menuTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 20);

  const blocks: CustomFeatureBlock[] = Array.isArray(raw.blocks)
    ? raw.blocks
        .slice(0, 6)
        .map((blk) => ({
          type: validBlockTypes.includes(blk?.type as CustomFeatureBlock['type'])
            ? (blk.type as CustomFeatureBlock['type'])
            : 'cards',
          title: sanitizeText(blk?.title, 80) || 'Informasi Fitur',
          items: Array.isArray(blk?.items)
            ? blk.items
                .slice(0, 12)
                .map((it) => ({
                  title: sanitizeText(it?.title, 90),
                  detail: sanitizeText(it?.detail, 360),
                  tag: sanitizeText(it?.tag, 24) || undefined
                }))
                .filter((it) => it.title || it.detail)
            : []
        }))
        .filter((blk) => blk.items.length > 0)
    : [];

  return {
    id:
      typeof raw.id === 'string' && /^cf_[a-zA-Z0-9_-]{3,40}$/.test(raw.id)
        ? raw.id
        : `cf_${slugBase || 'modul'}_${Date.now().toString(36).slice(-4)}`,
    menuTitle,
    badge: sanitizeText(raw.badge, 12) || undefined,
    icon: validIcons.includes(raw.icon as CustomFeatureIconKey) ? (raw.icon as CustomFeatureIconKey) : 'sparkles',
    accentColor: validAccents.includes(raw.accentColor as CustomFeatureAccent)
      ? (raw.accentColor as CustomFeatureAccent)
      : 'emerald',
    heroTitle: sanitizeText(raw.heroTitle, 90) || menuTitle,
    heroSubtitle: sanitizeText(raw.heroSubtitle, 240) || 'Modul fitur interaktif yang dikelola dari Dashboard Admin.',
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
    showInNavbar: typeof raw.showInNavbar === 'boolean' ? raw.showInNavbar : true,
    showInFooter: typeof raw.showInFooter === 'boolean' ? raw.showInFooter : true,
    blocks:
      blocks.length > 0
        ? blocks
        : [
            {
              type: 'tips',
              title: 'Panduan Utama',
              items: [{ title: menuTitle, detail: 'Konten fitur aktif dan siap digunakan oleh pengunjung.' }]
            }
          ],
    createdAt: Number(raw.createdAt) || Date.now(),
    createdBy: raw.createdBy === 'manual' ? 'manual' : createdBy
  };
}

export function getFeatureRegistry(): FeatureRegistryConfig {
  if (memoryCache !== null) {
    return memoryCache;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FeatureRegistryConfig>;
      const mergedCore: Record<CoreFeatureKey, boolean> = {
        ...DEFAULT_FEATURE_REGISTRY.coreFeatures
      };
      if (parsed.coreFeatures && typeof parsed.coreFeatures === 'object') {
        (Object.keys(mergedCore) as CoreFeatureKey[]).forEach((k) => {
          if (typeof parsed.coreFeatures?.[k] === 'boolean') {
            mergedCore[k] = Boolean(parsed.coreFeatures[k]);
          }
        });
      }

      const customFeatures = Array.isArray(parsed.customFeatures)
        ? parsed.customFeatures.map((cf) => sanitizeCustomFeature(cf, cf.createdBy || 'ai'))
        : [];

      const validTones = ['emerald', 'amber', 'rose', 'sky'] as const;
      const tone = validTones.includes(parsed.siteAnnouncement?.tone as typeof validTones[number])
        ? (parsed.siteAnnouncement!.tone as typeof validTones[number])
        : 'amber';

      memoryCache = {
        coreFeatures: mergedCore,
        customFeatures,
        siteAnnouncement: {
          enabled: Boolean(parsed.siteAnnouncement?.enabled),
          text: sanitizeText(parsed.siteAnnouncement?.text, 200),
          tone
        },
        updatedAt: Number(parsed.updatedAt) || Date.now()
      };
      return memoryCache;
    }
  } catch {
    // ignore storage parse error
  }

  memoryCache = {
    coreFeatures: { ...DEFAULT_FEATURE_REGISTRY.coreFeatures },
    customFeatures: [],
    siteAnnouncement: { ...DEFAULT_FEATURE_REGISTRY.siteAnnouncement },
    updatedAt: Date.now()
  };
  return memoryCache;
}

export function saveFeatureRegistry(next: FeatureRegistryConfig): FeatureRegistryConfig {
  const cleaned: FeatureRegistryConfig = {
    coreFeatures: { ...DEFAULT_FEATURE_REGISTRY.coreFeatures, ...next.coreFeatures },
    customFeatures: (next.customFeatures || []).map((cf) => sanitizeCustomFeature(cf, cf.createdBy)),
    siteAnnouncement: {
      enabled: Boolean(next.siteAnnouncement?.enabled),
      text: sanitizeText(next.siteAnnouncement?.text, 200),
      tone: next.siteAnnouncement?.tone || 'amber'
    },
    updatedAt: Date.now()
  };

  memoryCache = cleaned;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  } catch (err) {
    console.warn('Could not persist feature registry to localStorage:', err);
  }
  notifyUpdated();
  return cleaned;
}

export function resetFeatureRegistry(): FeatureRegistryConfig {
  const fresh: FeatureRegistryConfig = {
    coreFeatures: { ...DEFAULT_FEATURE_REGISTRY.coreFeatures },
    customFeatures: [],
    siteAnnouncement: { ...DEFAULT_FEATURE_REGISTRY.siteAnnouncement },
    updatedAt: Date.now()
  };
  memoryCache = fresh;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // ignore
  }
  notifyUpdated();
  return fresh;
}
