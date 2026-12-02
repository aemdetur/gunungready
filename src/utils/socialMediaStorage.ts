export type SocialMediaPlatformKey =
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'x'
  | 'youtube'
  | 'threads'
  | 'whatsapp'
  | 'telegram'
  | 'website';

export interface SocialMediaItem {
  id: string;
  platform: SocialMediaPlatformKey;
  label: string;
  handle: string;
  url: string;
  enabled: boolean;
  isCustom?: boolean;
}

export interface SocialMediaConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  items: SocialMediaItem[];
  updatedAt: number;
}

const STORAGE_KEY = 'gunungready_social_media_v1';
export const SOCIAL_MEDIA_UPDATED_EVENT = 'gunungready_social_media_updated';

export const DEFAULT_SOCIAL_MEDIA_CONFIG: SocialMediaConfig = {
  sectionTitle: 'Ikuti Sosial Media Resmi Kami',
  sectionSubtitle: 'Update kondisi jalur pendakian, status PVMBG, tips keselamatan & jadwal open trip',
  updatedAt: Date.now(),
  items: [
    {
      id: 'sm-instagram',
      platform: 'instagram',
      label: 'Instagram',
      handle: '@gunungready.id',
      url: 'https://instagram.com/gunungready.id',
      enabled: true
    },
    {
      id: 'sm-facebook',
      platform: 'facebook',
      label: 'Facebook',
      handle: 'GunungReady Indonesia',
      url: 'https://facebook.com/gunungready.id',
      enabled: true
    },
    {
      id: 'sm-tiktok',
      platform: 'tiktok',
      label: 'TikTok',
      handle: '@gunungready.id',
      url: 'https://tiktok.com/@gunungready.id',
      enabled: true
    },
    {
      id: 'sm-x',
      platform: 'x',
      label: 'X (Twitter)',
      handle: '@gunungready_id',
      url: 'https://x.com/gunungready_id',
      enabled: true
    },
    {
      id: 'sm-youtube',
      platform: 'youtube',
      label: 'YouTube',
      handle: 'GunungReady Official',
      url: 'https://youtube.com/@gunungready',
      enabled: true
    },
    {
      id: 'sm-threads',
      platform: 'threads',
      label: 'Threads',
      handle: '@gunungready.id',
      url: 'https://threads.net/@gunungready.id',
      enabled: false
    },
    {
      id: 'sm-whatsapp',
      platform: 'whatsapp',
      label: 'WhatsApp Channel',
      handle: 'Saluran Info Gunung',
      url: '',
      enabled: false
    },
    {
      id: 'sm-telegram',
      platform: 'telegram',
      label: 'Telegram',
      handle: '@gunungready_info',
      url: '',
      enabled: false
    }
  ]
};

let memoryCache: SocialMediaConfig | null = null;

function notifyUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SOCIAL_MEDIA_UPDATED_EVENT));
  }
}

/**
 * Sanitize and validate URL so only safe http(s) URLs are ever rendered in href.
 * Also supports converting plain handles (e.g., "@myaccount") into valid platform URLs.
 */
export function normalizeSocialUrl(raw: string, platform: SocialMediaPlatformKey): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';

  // Explicitly reject dangerous URI schemes
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return '';
  }

  // If already starts with http:// or https://, validate with URL constructor
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
    } catch {
      return '';
    }
    return '';
  }

  // If it looks like a domain (e.g., instagram.com/abc or www.fb.com/abc)
  if (/^(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/|$)/.test(trimmed)) {
    try {
      const parsed = new URL(`https://${trimmed}`);
      return parsed.toString();
    } catch {
      return '';
    }
  }

  // Otherwise treat as a handle/username and build platform URL
  const cleanHandle = trimmed.replace(/^@+/, '').replace(/\s+/g, '');
  if (!cleanHandle) return '';

  switch (platform) {
    case 'instagram':
      return `https://instagram.com/${encodeURIComponent(cleanHandle)}`;
    case 'facebook':
      return `https://facebook.com/${encodeURIComponent(cleanHandle)}`;
    case 'tiktok':
      return `https://tiktok.com/@${encodeURIComponent(cleanHandle)}`;
    case 'x':
      return `https://x.com/${encodeURIComponent(cleanHandle)}`;
    case 'youtube':
      return `https://youtube.com/@${encodeURIComponent(cleanHandle)}`;
    case 'threads':
      return `https://threads.net/@${encodeURIComponent(cleanHandle)}`;
    case 'telegram':
      return `https://t.me/${encodeURIComponent(cleanHandle)}`;
    case 'whatsapp': {
      const digits = cleanHandle.replace(/[^0-9]/g, '');
      return digits.length >= 8 ? `https://wa.me/${digits}` : '';
    }
    case 'website':
    default:
      return '';
  }
}

export function isSafeSocialHref(url: string): boolean {
  if (!url || !url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getSocialMediaConfig(): SocialMediaConfig {
  if (memoryCache !== null) {
    return memoryCache;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SocialMediaConfig>;
      if (parsed && Array.isArray(parsed.items)) {
        const sanitizedItems: SocialMediaItem[] = parsed.items
          .filter((item): item is SocialMediaItem => Boolean(item && item.id && item.platform && item.label))
          .map((item) => ({
            id: String(item.id),
            platform: item.platform,
            label: String(item.label).slice(0, 40),
            handle: String(item.handle || '').slice(0, 60),
            url: item.url ? normalizeSocialUrl(String(item.url), item.platform) : '',
            enabled: Boolean(item.enabled),
            isCustom: Boolean(item.isCustom)
          }));

        memoryCache = {
          sectionTitle: String(parsed.sectionTitle || DEFAULT_SOCIAL_MEDIA_CONFIG.sectionTitle).slice(0, 80),
          sectionSubtitle: String(parsed.sectionSubtitle || DEFAULT_SOCIAL_MEDIA_CONFIG.sectionSubtitle).slice(0, 160),
          items: sanitizedItems,
          updatedAt: Number(parsed.updatedAt) || Date.now()
        };
        return memoryCache;
      }
    }
  } catch {
    // ignore parse/storage errors
  }

  memoryCache = {
    ...DEFAULT_SOCIAL_MEDIA_CONFIG,
    items: DEFAULT_SOCIAL_MEDIA_CONFIG.items.map((item) => ({ ...item }))
  };
  return memoryCache;
}

export function saveSocialMediaConfig(config: SocialMediaConfig): SocialMediaConfig {
  const cleaned: SocialMediaConfig = {
    sectionTitle: (config.sectionTitle || DEFAULT_SOCIAL_MEDIA_CONFIG.sectionTitle).trim().slice(0, 80),
    sectionSubtitle: (config.sectionSubtitle || '').trim().slice(0, 160),
    updatedAt: Date.now(),
    items: config.items.map((item) => {
      const safeUrl = normalizeSocialUrl(item.url || item.handle, item.platform);
      return {
        ...item,
        label: (item.label || item.platform).trim().slice(0, 40),
        handle: (item.handle || '').trim().slice(0, 60),
        url: item.url.trim() ? normalizeSocialUrl(item.url, item.platform) : safeUrl,
        enabled: Boolean(item.enabled)
      };
    })
  };

  memoryCache = cleaned;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
  } catch (err) {
    console.warn('Could not persist social media settings to localStorage:', err);
  }

  notifyUpdated();
  return cleaned;
}

export function resetSocialMediaConfig(): SocialMediaConfig {
  const fresh: SocialMediaConfig = {
    ...DEFAULT_SOCIAL_MEDIA_CONFIG,
    updatedAt: Date.now(),
    items: DEFAULT_SOCIAL_MEDIA_CONFIG.items.map((item) => ({ ...item }))
  };
  memoryCache = fresh;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // ignore storage errors
  }
  notifyUpdated();
  return fresh;
}
