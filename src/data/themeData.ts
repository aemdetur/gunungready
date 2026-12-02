export interface ThemeColors {
  primary: string;       // Main CTA buttons, active badges, highlights
  accent: string;        // Secondary buttons, icons, accents
  highlight: string;     // Warnings, notice badges, stars
  bgMain: string;        // Main page deep background
  bgCard: string;        // Component / card container background
  bgCardHover: string;   // Card hover state
  borderColor: string;   // Borders & dividers
  textPrimary: string;   // Headings, titles, main text
  textMuted: string;     // Subtitles, metadata, timestamps
}

export type HeadingFontOption =
  | 'Outfit'
  | 'Plus Jakarta Sans'
  | 'Orbitron'
  | 'Space Grotesk'
  | 'Unbounded'
  | 'Montserrat'
  | 'Inter';

export type BodyFontOption =
  | 'Plus Jakarta Sans'
  | 'Inter'
  | 'Outfit'
  | 'Space Grotesk'
  | 'system-ui';

export type HeadingWeightOption = '700' | '800' | '900';

export const HEADING_FONT_OPTIONS: { value: HeadingFontOption; label: string; description: string }[] = [
  { value: 'Outfit', label: 'Outfit', description: 'Modern, clean & rounded alpine aesthetic' },
  { value: 'Space Grotesk', label: 'Space Grotesk', description: 'Tech expedition, monospace feel & bold punch' },
  { value: 'Montserrat', label: 'Montserrat', description: 'Classic geometric & high contrast outdoor style' },
  { value: 'Unbounded', label: 'Unbounded', description: 'Wide display, futuristic adventure brand look' },
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', description: 'Clean Indonesian modernist standard' },
  { value: 'Orbitron', label: 'Orbitron', description: 'Cyber radar & tactical summit readout' },
  { value: 'Inter', label: 'Inter', description: 'Precision clarity & neutral legibility' },
];

export const BODY_FONT_OPTIONS: { value: BodyFontOption; label: string; description: string }[] = [
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', description: 'Sangat nyaman dibaca untuk panduan & artikel panjang' },
  { value: 'Inter', label: 'Inter', description: 'Netral, presisi tinggi untuk data teknis & logistik' },
  { value: 'Outfit', label: 'Outfit', description: 'Hangat, ramah & proporsi kurva seimbang' },
  { value: 'Space Grotesk', label: 'Space Grotesk', description: 'Gaya ekspedisi semi-teknis khas outdoor gear' },
  { value: 'system-ui', label: 'System UI', description: 'Font bawaan sistem perangkat operasi' },
];

export const HEADING_WEIGHT_OPTIONS: { value: HeadingWeightOption; label: string }[] = [
  { value: '700', label: 'Bold' },
  { value: '800', label: 'Extra Bold' },
  { value: '900', label: 'Black' }
];

export interface ThemeTypography {
  headingFont: HeadingFontOption;
  bodyFont: BodyFontOption;
  fontSizeScale: number; // 0.9 (Ringkas), 1.0 (Normal), 1.05 (Nyaman), 1.1 (Besar), 1.15 (Ekstra Besar)
  headingWeight: HeadingWeightOption;
}

export interface ThemePreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  previewColors: string[]; // 4 color swatches for card preview
  colors: ThemeColors;
  typography: ThemeTypography;
}

export interface ThemeConfig {
  activePresetId: string;
  isCustom: boolean;
  colors: ThemeColors;
  typography: ThemeTypography;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'alpine-emerald',
    name: 'Alpine Emerald',
    tagline: 'Lembah Hijau & Hutan Pinus',
    description: 'Tema khas GunungReady bernuansa sejuknya hutan pegunungan Nusantara dengan hijau emerald dan toska alami.',
    badge: 'Bawaan / Default',
    previewColors: ['#10b981', '#14b8a6', '#030d08', '#061a12'],
    colors: {
      primary: '#10b981',
      accent: '#14b8a6',
      highlight: '#f59e0b',
      bgMain: '#030d08',
      bgCard: '#061a12',
      bgCardHover: '#0a291d',
      borderColor: 'rgba(16, 185, 129, 0.25)',
      textPrimary: '#f8fafc',
      textMuted: '#94a3b8'
    },
    typography: {
      headingFont: 'Outfit',
      bodyFont: 'Plus Jakarta Sans',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  },
  {
    id: 'volcanic-magma',
    name: 'Volcanic Magma',
    tagline: 'Kawah Aktif & Pijar Lava Bromo',
    description: 'Energi panas kawah aktif dengan aksen merah oranye menyala di atas batuan obsidian gelap.',
    badge: 'Vulkanik Hangat',
    previewColors: ['#f97316', '#ef4444', '#0d0705', '#1a0d08'],
    colors: {
      primary: '#f97316',
      accent: '#ef4444',
      highlight: '#fbbf24',
      bgMain: '#0d0705',
      bgCard: '#180e09',
      bgCardHover: '#29170f',
      borderColor: 'rgba(249, 115, 22, 0.3)',
      textPrimary: '#fff7ed',
      textMuted: '#a8a29e'
    },
    typography: {
      headingFont: 'Outfit',
      bodyFont: 'Plus Jakarta Sans',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  },
  {
    id: 'midnight-glacier',
    name: 'Midnight Glacier',
    tagline: 'Puncak Es & Langit Bertabur Bintang',
    description: 'Kesejukan abadi salju Puncak Jaya Carstensz dan birunya langit malam pegunungan tinggi.',
    badge: 'Dingin & Tenang',
    previewColors: ['#06b6d4', '#3b82f6', '#040914', '#07152b'],
    colors: {
      primary: '#06b6d4',
      accent: '#3b82f6',
      highlight: '#38bdf8',
      bgMain: '#040914',
      bgCard: '#07152b',
      bgCardHover: '#0e2347',
      borderColor: 'rgba(6, 182, 212, 0.28)',
      textPrimary: '#f0f9ff',
      textMuted: '#94a3b8'
    },
    typography: {
      headingFont: 'Outfit',
      bodyFont: 'Inter',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  },
  {
    id: 'golden-savana',
    name: 'Golden Savana',
    tagline: 'Mentari Pagi Sembalun & Bromo',
    description: 'Hangatnya cahaya matahari terbit di savana Sembalun dengan kilau emas dan amber yang menawan.',
    badge: 'Sunrise Elegan',
    previewColors: ['#eab308', '#f59e0b', '#0e0a04', '#1c1408'],
    colors: {
      primary: '#eab308',
      accent: '#f59e0b',
      highlight: '#ec4899',
      bgMain: '#0e0a04',
      bgCard: '#1c1408',
      bgCardHover: '#2c200c',
      borderColor: 'rgba(234, 179, 8, 0.28)',
      textPrimary: '#fefce8',
      textMuted: '#a8a29e'
    },
    typography: {
      headingFont: 'Outfit',
      bodyFont: 'Plus Jakarta Sans',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  },
  {
    id: 'cyber-trail',
    name: 'Cyber Expedition',
    tagline: 'Navigasi Radar & Neon Futuristik',
    description: 'Kombinasi violet elektrik dan neon cyan untuk pendaki berjiwa teknologi dan penjelajah masa depan.',
    badge: 'Futuristik Modern',
    previewColors: ['#8b5cf6', '#06b6d4', '#090414', '#15092c'],
    colors: {
      primary: '#8b5cf6',
      accent: '#06b6d4',
      highlight: '#f43f5e',
      bgMain: '#090414',
      bgCard: '#15092c',
      bgCardHover: '#220e47',
      borderColor: 'rgba(139, 92, 246, 0.3)',
      textPrimary: '#faf5ff',
      textMuted: '#a1a1aa'
    },
    typography: {
      headingFont: 'Space Grotesk',
      bodyFont: 'Inter',
      fontSizeScale: 1.0,
      headingWeight: '700'
    }
  },
  {
    id: 'nordic-slate',
    name: 'Nordic Slate',
    tagline: 'Granit Tebing & Monokrom Minimalis',
    description: 'Gaya monokrom perak dan batu cadas minimalis dengan kontras tinggi yang sangat bersih dan fokus.',
    badge: 'Monokrom Bersih',
    previewColors: ['#e2e8f0', '#94a3b8', '#0b0f14', '#141b24'],
    colors: {
      primary: '#e2e8f0',
      accent: '#94a3b8',
      highlight: '#10b981',
      bgMain: '#0b0f14',
      bgCard: '#141b24',
      bgCardHover: '#1f2937',
      borderColor: 'rgba(226, 232, 240, 0.22)',
      textPrimary: '#ffffff',
      textMuted: '#94a3b8'
    },
    typography: {
      headingFont: 'Inter',
      bodyFont: 'Inter',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  },
  {
    id: 'blue-fire-ijen',
    name: 'Blue Fire Ijen',
    tagline: 'Api Biru Kaldera & Kawah Toska',
    description: 'Terinspirasi fenomena langka api biru kawah Ijen dan danau belerang toska yang memesona.',
    badge: 'Eksotis Langka',
    previewColors: ['#38bdf8', '#2dd4bf', '#030c14', '#071826'],
    colors: {
      primary: '#38bdf8',
      accent: '#2dd4bf',
      highlight: '#fbbf24',
      bgMain: '#030c14',
      bgCard: '#071826',
      bgCardHover: '#0d283d',
      borderColor: 'rgba(56, 189, 248, 0.25)',
      textPrimary: '#f0f9ff',
      textMuted: '#94a3b8'
    },
    typography: {
      headingFont: 'Unbounded',
      bodyFont: 'Plus Jakarta Sans',
      fontSizeScale: 1.0,
      headingWeight: '800'
    }
  }
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  activePresetId: 'alpine-emerald',
  isCustom: false,
  colors: THEME_PRESETS[0].colors,
  typography: THEME_PRESETS[0].typography
};

export const THEME_STORAGE_KEY = 'gunungready_theme_config_v2';

export function loadThemeConfig(): ThemeConfig {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_THEME_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_THEME_CONFIG,
      ...parsed,
      colors: {
        ...DEFAULT_THEME_CONFIG.colors,
        ...(parsed.colors || {})
      },
      typography: {
        ...DEFAULT_THEME_CONFIG.typography,
        ...(parsed.typography || {})
      }
    };
  } catch (err) {
    console.error('Failed to parse theme config from storage:', err);
    return DEFAULT_THEME_CONFIG;
  }
}

export function saveThemeConfig(config: ThemeConfig): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Failed to save theme config:', err);
  }
}

/**
 * Helper to convert HEX to RGB string "r, g, b" for CSS rgba() operations
 */
export function hexToRgb(hex: string): string {
  const [r, g, b] = hexToRgbValues(hex);
  return `${r}, ${g}, ${b}`;
}

export function hexToRgbValues(hex: string): [number, number, number] {
  let c = (hex || '#10b981').replace('#', '').trim();
  if (c.length === 3) {
    c = c.split('').map(x => x + x).join('');
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) return [16, 185, 129];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (val: number) => Math.max(0, Math.min(255, Math.round(val)));
  return '#' + [clamp(r), clamp(g), clamp(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

export function lightenColor(hex: string, percent: number): string {
  const [r, g, b] = hexToRgbValues(hex);
  const factor = Math.max(0, Math.min(100, percent)) / 100;
  return rgbToHex(
    r + (255 - r) * factor,
    g + (255 - g) * factor,
    b + (255 - b) * factor
  );
}

export function darkenColor(hex: string, percent: number): string {
  const [r, g, b] = hexToRgbValues(hex);
  const factor = 1 - (Math.max(0, Math.min(100, percent)) / 100);
  return rgbToHex(r * factor, g * factor, b * factor);
}
