/**
 * Audio Storage Helper for GunungReady.
 * Uses browser IndexedDB to store audio files reliably up to 50MB+ per file,
 * avoiding the ~5MB quota limit of localStorage.
 *
 * Supports:
 * 1. Multi-file audio uploads storage with unique IDs.
 * 2. Retrieval of all uploaded tracks for listing in the UI.
 * 3. Individual audio deletion and "Gunakan sebagai backsound" selection.
 * 4. Backward-compatible migration of legacy single-audio uploads.
 * 5. Curated and custom playlist collections (YouTube & Direct Audio URLs).
 */

const DB_NAME = 'gunungready_audio_db';
const DB_VERSION = 2; // Incremented for multi-track store support
const STORE_NAME = 'audio_files';
const LEGACY_AUDIO_KEY = 'active_custom_audio';
const TRACKS_INDEX_KEY = '__gunungready_uploaded_tracks_index__';
const ACTIVE_TRACK_ID_KEY = '__gunungready_active_track_id__';
const PLAYLIST_STORAGE_KEY = 'gunungready_custom_playlist_v2';

export interface StoredAudioMeta {
  id?: string;
  name: string;
  title?: string;
  size: number;
  type: string;
  updatedAt: number;
}

export interface StoredAudioTrackItem {
  id: string;
  name: string;
  title: string;
  size: number;
  type: string;
  updatedAt: number;
}

export interface PlaylistItem {
  id: string;
  title: string;
  artist?: string;
  type: 'youtube' | 'audio_url' | 'preset';
  url: string;
  description?: string;
  isCustom?: boolean;
  createdAt?: number;
}

/**
 * Curated Preset Soundscapes & Climbing Playlists
 */
export const DEFAULT_CURATED_PLAYLIST: PlaylistItem[] = [
  {
    id: 'preset-luke-willies',
    title: 'Luke Willies - Everything Works Out in the End',
    artist: 'Luke Willies',
    type: 'youtube',
    url: 'https://www.youtube.com/watch?v=m9OoDla4UmU',
    description: 'Lagu tema ikonik pendakian & perjalanan alam yang syahdu dan menenangkan.',
    isCustom: false
  },
  {
    id: 'preset-alpine-wind',
    title: 'Suasana Hembusan Angin Puncak & Hutan Cemara',
    artist: 'Soundscape GunungReady',
    type: 'audio_url',
    url: 'https://cdn.freesound.org/previews/563/563816_9159316-lq.mp3',
    description: 'Suara alami deru angin sejuk melintasi pepohonan cemara lereng gunung.',
    isCustom: false
  },
  {
    id: 'preset-rainforest-birds',
    title: 'Hutan Hujan Tropis & Kicau Burung Pagi',
    artist: 'Alam Rimba Nusantara',
    type: 'audio_url',
    url: 'https://cdn.freesound.org/previews/530/530415_11861866-lq.mp3',
    description: 'Suasana fajar di pos pendakian dengan riak air jernih dan kicauan burung pegunungan.',
    isCustom: false
  },
  {
    id: 'preset-acoustic-sunrise',
    title: 'Petikan Gitar Akustik Sunrise Camp',
    artist: 'Acoustic Trail Vibes',
    type: 'audio_url',
    url: 'https://cdn.freesound.org/previews/415/415804_5121236-lq.mp3',
    description: 'Petikan dawai gitar lembut mengiringi secangkir kopi hangat saat matahari terbit.',
    isCustom: false
  },
  {
    id: 'preset-meditative-flute',
    title: 'Harmoni Seruling Kedamaian Lembah Kabut',
    artist: 'Mountain Serenity',
    type: 'audio_url',
    url: 'https://cdn.freesound.org/previews/450/450616_9273934-lq.mp3',
    description: 'Melodi instrumental seruling meditatif pengiring ketenangan samudra awan.',
    isCustom: false
  }
];

function openAudioDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak didukung oleh browser ini.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Get the list of all uploaded audio tracks metadata from IndexedDB
 */
export async function getAllUploadedAudioTracks(): Promise<StoredAudioTrackItem[]> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);

      const req = store.get(TRACKS_INDEX_KEY);
      req.onsuccess = async () => {
        let list: StoredAudioTrackItem[] = req.result || [];

        // Check if there is a legacy single-file record that hasn't been migrated
        const legacyReq = store.get(LEGACY_AUDIO_KEY);
        legacyReq.onsuccess = () => {
          const legacy = legacyReq.result;
          if (legacy && legacy.blob && !list.some(t => t.id === 'legacy_default')) {
            const legacyItem: StoredAudioTrackItem = {
              id: 'legacy_default',
              name: legacy.name || 'custom-audio.mp3',
              title: (legacy.name || 'Audio Backsound Utama').replace(/\.[^/.]+$/, ''),
              size: legacy.size || legacy.blob.size || 0,
              type: legacy.type || legacy.blob.type || 'audio/mpeg',
              updatedAt: legacy.updatedAt || Date.now()
            };
            list = [legacyItem, ...list];
          }
          resolve(list);
        };
        legacyReq.onerror = () => resolve(list);
      };
      req.onerror = () => resolve([]);
    });
  } catch (err) {
    console.warn('Error reading tracks index from IndexedDB:', err);
    return [];
  }
}

/**
 * Save an uploaded audio file as a new track item in IndexedDB
 */
export async function saveUploadedAudioFile(file: File, customTitle?: string): Promise<StoredAudioTrackItem> {
  const db = await openAudioDB();

  const id = `track_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const cleanTitle = (customTitle?.trim() || file.name.replace(/\.[^/.]+$/, '')).trim();

  const trackMeta: StoredAudioTrackItem = {
    id,
    name: file.name,
    title: cleanTitle || file.name,
    size: file.size,
    type: file.type || 'audio/mpeg',
    updatedAt: Date.now()
  };

  const record = {
    id,
    blob: file,
    name: file.name,
    title: cleanTitle || file.name,
    size: file.size,
    type: file.type || 'audio/mpeg',
    updatedAt: trackMeta.updatedAt
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    // Save individual file blob with key `file_${id}`
    store.put(record, `file_${id}`);

    // Also update legacy key for instant fallback compatibility
    store.put(record, LEGACY_AUDIO_KEY);

    // Update active track ID
    store.put(id, ACTIVE_TRACK_ID_KEY);

    // Update index of all tracks
    const indexReq = store.get(TRACKS_INDEX_KEY);
    indexReq.onsuccess = () => {
      const existingList: StoredAudioTrackItem[] = indexReq.result || [];
      const updatedList = [trackMeta, ...existingList.filter(t => t.id !== id)];
      store.put(updatedList, TRACKS_INDEX_KEY);
    };

    tx.oncomplete = () => {
      try {
        localStorage.setItem(ACTIVE_TRACK_ID_KEY, id);
      } catch {}
      resolve(trackMeta);
    };

    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Get an uploaded audio blob by specific track ID (or currently active track if not specified)
 */
export async function getUploadedAudioBlobById(trackId?: string): Promise<{ blob: Blob; meta: StoredAudioMeta } | null> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);

      const targetKey = trackId ? (trackId === 'legacy_default' ? LEGACY_AUDIO_KEY : `file_${trackId}`) : null;

      if (targetKey) {
        const req = store.get(targetKey);
        req.onsuccess = () => {
          const res = req.result;
          if (res && res.blob) {
            resolve({
              blob: res.blob,
              meta: {
                id: res.id || trackId,
                name: res.name || 'custom-audio.mp3',
                title: res.title,
                size: res.size || res.blob.size || 0,
                type: res.type || res.blob.type || 'audio/mpeg',
                updatedAt: res.updatedAt || Date.now()
              }
            });
            return;
          }
          // Fallback to legacy
          fallbackToLegacy();
        };
        req.onerror = () => fallbackToLegacy();
      } else {
        fallbackToLegacy();
      }

      function fallbackToLegacy() {
        const legacyReq = store.get(LEGACY_AUDIO_KEY);
        legacyReq.onsuccess = () => {
          const result = legacyReq.result;
          if (result && result.blob) {
            resolve({
              blob: result.blob,
              meta: {
                id: result.id || 'legacy_default',
                name: result.name || 'custom-audio.mp3',
                title: result.title,
                size: result.size || result.blob.size || 0,
                type: result.type || result.blob.type || 'audio/mpeg',
                updatedAt: result.updatedAt || Date.now()
              }
            });
          } else {
            resolve(null);
          }
        };
        legacyReq.onerror = () => resolve(null);
      }
    });
  } catch (err) {
    console.warn('Error reading audio blob by id:', err);
    return null;
  }
}

/**
 * Backward compatible getUploadedAudioBlob (fetches active or latest audio)
 */
export async function getUploadedAudioBlob(): Promise<{ blob: Blob; meta: StoredAudioMeta } | null> {
  let activeId: string | null = null;
  try {
    activeId = localStorage.getItem(ACTIVE_TRACK_ID_KEY);
  } catch {}
  return getUploadedAudioBlobById(activeId || undefined);
}

/**
 * Set a specific uploaded audio track as active backsound
 */
export async function setActiveBacksoundTrack(trackId: string): Promise<void> {
  try {
    localStorage.setItem(ACTIVE_TRACK_ID_KEY, trackId);
  } catch {}

  try {
    const db = await openAudioDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    store.put(trackId, ACTIVE_TRACK_ID_KEY);

    // If it's a file, mirror to legacy key for compatibility
    const key = trackId === 'legacy_default' ? LEGACY_AUDIO_KEY : `file_${trackId}`;
    const req = store.get(key);
    req.onsuccess = () => {
      if (req.result && req.result.blob) {
        store.put(req.result, LEGACY_AUDIO_KEY);
      }
    };
  } catch {}
}

/**
 * Delete an uploaded audio track by ID from IndexedDB
 */
export async function deleteUploadedAudioTrack(trackId: string): Promise<void> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);

      // Delete file entry
      if (trackId === 'legacy_default') {
        store.delete(LEGACY_AUDIO_KEY);
      } else {
        store.delete(`file_${trackId}`);
      }

      // Update index
      const indexReq = store.get(TRACKS_INDEX_KEY);
      indexReq.onsuccess = () => {
        const existingList: StoredAudioTrackItem[] = indexReq.result || [];
        const updatedList = existingList.filter(t => t.id !== trackId);
        store.put(updatedList, TRACKS_INDEX_KEY);
      };

      tx.oncomplete = () => {
        try {
          if (localStorage.getItem(ACTIVE_TRACK_ID_KEY) === trackId) {
            localStorage.removeItem(ACTIVE_TRACK_ID_KEY);
          }
        } catch {}
        resolve();
      };
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('Error deleting track from IndexedDB:', err);
  }
}

/**
 * Clear all uploaded audio (reset)
 */
export async function clearUploadedAudio(): Promise<void> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.clear();
      req.onsuccess = () => {
        try {
          localStorage.removeItem(ACTIVE_TRACK_ID_KEY);
        } catch {}
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
  } catch {}
}

const PLAYLIST_IDB_KEY = '__gunungready_custom_playlist_v2__';
const DELETED_PRESET_STORAGE_KEY = 'gunungready_deleted_preset_playlist_v1';
const DELETED_PRESET_IDB_KEY = '__gunungready_deleted_preset_playlist_v1__';
export const PLAYLIST_UPDATED_EVENT = 'gunungready_playlist_updated';

// In-memory cache prevents data loss when localStorage hits QuotaExceededError
let memoryCustomPlaylist: PlaylistItem[] | null = null;
let memoryDeletedPresetIds: Set<string> | null = null;

function notifyPlaylistUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PLAYLIST_UPDATED_EVENT));
  }
}

async function saveCustomPlaylistToIDB(items: PlaylistItem[]): Promise<void> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(items, PLAYLIST_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore IDB failures silently
  }
}

async function saveDeletedPresetIdsToIDB(ids: string[]): Promise<void> {
  try {
    const db = await openAudioDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(ids, DELETED_PRESET_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore IDB failures silently
  }
}

export function getDeletedPresetIds(): Set<string> {
  if (memoryDeletedPresetIds !== null) {
    return memoryDeletedPresetIds;
  }
  try {
    const saved = localStorage.getItem(DELETED_PRESET_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        memoryDeletedPresetIds = new Set(parsed.filter((v): v is string => typeof v === 'string'));
        return memoryDeletedPresetIds;
      }
    }
  } catch {}
  memoryDeletedPresetIds = new Set<string>();
  return memoryDeletedPresetIds;
}

/**
 * Hydrate custom playlist items and deleted preset IDs from IndexedDB
 * (fallback when localStorage is full or cleared)
 */
export async function hydrateCustomPlaylistFromIDB(): Promise<PlaylistItem[]> {
  try {
    const db = await openAudioDB();
    const { idbItems, idbDeletedIds } = await new Promise<{
      idbItems: PlaylistItem[];
      idbDeletedIds: string[];
    }>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      let itemsResult: PlaylistItem[] = [];
      let deletedResult: string[] = [];

      const reqItems = store.get(PLAYLIST_IDB_KEY);
      reqItems.onsuccess = () => {
        if (Array.isArray(reqItems.result)) itemsResult = reqItems.result;
      };

      const reqDeleted = store.get(DELETED_PRESET_IDB_KEY);
      reqDeleted.onsuccess = () => {
        if (Array.isArray(reqDeleted.result)) {
          deletedResult = reqDeleted.result.filter((v): v is string => typeof v === 'string');
        }
      };

      tx.oncomplete = () => resolve({ idbItems: itemsResult, idbDeletedIds: deletedResult });
      tx.onerror = () => resolve({ idbItems: [], idbDeletedIds: [] });
    });

    // Hydrate deleted preset IDs
    const currentDeleted = getDeletedPresetIds();
    if (idbDeletedIds.length > 0) {
      idbDeletedIds.forEach((id) => currentDeleted.add(id));
      memoryDeletedPresetIds = currentDeleted;
      try {
        localStorage.setItem(DELETED_PRESET_STORAGE_KEY, JSON.stringify(Array.from(currentDeleted)));
      } catch {}
    }

    const localItems = getCustomPlaylistItems();
    if (idbItems.length > 0) {
      const mergedMap = new Map<string, PlaylistItem>();
      [...localItems, ...idbItems].forEach((item) => {
        if (item && item.id && !mergedMap.has(item.id)) {
          mergedMap.set(item.id, item);
        }
      });
      const merged = Array.from(mergedMap.values()).sort(
        (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
      );
      memoryCustomPlaylist = merged;
      try {
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(merged));
      } catch {}
      return merged;
    }
    return localItems;
  } catch {
    return getCustomPlaylistItems();
  }
}

/**
 * Playlist Manager: Retrieve custom playlist items safely from memory/localStorage
 */
export function getCustomPlaylistItems(): PlaylistItem[] {
  if (memoryCustomPlaylist !== null) {
    return memoryCustomPlaylist;
  }
  try {
    const saved = localStorage.getItem(PLAYLIST_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        memoryCustomPlaylist = parsed;
        return parsed;
      }
    }
  } catch {}
  memoryCustomPlaylist = [];
  return [];
}

export function restoreCustomPlaylistBackup(
  items: PlaylistItem[],
  deletedPresetIds?: string[],
  mode: 'replace' | 'merge' = 'replace'
): void {
  const cleanItems = Array.isArray(items)
    ? items.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
    : [];

  let nextItems: PlaylistItem[];
  if (mode === 'merge') {
    const existing = getCustomPlaylistItems();
    const map = new Map<string, PlaylistItem>();
    [...cleanItems, ...existing].forEach((item) => {
      if (item && item.id && !map.has(item.id)) {
        map.set(item.id, item);
      }
    });
    nextItems = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } else {
    nextItems = cleanItems;
  }

  memoryCustomPlaylist = nextItems;
  try {
    localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(nextItems));
  } catch {}
  void saveCustomPlaylistToIDB(nextItems);

  if (Array.isArray(deletedPresetIds)) {
    const cleanDeleted = deletedPresetIds.filter((id): id is string => typeof id === 'string');
    const nextDeleted =
      mode === 'merge'
        ? Array.from(new Set([...Array.from(getDeletedPresetIds()), ...cleanDeleted]))
        : Array.from(new Set(cleanDeleted));
    memoryDeletedPresetIds = new Set(nextDeleted);
    try {
      localStorage.setItem(DELETED_PRESET_STORAGE_KEY, JSON.stringify(nextDeleted));
    } catch {}
    void saveDeletedPresetIdsToIDB(nextDeleted);
  }

  notifyPlaylistUpdated();
}

/**
 * Normalize user-supplied URL (adds https:// if protocol is omitted for web domains)
 */
export function normalizeMediaUrl(rawUrl: string, type: 'youtube' | 'audio_url'): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Allow relative local paths like /audio/song.mp3
  if (trimmed.startsWith('/')) return trimmed;

  // If YouTube raw 11-char ID is provided, convert to standard watch URL
  if (type === 'youtube' && /^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return `https://www.youtube.com/watch?v=${trimmed}`;
  }

  // Add https:// if protocol is missing
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

/**
 * Playlist Manager: Add a new custom YouTube or Audio URL to the playlist
 */
export function addCustomPlaylistItem(item: {
  title: string;
  artist?: string;
  type: 'youtube' | 'audio_url';
  url: string;
  description?: string;
}): PlaylistItem {
  const normalizedUrl = normalizeMediaUrl(item.url, item.type);

  const newItem: PlaylistItem = {
    id: `custom_playlist_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: item.title.trim(),
    artist: item.artist?.trim() || 'Koleksi Kustom',
    type: item.type,
    url: normalizedUrl,
    description: item.description?.trim(),
    isCustom: true,
    createdAt: Date.now()
  };

  const current = getCustomPlaylistItems();
  const updated = [newItem, ...current];
  memoryCustomPlaylist = updated;

  try {
    localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('localStorage quota exceeded for playlist, persisted in IndexedDB/memory:', err);
  }

  // Always persist redundantly to IndexedDB
  void saveCustomPlaylistToIDB(updated);
  notifyPlaylistUpdated();

  return newItem;
}

/**
 * Playlist Manager: Delete ANY item (custom or curated preset) from the playlist database
 */
export function deletePlaylistItem(id: string): void {
  // 1. Remove from custom items if present
  const current = getCustomPlaylistItems();
  const updatedCustom = current.filter(item => item.id !== id);
  if (updatedCustom.length !== current.length) {
    memoryCustomPlaylist = updatedCustom;
    try {
      localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updatedCustom));
    } catch (err) {
      console.warn('Failed to update localStorage after delete:', err);
    }
    void saveCustomPlaylistToIDB(updatedCustom);
  }

  // 2. If item is a default curated preset, mark its ID as permanently deleted
  const isPreset = DEFAULT_CURATED_PLAYLIST.some(p => p.id === id);
  if (isPreset) {
    const deletedSet = new Set(getDeletedPresetIds());
    deletedSet.add(id);
    memoryDeletedPresetIds = deletedSet;
    const deletedArray = Array.from(deletedSet);
    try {
      localStorage.setItem(DELETED_PRESET_STORAGE_KEY, JSON.stringify(deletedArray));
    } catch (err) {
      console.warn('Failed to update deleted presets in localStorage:', err);
    }
    void saveDeletedPresetIdsToIDB(deletedArray);
  }

  notifyPlaylistUpdated();
}

/**
 * Backward-compatible alias for deleting playlist items
 */
export function deleteCustomPlaylistItem(id: string): void {
  deletePlaylistItem(id);
}

/**
 * Playlist Manager: Restore deleted default curated soundscapes
 */
export function restoreDefaultCuratedPlaylist(): void {
  memoryDeletedPresetIds = new Set<string>();
  try {
    localStorage.removeItem(DELETED_PRESET_STORAGE_KEY);
  } catch {}
  void saveDeletedPresetIdsToIDB([]);
  notifyPlaylistUpdated();
}

/**
 * Playlist Manager: Get combined playlist (Custom Items + Non-deleted Presets)
 */
export function getAllPlaylistItems(): PlaylistItem[] {
  const custom = getCustomPlaylistItems();
  const deletedPresets = getDeletedPresetIds();
  const activePresets = DEFAULT_CURATED_PLAYLIST.filter(item => !deletedPresets.has(item.id));
  return [...custom, ...activePresets];
}

/**
 * Extracts a YouTube Video ID from any standard YouTube URL or returns the input if already an 11-char ID.
 */
export function extractYouTubeVideoId(urlOrId: string): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();

  // If already 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // Try URL parser first (handles youtube.com, m.youtube.com, music.youtube.com, youtu.be, shorts, live, embed)
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase();

    if (host.includes('youtu.be')) {
      const seg = parsed.pathname.split('/').filter(Boolean)[0];
      if (seg && /^[a-zA-Z0-9_-]{11}/.test(seg)) return seg.slice(0, 11);
    }

    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com')) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}/.test(vParam)) return vParam.slice(0, 11);

      const pathParts = parsed.pathname.split('/').filter(Boolean);
      const markerIdx = pathParts.findIndex((p) => ['embed', 'v', 'shorts', 'live'].includes(p));
      if (markerIdx !== -1 && pathParts[markerIdx + 1]) {
        const candidate = pathParts[markerIdx + 1];
        if (/^[a-zA-Z0-9_-]{11}/.test(candidate)) return candidate.slice(0, 11);
      }
    }
  } catch {
    // Fallback to regex below
  }

  // Regex fallback for edge cases
  const regExp = /(?:youtu\.be\/|(?:youtube\.com|youtube-nocookie\.com)\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/;
  const match = trimmed.match(regExp);
  if (match && match[1]) {
    return match[1];
  }

  return null;
}
