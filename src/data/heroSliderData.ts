export interface HeroSlideItem {
  id: string;
  mountainId?: string;
  name: string;
  image: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  badgeColor?: string;
  actionText?: string;
  actionType?: 'explore' | 'audit' | 'custom' | 'none';
  customUrl?: string;
  isActive: boolean;
  order: number;
}

export type SliderAnimationType =
  | 'fade'
  | 'slide'
  | 'ken-burns'
  | 'zoom'
  | 'blur-fade';

export type SliderHeightOption =
  | 'compact'
  | 'standard'
  | 'cinematic'
  | 'ultrawide';

export interface HeroSliderConfig {
  autoplaySpeed: number; // in seconds (2 to 15)
  isAutoplay: boolean;
  pauseOnHover: boolean;
  animationType: SliderAnimationType;
  sliderHeight: SliderHeightOption;
  objectFit: 'cover' | 'contain';
  maxSlidesToShow: number; // 1 to 10
  showTextOverlay: boolean;
  textPosition: 'bottom-left' | 'center' | 'bottom-center' | 'top-left';
  textStyle: 'dark-gradient' | 'glass-card' | 'minimal-glow';
  showIndicators: boolean;
  showArrows: boolean;
  showProgressBar: boolean;
  slides: HeroSlideItem[];
}

export const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'kerinci',
    mountainId: 'kerinci',
    name: 'Gunung Kerinci 3.805 mdpl',
    image: '/images/mountains/kerinci.jpg',
    subtitle: 'Atap Tertinggi Sumatera • Jalur Kersik Tuo',
    description: 'Vulkanik aktif tertinggi di Indonesia dengan pesona kawah hijau toska dan bentang alam Taman Nasional Kerinci Seblat.',
    badge: 'Jalur Buka Normal',
    badgeColor: 'bg-emerald-500/80 text-white',
    actionText: 'Jelajahi Jalur & SIMAKSI',
    actionType: 'explore',
    isActive: true,
    order: 1
  },
  {
    id: 'bromo',
    mountainId: 'bromo',
    name: 'Gunung Bromo 2.329 mdpl',
    image: '/images/mountains/bromo.jpg',
    subtitle: 'Lautan Pasir Purba • Kaldera Tengger',
    description: 'Pemandangan kaldera pasir eksotis, kawah aktif bergemuruh, dan sunrise legendaris dari Puncak Penanjakan.',
    badge: 'Waspada Level II',
    badgeColor: 'bg-amber-500/80 text-slate-950 font-black',
    actionText: 'Cek Panduan & Cuaca',
    actionType: 'explore',
    isActive: true,
    order: 2
  },
  {
    id: 'lawu',
    mountainId: 'lawu',
    name: 'Gunung Lawu 3.265 mdpl',
    image: '/images/mountains/lawu.jpg',
    subtitle: 'Puncak Hargo Dumilah • Jalur Candi Cetho',
    description: 'Gunung purba berhawa mistis dengan situs candi peninggalan Majapahit dan kehangatan warung tertinggi Mbok Yem.',
    badge: 'Jalur Buka Normal',
    badgeColor: 'bg-emerald-500/80 text-white',
    actionText: 'Cek Kesiapan Fisik',
    actionType: 'audit',
    isActive: true,
    order: 3
  },
  {
    id: 'rinjani',
    mountainId: 'rinjani',
    name: 'Gunung Rinjani 3.726 mdpl',
    image: '/images/mountains/rinjani.jpg',
    subtitle: 'Danau Segara Anak & Gunung Baru Jari',
    description: 'Kaldera terindah di Asia Tenggara dengan keajaiban air panas alami dan savana luas Sembalun.',
    badge: 'SIMAKSI Kuota Harian',
    badgeColor: 'bg-teal-500/80 text-white',
    actionText: 'Jelajahi Rinjani',
    actionType: 'explore',
    isActive: true,
    order: 4
  },
  {
    id: 'semeru',
    mountainId: 'semeru',
    name: 'Gunung Semeru 3.676 mdpl',
    image: '/images/mountains/semeru.jpg',
    subtitle: 'Puncak Abadi Mahameru • Ranu Kumbolo',
    description: 'Paku bumi Pulau Jawa dengan keanggunan danau Ranu Kumbolo, Tanjakan Cinta, dan kaldera Mahameru.',
    badge: 'Status Siaga PVMBG',
    badgeColor: 'bg-rose-500/80 text-white',
    actionText: 'Cek Status PVMBG',
    actionType: 'explore',
    isActive: true,
    order: 5
  },
  {
    id: 'batur',
    mountainId: 'batur',
    name: 'Gunung Batur 1.717 mdpl',
    image: '/images/mountains/batur.jpg',
    subtitle: 'UNESCO Global Geopark • Kintamani Bali',
    description: 'Pendakian sunrise terpopuler di Pulau Dewata berlatar belakang danau kawah membiru dan siluet Gunung Abang.',
    badge: 'Jalur Buka Normal',
    badgeColor: 'bg-emerald-500/80 text-white',
    actionText: 'Jelajahi Batur',
    actionType: 'explore',
    isActive: true,
    order: 6
  },
  {
    id: 'penanggungan',
    mountainId: 'penanggungan',
    name: 'Gunung Penanggungan 1.653 mdpl',
    image: '/images/mountains/penanggungan.jpg',
    subtitle: 'Puncak Pawitra • Miniatur Suci Semeru',
    description: 'Gunung bersejarah dengan 100+ situs arkeologi candi lereng dan jalur tektok favorit pendaki Jawa Timur.',
    badge: 'Favorit Tektok Santai',
    badgeColor: 'bg-emerald-500/80 text-white',
    actionText: 'Jelajahi Pawitra',
    actionType: 'explore',
    isActive: true,
    order: 7
  }
];

export const DEFAULT_HERO_SLIDER_CONFIG: HeroSliderConfig = {
  autoplaySpeed: 4.5, // 4.5 seconds
  isAutoplay: true,
  pauseOnHover: true,
  animationType: 'fade',
  sliderHeight: 'standard',
  objectFit: 'cover',
  maxSlidesToShow: 7,
  showTextOverlay: true,
  textPosition: 'bottom-left',
  textStyle: 'dark-gradient',
  showIndicators: true,
  showArrows: true,
  showProgressBar: true,
  slides: DEFAULT_HERO_SLIDES
};

export const HERO_SLIDER_STORAGE_KEY = 'gunungready_hero_slider_config_v2';

export function loadHeroSliderConfig(): HeroSliderConfig {
  try {
    const raw = localStorage.getItem(HERO_SLIDER_STORAGE_KEY);
    if (!raw) return DEFAULT_HERO_SLIDER_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_HERO_SLIDER_CONFIG,
      ...parsed,
      slides: Array.isArray(parsed.slides) && parsed.slides.length > 0
        ? parsed.slides
        : DEFAULT_HERO_SLIDES
    };
  } catch (err) {
    console.error('Failed to parse hero slider config from storage:', err);
    return DEFAULT_HERO_SLIDER_CONFIG;
  }
}

export function saveHeroSliderConfig(config: HeroSliderConfig): void {
  try {
    localStorage.setItem(HERO_SLIDER_STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Failed to save hero slider config to storage:', err);
  }
}
