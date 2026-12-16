import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Mountain, MOUNTAINS as DEFAULT_MOUNTAINS } from '../data/mountains';
import { TektokMountain, TEKTOK_MOUNTAINS as DEFAULT_TEKTOK } from '../data/tektokMountains';
import { GearItem, DEFAULT_GEAR_ITEMS } from '../data/gearData';
import { ReadinessQuestion, READINESS_QUESTIONS as DEFAULT_QUESTIONS } from '../data/readinessQuestions';
import { Sponsor, DEFAULT_SPONSORS } from '../data/sponsors';
import { BlogPost, DEFAULT_BLOG_POSTS } from '../data/blogPosts';
import { EShopItem, DEFAULT_ESHOP_ITEMS, EShopCategoryItem, DEFAULT_ESHOP_CATEGORIES, DEFAULT_ESHOP_BRANDS } from '../data/eshopData';
import {
  HeroSliderConfig,
  HeroSlideItem,
  DEFAULT_HERO_SLIDER_CONFIG,
  loadHeroSliderConfig,
  saveHeroSliderConfig
} from '../data/heroSliderData';
import { BacksoundConfig, DEFAULT_BACKSOUND_CONFIG } from '../data/backsoundData';
import {
  deduplicateById,
  markItemAsAdminModified,
  unmarkItemAsAdminModified,
  clearAdminModifiedRegistry,
  getAdminModifiedIds,
  performSmartSync,
  saveRestorePoint,
  restoreFromLastPoint,
  FullDataset
} from '../utils/syncManager';
import {
  getCustomPhoto,
  saveCustomPhoto,
  removeCustomPhoto
} from '../utils/photoStorage';
import { getLogoConfig, saveLogoConfig, resetLogoConfig } from '../utils/logoConfigStorage';
import { getSocialMediaConfig, saveSocialMediaConfig, resetSocialMediaConfig } from '../utils/socialMediaStorage';
import { getFeatureRegistry, saveFeatureRegistry, resetFeatureRegistry } from '../utils/featureFlagsStorage';
import { loadThemeConfig, saveThemeConfig } from '../data/themeData';
import { getVisitorBackupData, restoreVisitorBackupData } from '../utils/visitorTracker';
import { getVisitorFeedbackList, setVisitorFeedbackList } from '../utils/visitorFeedbackStorage';
import { getCustomPlaylistItems, getDeletedPresetIds, restoreCustomPlaylistBackup } from '../utils/audioStorageHelper';
import { SYNC_STORAGE_KEYS } from '../utils/syncManager';

export type BackupModuleKey =
  | 'mountains'
  | 'tektok'
  | 'gear'
  | 'questions'
  | 'sponsors'
  | 'blog'
  | 'eshop'
  | 'visitor'
  | 'media'
  | 'settings';

export interface ImportBackupOptions {
  mode?: 'replace' | 'merge';
  modules?: BackupModuleKey[];
}

export interface BackupImportResult {
  success: boolean;
  restoredModules: string[];
  error?: string;
}

export type { BacksoundConfig };
export { DEFAULT_BACKSOUND_CONFIG };

export {
  getCustomPhoto,
  saveCustomPhoto,
  removeCustomPhoto,
  initPhotoStorage,
  getPhotoKeyVariants
} from '../utils/photoStorage';

const STORAGE_KEYS = {
  MOUNTAINS: 'gunungready_crud_mountains_v3',
  TEKTOK: 'gunungready_crud_tektok_v2',
  GEAR: 'gunungready_crud_gear_v2',
  QUESTIONS: 'gunungready_crud_questions_v2',
  BACKSOUND: 'gunungready_crud_backsound_v2',
  SPONSORS: 'gunungready_crud_sponsors_v1',
  BLOG: 'gunungready_crud_blog_posts_v1',
  ESHOP: 'gunungready_crud_eshop_v1',
  ESHOP_CATEGORIES: 'gunungready_crud_eshop_categories_v1',
  ESHOP_BRANDS: 'gunungready_crud_eshop_brands_v1'
};

function sanitizeMountainRecord(mountain: Mountain): Mountain {
  if (mountain.pvmbgLevel === 'DITUTUP') {
    return {
      ...mountain,
      pvmbgLevel: 'Level III (Siaga)',
      statusJalur: 'Ditutup'
    };
  }
  if (mountain.pvmbgLevel === 'Level IV (Awas)' && mountain.statusJalur !== 'Ditutup') {
    return {
      ...mountain,
      statusJalur: 'Ditutup'
    };
  }
  return mountain;
}

export interface DataContextType {
  // Mountains
  mountains: Mountain[];
  addMountain: (mountain: Mountain) => void;
  updateMountain: (id: string, mountain: Partial<Mountain>) => void;
  deleteMountain: (id: string) => void;
  resetMountains: () => void;

  // Tektok
  tektokMountains: TektokMountain[];
  addTektok: (item: TektokMountain) => void;
  updateTektok: (id: string, item: Partial<TektokMountain>) => void;
  deleteTektok: (id: string) => void;
  resetTektok: () => void;

  // Gear
  gearItems: GearItem[];
  addGearItem: (item: GearItem) => void;
  updateGearItem: (id: string, item: Partial<GearItem>) => void;
  deleteGearItem: (id: string) => void;
  resetGear: () => void;

  // Questions
  readinessQuestions: ReadinessQuestion[];
  addQuestion: (q: ReadinessQuestion) => void;
  updateQuestion: (id: string, q: Partial<ReadinessQuestion>) => void;
  deleteQuestion: (id: string) => void;
  resetQuestions: () => void;

  // Sponsors
  sponsors: Sponsor[];
  addSponsor: (sponsor: Sponsor) => void;
  updateSponsor: (id: string, sponsor: Partial<Sponsor>) => void;
  deleteSponsor: (id: string) => void;
  resetSponsors: () => void;

  // Blog & Posts
  blogPosts: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (id: string, post: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  resetBlogPosts: () => void;

  // eShop Outdoor Gear Catalog
  eshopItems: EShopItem[];
  addEShopItem: (item: EShopItem) => void;
  updateEShopItem: (id: string, item: Partial<EShopItem>) => void;
  deleteEShopItem: (id: string) => void;
  resetEShopItems: () => void;

  // eShop Categories & Brands
  eshopCategories: EShopCategoryItem[];
  addEShopCategory: (cat: { id?: string; label: string; icon?: string }) => void;
  deleteEShopCategory: (id: string) => void;
  resetEShopCategories: () => void;

  eshopBrands: string[];
  addEShopBrand: (brandName: string) => void;
  deleteEShopBrand: (brandName: string) => void;
  resetEShopBrands: () => void;

  // Backsound Management
  backsoundConfig: BacksoundConfig;
  updateBacksoundConfig: (cfg: Partial<BacksoundConfig>) => void;
  resetBacksoundConfig: () => void;

  // FrontEnd Hero Slider Configuration
  heroSliderConfig: HeroSliderConfig;
  updateHeroSliderConfig: (cfg: Partial<HeroSliderConfig>) => void;
  resetHeroSliderConfig: () => void;
  addHeroSlide: (slide: HeroSlideItem) => void;
  updateHeroSlide: (id: string, slide: Partial<HeroSlideItem>) => void;
  deleteHeroSlide: (id: string) => void;
  reorderHeroSlides: (slides: HeroSlideItem[]) => void;

  // Global Backup & Reset
  exportAllData: (selectedModules?: BackupModuleKey[]) => string;
  importAllData: (jsonStr: string, options?: ImportBackupOptions) => boolean;
  importBackupWithReport: (jsonStr: string, options?: ImportBackupOptions) => BackupImportResult;
  resetAllToDefault: () => void;

  // Codebase Smart Sync & Anti-Overwrite
  syncWithCodebase: () => { addedCount: number; updatedCount: number; reportMessages: string[] };
  createRestorePoint: () => boolean;
  rollbackRestorePoint: () => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Guard to avoid redundant synchronous localStorage re-writes on initial mount
  const isHydratedRef = useRef(false);

  // 1. Mountains State (Synchronized & deduplicated with default mountains database)
  const [mountains, setMountains] = useState<Mountain[]>(() => {
    try {
      const defaultMap = new Map(DEFAULT_MOUNTAINS.map(m => [m.id, m]));
      const adminIds = getAdminModifiedIds();

      const savedV3 = localStorage.getItem(STORAGE_KEYS.MOUNTAINS);
      if (savedV3) {
        const parsedRaw: Mountain[] = JSON.parse(savedV3);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        let hasChanges = !Array.isArray(parsedRaw) || parsed.length !== parsedRaw.length;

        const synchronized = parsed.map(m => {
          const defaultRef = defaultMap.get(m.id);
          let item = { ...m };
          if (defaultRef) {
            item = { ...defaultRef, ...item };

            if (item.image === '/images/mountains/tangkuban-perahu.jpg') {
              item.image = '/images/mountains/tangkuban-perahu.svg';
              hasChanges = true;
            }
            if (item.image === '/images/mountains/pancar.jpg') {
              item.image = '/images/mountains/pancar.svg';
              hasChanges = true;
            }
            if (m.id === 'bekel' && item.name === 'Gunung Bekel') {
              item.name = defaultRef.name;
              hasChanges = true;
            }
            if (m.id === 'sarah-kelopo' && item.name === 'Bukit Sarah Kelopo') {
              item.name = defaultRef.name;
              hasChanges = true;
            }

            const isCustom = adminIds.has(m.id);
            if (!isCustom) {
              if (
                item.statusJalur !== defaultRef.statusJalur ||
                item.pvmbgLevel !== defaultRef.pvmbgLevel ||
                item.description !== defaultRef.description
              ) {
                hasChanges = true;
                item.statusJalur = defaultRef.statusJalur;
                item.pvmbgLevel = defaultRef.pvmbgLevel;
                item.simaksiPortal = defaultRef.simaksiPortal;
                item.simaksiRequirements = defaultRef.simaksiRequirements;
                item.description = defaultRef.description;
              }
            } else if (defaultRef.statusJalur === 'Ditutup' || defaultRef.pvmbgLevel === 'Level IV (Awas)') {
              if (item.statusJalur !== defaultRef.statusJalur || item.pvmbgLevel !== defaultRef.pvmbgLevel) {
                hasChanges = true;
                item.statusJalur = defaultRef.statusJalur;
                item.pvmbgLevel = defaultRef.pvmbgLevel;
              }
            }

            if (item.pvmbgLevel === 'DITUTUP') {
              hasChanges = true;
              item.pvmbgLevel = defaultRef.pvmbgLevel || 'Level III (Siaga)';
            }
          }

          const customPhoto = getCustomPhoto(m.id);
          if (customPhoto) {
            item.image = customPhoto;
          }

          const sanitized = sanitizeMountainRecord(item);
          if (sanitized !== item) hasChanges = true;
          return sanitized;
        });

        const existingIds = new Set(synchronized.map(m => m.id));
        const missingDefaults = DEFAULT_MOUNTAINS.filter(m => !existingIds.has(m.id));
        if (missingDefaults.length > 0) {
          missingDefaults.forEach(defM => {
            const custom = getCustomPhoto(defM.id);
            synchronized.push(custom ? { ...defM, image: custom } : defM);
          });
          hasChanges = true;
        }

        if (hasChanges) {
          try {
            localStorage.setItem(STORAGE_KEYS.MOUNTAINS, JSON.stringify(synchronized));
          } catch {}
        }
        return synchronized;
      }

      // Migration from legacy v2 storage
      const savedV2 = localStorage.getItem('gunungready_crud_mountains_v2');
      if (savedV2) {
        const parsedV2 = deduplicateById(JSON.parse(savedV2) as Mountain[]);
        const migrated = parsedV2.map(m => {
          const defaultRef = defaultMap.get(m.id);
          let item = { ...m };
          if (defaultRef) {
            item = {
              ...defaultRef,
              ...m,
              statusJalur: defaultRef.statusJalur,
              pvmbgLevel: defaultRef.pvmbgLevel
            };
          }
          const customPhoto = getCustomPhoto(m.id);
          if (customPhoto) item.image = customPhoto;
          return sanitizeMountainRecord(item);
        });

        const existingIds = new Set(migrated.map(m => m.id));
        DEFAULT_MOUNTAINS.forEach(m => {
          if (!existingIds.has(m.id)) {
            const custom = getCustomPhoto(m.id);
            migrated.push(custom ? { ...m, image: custom } : m);
          }
        });

        try {
          localStorage.setItem(STORAGE_KEYS.MOUNTAINS, JSON.stringify(migrated));
          localStorage.removeItem('gunungready_crud_mountains_v2');
        } catch {}
        return migrated;
      }
    } catch {
      // ignore corrupted storage
    }

    const initial = DEFAULT_MOUNTAINS.map(m => {
      const custom = getCustomPhoto(m.id);
      return custom ? { ...m, image: custom } : m;
    });

    try {
      localStorage.setItem(STORAGE_KEYS.MOUNTAINS, JSON.stringify(initial));
    } catch {}
    return initial;
  });

  // 2. Tektok Mountains State (Auto-deduplicates legacy duplicate IDs such as batu-jonggol)
  const [tektokMountains, setTektokMountains] = useState<TektokMountain[]>(() => {
    try {
      const defaultMap = new Map(DEFAULT_TEKTOK.map(t => [t.id, t]));
      const saved = localStorage.getItem(STORAGE_KEYS.TEKTOK);
      if (saved) {
        const parsedRaw: TektokMountain[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        let hasChanges = !Array.isArray(parsedRaw) || parsed.length !== parsedRaw.length;

        const synchronized = parsed.map(t => {
          const defaultRef = defaultMap.get(t.id);
          let item = { ...t };
          if (defaultRef) {
            item = { ...defaultRef, ...item };
            if (item.image === '/images/mountains/tangkuban-perahu.jpg') {
              item.image = '/images/mountains/tangkuban-perahu.svg';
              hasChanges = true;
            }
            if (item.image === '/images/mountains/pancar.jpg') {
              item.image = '/images/mountains/pancar.svg';
              hasChanges = true;
            }
            if (t.id === 'bekel-tektok' && item.name === 'Gunung Bekel (Trawas)') {
              item.name = defaultRef.name;
              hasChanges = true;
            }
            if (t.id === 'sarah-kelopo-tektok' && item.name === 'Bukit Sarah Kelopo') {
              item.name = defaultRef.name;
              hasChanges = true;
            }
          }
          const custom = getCustomPhoto(t.id);
          if (custom) item.image = custom;
          return item;
        });

        const existingIds = new Set(synchronized.map(t => t.id));
        const missingDefaults = DEFAULT_TEKTOK.filter(t => !existingIds.has(t.id));
        if (missingDefaults.length > 0) {
          missingDefaults.forEach(defT => {
            const custom = getCustomPhoto(defT.id);
            synchronized.push(custom ? { ...defT, image: custom } : defT);
          });
          hasChanges = true;
        }

        if (hasChanges) {
          try {
            localStorage.setItem(STORAGE_KEYS.TEKTOK, JSON.stringify(synchronized));
          } catch {}
        }
        return synchronized;
      }
    } catch {}

    const initialTektok = DEFAULT_TEKTOK.map(t => {
      const custom = getCustomPhoto(t.id);
      return custom ? { ...t, image: custom } : t;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.TEKTOK, JSON.stringify(initialTektok));
    } catch {}
    return initialTektok;
  });

  // 3. Gear Items State
  const [gearItems, setGearItems] = useState<GearItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GEAR);
      if (saved) {
        const parsedRaw: GearItem[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        const existingIds = new Set(parsed.map(g => g.id));
        const missing = DEFAULT_GEAR_ITEMS.filter(g => !existingIds.has(g.id));
        if (missing.length > 0 || parsed.length !== parsedRaw.length) {
          const merged = [...parsed, ...missing];
          try { localStorage.setItem(STORAGE_KEYS.GEAR, JSON.stringify(merged)); } catch {}
          return merged;
        }
        return parsed;
      }
    } catch {}
    return DEFAULT_GEAR_ITEMS;
  });

  // 4. Readiness Questions State
  const [readinessQuestions, setReadinessQuestions] = useState<ReadinessQuestion[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      if (saved) {
        const parsedRaw: ReadinessQuestion[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        const existingIds = new Set(parsed.map(q => q.id));
        const missing = DEFAULT_QUESTIONS.filter(q => !existingIds.has(q.id));
        if (missing.length > 0 || parsed.length !== parsedRaw.length) {
          const merged = [...parsed, ...missing];
          try { localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(merged)); } catch {}
          return merged;
        }
        return parsed;
      }
    } catch {}
    return DEFAULT_QUESTIONS;
  });

  // 5. Backsound Config State
  const [backsoundConfig, setBacksoundConfig] = useState<BacksoundConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BACKSOUND);
      if (saved) return { ...DEFAULT_BACKSOUND_CONFIG, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_BACKSOUND_CONFIG;
  });

  // 6. Sponsors / Support Partners State
  const [sponsors, setSponsors] = useState<Sponsor[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SPONSORS);
      if (saved) {
        const parsedRaw: Sponsor[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        const existingIds = new Set(parsed.map(s => s.id));
        const missing = DEFAULT_SPONSORS.filter(s => !existingIds.has(s.id));
        if (missing.length > 0 || parsed.length !== parsedRaw.length) {
          const merged = [...parsed, ...missing];
          try { localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(merged)); } catch {}
          return merged;
        }
        return parsed;
      }
    } catch {}
    return DEFAULT_SPONSORS;
  });

  // 7. Blog Posts State (Respects admin edits via adminIds; merges new codebase articles at top)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(() => {
    try {
      const defaultMap = new Map(DEFAULT_BLOG_POSTS.map(b => [b.id, b]));
      const adminIds = getAdminModifiedIds();
      const saved = localStorage.getItem(STORAGE_KEYS.BLOG);
      if (saved) {
        const parsedRaw: BlogPost[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        let hasChanges = !Array.isArray(parsedRaw) || parsed.length !== parsedRaw.length;

        const synchronized = parsed.map(post => {
          const def = defaultMap.get(post.id);
          if (!def) return post;
          if (adminIds.has(post.id)) {
            // Preserve admin edits 100%, only backfill newly introduced schema keys
            return { ...def, ...post };
          }
          if (post.content !== def.content || post.title !== def.title || post.summary !== def.summary) {
            hasChanges = true;
            return { ...def, ...post, content: def.content, title: def.title, summary: def.summary };
          }
          return post;
        });

        const existingIds = new Set(synchronized.map(b => b.id));
        const missing = DEFAULT_BLOG_POSTS.filter(b => !existingIds.has(b.id));
        if (missing.length > 0) {
          synchronized.unshift(...missing);
          hasChanges = true;
        }
        if (hasChanges) {
          try { localStorage.setItem(STORAGE_KEYS.BLOG, JSON.stringify(synchronized)); } catch {}
        }
        return synchronized;
      }
    } catch {}
    return DEFAULT_BLOG_POSTS;
  });

  // 8. eShop Items State (Respects admin edits & guarantees normalized images[] array)
  const [eshopItems, setEshopItems] = useState<EShopItem[]>(() => {
    try {
      const defaultMap = new Map(DEFAULT_ESHOP_ITEMS.map(e => [e.id, e]));
      const adminIds = getAdminModifiedIds();
      const saved = localStorage.getItem(STORAGE_KEYS.ESHOP);
      if (saved) {
        const parsedRaw: EShopItem[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        let hasChanges = !Array.isArray(parsedRaw) || parsed.length !== parsedRaw.length;

        const synchronized: EShopItem[] = parsed.map(item => {
          const def = defaultMap.get(item.id);
          const normalizedImages =
            Array.isArray(item.images) && item.images.length > 0
              ? item.images
              : def?.images && def.images.length > 0
                ? def.images
                : item.image
                  ? [item.image]
                  : [];

          if (!Array.isArray(item.images) || item.images.length === 0) {
            hasChanges = true;
          }

          if (def) {
            if (adminIds.has(item.id)) {
              return {
                ...def,
                ...item,
                images: normalizedImages,
                sliderConfig: item.sliderConfig || def.sliderConfig
              };
            }
            return {
              ...def,
              ...item,
              images: normalizedImages,
              badge: def.badge || item.badge,
              order: def.order ?? item.order,
              sliderConfig: item.sliderConfig || def.sliderConfig
            };
          }
          return {
            ...item,
            images: normalizedImages
          };
        });

        const existingIds = new Set(synchronized.map(e => e.id));
        const missing = DEFAULT_ESHOP_ITEMS.filter(e => !existingIds.has(e.id));
        if (missing.length > 0) {
          synchronized.push(...missing);
          hasChanges = true;
        }
        if (hasChanges) {
          try { localStorage.setItem(STORAGE_KEYS.ESHOP, JSON.stringify(synchronized)); } catch {}
        }
        return synchronized;
      }
    } catch {}
    return DEFAULT_ESHOP_ITEMS;
  });

  // 9. eShop Categories State
  const [eshopCategories, setEshopCategories] = useState<EShopCategoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ESHOP_CATEGORIES);
      if (saved) {
        const parsedRaw: EShopCategoryItem[] = JSON.parse(saved);
        const parsed = Array.isArray(parsedRaw) ? deduplicateById(parsedRaw) : [];
        const existingIds = new Set(parsed.map(c => c.id));
        const missing = DEFAULT_ESHOP_CATEGORIES.filter(c => !existingIds.has(c.id));
        if (missing.length > 0 || parsed.length !== parsedRaw.length) {
          const merged = [...parsed, ...missing];
          try { localStorage.setItem(STORAGE_KEYS.ESHOP_CATEGORIES, JSON.stringify(merged)); } catch {}
          return merged;
        }
        return parsed;
      }
    } catch {}
    return DEFAULT_ESHOP_CATEGORIES;
  });

  // 10. eShop Brands State
  const [eshopBrands, setEshopBrands] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ESHOP_BRANDS);
      if (saved) {
        const parsed: string[] = JSON.parse(saved);
        const existingSet = new Set(parsed.map(b => b.toLowerCase()));
        const missing = DEFAULT_ESHOP_BRANDS.filter(b => !existingSet.has(b.toLowerCase()));
        if (missing.length > 0) {
          const merged = [...parsed, ...missing];
          try { localStorage.setItem(STORAGE_KEYS.ESHOP_BRANDS, JSON.stringify(merged)); } catch {}
          return merged;
        }
        return parsed;
      }
    } catch {}
    return DEFAULT_ESHOP_BRANDS;
  });

  // 11. FrontEnd Hero Slider Configuration State
  const [heroSliderConfig, setHeroSliderConfig] = useState<HeroSliderConfig>(() => loadHeroSliderConfig());

  // Mark hydration complete after first render commit so initial mount doesn't trigger 10 redundant storage writes
  useEffect(() => {
    isHydratedRef.current = true;
  }, []);

  // Persistence to localStorage with QuotaExceededError safety (only on subsequent mutations)
  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.MOUNTAINS, JSON.stringify(mountains));
    } catch {
      try {
        const defaultMap = new Map(DEFAULT_MOUNTAINS.map(d => [d.id, d.image]));
        const lightweight = mountains.map(m => {
          const defaultImg = defaultMap.get(m.id) || `/images/mountains/${m.id.replace(/^gunung-/, '')}.svg`;
          return {
            ...m,
            image: m.image && m.image.startsWith('data:') ? defaultImg : m.image
          };
        });
        localStorage.setItem(STORAGE_KEYS.MOUNTAINS, JSON.stringify(lightweight));
      } catch {}
    }
  }, [mountains]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.TEKTOK, JSON.stringify(tektokMountains));
    } catch {
      try {
        const defaultMap = new Map(DEFAULT_TEKTOK.map(d => [d.id, d.image]));
        const lightweight = tektokMountains.map(t => {
          const defaultImg = defaultMap.get(t.id) || `/images/mountains/${t.id.replace(/-tektok.*$/, '').replace(/^gunung-/, '')}.svg`;
          return {
            ...t,
            image: t.image && t.image.startsWith('data:') ? defaultImg : t.image
          };
        });
        localStorage.setItem(STORAGE_KEYS.TEKTOK, JSON.stringify(lightweight));
      } catch {}
    }
  }, [tektokMountains]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.GEAR, JSON.stringify(gearItems));
    } catch {}
  }, [gearItems]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(readinessQuestions));
    } catch {}
  }, [readinessQuestions]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.BACKSOUND, JSON.stringify(backsoundConfig));
    } catch {}
  }, [backsoundConfig]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(sponsors));
    } catch {}
  }, [sponsors]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.BLOG, JSON.stringify(blogPosts));
    } catch (err) {
      console.warn('Failed to save blog posts:', err);
    }
  }, [blogPosts]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ESHOP, JSON.stringify(eshopItems));
    } catch (err) {
      console.warn('Failed to save eshop items:', err);
    }
  }, [eshopItems]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ESHOP_CATEGORIES, JSON.stringify(eshopCategories));
    } catch (err) {
      console.warn('Failed to save eshop categories:', err);
    }
  }, [eshopCategories]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.ESHOP_BRANDS, JSON.stringify(eshopBrands));
    } catch (err) {
      console.warn('Failed to save eshop brands:', err);
    }
  }, [eshopBrands]);

  const updateBacksoundConfig = (cfg: Partial<BacksoundConfig>) => {
    setBacksoundConfig(prev => ({ ...prev, ...cfg }));
  };

  const resetBacksoundConfig = () => {
    setBacksoundConfig(DEFAULT_BACKSOUND_CONFIG);
  };

  // --- FrontEnd Hero Slider Management ---
  const updateHeroSliderConfig = (cfg: Partial<HeroSliderConfig>) => {
    setHeroSliderConfig(prev => {
      const updated = { ...prev, ...cfg };
      saveHeroSliderConfig(updated);
      return updated;
    });
  };

  const resetHeroSliderConfig = () => {
    setHeroSliderConfig(DEFAULT_HERO_SLIDER_CONFIG);
    saveHeroSliderConfig(DEFAULT_HERO_SLIDER_CONFIG);
  };

  const addHeroSlide = (slide: HeroSlideItem) => {
    setHeroSliderConfig(prev => {
      const updated = {
        ...prev,
        slides: [slide, ...prev.slides]
      };
      saveHeroSliderConfig(updated);
      return updated;
    });
  };

  const updateHeroSlide = (id: string, partial: Partial<HeroSlideItem>) => {
    setHeroSliderConfig(prev => {
      const updated = {
        ...prev,
        slides: prev.slides.map(s => s.id === id ? { ...s, ...partial } : s)
      };
      saveHeroSliderConfig(updated);
      return updated;
    });
  };

  const deleteHeroSlide = (id: string) => {
    setHeroSliderConfig(prev => {
      const updated = {
        ...prev,
        slides: prev.slides.filter(s => s.id !== id)
      };
      saveHeroSliderConfig(updated);
      return updated;
    });
  };

  const reorderHeroSlides = (slides: HeroSlideItem[]) => {
    setHeroSliderConfig(prev => {
      const updated = {
        ...prev,
        slides
      };
      saveHeroSliderConfig(updated);
      return updated;
    });
  };

  // --- Mountains CRUD ---
  const addMountain = (mountain: Mountain) => {
    const sanitized = sanitizeMountainRecord(mountain);
    if (sanitized.image && sanitized.image.startsWith('data:')) {
      saveCustomPhoto(sanitized.id, sanitized.image);
    }
    markItemAsAdminModified(sanitized.id);
    setMountains(prev => deduplicateById([sanitized, ...prev]));
  };

  const updateMountain = (id: string, updated: Partial<Mountain>) => {
    if (updated.image) {
      saveCustomPhoto(id, updated.image);
    }
    markItemAsAdminModified(id);

    setMountains(prev =>
      prev.map(m => {
        if (m.id !== id) return m;
        return sanitizeMountainRecord({ ...m, ...updated });
      })
    );

    if (updated.image) {
      const candidates = [
        id,
        `${id}-tektok`,
        `${id}-putri-tektok`,
        `${id}-selo-tektok`,
        id.replace(/-tektok.*$/, '')
      ];
      setTektokMountains(prev =>
        prev.map(t => {
          if (candidates.includes(t.id) || t.id.startsWith(id)) {
            return { ...t, image: updated.image };
          }
          return t;
        })
      );
    }
  };

  // Listen for photo storage events (IndexedDB load, photo uploads) to update mountain states
  useEffect(() => {
    const handlePhotoUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail) return;
      if (detail.initialized) {
        setMountains(prev =>
          prev.map(m => {
            const custom = getCustomPhoto(m.id);
            if (custom && m.image !== custom) {
              return { ...m, image: custom };
            }
            return m;
          })
        );
        setTektokMountains(prev =>
          prev.map(t => {
            const custom = getCustomPhoto(t.id);
            if (custom && t.image !== custom) {
              return { ...t, image: custom };
            }
            return t;
          })
        );
      } else if (detail.mountainId && detail.dataUrl) {
        const targetId = detail.mountainId;
        const variants: string[] = detail.variants || [targetId];
        setTektokMountains(prev =>
          prev.map(t => {
            if (variants.includes(t.id) || t.id.startsWith(targetId) || targetId.startsWith(t.id)) {
              return { ...t, image: detail.dataUrl };
            }
            return t;
          })
        );
        setMountains(prev =>
          prev.map(m => {
            if (variants.includes(m.id) || m.id.startsWith(targetId) || targetId.startsWith(m.id)) {
              return { ...m, image: detail.dataUrl };
            }
            return m;
          })
        );
      }
    };

    window.addEventListener('gunungready_photo_updated', handlePhotoUpdated);
    return () => window.removeEventListener('gunungready_photo_updated', handlePhotoUpdated);
  }, []);

  const deleteMountain = (id: string) => {
    removeCustomPhoto(id);
    unmarkItemAsAdminModified(id);
    setMountains(prev => prev.filter(m => m.id !== id));
  };

  const resetMountains = () => {
    setMountains(DEFAULT_MOUNTAINS);
  };

  // --- Tektok CRUD ---
  const addTektok = (item: TektokMountain) => {
    if (item.image && item.image.startsWith('data:')) {
      saveCustomPhoto(item.id, item.image);
    }
    markItemAsAdminModified(item.id);
    setTektokMountains(prev => deduplicateById([item, ...prev]));
  };

  const updateTektok = (id: string, updated: Partial<TektokMountain>) => {
    if (updated.image) {
      saveCustomPhoto(id, updated.image);
    }
    markItemAsAdminModified(id);

    setTektokMountains(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updated } : t))
    );

    if (updated.image) {
      const newImg = updated.image;
      const baseKey = id.replace(/-tektok.*$/, '').replace(/-selo.*$/, '').replace(/-putri.*$/, '');
      setMountains(prev =>
        prev.map(m => {
          if (m.id === id || m.id === baseKey || m.id === `${baseKey}-lembang`) {
            return { ...m, image: newImg };
          }
          return m;
        })
      );
    }
  };

  const deleteTektok = (id: string) => {
    removeCustomPhoto(id);
    unmarkItemAsAdminModified(id);
    setTektokMountains(prev => prev.filter(t => t.id !== id));
  };

  const resetTektok = () => {
    setTektokMountains(DEFAULT_TEKTOK);
  };

  // --- Gear CRUD ---
  const addGearItem = (item: GearItem) => {
    markItemAsAdminModified(item.id);
    setGearItems(prev => deduplicateById([item, ...prev]));
  };

  const updateGearItem = (id: string, updated: Partial<GearItem>) => {
    markItemAsAdminModified(id);
    setGearItems(prev =>
      prev.map(g => (g.id === id ? { ...g, ...updated } : g))
    );
  };

  const deleteGearItem = (id: string) => {
    unmarkItemAsAdminModified(id);
    setGearItems(prev => prev.filter(g => g.id !== id));
  };

  const resetGear = () => {
    setGearItems(DEFAULT_GEAR_ITEMS);
  };

  // --- Questions CRUD ---
  const addQuestion = (q: ReadinessQuestion) => {
    markItemAsAdminModified(q.id);
    setReadinessQuestions(prev => deduplicateById([...prev, q]));
  };

  const updateQuestion = (id: string, updated: Partial<ReadinessQuestion>) => {
    markItemAsAdminModified(id);
    setReadinessQuestions(prev =>
      prev.map(q => (q.id === id ? { ...q, ...updated } : q))
    );
  };

  const deleteQuestion = (id: string) => {
    unmarkItemAsAdminModified(id);
    setReadinessQuestions(prev => prev.filter(q => q.id !== id));
  };

  const resetQuestions = () => {
    setReadinessQuestions(DEFAULT_QUESTIONS);
  };

  // --- Sponsors CRUD ---
  const addSponsor = (sponsor: Sponsor) => {
    markItemAsAdminModified(sponsor.id);
    setSponsors(prev => deduplicateById([...prev, sponsor]));
  };

  const updateSponsor = (id: string, updated: Partial<Sponsor>) => {
    markItemAsAdminModified(id);
    setSponsors(prev =>
      prev.map(s => (s.id === id ? { ...s, ...updated } : s))
    );
  };

  const deleteSponsor = (id: string) => {
    unmarkItemAsAdminModified(id);
    setSponsors(prev => prev.filter(s => s.id !== id));
  };

  const resetSponsors = () => {
    setSponsors(DEFAULT_SPONSORS);
  };

  // --- Blog & Posts CRUD ---
  const addBlogPost = (post: BlogPost) => {
    markItemAsAdminModified(post.id);
    setBlogPosts(prev => deduplicateById([post, ...prev]));
  };

  const updateBlogPost = (id: string, updated: Partial<BlogPost>) => {
    markItemAsAdminModified(id);
    setBlogPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const deleteBlogPost = (id: string) => {
    unmarkItemAsAdminModified(id);
    setBlogPosts(prev => prev.filter(p => p.id !== id));
  };

  const resetBlogPosts = () => {
    setBlogPosts(DEFAULT_BLOG_POSTS);
  };

  // --- eShop Items CRUD ---
  const addEShopItem = (item: EShopItem) => {
    const normalized: EShopItem = {
      ...item,
      images: Array.isArray(item.images) && item.images.length > 0 ? item.images : item.image ? [item.image] : []
    };
    markItemAsAdminModified(normalized.id);
    setEshopItems(prev => deduplicateById([normalized, ...prev]));
  };

  const updateEShopItem = (id: string, updated: Partial<EShopItem>) => {
    markItemAsAdminModified(id);
    setEshopItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const merged = { ...item, ...updated };
        const images =
          Array.isArray(merged.images) && merged.images.length > 0
            ? merged.images
            : merged.image
              ? [merged.image]
              : [];
        return { ...merged, images };
      })
    );
  };

  const deleteEShopItem = (id: string) => {
    unmarkItemAsAdminModified(id);
    setEshopItems(prev => prev.filter(item => item.id !== id));
  };

  const resetEShopItems = () => {
    setEshopItems(DEFAULT_ESHOP_ITEMS);
  };

  // --- eShop Categories CRUD ---
  const addEShopCategory = (cat: { id?: string; label: string; icon?: string }) => {
    const cleanLabel = cat.label.trim();
    if (!cleanLabel) return;
    const catId = (cat.id || cleanLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')) || `cat_${Date.now()}`;
    setEshopCategories(prev => {
      if (prev.some(c => c.id === catId || c.label.toLowerCase() === cleanLabel.toLowerCase())) {
        return prev;
      }
      return [...prev, { id: catId, label: cleanLabel, icon: cat.icon || 'ShoppingBag' }];
    });
  };

  const deleteEShopCategory = (id: string) => {
    if (id === 'all') return;
    setEshopCategories(prev => prev.filter(c => c.id !== id));
  };

  const resetEShopCategories = () => {
    setEshopCategories(DEFAULT_ESHOP_CATEGORIES);
  };

  // --- eShop Brands CRUD ---
  const addEShopBrand = (brandName: string) => {
    const cleanBrand = brandName.trim();
    if (!cleanBrand) return;
    setEshopBrands(prev => {
      if (prev.some(b => b.toLowerCase() === cleanBrand.toLowerCase())) {
        return prev;
      }
      return [...prev, cleanBrand];
    });
  };

  const deleteEShopBrand = (brandName: string) => {
    if (brandName === 'Semua Brand') return;
    setEshopBrands(prev => prev.filter(b => b.toLowerCase() !== brandName.toLowerCase()));
  };

  const resetEShopBrands = () => {
    setEshopBrands(DEFAULT_ESHOP_BRANDS);
  };

  // --- Global Backup, Restore & Full Synchronization ---
  const mergeById = <T extends { id: string }>(incoming: T[], existing: T[]): T[] => {
    const map = new Map<string, T>();
    // Incoming items take priority over existing items with same ID; existing-only items are preserved
    incoming.forEach(item => {
      if (item && item.id) map.set(item.id, item);
    });
    existing.forEach(item => {
      if (item && item.id && !map.has(item.id)) {
        map.set(item.id, item);
      }
    });
    return Array.from(map.values());
  };

  const readAllCustomPhotosFromLocalStorage = (): Record<string, string> => {
    const photos: Record<string, string> = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('gunungready_photo_')) {
          const val = localStorage.getItem(key);
          if (val && val.startsWith('data:image/')) {
            photos[key.replace('gunungready_photo_', '')] = val;
          }
        }
      }
    } catch {}
    return photos;
  };

  const exportAllData = (selectedModules?: BackupModuleKey[]): string => {
    const allModules: BackupModuleKey[] = [
      'mountains',
      'tektok',
      'gear',
      'questions',
      'sponsors',
      'blog',
      'eshop',
      'visitor',
      'media',
      'settings'
    ];
    const activeSet = new Set<BackupModuleKey>(
      selectedModules && selectedModules.length > 0 ? selectedModules : allModules
    );

    const data: Record<string, unknown> = {};

    if (activeSet.has('mountains')) {
      data.mountains = mountains;
    }
    if (activeSet.has('tektok')) {
      data.tektokMountains = tektokMountains;
    }
    if (activeSet.has('mountains') || activeSet.has('tektok')) {
      const customPhotos = readAllCustomPhotosFromLocalStorage();
      if (Object.keys(customPhotos).length > 0) {
        data.customPhotos = customPhotos;
      }
    }
    if (activeSet.has('gear')) {
      data.gearItems = gearItems;
    }
    if (activeSet.has('questions')) {
      data.readinessQuestions = readinessQuestions;
    }
    if (activeSet.has('sponsors')) {
      data.sponsors = sponsors;
    }
    if (activeSet.has('blog')) {
      data.blogPosts = blogPosts;
    }
    if (activeSet.has('eshop')) {
      data.eshopItems = eshopItems;
      data.eshopCategories = eshopCategories;
      data.eshopBrands = eshopBrands;
    }
    if (activeSet.has('visitor')) {
      data.visitorAnalytics = getVisitorBackupData();
      data.visitorFeedback = getVisitorFeedbackList();
    }
    if (activeSet.has('media')) {
      data.heroSliderConfig = heroSliderConfig;
      data.backsoundConfig = backsoundConfig;
      data.customPlaylist = getCustomPlaylistItems();
      data.deletedPresetIds = Array.from(getDeletedPresetIds());
    }
    if (activeSet.has('settings')) {
      data.themeConfig = loadThemeConfig();
      data.logoConfig = getLogoConfig();
      data.socialMediaConfig = getSocialMediaConfig();
      data.featureRegistry = getFeatureRegistry();
      try {
        data.language = localStorage.getItem('gunungready_lang') || 'id';
      } catch {
        data.language = 'id';
      }
      data.adminModifiedIds = Array.from(getAdminModifiedIds());
    }

    const payload = {
      app: 'GunungReady',
      exportedAt: new Date().toISOString(),
      version: '4.0.0',
      includedModules: Array.from(activeSet),
      data
    };
    return JSON.stringify(payload, null, 2);
  };

  const importBackupWithReport = (
    jsonStr: string,
    options?: ImportBackupOptions
  ): BackupImportResult => {
    try {
      const parsed = JSON.parse(jsonStr);
      const data = parsed?.data || parsed;
      if (!data || typeof data !== 'object') {
        return { success: false, restoredModules: [], error: 'Format file JSON tidak valid.' };
      }

      const mode: 'replace' | 'merge' = options?.mode || 'replace';
      const allowAll = !options?.modules || options.modules.length === 0;
      const allowed = new Set<BackupModuleKey>(options?.modules || []);
      const canRestore = (key: BackupModuleKey) => allowAll || allowed.has(key);
      const restoredModules: string[] = [];

      // Create automatic safety restore point before mutating data
      try {
        saveRestorePoint({
          mountains,
          tektokMountains,
          gearItems,
          readinessQuestions,
          sponsors,
          blogPosts,
          eshopItems,
          eshopCategories,
          eshopBrands,
          heroSliderConfig,
          backsoundConfig
        });
      } catch {}

      if (canRestore('mountains') && Array.isArray(data.mountains)) {
        const incoming = deduplicateById<Mountain>(data.mountains).map(sanitizeMountainRecord);
        setMountains(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        incoming.forEach(m => {
          if (m.image && m.image.startsWith('data:')) saveCustomPhoto(m.id, m.image);
        });
        restoredModules.push(`Gunung Utama (${incoming.length})`);
      }

      if (canRestore('tektok') && Array.isArray(data.tektokMountains)) {
        const incoming = deduplicateById<TektokMountain>(data.tektokMountains);
        setTektokMountains(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        incoming.forEach(t => {
          if (t.image && t.image.startsWith('data:')) saveCustomPhoto(t.id, t.image);
        });
        restoredModules.push(`Jalur Tektok (${incoming.length})`);
      }

      if ((canRestore('mountains') || canRestore('tektok')) && data.customPhotos && typeof data.customPhotos === 'object') {
        Object.entries(data.customPhotos as Record<string, string>).forEach(([id, dataUrl]) => {
          if (typeof dataUrl === 'string' && dataUrl.startsWith('data:image/')) {
            saveCustomPhoto(id, dataUrl);
          }
        });
      }

      if (canRestore('gear') && Array.isArray(data.gearItems)) {
        const incoming = deduplicateById<GearItem>(data.gearItems);
        setGearItems(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        restoredModules.push(`Ransel & Alat (${incoming.length})`);
      }

      if (canRestore('questions') && Array.isArray(data.readinessQuestions)) {
        const incoming = deduplicateById<ReadinessQuestion>(data.readinessQuestions);
        setReadinessQuestions(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        restoredModules.push(`Soal Audit (${incoming.length})`);
      }

      if (canRestore('sponsors') && Array.isArray(data.sponsors)) {
        const incoming = deduplicateById<Sponsor>(data.sponsors);
        setSponsors(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        restoredModules.push(`Sponsor (${incoming.length})`);
      }

      if (canRestore('blog') && Array.isArray(data.blogPosts)) {
        const incoming = deduplicateById<BlogPost>(data.blogPosts);
        setBlogPosts(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
        restoredModules.push(`Blog & Berita (${incoming.length})`);
      }

      if (canRestore('eshop')) {
        let eshopTouched = false;
        if (Array.isArray(data.eshopItems)) {
          const incoming = deduplicateById<EShopItem>(data.eshopItems).map((it) => ({
            ...it,
            images: Array.isArray(it.images) && it.images.length > 0 ? it.images : it.image ? [it.image] : []
          }));
          setEshopItems(prev => (mode === 'merge' ? mergeById(incoming, prev) : incoming));
          eshopTouched = true;
          restoredModules.push(`Produk eShop (${incoming.length})`);
        }
        if (Array.isArray(data.eshopCategories)) {
          const incomingCats = deduplicateById<EShopCategoryItem>(data.eshopCategories);
          setEshopCategories(prev => (mode === 'merge' ? mergeById(incomingCats, prev) : incomingCats));
          eshopTouched = true;
        }
        if (Array.isArray(data.eshopBrands)) {
          const incomingBrands = data.eshopBrands.filter((b: unknown): b is string => typeof b === 'string');
          setEshopBrands(prev => {
            if (mode === 'merge') {
              return Array.from(new Set([...prev, ...incomingBrands]));
            }
            return incomingBrands;
          });
          eshopTouched = true;
        }
        if (eshopTouched && !Array.isArray(data.eshopItems)) {
          restoredModules.push('Kategori/Brand eShop');
        }
      }

      if (canRestore('visitor')) {
        if (data.visitorAnalytics && typeof data.visitorAnalytics === 'object') {
          restoreVisitorBackupData(data.visitorAnalytics, mode);
          const logCount = Array.isArray(data.visitorAnalytics.logs) ? data.visitorAnalytics.logs.length : 0;
          restoredModules.push(`Log Visitor (${logCount})`);
        }
        if (Array.isArray(data.visitorFeedback)) {
          const count = setVisitorFeedbackList(data.visitorFeedback, mode);
          restoredModules.push(`Buku Tamu (${count})`);
        }
      }

      if (canRestore('media')) {
        if (data.heroSliderConfig && Array.isArray(data.heroSliderConfig.slides)) {
          setHeroSliderConfig(data.heroSliderConfig);
          saveHeroSliderConfig(data.heroSliderConfig);
          restoredModules.push(`Slider Hero (${data.heroSliderConfig.slides.length})`);
        }
        if (data.backsoundConfig && typeof data.backsoundConfig === 'object') {
          setBacksoundConfig({ ...DEFAULT_BACKSOUND_CONFIG, ...data.backsoundConfig });
          restoredModules.push('Backsound');
        }
        if (Array.isArray(data.customPlaylist)) {
          restoreCustomPlaylistBackup(
            data.customPlaylist,
            Array.isArray(data.deletedPresetIds) ? data.deletedPresetIds : undefined,
            mode
          );
          restoredModules.push(`Playlist (${data.customPlaylist.length})`);
        }
      }

      if (canRestore('settings')) {
        if (data.themeConfig && typeof data.themeConfig === 'object') {
          saveThemeConfig(data.themeConfig);
          restoredModules.push('Tema & Font');
        }
        if (data.logoConfig && typeof data.logoConfig === 'object') {
          saveLogoConfig(data.logoConfig);
          restoredModules.push('Logo & Efek');
        }
        if (data.socialMediaConfig && typeof data.socialMediaConfig === 'object') {
          saveSocialMediaConfig(data.socialMediaConfig);
          restoredModules.push('Sosial Media');
        }
        if (data.featureRegistry && typeof data.featureRegistry === 'object') {
          saveFeatureRegistry(data.featureRegistry);
          restoredModules.push('Fitur AI');
        }
        if (typeof data.language === 'string' && (data.language === 'id' || data.language === 'en')) {
          try {
            localStorage.setItem('gunungready_lang', data.language);
          } catch {}
        }
        if (Array.isArray(data.adminModifiedIds)) {
          try {
            const incomingIds = data.adminModifiedIds.filter((id: unknown): id is string => typeof id === 'string');
            const nextIds =
              mode === 'merge'
                ? Array.from(new Set([...Array.from(getAdminModifiedIds()), ...incomingIds]))
                : Array.from(new Set(incomingIds));
            localStorage.setItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS, JSON.stringify(nextIds));
          } catch {}
        }
      }

      return { success: true, restoredModules };
    } catch (e) {
      console.error('Import failed:', e);
      return {
        success: false,
        restoredModules: [],
        error: 'Gagal membaca file JSON. Pastikan file berasal dari cadangan GunungReady.'
      };
    }
  };

  const importAllData = (jsonStr: string, options?: ImportBackupOptions): boolean => {
    return importBackupWithReport(jsonStr, options).success;
  };

  const resetAllToDefault = () => {
    setMountains(DEFAULT_MOUNTAINS);
    setTektokMountains(DEFAULT_TEKTOK);
    setGearItems(DEFAULT_GEAR_ITEMS);
    setReadinessQuestions(DEFAULT_QUESTIONS);
    setSponsors(DEFAULT_SPONSORS);
    setBlogPosts(DEFAULT_BLOG_POSTS);
    setEshopItems(DEFAULT_ESHOP_ITEMS);
    setEshopCategories(DEFAULT_ESHOP_CATEGORIES);
    setEshopBrands(DEFAULT_ESHOP_BRANDS);
    setHeroSliderConfig(DEFAULT_HERO_SLIDER_CONFIG);
    saveHeroSliderConfig(DEFAULT_HERO_SLIDER_CONFIG);
    setBacksoundConfig(DEFAULT_BACKSOUND_CONFIG);
    resetLogoConfig();
    resetSocialMediaConfig();
    resetFeatureRegistry();
    clearAdminModifiedRegistry();
    try {
      Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    } catch {}
  };

  // --- Codebase Smart Sync & Anti-Overwrite ---
  const createRestorePoint = (): boolean => {
    return saveRestorePoint({
      mountains,
      tektokMountains,
      gearItems,
      readinessQuestions,
      sponsors,
      blogPosts,
      eshopItems,
      eshopCategories,
      eshopBrands,
      heroSliderConfig,
      backsoundConfig
    });
  };

  const rollbackRestorePoint = (): boolean => {
    const restored = restoreFromLastPoint();
    if (!restored) return false;
    if (restored.mountains) setMountains(deduplicateById(restored.mountains));
    if (restored.tektokMountains) setTektokMountains(deduplicateById(restored.tektokMountains));
    if (restored.gearItems) setGearItems(deduplicateById(restored.gearItems));
    if (restored.readinessQuestions) setReadinessQuestions(deduplicateById(restored.readinessQuestions));
    if (restored.sponsors) setSponsors(deduplicateById(restored.sponsors));
    if (restored.blogPosts) setBlogPosts(deduplicateById(restored.blogPosts));
    if (restored.eshopItems) setEshopItems(deduplicateById(restored.eshopItems));
    if (restored.eshopCategories) setEshopCategories(deduplicateById(restored.eshopCategories));
    if (restored.eshopBrands) setEshopBrands(restored.eshopBrands);
    if (restored.heroSliderConfig) {
      setHeroSliderConfig(restored.heroSliderConfig);
      saveHeroSliderConfig(restored.heroSliderConfig);
    }
    if (restored.backsoundConfig) setBacksoundConfig(restored.backsoundConfig);
    return true;
  };

  const syncWithCodebase = () => {
    createRestorePoint();

    const current: FullDataset = {
      mountains,
      tektokMountains,
      gearItems,
      readinessQuestions,
      sponsors,
      blogPosts,
      eshopItems,
      eshopCategories,
      eshopBrands,
      heroSliderConfig,
      backsoundConfig
    };

    const result = performSmartSync(current);
    setMountains(result.merged.mountains);
    setTektokMountains(result.merged.tektokMountains);
    setGearItems(result.merged.gearItems);
    setReadinessQuestions(result.merged.readinessQuestions);
    setSponsors(result.merged.sponsors);
    setBlogPosts(result.merged.blogPosts);
    setEshopItems(result.merged.eshopItems);
    if (result.merged.eshopCategories) setEshopCategories(result.merged.eshopCategories);
    if (result.merged.eshopBrands) setEshopBrands(result.merged.eshopBrands);
    if (result.merged.heroSliderConfig) {
      setHeroSliderConfig(result.merged.heroSliderConfig);
      saveHeroSliderConfig(result.merged.heroSliderConfig);
    }
    if (result.merged.backsoundConfig) {
      setBacksoundConfig(result.merged.backsoundConfig);
    }

    return {
      addedCount: result.addedCount,
      updatedCount: result.updatedCount,
      reportMessages: result.reportMessages
    };
  };

  return (
    <DataContext.Provider
      value={{
        mountains,
        addMountain,
        updateMountain,
        deleteMountain,
        resetMountains,

        tektokMountains,
        addTektok,
        updateTektok,
        deleteTektok,
        resetTektok,

        gearItems,
        addGearItem,
        updateGearItem,
        deleteGearItem,
        resetGear,

        readinessQuestions,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        resetQuestions,

        sponsors,
        addSponsor,
        updateSponsor,
        deleteSponsor,
        resetSponsors,

        blogPosts,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        resetBlogPosts,

        eshopItems,
        addEShopItem,
        updateEShopItem,
        deleteEShopItem,
        resetEShopItems,

        eshopCategories,
        addEShopCategory,
        deleteEShopCategory,
        resetEShopCategories,

        eshopBrands,
        addEShopBrand,
        deleteEShopBrand,
        resetEShopBrands,

        backsoundConfig,
        updateBacksoundConfig,
        resetBacksoundConfig,

        heroSliderConfig,
        updateHeroSliderConfig,
        resetHeroSliderConfig,
        addHeroSlide,
        updateHeroSlide,
        deleteHeroSlide,
        reorderHeroSlides,

        exportAllData,
        importAllData,
        importBackupWithReport,
        resetAllToDefault,

        syncWithCodebase,
        createRestorePoint,
        rollbackRestorePoint
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
