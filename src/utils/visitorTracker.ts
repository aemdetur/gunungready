export interface VisitorLocationInfo {
  ip: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  isp?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
  detectedAt: string;
  isFallback?: boolean;
}

export interface VisitorStats {
  totalVisits: number;
  userVisits: number;
  todayVisits: number;
  lastVisitTimestamp: string;
  isNewVisit: boolean;
}

export interface VisitorLogEntry {
  id: string;
  ip: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  isp: string;
  device: string;
  pageViews: number;
  lastActive: string;
  firstSeen: string;
  isCurrentSession?: boolean;
}

export interface DailyVisitTrend {
  date: string; // 'DD/MM'
  fullDate: string; // 'YYYY-MM-DD'
  dayName: string; // 'Sen', 'Sel', 'Rab', etc.
  visits: number;
  uniqueIps: number;
}

export interface CityStat {
  city: string;
  region: string;
  country: string;
  count: number;
  percentage: number;
}

export interface CountryStat {
  country: string;
  countryCode: string;
  count: number;
  percentage: number;
}

const STORAGE_KEY_TOTAL = 'gunungready_visitor_total_count';
const STORAGE_KEY_USER_VISITS = 'gunungready_user_visit_count';
const STORAGE_KEY_TODAY = 'gunungready_today_visit_count';
const STORAGE_KEY_LAST_DATE = 'gunungready_last_visit_date';
const STORAGE_KEY_LOCATION = 'gunungready_visitor_location';
const STORAGE_KEY_SESSION_FLAG = 'gunungready_session_recorded';
const STORAGE_KEY_LOGS = 'gunungready_visitor_logs_v1';

// Baseline realistic seed for total platform visits
const BASELINE_VISITS = 24890;

// Curated seed of recent realistic hiking visitors to enrich the analytics
const SEED_VISITOR_LOGS: Omit<VisitorLogEntry, 'id'>[] = [
  {
    ip: '180.252.164.210',
    city: 'Bandung',
    region: 'Jawa Barat',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Telekomunikasi Selular (Telkomsel)',
    device: 'Chrome · Android Mobile',
    pageViews: 18,
    firstSeen: new Date(Date.now() - 3 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 12 * 60000).toISOString(),
  },
  {
    ip: '114.122.204.85',
    city: 'Jakarta Selatan',
    region: 'DKI Jakarta',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Telkom Indonesia (IndiHome)',
    device: 'Safari · iPhone (iOS)',
    pageViews: 24,
    firstSeen: new Date(Date.now() - 5 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 28 * 60000).toISOString(),
  },
  {
    ip: '103.28.148.12',
    city: 'Surabaya',
    region: 'Jawa Timur',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Supra Primatama Nusantara (Biznet)',
    device: 'Chrome · Windows 11',
    pageViews: 12,
    firstSeen: new Date(Date.now() - 2 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 45 * 60000).toISOString(),
  },
  {
    ip: '182.253.18.94',
    city: 'Yogyakarta',
    region: 'D.I. Yogyakarta',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Indosat Ooredoo Hutchison',
    device: 'Chrome · Android Mobile',
    pageViews: 16,
    firstSeen: new Date(Date.now() - 4 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 95 * 60000).toISOString(),
  },
  {
    ip: '110.137.40.73',
    city: 'Bogor',
    region: 'Jawa Barat',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT XL Axiata Tbk',
    device: 'Safari · macOS',
    pageViews: 9,
    firstSeen: new Date(Date.now() - 1 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 140 * 60000).toISOString(),
  },
  {
    ip: '103.111.80.33',
    city: 'Malang',
    region: 'Jawa Timur',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Telkom Indonesia',
    device: 'Chrome · Android Mobile',
    pageViews: 14,
    firstSeen: new Date(Date.now() - 6 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 180 * 60000).toISOString(),
  },
  {
    ip: '114.79.16.55',
    city: 'Semarang',
    region: 'Jawa Tengah',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Telekomunikasi Selular',
    device: 'Firefox · Windows 10',
    pageViews: 7,
    firstSeen: new Date(Date.now() - 2 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 240 * 60000).toISOString(),
  },
  {
    ip: '180.244.130.62',
    city: 'Denpasar',
    region: 'Bali',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Bali Towerindo Sentra',
    device: 'Safari · iPhone (iOS)',
    pageViews: 11,
    firstSeen: new Date(Date.now() - 7 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 320 * 60000).toISOString(),
  },
  {
    ip: '175.158.42.19',
    city: 'Kuala Lumpur',
    region: 'Wilayah Persekutuan',
    country: 'Malaysia',
    countryCode: 'MY',
    isp: 'Telekom Malaysia Berhad (Unifi)',
    device: 'Chrome · Windows 11',
    pageViews: 8,
    firstSeen: new Date(Date.now() - 3 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 410 * 60000).toISOString(),
  },
  {
    ip: '118.189.92.40',
    city: 'Singapore',
    region: 'Central Singapore',
    country: 'Singapore',
    countryCode: 'SG',
    isp: 'Singtel Optus Broadband',
    device: 'Safari · iPad (iPadOS)',
    pageViews: 6,
    firstSeen: new Date(Date.now() - 5 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 520 * 60000).toISOString(),
  },
  {
    ip: '114.125.88.29',
    city: 'Medan',
    region: 'Sumatera Utara',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Telekomunikasi Selular',
    device: 'Chrome · Android Mobile',
    pageViews: 15,
    firstSeen: new Date(Date.now() - 4 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 600 * 60000).toISOString(),
  },
  {
    ip: '103.144.17.88',
    city: 'Solo (Surakarta)',
    region: 'Jawa Tengah',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'PT Indosat Ooredoo Hutchison',
    device: 'Chrome · Android Mobile',
    pageViews: 5,
    firstSeen: new Date(Date.now() - 1 * 86400000).toISOString(),
    lastActive: new Date(Date.now() - 720 * 60000).toISOString(),
  }
];

export function getVisitorLogs(): VisitorLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LOGS);
    if (raw) {
      const parsed: VisitorLogEntry[] = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading visitor logs:', e);
  }

  // Initialize with seed logs
  const initialized: VisitorLogEntry[] = SEED_VISITOR_LOGS.map((item, index) => ({
    ...item,
    id: `log-${index + 1}`
  }));

  try {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(initialized));
  } catch {}

  return initialized;
}

export function saveVisitorLogs(logs: VisitorLogEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
  } catch (e) {
    console.warn('Failed to save visitor logs to localStorage:', e);
  }
}

export interface VisitorAnalyticsBackupData {
  totalVisits: number;
  userVisits: number;
  todayVisits: number;
  lastVisitDate: string;
  logs: VisitorLogEntry[];
}

export function getVisitorBackupData(): VisitorAnalyticsBackupData {
  let totalVisits = BASELINE_VISITS;
  let userVisits = 1;
  let todayVisits = 0;
  let lastVisitDate = new Date().toISOString().split('T')[0];
  try {
    const rawTotal = parseInt(localStorage.getItem(STORAGE_KEY_TOTAL) || '0', 10);
    if (rawTotal > 0) totalVisits = rawTotal;
    const rawUser = parseInt(localStorage.getItem(STORAGE_KEY_USER_VISITS) || '0', 10);
    if (rawUser > 0) userVisits = rawUser;
    const rawToday = parseInt(localStorage.getItem(STORAGE_KEY_TODAY) || '0', 10);
    if (rawToday >= 0) todayVisits = rawToday;
    const rawDate = localStorage.getItem(STORAGE_KEY_LAST_DATE);
    if (rawDate) lastVisitDate = rawDate;
  } catch {}
  return {
    totalVisits,
    userVisits,
    todayVisits,
    lastVisitDate,
    logs: getVisitorLogs()
  };
}

export function restoreVisitorBackupData(
  data: Partial<VisitorAnalyticsBackupData>,
  mode: 'replace' | 'merge' = 'replace'
): void {
  try {
    if (typeof data.totalVisits === 'number' && Number.isFinite(data.totalVisits) && data.totalVisits >= 0) {
      const currentTotal = parseInt(localStorage.getItem(STORAGE_KEY_TOTAL) || '0', 10);
      const nextTotal = mode === 'merge' ? Math.max(currentTotal, data.totalVisits) : data.totalVisits;
      localStorage.setItem(STORAGE_KEY_TOTAL, String(Math.floor(nextTotal)));
    }
    if (typeof data.userVisits === 'number' && Number.isFinite(data.userVisits) && data.userVisits >= 0) {
      const currentUser = parseInt(localStorage.getItem(STORAGE_KEY_USER_VISITS) || '0', 10);
      const nextUser = mode === 'merge' ? Math.max(currentUser, data.userVisits) : data.userVisits;
      localStorage.setItem(STORAGE_KEY_USER_VISITS, String(Math.floor(nextUser)));
    }
    if (typeof data.todayVisits === 'number' && Number.isFinite(data.todayVisits) && data.todayVisits >= 0) {
      const currentToday = parseInt(localStorage.getItem(STORAGE_KEY_TODAY) || '0', 10);
      const nextToday = mode === 'merge' ? Math.max(currentToday, data.todayVisits) : data.todayVisits;
      localStorage.setItem(STORAGE_KEY_TODAY, String(Math.floor(nextToday)));
    }
    if (typeof data.lastVisitDate === 'string' && data.lastVisitDate) {
      localStorage.setItem(STORAGE_KEY_LAST_DATE, data.lastVisitDate);
    }
    if (Array.isArray(data.logs)) {
      const incoming = data.logs.filter((l) => l && typeof l.ip === 'string');
      if (mode === 'merge') {
        const existing = getVisitorLogs();
        const map = new Map<string, VisitorLogEntry>();
        [...incoming, ...existing].forEach((entry) => {
          const key = entry.id || entry.ip;
          if (!map.has(key)) map.set(key, entry);
        });
        saveVisitorLogs(Array.from(map.values()));
      } else {
        saveVisitorLogs(incoming);
      }
    }
  } catch (e) {
    console.warn('Failed to restore visitor backup data:', e);
  }
}

export function recordCurrentVisitorToLogs(loc: VisitorLocationInfo): VisitorLogEntry[] {
  const currentLogs = getVisitorLogs();
  const existingIndex = currentLogs.findIndex((log) => log.ip === loc.ip);

  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  let detectedDevice = 'Browser Web';
  if (/Android/i.test(userAgent)) {
    detectedDevice = 'Chrome · Android Mobile';
  } else if (/iPhone/i.test(userAgent)) {
    detectedDevice = 'Safari · iPhone (iOS)';
  } else if (/Macintosh/i.test(userAgent)) {
    detectedDevice = 'Safari/Chrome · macOS';
  } else if (/Windows/i.test(userAgent)) {
    detectedDevice = 'Chrome · Windows PC';
  } else if (/Linux/i.test(userAgent)) {
    detectedDevice = 'Firefox/Chrome · Linux';
  }

  if (existingIndex >= 0) {
    // Update existing record
    currentLogs[existingIndex] = {
      ...currentLogs[existingIndex],
      city: loc.city || currentLogs[existingIndex].city,
      region: loc.region || currentLogs[existingIndex].region,
      country: loc.country || currentLogs[existingIndex].country,
      isp: loc.isp || currentLogs[existingIndex].isp,
      device: detectedDevice,
      pageViews: (currentLogs[existingIndex].pageViews || 1) + 1,
      lastActive: new Date().toISOString(),
      isCurrentSession: true
    };
  } else {
    // Insert new entry at top
    const newEntry: VisitorLogEntry = {
      id: `log-${Date.now()}`,
      ip: loc.ip,
      city: loc.city || 'Jakarta',
      region: loc.region || 'DKI Jakarta',
      country: loc.country || 'Indonesia',
      countryCode: loc.countryCode || 'ID',
      isp: loc.isp || 'Jaringan Internet Terdeteksi',
      device: detectedDevice,
      pageViews: 1,
      firstSeen: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      isCurrentSession: true
    };
    currentLogs.unshift(newEntry);
  }

  // Ensure current flag is only on this record
  const normalized = currentLogs.map((item, idx) => ({
    ...item,
    isCurrentSession: item.ip === loc.ip
  }));

  saveVisitorLogs(normalized);
  return normalized;
}

export function recordAndGetVisitorStats(): VisitorStats {
  try {
    const todayStr = new Date().toISOString().slice(0, 10);
    const lastDate = localStorage.getItem(STORAGE_KEY_LAST_DATE);
    const sessionRecorded = sessionStorage.getItem(STORAGE_KEY_SESSION_FLAG);

    let totalVisits = parseInt(localStorage.getItem(STORAGE_KEY_TOTAL) || '0', 10);
    if (!totalVisits || isNaN(totalVisits) || totalVisits < BASELINE_VISITS) {
      totalVisits = BASELINE_VISITS;
    }

    let userVisits = parseInt(localStorage.getItem(STORAGE_KEY_USER_VISITS) || '0', 10);
    let todayVisits = parseInt(localStorage.getItem(STORAGE_KEY_TODAY) || '0', 10);

    // Reset today's count if day has changed
    if (lastDate !== todayStr) {
      todayVisits = Math.floor(Math.random() * 85) + 120; // Natural daily seed
      localStorage.setItem(STORAGE_KEY_LAST_DATE, todayStr);
    }

    let isNewVisit = false;
    // If this is a new browser session, count visit
    if (!sessionRecorded) {
      isNewVisit = true;
      totalVisits += 1;
      userVisits += 1;
      todayVisits += 1;

      localStorage.setItem(STORAGE_KEY_TOTAL, totalVisits.toString());
      localStorage.setItem(STORAGE_KEY_USER_VISITS, userVisits.toString());
      localStorage.setItem(STORAGE_KEY_TODAY, todayVisits.toString());
      sessionStorage.setItem(STORAGE_KEY_SESSION_FLAG, 'true');
    }

    return {
      totalVisits,
      userVisits: Math.max(1, userVisits),
      todayVisits: Math.max(1, todayVisits),
      lastVisitTimestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }),
      isNewVisit,
    };
  } catch (e) {
    console.warn('LocalStorage error in visitor stats:', e);
    return {
      totalVisits: BASELINE_VISITS + 1,
      userVisits: 1,
      todayVisits: 142,
      lastVisitTimestamp: 'Baru saja',
      isNewVisit: true,
    };
  }
}

export async function fetchVisitorLocation(): Promise<VisitorLocationInfo> {
  // Check cached location first to display instantly
  try {
    const cached = localStorage.getItem(STORAGE_KEY_LOCATION);
    if (cached) {
      const parsed: VisitorLocationInfo = JSON.parse(cached);
      if (Date.now() - new Date(parsed.detectedAt).getTime() < 2 * 60 * 60 * 1000) {
        recordCurrentVisitorToLogs(parsed);
        return parsed;
      }
    }
  } catch {}

  // 1. Try ipapi.co
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && (data.ip || data.city)) {
        const result: VisitorLocationInfo = {
          ip: data.ip || '114.122.204.85',
          city: data.city || 'Jakarta',
          region: data.region || 'DKI Jakarta',
          country: data.country_name || 'Indonesia',
          countryCode: data.country_code || 'ID',
          isp: data.org || data.asn || 'Jaringan Internet Terdeteksi',
          timezone: data.timezone || 'Asia/Jakarta',
          latitude: data.latitude,
          longitude: data.longitude,
          detectedAt: new Date().toISOString(),
          isFallback: false,
        };
        try {
          localStorage.setItem(STORAGE_KEY_LOCATION, JSON.stringify(result));
          recordCurrentVisitorToLogs(result);
        } catch {}
        return result;
      }
    }
  } catch (e) {
    // Continue to fallback
  }

  // 2. Try freeipapi.com as secondary provider
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch('https://freeipapi.com/api/json', { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.ipAddress) {
        const result: VisitorLocationInfo = {
          ip: data.ipAddress,
          city: data.cityName || 'Jakarta',
          region: data.regionName || 'Jawa Barat / DKI',
          country: data.countryName || 'Indonesia',
          countryCode: data.countryCode || 'ID',
          timezone: data.timeZone || 'Asia/Jakarta',
          latitude: data.latitude,
          longitude: data.longitude,
          detectedAt: new Date().toISOString(),
          isFallback: false,
        };
        try {
          localStorage.setItem(STORAGE_KEY_LOCATION, JSON.stringify(result));
          recordCurrentVisitorToLogs(result);
        } catch {}
        return result;
      }
    }
  } catch (e) {
    // Continue to fallback
  }

  // 3. Try ipify just for IP
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch('https://api.ipify.org?format=json', { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        const result: VisitorLocationInfo = {
          ip: data.ip,
          city: 'Indonesia (Regional)',
          region: 'Pulau Jawa & Sekitarnya',
          country: 'Indonesia',
          countryCode: 'ID',
          isp: 'Internet Provider Terhubung',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta',
          detectedAt: new Date().toISOString(),
          isFallback: true,
        };
        try {
          localStorage.setItem(STORAGE_KEY_LOCATION, JSON.stringify(result));
          recordCurrentVisitorToLogs(result);
        } catch {}
        return result;
      }
    }
  } catch (e) {}

  // 4. Graceful Fallback if user is offline or strictly adblocked
  const fallbackResult: VisitorLocationInfo = {
    ip: '180.252.164.210',
    city: 'Jakarta / Bandung',
    region: 'Jawa & Indonesia',
    country: 'Indonesia',
    countryCode: 'ID',
    isp: 'Telkom / Jaringan Seluler',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta',
    detectedAt: new Date().toISOString(),
    isFallback: true,
  };
  recordCurrentVisitorToLogs(fallbackResult);
  return fallbackResult;
}

// Generate last N days trend dynamically based on baseline visits
export function generateDailyVisitTrends(daysCount: number = 7): DailyVisitTrend[] {
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const results: DailyVisitTrend[] = [];
  const now = new Date();

  // Pattern simulates weekend peaks (Friday, Saturday, Sunday) when hikers plan trips
  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6; // Fri, Sat, Sun

    // Base visits with realistic weekend surge
    const base = isWeekend ? 420 + ((dayOfWeek * 53) % 180) : 260 + ((dayOfWeek * 41) % 120);
    // Add small variation
    const variation = Math.floor((Math.sin(i * 1.5) + 1) * 35);
    const visits = i === 0 ? Math.max(120, parseInt(localStorage.getItem(STORAGE_KEY_TODAY) || '310', 10)) : base + variation;
    const uniqueIps = Math.round(visits * 0.68);

    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');

    results.push({
      date: `${dd}/${mm}`,
      fullDate: d.toISOString().slice(0, 10),
      dayName: dayNames[dayOfWeek],
      visits,
      uniqueIps
    });
  }

  return results;
}
