/**
 * Multi-tier Persistent Mountain Photo Storage Engine
 * 
 * Features:
 * 1. Synchronous In-Memory Cache (fast instant reads with zero latency)
 * 2. Persistent IndexedDB Layer (unlimited quota, immune to 5MB localStorage cap)
 * 3. LocalStorage fallback with smart pruning & quota-exceeded recovery
 * 4. Reactive CustomEvent broadcasting for instant card & explorer updates
 * 5. Multi-key alias normalization (handles -tektok, gunung-, and base slugs seamlessly)
 */

const DB_NAME = 'gunungready_photo_db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';

// In-memory cache for synchronous immediate retrieval
const memoryCache = new Map<string, string>();

/**
 * Normalizes mountain ID and generates all possible alias keys
 */
export function getPhotoKeyVariants(mountainId: string): string[] {
  if (!mountainId) return [];
  const trimmed = mountainId.trim().toLowerCase();
  const cleanKey = trimmed
    .replace(/^gunung-/, '')
    .replace(/-tektok.*$/, '')
    .replace(/-selo.*$/, '')
    .replace(/-putri.*$/, '')
    .replace(/-dieng.*$/, '')
    .replace(/-bambangan.*$/, '')
    .replace(/-kledung.*$/, '')
    .replace(/-garung.*$/, '')
    .replace(/-cetho.*$/, '')
    .replace(/-baderan.*$/, '')
    .replace(/-lembang.*$/, '');

  const keys = new Set<string>();
  keys.add(trimmed);
  if (cleanKey) {
    keys.add(cleanKey);
    keys.add(`gunung-${cleanKey}`);
    keys.add(`${cleanKey}-tektok`);
  }
  return Array.from(keys);
}

/**
 * IndexedDB helper with graceful degradation
 */
function openIndexedDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }

    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event: any) => {
        const db = event.target.result as IDBDatabase;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };

      request.onsuccess = (event: any) => {
        resolve(event.target.result as IDBDatabase);
      };

      request.onerror = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

/**
 * Persist photo to IndexedDB asynchronously
 */
async function saveToIndexedDB(id: string, dataUrl: string): Promise<void> {
  try {
    const db = await openIndexedDB();
    if (!db) return;

    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put({ id, dataUrl, updatedAt: Date.now() });

    return new Promise((resolve) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (err) {
    console.warn('saveToIndexedDB warning:', err);
  }
}

/**
 * Delete photo from IndexedDB
 */
async function deleteFromIndexedDB(id: string): Promise<void> {
  try {
    const db = await openIndexedDB();
    if (!db) return;

    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);

    return new Promise((resolve) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
}

/**
 * Prunes obsolete or dead localStorage keys to free space when QuotaExceededError occurs
 */
function freeLocalStorageSpace(): void {
  try {
    const keysToRemove = [
      'gunungready_crud_mountains_v1',
      'gunungready_crud_mountains_v2',
      'gunungready_crud_tektok_v1',
      'gunungready_crud_gear_v1',
      'gunungready_crud_questions_v1'
    ];
    for (const key of keysToRemove) {
      localStorage.removeItem(key);
    }
  } catch {}
}

/**
 * Synchronous photo getter:
 * 1. Checks in-memory cache for any alias variants
 * 2. Checks localStorage for any alias variants
 */
export function getCustomPhoto(mountainId: string): string | null {
  if (!mountainId) return null;
  const variants = getPhotoKeyVariants(mountainId);

  // 1. In-memory check
  for (const key of variants) {
    const mem = memoryCache.get(key);
    if (mem) return mem;
  }

  // 2. LocalStorage check
  try {
    for (const key of variants) {
      const stored = localStorage.getItem(`gunungready_photo_${key}`);
      if (stored) {
        // Hydrate memory cache for subsequent instant hits
        variants.forEach(k => memoryCache.set(k, stored));
        return stored;
      }
    }
  } catch {}

  return null;
}

/**
 * Synchronous & Asynchronous photo saver:
 * 1. Caches in memory across all alias keys
 * 2. Emits reactive window event
 * 3. Persists into IndexedDB
 * 4. Persists into localStorage with quota protection
 */
export function saveCustomPhoto(mountainId: string, dataUrl: string): void {
  if (!mountainId || !dataUrl) return;

  const variants = getPhotoKeyVariants(mountainId);

  // 1. Immediately store in memory cache for all variants
  for (const key of variants) {
    memoryCache.set(key, dataUrl);
  }

  // 2. Dispatch custom event so all active cards, modals, and explorers re-render instantly
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('gunungready_photo_updated', {
        detail: { mountainId, variants, dataUrl }
      })
    );
  }

  // 3. Persist to IndexedDB (unlimited quota, handles high-res photos effortlessly)
  for (const key of variants) {
    saveToIndexedDB(key, dataUrl).catch(() => {});
  }

  // 4. Persist to localStorage with safety
  try {
    localStorage.setItem(`gunungready_photo_${mountainId}`, dataUrl);
    const cleanKey = variants.find(v => !v.includes('-tektok') && !v.startsWith('gunung-'));
    if (cleanKey && cleanKey !== mountainId) {
      localStorage.setItem(`gunungready_photo_${cleanKey}`, dataUrl);
    }
  } catch (err: any) {
    // Quota exceeded: clean obsolete keys and retry once
    freeLocalStorageSpace();
    try {
      localStorage.setItem(`gunungready_photo_${mountainId}`, dataUrl);
    } catch {
      // LocalStorage is full, but IndexedDB and memoryCache are safely storing the image!
      console.warn('LocalStorage quota reached. Image safely stored in IndexedDB & memory.');
    }
  }
}

/**
 * Remove custom photo from memory, IndexedDB, and localStorage
 */
export function removeCustomPhoto(mountainId: string): void {
  if (!mountainId) return;
  const variants = getPhotoKeyVariants(mountainId);

  for (const key of variants) {
    memoryCache.delete(key);
    deleteFromIndexedDB(key).catch(() => {});
    try {
      localStorage.removeItem(`gunungready_photo_${key}`);
    } catch {}
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('gunungready_photo_updated', {
        detail: { mountainId, variants, dataUrl: null }
      })
    );
  }
}

/**
 * Preload all photos from IndexedDB into memoryCache on app startup
 */
export async function initPhotoStorage(): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    const db = await openIndexedDB();
    if (!db) return;

    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const request = store.openCursor();

    let count = 0;
    request.onsuccess = (event: any) => {
      const cursor = event.target.result;
      if (cursor) {
        const item = cursor.value;
        if (item && item.id && item.dataUrl) {
          const variants = getPhotoKeyVariants(item.id);
          variants.forEach(k => memoryCache.set(k, item.dataUrl));
          count++;
        }
        cursor.continue();
      } else {
        if (count > 0) {
          window.dispatchEvent(
            new CustomEvent('gunungready_photo_updated', {
              detail: { initialized: true, count }
            })
          );
        }
      }
    };
  } catch (err) {
    console.warn('initPhotoStorage warning:', err);
  }
}

// Auto-run initialization in browser
if (typeof window !== 'undefined') {
  initPhotoStorage();
}
