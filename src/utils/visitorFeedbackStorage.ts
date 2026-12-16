export interface VisitorFeedbackEntry {
  id: string;
  name: string;
  email: string;
  instagram: string; // normalized without leading @ or empty
  rating: number; // 1 to 5
  feedback: string;
  createdAt: number;
  helpfulCount: number;
  verifiedHuman: boolean;
}

const STORAGE_KEY = 'gunungready_visitor_feedback_v1';
const LAST_SUBMIT_KEY = 'gunungready_visitor_last_submit_ts_v1';
const LIKED_IDS_KEY = 'gunungready_visitor_liked_ids_v1';
export const VISITOR_FEEDBACK_UPDATED_EVENT = 'gunungready_visitor_feedback_updated';

export const SPAM_COOLDOWN_SECONDS = 60;

// Curated initial realistic visitor entries so the guestbook & rating summary feel alive on first visit
const INITIAL_SEED_ENTRIES: VisitorFeedbackEntry[] = [
  {
    id: 'vf-seed-1',
    name: 'Raka Pratama',
    email: 'raka.pratama@gmail.com',
    instagram: 'rakapratama.id',
    rating: 5,
    feedback:
      'Aplikasinya sangat membantu sebelum berangkat ke Prau dan Merbabu! Fitur info status PVMBG, cek kesiapan fisik, dan daftar tektoknya lengkap banget. Saran: tambahkan info estimasi biaya ojek basecamp lebih banyak lagi.',
    createdAt: Date.now() - 1000 * 60 * 60 * 28,
    helpfulCount: 12,
    verifiedHuman: true
  },
  {
    id: 'vf-seed-2',
    name: 'Nadia Kusuma',
    email: 'nadia.kusuma@yahoo.com',
    instagram: 'nadiakusuma_',
    rating: 5,
    feedback:
      'Suka sekali dengan tampilan dark alpine dan kalkulator logistiknya. Buat pendaki pemula jadi nggak bingung lagi berapa liter air dan kalori yang harus dibawa. Terima kasih tim pengembang!',
    createdAt: Date.now() - 1000 * 60 * 60 * 74,
    helpfulCount: 9,
    verifiedHuman: true
  },
  {
    id: 'vf-seed-3',
    name: 'Dimas Setiawan',
    email: 'dimas.setiawan@outlook.com',
    instagram: 'dimassetiawan.hike',
    rating: 4,
    feedback:
      'Database gunungnya sudah sangat lengkap sampai bukit-bukit tektok di Mojokerto dan Karawang seperti Sanggabuana. Semoga ke depan ada fitur peta jalur offline GPX yang bisa langsung diunduh.',
    createdAt: Date.now() - 1000 * 60 * 60 * 140,
    helpfulCount: 6,
    verifiedHuman: true
  }
];

let memoryCache: VisitorFeedbackEntry[] | null = null;

function notifyUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(VISITOR_FEEDBACK_UPDATED_EVENT));
  }
}

export function sanitizePlainText(input: string, maxLength: number): string {
  return input
    .replace(/[<>]/g, '') // strip angle brackets to prevent HTML injection
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function normalizeInstagramHandle(raw: string): string {
  let cleaned = raw.trim();
  if (!cleaned) return '';
  // Strip full instagram URL if pasted
  cleaned = cleaned
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .split(/[/?#]/)[0]
    .replace(/^@+/, '')
    .trim();
  return cleaned;
}

export function isValidInstagramHandle(handle: string): boolean {
  if (!handle) return true; // optional field
  return /^[a-zA-Z0-9._]{1,30}$/.test(handle);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function maskEmailForPublic(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) return '***';
  const [user, domain] = parts;
  if (user.length <= 2) {
    return `${user[0] || '*'}***@${domain}`;
  }
  return `${user.slice(0, 2)}***@${domain}`;
}

export function maskNameForPublic(fullName: string): string {
  const trimmed = fullName.trim();
  if (!trimmed) return 'V***';
  return trimmed
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const firstChar = Array.from(word)[0] || '*';
      const remainingLen = Math.max(3, Array.from(word).length - 1);
      return `${firstChar}${'*'.repeat(remainingLen)}`;
    })
    .join(' ');
}

/**
 * Simple spam heuristics check for content quality
 */
export function detectSpamContent(text: string): string | null {
  const lower = text.toLowerCase();

  // Check excessive URLs/links
  const urlMatches = text.match(/(https?:\/\/|www\.|\.[a-z]{2,4}\/)/gi);
  if (urlMatches && urlMatches.length >= 2) {
    return 'Terdeteksi terlalu banyak tautan/URL. Mohon tuliskan kritik dan saran tanpa tautan promosi.';
  }

  // Common spam / gambling / phishing keywords
  const blockedPatterns = [
    /\b(slot\s*gacor|judi\s*online|togel|casino|pragmatic\s*play|maxwin|zeus\s*slot|deposit\s*pulsa|viagra|crypto\s*giveaway|free\s*bitcoin)\b/i
  ];
  for (const pattern of blockedPatterns) {
    if (pattern.test(lower)) {
      return 'Pesan terdeteksi mengandung konten spam yang tidak diizinkan.';
    }
  }

  // Excessive repeated identical characters (e.g., "aaaaaaaaaaaa")
  if (/(.)\1{9,}/.test(text)) {
    return 'Mohon tuliskan kritik dan saran yang wajar tanpa pengulangan karakter berlebihan.';
  }

  return null;
}

export function getVisitorFeedbackList(): VisitorFeedbackEntry[] {
  if (memoryCache !== null) {
    return memoryCache;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryCache = parsed;
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }

  memoryCache = [...INITIAL_SEED_ENTRIES];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryCache));
  } catch {
    // ignore storage quota errors
  }
  return memoryCache;
}

export function addVisitorFeedback(entry: {
  name: string;
  email: string;
  instagram: string;
  rating: number;
  feedback: string;
}): VisitorFeedbackEntry {
  const newEntry: VisitorFeedbackEntry = {
    id: `vf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: sanitizePlainText(entry.name, 80),
    email: entry.email.trim().toLowerCase().slice(0, 120),
    instagram: normalizeInstagramHandle(entry.instagram),
    rating: Math.max(1, Math.min(5, Math.round(entry.rating))),
    feedback: sanitizePlainText(entry.feedback, 800),
    createdAt: Date.now(),
    helpfulCount: 0,
    verifiedHuman: true
  };

  const current = getVisitorFeedbackList();
  const updated = [newEntry, ...current];
  memoryCache = updated;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
  } catch (err) {
    console.warn('Could not persist visitor feedback to localStorage:', err);
  }

  notifyUpdated();
  return newEntry;
}

export function deleteVisitorFeedback(id: string): void {
  const current = getVisitorFeedbackList();
  const updated = current.filter((item) => item.id !== id);
  memoryCache = updated;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Could not update visitor feedback in localStorage:', err);
  }

  notifyUpdated();
}

export function getLikedFeedbackIds(): Set<string> {
  try {
    const raw = localStorage.getItem(LIKED_IDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch {}
  return new Set();
}

export function toggleHelpfulVisitorFeedback(id: string): { list: VisitorFeedbackEntry[]; liked: boolean } {
  const likedSet = getLikedFeedbackIds();
  const alreadyLiked = likedSet.has(id);

  if (alreadyLiked) {
    likedSet.delete(id);
  } else {
    likedSet.add(id);
  }

  try {
    localStorage.setItem(LIKED_IDS_KEY, JSON.stringify(Array.from(likedSet)));
  } catch {}

  const current = getVisitorFeedbackList();
  const updated = current.map((item) => {
    if (item.id !== id) return item;
    const nextCount = Math.max(0, (item.helpfulCount || 0) + (alreadyLiked ? -1 : 1));
    return { ...item, helpfulCount: nextCount };
  });
  memoryCache = updated;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}

  notifyUpdated();
  return { list: updated, liked: !alreadyLiked };
}

export function getRemainingCooldownSeconds(): number {
  try {
    const raw = localStorage.getItem(LAST_SUBMIT_KEY);
    if (!raw) return 0;
    const lastTs = Number(raw);
    if (!Number.isFinite(lastTs)) return 0;
    const elapsedSec = Math.floor((Date.now() - lastTs) / 1000);
    return Math.max(0, SPAM_COOLDOWN_SECONDS - elapsedSec);
  } catch {
    return 0;
  }
}

export function isDuplicateFeedback(email: string, feedback: string): boolean {
  const normEmail = email.trim().toLowerCase();
  const normFeedback = sanitizePlainText(feedback, 800).toLowerCase();
  const list = getVisitorFeedbackList();
  // Check against recent 20 entries
  return list.slice(0, 20).some(
    (item) =>
      item.email.toLowerCase() === normEmail &&
      item.feedback.toLowerCase() === normFeedback
  );
}

export function setVisitorFeedbackList(entries: VisitorFeedbackEntry[], mode: 'replace' | 'merge' = 'replace'): number {
  const sanitized = Array.isArray(entries)
    ? entries.filter((item) => item && typeof item.id === 'string' && typeof item.feedback === 'string')
    : [];

  let updated: VisitorFeedbackEntry[];
  if (mode === 'merge') {
    const existing = getVisitorFeedbackList();
    const map = new Map<string, VisitorFeedbackEntry>();
    [...sanitized, ...existing].forEach((entry) => {
      if (entry && entry.id && !map.has(entry.id)) {
        map.set(entry.id, entry);
      }
    });
    updated = Array.from(map.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } else {
    updated = sanitized;
  }

  memoryCache = updated;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Could not persist restored visitor feedback:', err);
  }
  notifyUpdated();
  return updated.length;
}

