export type LogoEffectType =
  | 'none'
  | 'ambient-glow'
  | 'shimmer-sweep'
  | 'float-gentle'
  | 'pulse-aura'
  | '3d-elevation'
  | 'hover-lift';

export type LogoEffectIntensity = 'soft' | 'medium' | 'strong';

export type LogoSafeMode =
  | 'adaptive-auto'
  | 'safe-plate-light'
  | 'safe-plate-dark'
  | 'glass-universal'
  | 'contrast-halo'
  | 'none';

export type LogoSafeScope = 'emblem-only' | 'full-lockup';

export type LogoImageColorMode =
  | 'original'
  | 'auto-invert-on-dark'
  | 'auto-invert-on-light'
  | 'vivid-boost';

export type LogoFrameShape = 'rounded-xl' | 'rounded-2xl' | 'rounded-full' | 'none';

export interface LogoConfig {
  logoUrl: string; // empty = default '/images/gunung-ready-logo.png'
  badgeLogoUrl: string; // empty = uses logoUrl if custom, else '/assets/aistudio/Untitled_design_16ea4ec2.png'
  brandPrimary: string;
  brandSecondary: string;
  taglineText: string;
  showBrandText: boolean;
  showTagline: boolean;
  logoScale: number; // 0.75 to 1.35
  effect: LogoEffectType;
  effectColor: string; // hex color for glow/aura
  effectIntensity: LogoEffectIntensity;
  safeMode: LogoSafeMode;
  safeScope: LogoSafeScope;
  frameShape: LogoFrameShape;
  autoSafeTextColor: boolean;
  textStrokeEnabled: boolean;
  imageColorMode: LogoImageColorMode;
  updatedAt: number;
}

export interface SaveLogoResult {
  config: LogoConfig;
  persistedToLocalStorage: boolean;
  persistedToIndexedDB: boolean;
}

export const DEFAULT_EMBLEM_LOGO_PATH = '/images/gunung-ready-logo.png';
export const DEFAULT_BADGE_LOGO_PATH = '/assets/aistudio/Untitled_design_16ea4ec2.png';

const STORAGE_KEY = 'gunungready_logo_config_v1';
const IDB_NAME = 'gunungready_logo_db';
const IDB_VERSION = 1;
const IDB_STORE = 'logo_config';
const IDB_RECORD_KEY = 'active_logo_config';
export const LOGO_CONFIG_UPDATED_EVENT = 'gunungready_logo_config_updated';

export const DEFAULT_LOGO_CONFIG: LogoConfig = {
  logoUrl: '',
  badgeLogoUrl: '',
  brandPrimary: 'GUNUNG',
  brandSecondary: 'READY',
  taglineText: 'INFORMASI AKURAT LANGKAH SELAMAT',
  showBrandText: true,
  showTagline: true,
  logoScale: 1,
  effect: 'ambient-glow',
  effectColor: '#10b981',
  effectIntensity: 'soft',
  safeMode: 'adaptive-auto',
  safeScope: 'emblem-only',
  frameShape: 'rounded-xl',
  autoSafeTextColor: true,
  textStrokeEnabled: true,
  imageColorMode: 'original',
  updatedAt: 0
};

let memoryCache: LogoConfig | null = null;

function notifyUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(LOGO_CONFIG_UPDATED_EVENT));
  }
}

export function syncDocumentFavicon(config: LogoConfig): void {
  if (typeof document === 'undefined') return;
  try {
    const href = config.logoUrl || DEFAULT_EMBLEM_LOGO_PATH;
    const iconLinks = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"], link[rel="apple-touch-icon"]');
    iconLinks.forEach((link) => {
      if (link.href !== href) {
        link.href = href;
      }
    });
  } catch {
    // ignore favicon update errors
  }
}

export function isSafeLogoSource(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return true; // empty means use default built-in logo
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  if (
    /^data:image\/(png|jpeg|jpg|webp|gif|avif|bmp|x-icon|vnd\.microsoft\.icon|svg\+xml)(?:;charset=[^;,]+)?;base64,[a-zA-Z0-9+/=\s]+$/i.test(
      trimmed
    )
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeHexColor(hex: string, fallback = '#10b981'): string {
  const clean = (hex || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
    return (
      '#' +
      clean
        .slice(1)
        .split('')
        .map((c) => c + c)
        .join('')
        .toLowerCase()
    );
  }
  return fallback;
}

export function hexToRgba(hex: string, alpha: number): string {
  const safe = sanitizeHexColor(hex);
  const r = parseInt(safe.slice(1, 3), 16);
  const g = parseInt(safe.slice(3, 5), 16);
  const b = parseInt(safe.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function normalizeLogoConfig(raw: Partial<LogoConfig> | null | undefined): LogoConfig {
  const src = raw || {};
  const logoUrl = typeof src.logoUrl === 'string' && isSafeLogoSource(src.logoUrl) ? src.logoUrl.trim() : '';
  const rawBadgeUrl =
    typeof src.badgeLogoUrl === 'string' && isSafeLogoSource(src.badgeLogoUrl) ? src.badgeLogoUrl.trim() : '';
  // Deduplicate identical data URLs to halve storage footprint
  const badgeLogoUrl = rawBadgeUrl && rawBadgeUrl !== logoUrl ? rawBadgeUrl : '';

  const validEffects: LogoEffectType[] = [
    'none',
    'ambient-glow',
    'shimmer-sweep',
    'float-gentle',
    'pulse-aura',
    '3d-elevation',
    'hover-lift'
  ];
  const validIntensities: LogoEffectIntensity[] = ['soft', 'medium', 'strong'];
  const validSafeModes: LogoSafeMode[] = [
    'adaptive-auto',
    'safe-plate-light',
    'safe-plate-dark',
    'glass-universal',
    'contrast-halo',
    'none'
  ];
  const validScopes: LogoSafeScope[] = ['emblem-only', 'full-lockup'];
  const validColorModes: LogoImageColorMode[] = [
    'original',
    'auto-invert-on-dark',
    'auto-invert-on-light',
    'vivid-boost'
  ];
  const validShapes: LogoFrameShape[] = ['rounded-xl', 'rounded-2xl', 'rounded-full', 'none'];

  const scaleNum = Number(src.logoScale);
  const safeScale = Number.isFinite(scaleNum) ? Math.min(1.35, Math.max(0.75, scaleNum)) : 1;

  return {
    logoUrl,
    badgeLogoUrl,
    brandPrimary:
      typeof src.brandPrimary === 'string' ? src.brandPrimary.slice(0, 28) : DEFAULT_LOGO_CONFIG.brandPrimary,
    brandSecondary:
      typeof src.brandSecondary === 'string' ? src.brandSecondary.slice(0, 28) : DEFAULT_LOGO_CONFIG.brandSecondary,
    taglineText:
      typeof src.taglineText === 'string' ? src.taglineText.slice(0, 64) : DEFAULT_LOGO_CONFIG.taglineText,
    showBrandText: typeof src.showBrandText === 'boolean' ? src.showBrandText : DEFAULT_LOGO_CONFIG.showBrandText,
    showTagline: typeof src.showTagline === 'boolean' ? src.showTagline : DEFAULT_LOGO_CONFIG.showTagline,
    logoScale: safeScale,
    effect: validEffects.includes(src.effect as LogoEffectType)
      ? (src.effect as LogoEffectType)
      : DEFAULT_LOGO_CONFIG.effect,
    effectColor: sanitizeHexColor(src.effectColor || DEFAULT_LOGO_CONFIG.effectColor),
    effectIntensity: validIntensities.includes(src.effectIntensity as LogoEffectIntensity)
      ? (src.effectIntensity as LogoEffectIntensity)
      : DEFAULT_LOGO_CONFIG.effectIntensity,
    safeMode: validSafeModes.includes(src.safeMode as LogoSafeMode)
      ? (src.safeMode as LogoSafeMode)
      : DEFAULT_LOGO_CONFIG.safeMode,
    safeScope: validScopes.includes(src.safeScope as LogoSafeScope)
      ? (src.safeScope as LogoSafeScope)
      : DEFAULT_LOGO_CONFIG.safeScope,
    frameShape: validShapes.includes(src.frameShape as LogoFrameShape)
      ? (src.frameShape as LogoFrameShape)
      : DEFAULT_LOGO_CONFIG.frameShape,
    autoSafeTextColor:
      typeof src.autoSafeTextColor === 'boolean' ? src.autoSafeTextColor : DEFAULT_LOGO_CONFIG.autoSafeTextColor,
    textStrokeEnabled:
      typeof src.textStrokeEnabled === 'boolean' ? src.textStrokeEnabled : DEFAULT_LOGO_CONFIG.textStrokeEnabled,
    imageColorMode: validColorModes.includes(src.imageColorMode as LogoImageColorMode)
      ? (src.imageColorMode as LogoImageColorMode)
      : DEFAULT_LOGO_CONFIG.imageColorMode,
    updatedAt: Number(src.updatedAt) || 0
  };
}

// --- IndexedDB Persistence Layer (Immune to 5MB localStorage quota) ---

function openLogoIDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveLogoConfigToIDB(config: LogoConfig): Promise<boolean> {
  try {
    const db = await openLogoIDB();
    if (!db) return false;
    return await new Promise<boolean>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(config, IDB_RECORD_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

async function readLogoConfigFromIDB(): Promise<LogoConfig | null> {
  try {
    const db = await openLogoIDB();
    if (!db) return null;
    return await new Promise<LogoConfig | null>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_RECORD_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(normalizeLogoConfig(req.result as Partial<LogoConfig>));
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

function pruneObsoleteLocalStorageKeys(): void {
  try {
    const obsoleteKeys = [
      'gunungready_crud_mountains_v1',
      'gunungready_crud_mountains_v2',
      'gunungready_crud_tektok_v1',
      'gunungready_crud_gear_v1',
      'gunungready_crud_questions_v1'
    ];
    for (const k of obsoleteKeys) {
      localStorage.removeItem(k);
    }
  } catch {
    // ignore
  }
}

function persistToLocalStorageWithRecovery(config: LogoConfig): boolean {
  const serialized = JSON.stringify(config);
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch {
    // Attempt 1: clear obsolete keys and retry
    pruneObsoleteLocalStorageKeys();
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      return true;
    } catch {
      // Attempt 2: save lightweight metadata (without heavy base64) so non-image settings still load synchronously
      // while IndexedDB holds the full base64 logo safely
      try {
        const lightweight: LogoConfig = {
          ...config,
          logoUrl: config.logoUrl.startsWith('data:') ? '' : config.logoUrl,
          badgeLogoUrl: config.badgeLogoUrl.startsWith('data:') ? '' : config.badgeLogoUrl
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweight));
      } catch {
        // ignore if localStorage is completely full; IndexedDB still holds the full record
      }
      return false;
    }
  }
}

export function getLogoConfig(forceReloadFromStorage = false): LogoConfig {
  if (!forceReloadFromStorage && memoryCache !== null) {
    return memoryCache;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LogoConfig>;
      const normalized = normalizeLogoConfig(parsed);
      // If memoryCache already has a richer IndexedDB-hydrated logo with same/newer timestamp, preserve its image
      if (
        !forceReloadFromStorage &&
        memoryCache &&
        memoryCache.updatedAt >= normalized.updatedAt &&
        memoryCache.logoUrl &&
        !normalized.logoUrl
      ) {
        return memoryCache;
      }
      memoryCache = normalized;
      return memoryCache;
    }
  } catch {
    // ignore storage errors
  }

  memoryCache = { ...DEFAULT_LOGO_CONFIG };
  return memoryCache;
}

/**
 * Hydrate logo config from IndexedDB on startup (recovers custom uploaded logo even when localStorage quota is full)
 */
export async function hydrateLogoConfigFromIDB(): Promise<LogoConfig> {
  const localCurrent = getLogoConfig(true);
  const idbRecord = await readLogoConfigFromIDB();

  if (idbRecord) {
    const idbIsNewerOrRicher =
      idbRecord.updatedAt > localCurrent.updatedAt ||
      (idbRecord.updatedAt === localCurrent.updatedAt && Boolean(idbRecord.logoUrl) && !localCurrent.logoUrl) ||
      (localCurrent.updatedAt === 0 && idbRecord.updatedAt > 0);

    if (idbIsNewerOrRicher) {
      memoryCache = idbRecord;
      // Opportunistically keep localStorage in sync if space allows
      persistToLocalStorageWithRecovery(idbRecord);
      syncDocumentFavicon(idbRecord);
      notifyUpdated();
      return idbRecord;
    }
  }

  syncDocumentFavicon(localCurrent);
  return localCurrent;
}

export function saveLogoConfig(config: Partial<LogoConfig>): LogoConfig {
  const normalized = normalizeLogoConfig({ ...config, updatedAt: Date.now() });
  memoryCache = normalized;
  persistToLocalStorageWithRecovery(normalized);
  void saveLogoConfigToIDB(normalized);
  syncDocumentFavicon(normalized);
  notifyUpdated();
  return normalized;
}

export async function saveLogoConfigAsync(config: Partial<LogoConfig>): Promise<SaveLogoResult> {
  const normalized = normalizeLogoConfig({ ...config, updatedAt: Date.now() });
  memoryCache = normalized;
  const persistedToLocalStorage = persistToLocalStorageWithRecovery(normalized);
  const persistedToIndexedDB = await saveLogoConfigToIDB(normalized);
  syncDocumentFavicon(normalized);
  notifyUpdated();
  return {
    config: normalized,
    persistedToLocalStorage,
    persistedToIndexedDB
  };
}

export function resetLogoConfig(): LogoConfig {
  const fresh: LogoConfig = { ...DEFAULT_LOGO_CONFIG, updatedAt: Date.now() };
  memoryCache = fresh;
  persistToLocalStorageWithRecovery(fresh);
  void saveLogoConfigToIDB(fresh);
  syncDocumentFavicon(fresh);
  notifyUpdated();
  return fresh;
}

export async function resetLogoConfigAsync(): Promise<LogoConfig> {
  const fresh: LogoConfig = { ...DEFAULT_LOGO_CONFIG, updatedAt: Date.now() };
  memoryCache = fresh;
  persistToLocalStorageWithRecovery(fresh);
  await saveLogoConfigToIDB(fresh);
  syncDocumentFavicon(fresh);
  notifyUpdated();
  return fresh;
}

/**
 * Resize and compress uploaded logo file while preserving alpha transparency (PNG/WebP/SVG).
 * Keeps output compact (~20-120 KB) so it persists cleanly in both localStorage and IndexedDB.
 */
export async function optimizeLogoFileToDataUrl(file: File, maxDimension = 384): Promise<string> {
  // For SVG files, read as data URL directly (rendered safely via <img>, never inline HTML)
  if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    if (file.size > 512 * 1024) {
      throw new Error('Ukuran file SVG terlalu besar (maksimal 500 KB).');
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        if (!res.startsWith('data:image/svg+xml;base64,')) {
          reject(new Error('Format SVG tidak valid.'));
          return;
        }
        resolve(res);
      };
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.readAsDataURL(file);
    });
  }

  // Raster images (PNG, WebP, JPG, GIF): resize onto transparent canvas & export compact WebP/PNG preserving alpha
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context tidak tersedia.'));
          return;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try {
          // Prefer WebP (preserves full alpha transparency at 3-5x smaller size than PNG)
          const webpUrl = canvas.toDataURL('image/webp', 0.88);
          if (webpUrl.startsWith('data:image/webp;base64,') && webpUrl.length <= 220_000) {
            resolve(webpUrl);
            return;
          }
          // Try slightly lower WebP quality if still large
          if (webpUrl.startsWith('data:image/webp;base64,')) {
            const compactWebp = canvas.toDataURL('image/webp', 0.78);
            if (compactWebp.startsWith('data:image/webp;base64,')) {
              resolve(compactWebp);
              return;
            }
          }
          // Fallback to PNG for browsers without WebP canvas encoding
          resolve(canvas.toDataURL('image/png'));
        } catch {
          reject(new Error('Gagal memproses gambar logo.'));
        }
      };
      img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
      img.src = String(event.target?.result || '');
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

// Auto-hydrate from IndexedDB when running in browser
if (typeof window !== 'undefined') {
  void hydrateLogoConfigFromIDB();
}
