export type EShopCategory = string;

export type JacketType = 
  | 'Waterproof Hardshell'
  | 'Windproof Windbreaker'
  | 'Down Jacket (Bulu Angsa)'
  | 'Thermal Fleece'
  | 'Softshell All-Weather';

export interface EShopCategoryItem {
  id: string;
  label: string;
  icon?: string;
  count?: number;
}

export interface EShopSliderConfig {
  speedSeconds?: number; // e.g. 2, 3, 4, 5, 6 seconds
  maxImages?: number; // e.g. 2, 3, 4, 5, or undefined for all
  aspectRatio?: '4/3' | '1/1' | '16/9' | '3/4'; // Aspect ratio for slider
  captions?: string[]; // Slide text labels / captions corresponding to each image
}

export interface EShopItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  jacketType?: JacketType;
  typeDetail: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images?: string[];
  sliderConfig?: EShopSliderConfig;
  badge?: string;
  description: string;
  specs: string[];
  affiliateUrl: string;
  storePlatform: 'Shopee Official' | 'Tokopedia Official' | 'Brand Official Store' | 'Lazada Mall';
  inStock: boolean;
  order?: number;
}

export const DEFAULT_ESHOP_CATEGORIES: EShopCategoryItem[] = [
  { id: 'all', label: 'Semua Produk', icon: 'Grid' },
  { id: 'backpack', label: 'Backpack & Carrier', icon: 'Luggage' },
  { id: 'jacket', label: 'Jaket Gunung', icon: 'Shirt' },
  { id: 'sepatu', label: 'Sepatu Trekking', icon: 'Footprints' },
  { id: 'tenda', label: 'Tenda Camping', icon: 'Tent' },
  { id: 'tracking_pole', label: 'Tracking Pole', icon: 'Compass' },
  { id: 'topi', label: 'Topi & Kupluk', icon: 'HardHat' },
  { id: 'accessories', label: 'Alat & Aksesoris', icon: 'Flame' },
];

export const ESHOP_CATEGORIES: EShopCategoryItem[] = DEFAULT_ESHOP_CATEGORIES;

export const DEFAULT_ESHOP_BRANDS: string[] = [
  'Semua Brand',
  'Arei Outdoorgear',
  'Consina',
  'EIGER Adventure',
  'The North Face',
  'NorthWest',
  'Naturehike',
  'Osprey',
  'Deuter',
  'Salomon'
];

export const ESHOP_BRANDS: string[] = DEFAULT_ESHOP_BRANDS;

const RAW_ESHOP_ITEMS: EShopItem[] = [
  // ==========================================
  // --- 1. BACKPACK & CARRIER (HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-arei-toba-60',
    name: 'Arei Carrier Toba 60+5L Ergonomic Backsystem',
    brand: 'Arei Outdoorgear',
    category: 'backpack',
    typeDetail: 'Carrier Ekspedisi 60+5 Liter Torso Adjustable',
    price: 685000,
    originalPrice: 750000,
    discountPercent: 9,
    rating: 4.9,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80'
    ],
    sliderConfig: {
      speedSeconds: 3,
      maxImages: 3,
      aspectRatio: '4/3',
      captions: [
        'Tampak Depan & Kompartemen Utama 60+5L',
        'Busa Backsystem Air Comfort Tebal',
        'Resleting Depan & Termasuk Raincover'
      ]
    },
    badge: '🔥 #1 Hard-Selling Nasional',
    description: 'Carrier paling populer di kalangan pendaki Indonesia. Menawarkan kapasitas optimal 60+5L dengan frame aluminium ganda dan busa backsystem tebal bersirkulasi udara yang mencegah pegal saat membawa beban logistik 3-5 hari.',
    specs: [
      'Kapasitas: 60 + 5 Liter',
      'Material: Nylon Cordura Ripstop Water Repellent',
      'Backsystem: Double Aluminium Stiffener + Air Comfort Padding',
      'Fitur Unggulan: Resleting akses cepat depan, peluit darurat dada, raincover waterproof'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 1
  },
  {
    id: 'eshop-consina-tarebbi-60',
    name: 'Consina Tarebbi 60L Hiking Carrier Heavy Duty',
    brand: 'Consina',
    category: 'backpack',
    typeDetail: 'Carrier Gunung 60 Liter Legendaris Sejuta Pendaki',
    price: 620000,
    originalPrice: 690000,
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 1890,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80'
    ],
    badge: '⭐ Paling Sering Dibeli',
    description: 'Tas carrier legendaris Consina Tarebbi yang terbukti tangguh melintasi berbagai medan gunung Indonesia. Jahitan bar-tack ekstra kuat dan kompartemen terpisah di bagian bawah untuk sleeping bag.',
    specs: [
      'Kapasitas: 60 Liter',
      'Material: High-Tenacity Hexagon Ripstop Cordura',
      'Kompartemen: 2 Utama + 2 Saku Samping Mesh + Kantung Sabuk Pinggang',
      'Backsystem: Double Steel Stiffener Frame Support'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 2
  },
  {
    id: 'eshop-eiger-rhinos-60',
    name: 'EIGER Rhinos 60L Expedition Pack Tropic Air Flow',
    brand: 'EIGER Adventure',
    category: 'backpack',
    typeDetail: 'Backpack Ekspedisi Alpine Tropic Air Flow System',
    price: 1399000,
    originalPrice: 1549000,
    discountPercent: 10,
    rating: 4.9,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    ],
    badge: '🏆 Paling Dicari di Mall & Official Store',
    description: 'Ransel ekspedisi kelas atas dari EIGER dengan teknologi sirkulasi Tropic Air Flow. Menyalurkan hawa panas punggung dan membagi distribusi beban merata ke pinggul pendaki.',
    specs: [
      'Kapasitas: 60 Liter',
      'Material: Polyester 600D Cordura Ripstop',
      'Teknologi: Tropic Air Flow Torso System + Fit-Adjustable',
      'Include: Raincover fluo oranye reflektif & Garansi Resmi'
    ],
    affiliateUrl: 'https://shopee.co.id/eigeradventureofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 3
  },
  {
    id: 'eshop-consina-centurion-50',
    name: 'Consina Centurion 50L Hiking Backpack',
    brand: 'Consina',
    category: 'backpack',
    typeDetail: 'Carrier 50 Liter Pilihan Pendaki Pemula & Pelajar',
    price: 550000,
    originalPrice: 620000,
    discountPercent: 11,
    rating: 4.8,
    reviewsCount: 760,
    image: 'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80',
    badge: '🎒 Pilihan Favorit Pemula',
    description: 'Carrier 50 liter dengan harga terjangkau namun memiliki kualitas material dan durabilitas tinggi. Sangat pas untuk pendakian akhir pekan 2 hari 1 malam.',
    specs: [
      'Kapasitas: 50 Liter',
      'Material: 420D Nylon Dobby Water Repellent',
      'Fitur: Hydration System Pocket, Side Compression Straps',
      'Berat Kosong: 1.3 kg'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 4
  },
  {
    id: 'eshop-naturehike-rock-60',
    name: 'Naturehike Rock 60+5L Ultralight Backpack',
    brand: 'Naturehike',
    category: 'backpack',
    typeDetail: 'Backpack Ultralight 60+5L Frame Aluminium 1.16kg',
    price: 890000,
    originalPrice: 1050000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Tren Ultralight 2026',
    description: 'Menjawab tren gaya pendakian Ultralight Hiking. Bobot ransel hanya 1.16kg dengan kekuatan bahan Dyneema Polymer fabric yang tahan sayatan dan cuaca basah.',
    specs: [
      'Kapasitas: 60 + 5 Liter',
      'Bobot: Hanya 1.16 kg (Ultralight Grade)',
      'Material: 420D Nylon + Dyneema Grid Fabric',
      'Beban Maksimal Rekomendasi: 15 kg'
    ],
    affiliateUrl: 'https://shopee.co.id/naturehikeofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 5
  },
  {
    id: 'eshop-osprey-atmos-65',
    name: 'Osprey Atmos AG 65 Anti-Gravity Suspension Pack',
    brand: 'Osprey',
    category: 'backpack',
    typeDetail: 'Ultralight Suspension Carrier 65L Anti-Gravity',
    price: 3850000,
    originalPrice: 4200000,
    discountPercent: 8,
    rating: 5.0,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80',
    badge: '👑 Flagship Kelas Dunia',
    description: 'Teknologi suspensi jaring Anti-Gravity (AG) melayang kelas dunia dari Osprey. Mereduksi keletihan punggung saat memanggul beban berat di jalur ekstrem.',
    specs: [
      'Kapasitas: 65 Liter',
      'Teknologi: Anti-Gravity 3D Suspended Mesh Backpanel',
      'Fitur: Fit-on-the-Fly Hipbelt, Stow-on-the-Go Trekking Pole',
      'Material: 100D x 630D Nylon Dobby High-Tenacity Recycled'
    ],
    affiliateUrl: 'https://shopee.co.id/ospreyindonesia',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 6
  },

  // ==========================================
  // --- 2. JAKET GUNUNG (HARD-SELLING DENGAN TIPENYA) ---
  // ==========================================
  {
    id: 'eshop-arei-shelter-mountain',
    name: 'Arei Shelter Mountain Windproof Hardshell + Fleece',
    brand: 'Arei Outdoorgear',
    category: 'jacket',
    jacketType: 'Windproof Windbreaker',
    typeDetail: 'Windproof Taslan Micro Ripstop dengan Furing Polar Hangat',
    price: 349000,
    originalPrice: 389000,
    discountPercent: 10,
    rating: 4.9,
    reviewsCount: 2850,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80'
    ],
    badge: '🔥 #1 Hard-Selling Jaket Gunung',
    description: 'Jaket gunung terlaris nomor satu dengan rasio harga dan manfaat terbaik. Luaran berbahan Taslan anti-angin kencang sabana, dan bagian dalam dilapisi furing polar lembut yang menahan kalor tubuh dari udara dingin.',
    specs: [
      'Tipe Jaket: Windproof Windbreaker + Fleece Inner',
      'Bahan Luar: Taslan Milky Coating Anti-Angin & Rintik Air',
      'Bahan Dalam: Micro Polar Fleece penghangat tubuh',
      'Fitur: Velcro pergelangan tangan, tali serut hoodie & pinggang'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 7
  },
  {
    id: 'eshop-tnf-resolve-2',
    name: 'The North Face Men Resolve 2 DryVent Waterproof Jacket',
    brand: 'The North Face',
    category: 'jacket',
    jacketType: 'Waterproof Hardshell',
    typeDetail: 'Waterproof DryVent 2L Full-Seam Sealed Storm Hardshell',
    price: 1690000,
    originalPrice: 1990000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 1120,
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80'
    ],
    badge: '⭐ Paling Dibeli Anti-Badai',
    description: 'Jaket hardshell The North Face dengan membran DryVent 2-Layer. 100% tahan air badai hujan lebat dan hembusan angin kencang. Jahitan full seam-sealed mencegah air merembes ke pakaian dalam.',
    specs: [
      'Tipe Jaket: Waterproof Hardshell Storm-Proof',
      'Membran: DryVent 2-Layer 100% Windproof & Waterproof',
      'Lapisan Dalam: Breathable Mesh Lining agar tidak gerah',
      'Fitur: Tudung kepala adjustable lipat ke kerah, saku resleting badai'
    ],
    affiliateUrl: 'https://shopee.co.id/thenorthfaceofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 8
  },
  {
    id: 'eshop-consina-extraterrestrial',
    name: 'Consina Extraterrestrial Waterproof 2.5L Technical Jacket',
    brand: 'Consina',
    category: 'jacket',
    jacketType: 'Waterproof Hardshell',
    typeDetail: 'Ultralight Storm Jacket Waterproof 10.000mm & Breathable 8.000g',
    price: 495000,
    originalPrice: 550000,
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 1450,
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
    badge: '🏆 Tahan Hujan Badai 10.000mm',
    description: 'Jaket technical outdoor dengan spesifikasi waterproof 10.000mm. Bobot sangat ringan cocok untuk pendakian tektok maupun kemping bermalam di musim penghujan.',
    specs: [
      'Tipe Jaket: Technical Waterproof 2.5 Layer',
      'Waterproof Rating: 10.000 mm H2O',
      'Breathability: 8.000 g/m2/24hr',
      'Fitur: Ventilasi ketiak (Pit-Zips), resleting waterproof YKK'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 9
  },
  {
    id: 'eshop-eiger-apex-down',
    name: 'EIGER Apex Insulated Down Jacket 700 Fill Power',
    brand: 'EIGER Adventure',
    category: 'jacket',
    jacketType: 'Down Jacket (Bulu Angsa)',
    typeDetail: 'Ultralight Packable Duck Down 700 FP Thermal Jacket',
    price: 1199000,
    originalPrice: 1349000,
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 780,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
    badge: '❄️ Wajib Suhu Minus / Puncak',
    description: 'Jaket insulasi bulu angsa asli EIGER 700 Fill Power. Mengunci panas tubuh saat summit attack dini hari di suhu ekstrem sub-zero (di bawah 5°C). Sangat ringkas saat dilipat ke pouch bawaan.',
    specs: [
      'Tipe Jaket: Down Jacket / Bulu Angsa Insulasi Suhu Rendah',
      'Insulation: 90/10 Duck Down 700 Fill Power',
      'Karakteristik: Suhu nyaman -5°C s/d 10°C, ultra-kompak packable',
      'Material: Pertex Quantum Ripstop Ultralight DWR'
    ],
    affiliateUrl: 'https://shopee.co.id/eigeradventureofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 10
  },
  {
    id: 'eshop-northwest-thermal',
    name: 'NorthWest Expedition High-Loft Thermal Sherpa Polar',
    brand: 'NorthWest',
    category: 'jacket',
    jacketType: 'Thermal Fleece',
    typeDetail: 'High-Loft Thermal Sherpa Polar Midlayer Jacket',
    price: 375000,
    originalPrice: 420000,
    discountPercent: 11,
    rating: 4.8,
    reviewsCount: 690,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Midlayer Hangat Tenda',
    description: 'Jaket thermal fleece NorthWest ideal sebagai midlayer saat istirahat santai di tenda atau summit attack. Serat bulu thermal menahan pelepasan panas tubuh tanpa membuat sesak.',
    specs: [
      'Tipe Jaket: Thermal Fleece Midlayer',
      'Material: 300gsm High-Density Sherpa Polar',
      'Fitur: Kerah tinggi pelindung leher, 2 kantong tangan berpenghangat fleece',
      'Keunggulan: Quick-dry dan sirkulasi pernapasan baik'
    ],
    affiliateUrl: 'https://shopee.co.id/northwestoutdoor',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 11
  },
  {
    id: 'eshop-arei-bromo-softshell',
    name: 'Arei Bromo All-Weather Softshell Windbreaker',
    brand: 'Arei Outdoorgear',
    category: 'jacket',
    jacketType: 'Softshell All-Weather',
    typeDetail: 'Stretch Softshell Fleksibel Anti-Angin & Embun Basah',
    price: 295000,
    originalPrice: 345000,
    discountPercent: 14,
    rating: 4.8,
    reviewsCount: 920,
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
    badge: '✨ Lentur & Cepat Kering',
    description: 'Jaket softshell lentur 4-way stretch untuk pendaki aktif yang menginginkan keluwesan bergerak di tanjakan terjal dengan perlindungan angin kencang.',
    specs: [
      'Tipe Jaket: Softshell All-Weather 4-Way Stretch',
      'Fitur: Water repellent DWR coating, ventilasi cepat kering',
      'Cocok untuk: Pendakian tektok, hiking siang hari, summit'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 12
  },

  // ==========================================
  // --- 3. SEPATU TREKKING & PENDAKIAN (HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-eiger-pollock-boot',
    name: 'EIGER Pollock Mid Cut Waterproof Boot Vibram Sole',
    brand: 'EIGER Adventure',
    category: 'sepatu',
    typeDetail: 'Sepatu Mid-Cut Hiking Waterproof Membran Vibram Outsole',
    price: 1249000,
    originalPrice: 1399000,
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 1650,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 #1 Sepatu Gunung Terlaris',
    description: 'Sepatu gunung paling banyak dicari dengan pelindung pergelangan kaki (ankle support) kokoh. Outsole kompon Vibram mencengkeram kuat di jalur tanah basah, bebatuan tajam, dan akar licin.',
    specs: [
      'Tipe: Mid-Cut Hiking Boot dengan Ankle Protection',
      'Outsole: Vibram MegaGrip Compound Anti-Slip',
      'Upper: Suede Leather + Waterproof Bootie Sockliner Membrane',
      'Insole: Ortholite Breathable Anti-Bakteri'
    ],
    affiliateUrl: 'https://shopee.co.id/eigeradventureofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 13
  },
  {
    id: 'eshop-consina-mustang',
    name: 'Consina Mustang High-Cut Trekking Boots',
    brand: 'Consina',
    category: 'sepatu',
    typeDetail: 'Sepatu Gunung High-Cut Semi-Waterproof Kokoh',
    price: 745000,
    originalPrice: 820000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 1380,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80',
    badge: '⭐ Paling Tangguh Bebatuan',
    description: 'Consina Mustang diciptakan untuk medan bebatuan terjal dan pendakian berlumpur. Ujung sepatu dilindungi rubber bumper keras penahan benturan batu.',
    specs: [
      'Tipe: High-Cut Trekking Boot',
      'Upper: Genuine Leather Nubuck + Cordura Mesh',
      'Sole: Rubber Compound Lug 5mm Cengkeraman Lumpur',
      'Toe Cap: High Rubber Protection Pelindung Jari Kaki'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 14
  },
  {
    id: 'eshop-arei-pollock-trail',
    name: 'Arei Outdoorgear Pollock Trail Low-Cut Shoes',
    brand: 'Arei Outdoorgear',
    category: 'sepatu',
    typeDetail: 'Sepatu Low-Cut Trail Hiking Fleksibel & Cepat Kering',
    price: 495000,
    originalPrice: 550000,
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 1120,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Ringan & Gesit Tektok',
    description: 'Sepatu gunung low-cut dari Arei yang ringan dan dinamis untuk pendakian tektok 1 hari. Memberikan fleksibilitas gerak tinggi dengan grip tapak bergerigi anti-tergelincir.',
    specs: [
      'Tipe: Low-Cut Trail Trekking Shoes',
      'Upper: Breathable Ripstop Fabric + TPU Overlays',
      'Midsole: EVA Cushioning Meredam Hentakan Turun',
      'Outsole: High Traction Rubber'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 15
  },
  {
    id: 'eshop-salomon-speedcross',
    name: 'Salomon Speedcross 5 Trail Running Shoes',
    brand: 'Salomon',
    category: 'sepatu',
    typeDetail: 'Sepatu Trail Running Flagship Lug Chevron Cengkeraman Lumpur',
    price: 1850000,
    originalPrice: 2199000,
    discountPercent: 16,
    rating: 5.0,
    reviewsCount: 650,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    badge: '🏆 Cengkeraman Lumpur Ekstrem',
    description: 'Standar emas sepatu trail running dunia yang banyak dipakai pendaki tektok cepat. Tapak chevron dalam menggigit medan lumpur licin dan tanjakan terjal becek.',
    specs: [
      'Outsole: Contagrip TA Deep Chevron Lugs',
      'Sistem Tali: Quicklace One-Pull Tightening',
      'Fit: Sensifit Foot Cradle Ergonomis',
      'Bobot: 320 gram per sepatu'
    ],
    affiliateUrl: 'https://shopee.co.id/salomonindonesia',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 16
  },

  // ==========================================
  // --- 4. TENDA CAMPING (HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-consina-magnum-4',
    name: 'Consina Magnum 4 Tent Double Layer Waterproof',
    brand: 'Consina',
    category: 'tenda',
    typeDetail: 'Tenda Dome 4 Orang Double Layer Frame Fiberglass 8.5mm',
    price: 1150000,
    originalPrice: 1290000,
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 3120,
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 Tenda Sejuta Pendaki',
    description: 'Tenda camping nomor satu yang paling banyak ditemui di basecamp dan pos camp seluruh gunung Indonesia. Muat 4 orang nyaman dengan teras vestibul depan untuk memasak dan menaruh ransel carrier.',
    specs: [
      'Kapasitas: 4 Orang Dewasa (Toleransi 5 Orang)',
      'Flysheet: 190T Polyester PU 3000mm Seam Taped Anti-Bocor',
      'Inner: 190T Breathable Polyester + No-See-Um Mesh',
      'Alas: Polyethylene Oxford PU 5000mm Anti Rembes Air',
      'Dimensi: (100 + 210) x 210 x 130 cm'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 17
  },
  {
    id: 'eshop-naturehike-cloud-up2',
    name: 'Naturehike Cloud Up 2 Ultralight Tent 20D Silnylon',
    brand: 'Naturehike',
    category: 'tenda',
    typeDetail: 'Tenda Ultralight 2 Orang 1.4kg Silnylon 20D Frame Aluminium 7001',
    price: 1450000,
    originalPrice: 1650000,
    discountPercent: 12,
    rating: 5.0,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?auto=format&fit=crop&w=800&q=80',
    badge: '⭐ Hard-Selling Ultralight (1.4kg)',
    description: 'Pilihan utama penggiat gaya hiking Ultralight (UL). Hanya seberat 1.4 kilogram lengkap dengan frame aluminium alloy 7001 berkekuatan tinggi dan tahan terpaan badai.',
    specs: [
      'Kapasitas: 2 Orang',
      'Bobot: Hanya 1.4 kg (Super Ringan)',
      'Flysheet: 20D Silicone Coated Nylon PU 4000mm',
      'Frame: 7001 Aviation Aluminum Alloy Pole',
      'Termasuk: Pasak aluminium Y-Pegs & Footprint matras tenda gratis'
    ],
    affiliateUrl: 'https://shopee.co.id/naturehikeofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 18
  },
  {
    id: 'eshop-arei-savana-4p',
    name: 'Arei Savana 4P Dome Double Layer Tent Vestibul Luas',
    brand: 'Arei Outdoorgear',
    category: 'tenda',
    typeDetail: 'Tenda Camping 4 Person Waterproof PU 3000mm',
    price: 985000,
    originalPrice: 1085000,
    discountPercent: 9,
    rating: 4.8,
    reviewsCount: 1210,
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80',
    badge: '🏆 Teras Luas Anti-Rembes',
    description: 'Tenda dome double layer Arei Savana 4P dengan ketahanan hujan lebat. Struktur silang stabil menahan terpaan angin pos camp gunung Indonesia.',
    specs: [
      'Kapasitas: 4 Orang',
      'Outer Flysheet: 210T Ripstop Polyester PU 3000mm',
      'Floor: 210D Oxford PU 5000mm',
      'Frame: 3 Set Duralumin / Fiberglass 8.5mm',
      'Fitur: Teras depan ekstra luas 110cm untuk dapur kemping'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 19
  },
  {
    id: 'eshop-naturehike-mongar-2',
    name: 'Naturehike Mongar 2 Double Door 20D Camping Tent',
    brand: 'Naturehike',
    category: 'tenda',
    typeDetail: 'Tenda Ultralight 2 Orang 2 Pintu Simetris & 2 Vestibul',
    price: 1550000,
    originalPrice: 1750000,
    discountPercent: 11,
    rating: 4.9,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Ventilasi Ganda Tahan Badai',
    description: 'Desain 2 pintu dan 2 teras samping simetris memudahkan keluar masuk tanpa melangkahi rekan tenda. Frame silang kubah kokoh menahan angin kencang sabana.',
    specs: [
      'Kapasitas: 2 Orang',
      'Bobot: 1.8 kg',
      'Flysheet: 20D Nylon Silicone PU 4000mm',
      'Pintu: 2 Pintu Luas + 2 Vestibul Teras Samping'
    ],
    affiliateUrl: 'https://shopee.co.id/naturehikeofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 20
  },

  // ==========================================
  // --- 5. TREKKING POLE (HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-consina-antishock-pole',
    name: 'Consina Antishock Trail Trekking Pole 7075 Duralumin',
    brand: 'Consina',
    category: 'tracking_pole',
    typeDetail: 'Trekking Pole Duralumin Anti-Shock Peredam Lutut',
    price: 165000,
    originalPrice: 195000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 3850,
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 #1 Paling Banyak Terjual',
    description: 'Tongkat pendakian paling laris di Indonesia. Dilengkapi peredam pegas internal Antishock yang meminimalisir benturan keras pada sendi lutut saat menuruni lereng terjal.',
    specs: [
      'Material: Duralumin Aviation Alloy 7075',
      'Mekanisme: Twist Lock dengan Internal Spring Anti-Shock',
      'Grip: Ergonomic Rubber Handle dengan kompas mini di ujung',
      'Aksesoris: Snow basket dan rubber feet tip protector'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 21
  },
  {
    id: 'eshop-arei-carbon-pole',
    name: 'Arei Carbon Trekking Pole Ultra-Lock 3-Section',
    brand: 'Arei Outdoorgear',
    category: 'tracking_pole',
    typeDetail: 'Tongkat Gunung Carbon Fiber Quick-Lock 3 Bagian',
    price: 245000,
    originalPrice: 285000,
    discountPercent: 14,
    rating: 4.9,
    reviewsCount: 1650,
    image: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
    badge: '⭐ Ringan Serat Karbon 210g',
    description: 'Trekking pole Arei berbahan serat karbon asli. Mekanisme Quick-Lock aluminium kokoh memudahkan pengaturan panjang tongkat saat menanjak atau menuruni lereng bebatuan.',
    specs: [
      'Material: 100% 3K Carbon Fiber (Sangat Ringan 210 gram)',
      'Panjang: 62 cm (Terlipat) s/d 135 cm (Maksimal)',
      'Grip: Busa EVA ergonomis anti-keringat + Tali strap neoprena',
      'Tip: Tungsten Carbide tahan aus di bebatuan cadas'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 22
  },
  {
    id: 'eshop-naturehike-carbon-pole',
    name: 'Naturehike Folding Ultralight Z-Pole 35cm Ringkas',
    brand: 'Naturehike',
    category: 'tracking_pole',
    typeDetail: 'Z-Pole Lipat 4 Bagian Carbon Fiber Kompak 35cm',
    price: 360000,
    originalPrice: 420000,
    discountPercent: 14,
    rating: 4.9,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Lipat Ringkas Masuk Carrier',
    description: 'Model lipat Z-Pole revolusioner yang dapat dilipat menjadi 35cm saja, muat langsung ke dalam tas ransel tanpa menyembul keluar.',
    specs: [
      'Material: Carbon Fiber + Duralumin Joint',
      'Panjang Lipat: Hanya 35 cm (Sangat Ringkas)',
      'Bobot: 175 gram per tongkat',
      'Locking: Quick release push-button tension wire'
    ],
    affiliateUrl: 'https://shopee.co.id/naturehikeofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 23
  },

  // ==========================================
  // --- 6. TOPI & KUPLUK PENDAKIAN (HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-arei-rimba-outback',
    name: 'Arei Bucket Hat Rimba Outback Sun Protection 360°',
    brand: 'Arei Outdoorgear',
    category: 'topi',
    typeDetail: 'Topi Rimba UV-Proof Lebar dengan Tali Pengikat Dagu',
    price: 95000,
    originalPrice: 110000,
    discountPercent: 13,
    rating: 4.9,
    reviewsCount: 2950,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 #1 Topi Rimba Terlaris',
    description: 'Topi rimba paling umum dipakai pendaki di Indonesia. Lidah lebar melindungi wajah, telinga, dan tengkuk leher dari terik panas matahari sabana terbuka. Dilengkapi ventilasi kuningan anti-karat.',
    specs: [
      'Material: Cotton Twill Ripstop Adem & Tebal',
      'Fitur: Tali dagu pengencang stopper anti-terbang tertiup angin',
      'Ventilasi: 4 lubang sirkulasi hawa panas',
      'Ukuran: All Size Lingkar Kepala 58-60 cm'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 24
  },
  {
    id: 'eshop-consina-safari-hat',
    name: 'Consina Safari Explorer Outdoor Quick-Dry Hat',
    brand: 'Consina',
    category: 'topi',
    typeDetail: 'Topi Rimba Safari Quick Dry Water Repellent',
    price: 85000,
    originalPrice: 95000,
    discountPercent: 10,
    rating: 4.8,
    reviewsCount: 1820,
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80',
    badge: '⭐ Cepat Kering Anti-Keringat',
    description: 'Topi outdoor Consina bermaterial parasut taslan cepat kering. Praktis dilipat kecil ke dalam kantong celana kargo tanpa merusak bentuk topi.',
    specs: [
      'Material: Polyester Micro Taslan Water Repellent',
      'Karakteristik: Ringan, cepat kering saat terkena hujan embun',
      'Fitur: Klip kancing samping untuk merubah gaya koboi (aussie style)'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 25
  },
  {
    id: 'eshop-eiger-boonie-hat',
    name: 'EIGER Tropic Boonie Jungle Hat Pelindung Tengkuk',
    brand: 'EIGER Adventure',
    category: 'topi',
    typeDetail: 'Topi Rimba Tropis Ekspedisi Pelindung Tengkuk Leher',
    price: 169000,
    originalPrice: 189000,
    discountPercent: 10,
    rating: 4.9,
    reviewsCount: 1120,
    image: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=800&q=80',
    badge: '🏆 Perlindungan UV 360°',
    description: 'Topi jungle boonie EIGER dengan kain pelindung tengkuk leher belakang yang dapat dilepas-pasang. Melindungi leher dari sengatan matahari jalur pendakian terbuka.',
    specs: [
      'Material: 100% Ripstop Cotton Preshrunk',
      'Fitur Tambahan: Neck Flap (kain pelindung tengkuk belakang)',
      'Standar: Tropic Dry & UV Shield 50+'
    ],
    affiliateUrl: 'https://shopee.co.id/eigeradventureofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 26
  },
  {
    id: 'eshop-arei-beanie-polar',
    name: 'Arei Beanie Polar Warmth Summit Cap Anti-Hipotermia',
    brand: 'Arei Outdoorgear',
    category: 'topi',
    typeDetail: 'Kupluk Rajut Bulu Polar Hangat Anti-Hipotermia',
    price: 65000,
    originalPrice: 75000,
    discountPercent: 13,
    rating: 4.9,
    reviewsCount: 2210,
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80',
    badge: '❄️ Kupluk Wajib Summit Attack',
    description: 'Kupluk summit Arei dengan rajutan akrilik rapat dan furing polar tebal di bagian dalam. Menghangatkan telinga dan kepala di suhu udara beku puncak gunung.',
    specs: [
      'Material Luar: Acrylic Wool Knit Stretch',
      'Material Furing Dalam: Micro Polar Fleece Super Hangat',
      'Ukuran: Elastis menyesuaikan lingkar kepala'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 27
  },

  // ==========================================
  // --- 7. ALAT & AKSESORIS (SUPER HARD-SELLING) ---
  // ==========================================
  {
    id: 'eshop-arei-stove-windproof',
    name: 'Arei Windproof Camping Gas Stove (Kompor Mawar)',
    brand: 'Arei Outdoorgear',
    category: 'accessories',
    typeDetail: 'Kompor Gas Portable Camping dengan Pelindung Angin Mawar',
    price: 145000,
    originalPrice: 175000,
    discountPercent: 17,
    rating: 4.9,
    reviewsCount: 4250,
    image: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=800&q=80',
    badge: '🔥 Wajib Dibawa Setiap Tim',
    description: 'Kompor gas camping model kelopak mawar lipat otomatis. Menahan terpaan angin gunung kencang sehingga api tetap stabil dan masakan cepat mendidih.',
    specs: [
      'Fitur: Pelindung angin model kelopak mawar (Windshield)',
      'Pemantik: Built-in Piezoelectric Electronic Lighter',
      'Bahan Bakar: Gas Butane Hi-Cook kaleng / Ulir Lindal'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 28
  },
  {
    id: 'eshop-nesting-cookset-ds200',
    name: 'Arei Nesting Cooking Set DS-200 4-in-1 Anodized Aluminium',
    brand: 'Arei Outdoorgear',
    category: 'accessories',
    typeDetail: 'Paket Alat Masak Camping Ringkas Panci & Wajan',
    price: 165000,
    originalPrice: 195000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 3100,
    image: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=800&q=80',
    badge: '⭐ Paling Sering Dibeli',
    description: 'Set panci dan penggorengan camping hard-anodized aluminium anti-lengket dan konduksi panas cepat. Semua komponen dapat disusun bertumpuk rapi masuk ke kantong jaring.',
    specs: [
      'Isi Paket: 1 Panci Besar, 1 Penggorengan, 2 Mangkuk Plastik, 1 Centong, 1 Busa Pembersih',
      'Material: Hard Anodized Aluminum Anti-Karat & Ringan',
      'Handle: Pegangan lipat lapis silikon tahan panas'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 29
  },
  {
    id: 'eshop-consina-sleepingbag-polar',
    name: 'Consina Sleeping Bag Mummy Polar Comfort 10°C',
    brand: 'Consina',
    category: 'accessories',
    typeDetail: 'Kantung Tidur Model Mummy Suhu Nyaman 10°C',
    price: 195000,
    originalPrice: 230000,
    discountPercent: 15,
    rating: 4.8,
    reviewsCount: 2450,
    image: 'https://images.unsplash.com/photo-1525811902-f2342640856e?auto=format&fit=crop&w=800&q=80',
    badge: '🏆 Tidur Hangat & Nyenyak',
    description: 'Sleeping bag Consina berdesain mummy mereduksi ruang udara kosong di dalam kantung tidur, menjaga suhu tubuh tetap hangat selama malam hari di tenda.',
    specs: [
      'Bentuk: Mummy Ergonomic Hood',
      'Material Dalam: Soft Thermal Polar Dacron',
      'Material Luar: Ripstop Nylon DWR Water Repellent',
      'Suhu Nyaman: 8°C - 15°C'
    ],
    affiliateUrl: 'https://shopee.co.id/consinaofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 30
  },
  {
    id: 'eshop-naturehike-headlamp',
    name: 'Naturehike Headlamp LED Rechargeable 800 Lumens IPX4',
    brand: 'Naturehike',
    category: 'accessories',
    typeDetail: 'Senter Kepala USB Sensor Lambaian Tangan 800 Lumens',
    price: 185000,
    originalPrice: 220000,
    discountPercent: 16,
    rating: 4.9,
    reviewsCount: 1980,
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80',
    badge: '⚡ Penerangan Summit Attack',
    description: 'Headlamp rechargeable dengan sensor gerak: cukup lambaikan tangan untuk menyalakan/mematikan lampu saat mengenakan sarung tangan tebal. Sangat terang untuk jalur summit malam.',
    specs: [
      'Kekuatan Cahaya: 800 Lumens Max (Jarak Sorot 90 meter)',
      'Baterai: Built-in 1200mAh Lithium Rechargeable Type-C',
      'Fitur: Sensor Gerak Tangan + Mode Lampu Merah SOS',
      'Ketahanan Air: IPX4 Tahan Hujan Rintik'
    ],
    affiliateUrl: 'https://shopee.co.id/naturehikeofficial',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 31
  },
  {
    id: 'eshop-matras-aluminium-foil',
    name: 'Matras Camping Aluminium Foil Double Side 200x150cm',
    brand: 'Arei Outdoorgear',
    category: 'accessories',
    typeDetail: 'Alas Tenda Thermal Foil Penahan Suhu Dingin Tanah',
    price: 45000,
    originalPrice: 55000,
    discountPercent: 18,
    rating: 4.9,
    reviewsCount: 5120,
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80',
    badge: '🛡️ Penahan Dingin Tanah & Embun',
    description: 'Perlengkapan wajib paling murah dan paling krusial untuk mencegah hipotermia. Lapisan aluminium ganda memantulkan suhu tubuh kembali dan menahan dinginnya tanah basah.',
    specs: [
      'Dimensi: 200 x 150 cm (Muat 2-3 orang di dalam tenda)',
      'Material: Double-Sided EPE Foam + Aluminium Film',
      'Bobot: Hanya 150 gram, dapat dilipat sangat tipis'
    ],
    affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
    storePlatform: 'Shopee Official',
    inStock: true,
    order: 32
  }
];

export const DEFAULT_ESHOP_ITEMS: EShopItem[] = RAW_ESHOP_ITEMS.map((item) => ({
  ...item,
  images:
    Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : item.image
        ? [item.image]
        : []
}));
