import { Mountain, MOUNTAINS as CODEBASE_MOUNTAINS } from '../data/mountains';
import { TektokMountain, TEKTOK_MOUNTAINS as CODEBASE_TEKTOK } from '../data/tektokMountains';
import { GearItem, DEFAULT_GEAR_ITEMS as CODEBASE_GEAR } from '../data/gearData';
import { ReadinessQuestion, READINESS_QUESTIONS as CODEBASE_QUESTIONS } from '../data/readinessQuestions';
import { Sponsor, DEFAULT_SPONSORS as CODEBASE_SPONSORS } from '../data/sponsors';
import { BlogPost, DEFAULT_BLOG_POSTS as CODEBASE_BLOG } from '../data/blogPosts';
import {
  EShopItem,
  EShopCategoryItem,
  DEFAULT_ESHOP_ITEMS as CODEBASE_ESHOP,
  DEFAULT_ESHOP_CATEGORIES as CODEBASE_ESHOP_CATEGORIES,
  DEFAULT_ESHOP_BRANDS as CODEBASE_ESHOP_BRANDS
} from '../data/eshopData';
import { HeroSliderConfig, DEFAULT_HERO_SLIDER_CONFIG } from '../data/heroSliderData';
import { BacksoundConfig } from '../data/backsoundData';
import { getCustomPhoto } from './photoStorage';

export const SYNC_STORAGE_KEYS = {
  ADMIN_MODIFIED_IDS: 'gunungready_sync_admin_modified_ids_v1',
  LAST_SYNC_TIMESTAMP: 'gunungready_sync_last_timestamp_v1',
  RESTORE_POINT: 'gunungready_sync_restore_point_v1',
};

export interface SyncAuditResult {
  hasNewCodebaseData: boolean;
  totalNewItems: number;
  newItemsByCategory: {
    mountains: Mountain[];
    tektok: TektokMountain[];
    gear: GearItem[];
    questions: ReadinessQuestion[];
    sponsors: Sponsor[];
    blog: BlogPost[];
    eshop: EShopItem[];
  };
  adminModifiedCounts: {
    mountains: number;
    tektok: number;
    gear: number;
    questions: number;
    sponsors: number;
    blog: number;
    eshop: number;
    total: number;
  };
  lastSyncDate: string | null;
}

export interface FullDataset {
  mountains: Mountain[];
  tektokMountains: TektokMountain[];
  gearItems: GearItem[];
  readinessQuestions: ReadinessQuestion[];
  sponsors: Sponsor[];
  blogPosts: BlogPost[];
  eshopItems: EShopItem[];
  eshopCategories?: EShopCategoryItem[];
  eshopBrands?: string[];
  heroSliderConfig?: HeroSliderConfig;
  backsoundConfig: BacksoundConfig;
}

/**
 * Deduplicate any array of records by primary key `id` (preserves first valid occurrence).
 */
export function deduplicateById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !item.id.trim()) continue;
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
  }
  return result;
}

/**
 * Retrieve set of item IDs that have been explicitly edited or created by admin
 */
export function getAdminModifiedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch {}
  return new Set<string>();
}

/**
 * Record an item ID as customized by admin
 */
export function markItemAsAdminModified(id: string) {
  if (!id) return;
  try {
    const current = getAdminModifiedIds();
    current.add(id);
    localStorage.setItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS, JSON.stringify(Array.from(current)));
  } catch (err) {
    console.warn('markItemAsAdminModified warning:', err);
  }
}

/**
 * Remove an item ID from admin modified registry (e.g. on delete or full reset)
 */
export function unmarkItemAsAdminModified(id: string) {
  if (!id) return;
  try {
    const current = getAdminModifiedIds();
    current.delete(id);
    localStorage.setItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS, JSON.stringify(Array.from(current)));
  } catch {}
}

/**
 * Clear all admin modified flags
 */
export function clearAdminModifiedRegistry() {
  try {
    localStorage.removeItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS);
  } catch {}
}

/**
 * Analyzes current active data against the republished codebase defaults.
 * Identifies what new items are available in code and what items are protected admin customizations.
 */
export function auditSyncDifferences(current: FullDataset): SyncAuditResult {
  const adminIds = getAdminModifiedIds();

  const currentMountainIds = new Set(current.mountains.map(m => m.id));
  const newMountains = CODEBASE_MOUNTAINS.filter(m => !currentMountainIds.has(m.id));

  const currentTektokIds = new Set(current.tektokMountains.map(t => t.id));
  const newTektok = CODEBASE_TEKTOK.filter(t => !currentTektokIds.has(t.id));

  const currentGearIds = new Set(current.gearItems.map(g => g.id));
  const newGear = CODEBASE_GEAR.filter(g => !currentGearIds.has(g.id));

  const currentQuestionIds = new Set(current.readinessQuestions.map(q => q.id));
  const newQuestions = CODEBASE_QUESTIONS.filter(q => !currentQuestionIds.has(q.id));

  const currentSponsorIds = new Set(current.sponsors.map(s => s.id));
  const newSponsors = CODEBASE_SPONSORS.filter(s => !currentSponsorIds.has(s.id));

  const currentBlogIds = new Set(current.blogPosts.map(b => b.id));
  const newBlog = CODEBASE_BLOG.filter(b => !currentBlogIds.has(b.id));

  const currentEshop = Array.isArray(current.eshopItems) ? current.eshopItems : [];
  const currentEshopIds = new Set(currentEshop.map(e => e.id));
  const newEshop = CODEBASE_ESHOP.filter(e => !currentEshopIds.has(e.id));

  const totalNew =
    newMountains.length +
    newTektok.length +
    newGear.length +
    newQuestions.length +
    newSponsors.length +
    newBlog.length +
    newEshop.length;

  const countAdminModified = (items: { id: string }[], checkPhoto = false) => {
    return items.filter(i => adminIds.has(i.id) || (checkPhoto && Boolean(getCustomPhoto(i.id)))).length;
  };

  const adminModMountains = countAdminModified(current.mountains, true);
  const adminModTektok = countAdminModified(current.tektokMountains, true);
  const adminModGear = countAdminModified(current.gearItems);
  const adminModQuestions = countAdminModified(current.readinessQuestions);
  const adminModSponsors = countAdminModified(current.sponsors);
  const adminModBlog = countAdminModified(current.blogPosts);
  const adminModEshop = countAdminModified(currentEshop);

  let lastSyncDate: string | null = null;
  try {
    const rawTs = localStorage.getItem(SYNC_STORAGE_KEYS.LAST_SYNC_TIMESTAMP);
    if (rawTs) {
      lastSyncDate = new Date(Number(rawTs)).toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  } catch {}

  return {
    hasNewCodebaseData: totalNew > 0,
    totalNewItems: totalNew,
    newItemsByCategory: {
      mountains: newMountains,
      tektok: newTektok,
      gear: newGear,
      questions: newQuestions,
      sponsors: newSponsors,
      blog: newBlog,
      eshop: newEshop,
    },
    adminModifiedCounts: {
      mountains: adminModMountains,
      tektok: adminModTektok,
      gear: adminModGear,
      questions: adminModQuestions,
      sponsors: adminModSponsors,
      blog: adminModBlog,
      eshop: adminModEshop,
      total:
        adminModMountains +
        adminModTektok +
        adminModGear +
        adminModQuestions +
        adminModSponsors +
        adminModBlog +
        adminModEshop,
    },
    lastSyncDate,
  };
}

/**
 * Intelligent Smart Merge Algorithm:
 * - 100% PROTECTS any item edited or created by admin (will NEVER be overwritten by defaults).
 * - ADDS any newly published items from the updated codebase.
 * - DEDUPLICATES primary keys across every collection.
 * - For unmodified items, applies structural/schema fixes from updated codebase cleanly.
 */
export function performSmartSync(current: FullDataset): {
  merged: FullDataset;
  addedCount: number;
  updatedCount: number;
  reportMessages: string[];
} {
  const adminIds = getAdminModifiedIds();
  const reportMessages: string[] = [];
  let addedCount = 0;
  let updatedCount = 0;

  // 1. Mountains Smart Merge
  const codebaseMountainMap = new Map(CODEBASE_MOUNTAINS.map(m => [m.id, m]));
  const cleanMountains = deduplicateById(current.mountains);
  const currentMountainIds = new Set(cleanMountains.map(m => m.id));

  const mergedMountains: Mountain[] = cleanMountains.map(m => {
    const isCustom = adminIds.has(m.id);
    const customPhoto = getCustomPhoto(m.id);
    const codeRef = codebaseMountainMap.get(m.id);

    if (!codeRef) {
      return customPhoto ? { ...m, image: customPhoto } : m;
    }

    if (isCustom) {
      const isDangerousClosure = codeRef.pvmbgLevel === 'Level IV (Awas)';
      return {
        ...codeRef,
        ...m,
        ...(isDangerousClosure ? { statusJalur: 'Ditutup' as const, pvmbgLevel: codeRef.pvmbgLevel } : {}),
        image: customPhoto || m.image,
      };
    }

    updatedCount++;
    return {
      ...codeRef,
      image: customPhoto || codeRef.image,
    };
  });

  CODEBASE_MOUNTAINS.forEach(defM => {
    if (!currentMountainIds.has(defM.id)) {
      const customPhoto = getCustomPhoto(defM.id);
      mergedMountains.push(customPhoto ? { ...defM, image: customPhoto } : defM);
      addedCount++;
      reportMessages.push(`Gunung baru ditambahkan: ${defM.name}`);
    }
  });

  // 2. Tektok Smart Merge
  const codebaseTektokMap = new Map(CODEBASE_TEKTOK.map(t => [t.id, t]));
  const cleanTektok = deduplicateById(current.tektokMountains);
  const currentTektokIds = new Set(cleanTektok.map(t => t.id));

  const mergedTektok: TektokMountain[] = cleanTektok.map(t => {
    const isCustom = adminIds.has(t.id);
    const customPhoto = getCustomPhoto(t.id);
    const codeRef = codebaseTektokMap.get(t.id);

    if (!codeRef) return customPhoto ? { ...t, image: customPhoto } : t;
    if (isCustom) return { ...codeRef, ...t, image: customPhoto || t.image };

    updatedCount++;
    return { ...codeRef, image: customPhoto || codeRef.image };
  });

  CODEBASE_TEKTOK.forEach(defT => {
    if (!currentTektokIds.has(defT.id)) {
      const customPhoto = getCustomPhoto(defT.id);
      mergedTektok.push(customPhoto ? { ...defT, image: customPhoto } : defT);
      addedCount++;
      reportMessages.push(`Tektok baru ditambahkan: ${defT.name}`);
    }
  });

  // 3. Gear Smart Merge
  const codebaseGearMap = new Map(CODEBASE_GEAR.map(g => [g.id, g]));
  const cleanGear = deduplicateById(current.gearItems);
  const currentGearIds = new Set(cleanGear.map(g => g.id));

  const mergedGear: GearItem[] = cleanGear.map(g => {
    const isCustom = adminIds.has(g.id);
    const codeRef = codebaseGearMap.get(g.id);
    if (!codeRef) return g;
    if (isCustom) return { ...codeRef, ...g };
    updatedCount++;
    return { ...codeRef };
  });

  CODEBASE_GEAR.forEach(defG => {
    if (!currentGearIds.has(defG.id)) {
      mergedGear.push(defG);
      addedCount++;
      reportMessages.push(`Gear baru ditambahkan: ${defG.name}`);
    }
  });

  // 4. Questions Smart Merge
  const codebaseQuestionMap = new Map(CODEBASE_QUESTIONS.map(q => [q.id, q]));
  const cleanQuestions = deduplicateById(current.readinessQuestions);
  const currentQuestionIds = new Set(cleanQuestions.map(q => q.id));

  const mergedQuestions: ReadinessQuestion[] = cleanQuestions.map(q => {
    const isCustom = adminIds.has(q.id);
    const codeRef = codebaseQuestionMap.get(q.id);
    if (!codeRef) return q;
    if (isCustom) return { ...codeRef, ...q };
    updatedCount++;
    return { ...codeRef };
  });

  CODEBASE_QUESTIONS.forEach(defQ => {
    if (!currentQuestionIds.has(defQ.id)) {
      mergedQuestions.push(defQ);
      addedCount++;
      reportMessages.push(`Soal audit baru ditambahkan`);
    }
  });

  // 5. Sponsors Smart Merge
  const codebaseSponsorMap = new Map(CODEBASE_SPONSORS.map(s => [s.id, s]));
  const cleanSponsors = deduplicateById(current.sponsors);
  const currentSponsorIds = new Set(cleanSponsors.map(s => s.id));

  const mergedSponsors: Sponsor[] = cleanSponsors.map(s => {
    const isCustom = adminIds.has(s.id);
    const codeRef = codebaseSponsorMap.get(s.id);
    if (!codeRef) return s;
    if (isCustom) return { ...codeRef, ...s };
    updatedCount++;
    return { ...codeRef };
  });

  CODEBASE_SPONSORS.forEach(defS => {
    if (!currentSponsorIds.has(defS.id)) {
      mergedSponsors.push(defS);
      addedCount++;
      reportMessages.push(`Sponsor baru dari sistem ditambahkan: ${defS.name}`);
    }
  });

  // 6. Blog Posts Smart Merge (newest missing defaults prepended cleanly)
  const codebaseBlogMap = new Map(CODEBASE_BLOG.map(b => [b.id, b]));
  const cleanBlog = deduplicateById(current.blogPosts);
  const currentBlogIds = new Set(cleanBlog.map(b => b.id));

  const mergedBlog: BlogPost[] = cleanBlog.map(b => {
    const isCustom = adminIds.has(b.id);
    const codeRef = codebaseBlogMap.get(b.id);
    if (!codeRef) return b;
    if (isCustom) return { ...codeRef, ...b };
    updatedCount++;
    return { ...codeRef };
  });

  const newBlogsToPrepend: BlogPost[] = [];
  CODEBASE_BLOG.forEach(defB => {
    if (!currentBlogIds.has(defB.id)) {
      newBlogsToPrepend.push(defB);
      addedCount++;
      reportMessages.push(`Artikel blog baru dari sistem ditambahkan: ${defB.title}`);
    }
  });
  if (newBlogsToPrepend.length > 0) {
    mergedBlog.unshift(...newBlogsToPrepend);
  }

  // 7. eShop Items Smart Merge
  const codebaseEshopMap = new Map(CODEBASE_ESHOP.map(e => [e.id, e]));
  const cleanEshop = deduplicateById(Array.isArray(current.eshopItems) ? current.eshopItems : []);
  const currentEshopIds = new Set(cleanEshop.map(e => e.id));

  const mergedEshop: EShopItem[] = cleanEshop.map(item => {
    const isCustom = adminIds.has(item.id);
    const codeRef = codebaseEshopMap.get(item.id);
    const normalizeImages = (entry: EShopItem): string[] =>
      Array.isArray(entry.images) && entry.images.length > 0
        ? entry.images
        : entry.image
          ? [entry.image]
          : [];

    if (!codeRef) {
      return { ...item, images: normalizeImages(item) };
    }
    if (isCustom) {
      return {
        ...codeRef,
        ...item,
        images: normalizeImages(item).length > 0 ? normalizeImages(item) : normalizeImages(codeRef)
      };
    }
    updatedCount++;
    return { ...codeRef, images: normalizeImages(codeRef) };
  });

  CODEBASE_ESHOP.forEach(defE => {
    if (!currentEshopIds.has(defE.id)) {
      mergedEshop.push(defE);
      addedCount++;
      reportMessages.push(`Produk eShop baru ditambahkan: ${defE.name}`);
    }
  });

  // 8. eShop Categories & Brands Merge
  const mergedCategories = deduplicateById([
    ...(Array.isArray(current.eshopCategories) ? current.eshopCategories : []),
    ...CODEBASE_ESHOP_CATEGORIES
  ]);

  const existingBrandLower = new Set((current.eshopBrands || []).map(b => b.toLowerCase()));
  const mergedBrands = [
    ...(Array.isArray(current.eshopBrands) ? current.eshopBrands : []),
    ...CODEBASE_ESHOP_BRANDS.filter(b => !existingBrandLower.has(b.toLowerCase()))
  ];

  // Record sync timestamp
  try {
    localStorage.setItem(SYNC_STORAGE_KEYS.LAST_SYNC_TIMESTAMP, Date.now().toString());
  } catch {}

  return {
    merged: {
      mountains: mergedMountains,
      tektokMountains: mergedTektok,
      gearItems: mergedGear,
      readinessQuestions: mergedQuestions,
      sponsors: mergedSponsors,
      blogPosts: mergedBlog,
      eshopItems: mergedEshop,
      eshopCategories: mergedCategories,
      eshopBrands: mergedBrands,
      heroSliderConfig: current.heroSliderConfig || DEFAULT_HERO_SLIDER_CONFIG,
      backsoundConfig: current.backsoundConfig,
    },
    addedCount,
    updatedCount,
    reportMessages,
  };
}

/**
 * Strip heavy base64 data URIs before writing restore point to localStorage
 * (custom photos are safely persisted in IndexedDB via photoStorage).
 */
function stripHeavyBase64ForRestorePoint(dataset: FullDataset): FullDataset {
  const defaultMountainImg = new Map(CODEBASE_MOUNTAINS.map(m => [m.id, m.image]));
  const defaultTektokImg = new Map(CODEBASE_TEKTOK.map(t => [t.id, t.image]));

  return {
    ...dataset,
    mountains: dataset.mountains.map(m => ({
      ...m,
      image: m.image?.startsWith('data:') ? (defaultMountainImg.get(m.id) || `/images/mountains/${m.id}.svg`) : m.image
    })),
    tektokMountains: dataset.tektokMountains.map(t => ({
      ...t,
      image: t.image?.startsWith('data:') ? (defaultTektokImg.get(t.id) || `/images/mountains/${t.id}.svg`) : t.image
    }))
  };
}

/**
 * Creates an instantaneous safety backup point before applying changes
 */
export function saveRestorePoint(dataset: FullDataset) {
  try {
    const lightweightDataset = stripHeavyBase64ForRestorePoint(dataset);
    const payload = {
      timestamp: Date.now(),
      dataset: lightweightDataset,
      adminIds: Array.from(getAdminModifiedIds())
    };
    localStorage.setItem(SYNC_STORAGE_KEYS.RESTORE_POINT, JSON.stringify(payload));
    return true;
  } catch (err) {
    console.warn('saveRestorePoint failed:', err);
    return false;
  }
}

/**
 * Checks if a restore point exists and gets its date
 */
export function getRestorePointInfo(): { exists: boolean; date?: string } {
  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEYS.RESTORE_POINT);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.timestamp) {
        return {
          exists: true,
          date: new Date(parsed.timestamp).toLocaleString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        };
      }
    }
  } catch {}
  return { exists: false };
}

/**
 * Rolls back data to the last restore point
 */
export function restoreFromLastPoint(): FullDataset | null {
  try {
    const raw = localStorage.getItem(SYNC_STORAGE_KEYS.RESTORE_POINT);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.dataset) {
        if (Array.isArray(parsed.adminIds)) {
          localStorage.setItem(SYNC_STORAGE_KEYS.ADMIN_MODIFIED_IDS, JSON.stringify(parsed.adminIds));
        }
        return parsed.dataset;
      }
    }
  } catch {}
  return null;
}
