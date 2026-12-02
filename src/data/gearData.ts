export interface GearItem {
  id: string;
  name: string;
  category: 'shelter' | 'clothing' | 'cooking' | 'navigation' | 'firstaid' | 'hygiene';
  categoryLabel: string;
  weightGrams: number;
  isEssential: boolean;
  isTeamGear: boolean;
  tip?: string;
}

export const DEFAULT_GEAR_ITEMS: GearItem[] = [
  // 1. Shelter & Tidur
  {
    id: 's1',
    name: 'Tenda Dome Double Layer (Alloy Frame)',
    category: 'shelter',
    categoryLabel: 'Shelter & Tempat Tidur',
    weightGrams: 2200,
    isEssential: true,
    isTeamGear: true,
    tip: 'Wajib double layer dengan flysheet tahan air minimal 3.000mm untuk menahan badai hujan tropis.'
  },
  {
    id: 's2',
    name: 'Sleeping Bag (Comfort Rating 5°C - 0°C)',
    category: 'shelter',
    categoryLabel: 'Shelter & Tempat Tidur',
    weightGrams: 950,
    isEssential: true,
    isTeamGear: false,
    tip: 'Pilih model mummy berhoodie untuk menahan hilangnya panas dari area leher dan kepala.'
  },
  {
    id: 's3',
    name: 'Matras Tidur Aluminium Foil / Inflatable R-Value',
    category: 'shelter',
    categoryLabel: 'Shelter & Tempat Tidur',
    weightGrams: 350,
    isEssential: true,
    isTeamGear: false,
    tip: 'Isolator paling krusial mencegah konduksi dingin dari tanah savana.'
  },
  {
    id: 's4',
    name: 'Footprint Tenda (Terpal Pelindung Bawah)',
    category: 'shelter',
    categoryLabel: 'Shelter & Tempat Tidur',
    weightGrams: 400,
    isEssential: false,
    isTeamGear: true,
    tip: 'Melindungi lantai tenda dari tusukan batu tajam dan rembesan air tanah.'
  },

  // 2. Pakaian & Layering System
  {
    id: 'c1',
    name: 'Jaket Waterproof Hardshell (Gore-Tex / Seam Sealed)',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 450,
    isEssential: true,
    isTeamGear: false,
    tip: 'Wajib jahitan seam-sealed tahan air dan angin kencang di punggungan terbuka.'
  },
  {
    id: 'c2',
    name: 'Jaket Mid-Layer Hangat (Polar Fleece / Ultralight Down)',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 380,
    isEssential: true,
    isTeamGear: false,
    tip: 'Insulator utama saat berada di camp dan saat summit attack dini hari.'
  },
  {
    id: 'c3',
    name: 'Base Layer Quick-Dry (Sintetis / Polyester)',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 180,
    isEssential: true,
    isTeamGear: false,
    tip: 'HINDARI KATUN! Katun mengunci kelembapan keringat dan memicu hipotermia seketika.'
  },
  {
    id: 'c4',
    name: 'Celana Trekking Cepat Kering (Quick-Dry)',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 320,
    isEssential: true,
    isTeamGear: false,
    tip: 'Bahan lentur/stretch dengan proteksi gesekan semak dan bebatuan.'
  },
  {
    id: 'c5',
    name: 'Kupluk / Beanie Hangat & Balaclava Buff',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 100,
    isEssential: true,
    isTeamGear: false,
    tip: '30% panas tubuh manusia dapat hilang melalui kepala saat angin bertiup kencang.'
  },
  {
    id: 'c6',
    name: 'Sarung Tangan Polar / Windproof',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 90,
    isEssential: true,
    isTeamGear: false,
    tip: 'Mencegah kram jari dan mati rasa (frostnip) saat memegang trekking pole di suhu beku.'
  },
  {
    id: 'c7',
    name: 'Kaos Kaki Tebal Cadangan (Minimal 2 Pasang Kering Khusus Tidur)',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 150,
    isEssential: true,
    isTeamGear: false,
    tip: 'Satu pasang wajib disimpan dalam kantong plastik kering khusus dipakai di dalam sleeping bag.'
  },
  {
    id: 'c8',
    name: 'Jas Hujan Ponco / Raincoat Cadangan',
    category: 'clothing',
    categoryLabel: 'Pakaian & Sistem Layering',
    weightGrams: 280,
    isEssential: true,
    isTeamGear: false,
    tip: 'Proteksi ekstra saat badai hujan deras tak terduga melanda rute.'
  },

  // 3. Masak & Konsumsi
  {
    id: 'k1',
    name: 'Kompor Portabel Ultralight',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 120,
    isEssential: true,
    isTeamGear: true,
    tip: 'Bisa kompor ulir mini atau kompor kotak anti-angin (windproof).'
  },
  {
    id: 'k2',
    name: 'Nesting / Cooking Pot Aluminium',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 380,
    isEssential: true,
    isTeamGear: true,
    tip: 'Pilih nesting bertingkat yang dapat memasak nasi dan merebus air hangat sekaligus.'
  },
  {
    id: 'k3',
    name: 'Tabung Gas Kaleng Portabel / Canister Ulir',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 350,
    isEssential: true,
    isTeamGear: true,
    tip: 'Estimasi rata-rata: 1 tabung gas 230g cukup untuk memasak 3-4 kali bagi 2 orang.'
  },
  {
    id: 'k4',
    name: 'Water Bladder / Botol Minum Lipat 2 Liter',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 150,
    isEssential: true,
    isTeamGear: false,
    tip: 'Memudahkan minum tanpa harus berhenti melepas carrier ransel di jalur.'
  },
  {
    id: 'k5',
    name: 'Sendok Lipat & Gelas Enamel / Silikon',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 90,
    isEssential: true,
    isTeamGear: false,
    tip: 'Hindari alat makan plastik sekali pakai yang berpotensi menjadi sampah gunung.'
  },
  {
    id: 'k6',
    name: 'Korek Api Kedap Air & Pemantik Cadangan',
    category: 'cooking',
    categoryLabel: 'Peralatan Masak & Makan',
    weightGrams: 40,
    isEssential: true,
    isTeamGear: false,
    tip: 'Simpan di dalam plastik ziplock terpisah agar tidak macet saat udara basah lembap.'
  },

  // 4. Navigasi & Penerangan
  {
    id: 'n1',
    name: 'Headlamp dengan Mode Red Light + Baterai Cadangan',
    category: 'navigation',
    categoryLabel: 'Navigasi & Penerangan',
    weightGrams: 130,
    isEssential: true,
    isTeamGear: false,
    tip: 'Wajib minimal 150-300 lumens untuk summit attack dini hari pukul 02:00 pagi.'
  },
  {
    id: 'n2',
    name: 'Powerbank 10.000 - 20.000 mAh',
    category: 'navigation',
    categoryLabel: 'Navigasi & Penerangan',
    weightGrams: 320,
    isEssential: true,
    isTeamGear: false,
    tip: 'Simpan di tengah baju hangat. Suhu dingin membekukan ion lithium dan menguras daya 3x lebih cepat.'
  },
  {
    id: 'n3',
    name: 'Kompas Bidik Magnetik & Peta Jalur Fisik/Offline',
    category: 'navigation',
    categoryLabel: 'Navigasi & Penerangan',
    weightGrams: 80,
    isEssential: true,
    isTeamGear: false,
    tip: 'Penyelamat navigasi saat baterai handphone mati total di tengah kabut pekat.'
  },
  {
    id: 'n4',
    name: 'Peluit Darurat SOS (Whistle)',
    category: 'navigation',
    categoryLabel: 'Navigasi & Penerangan',
    weightGrams: 20,
    isEssential: true,
    isTeamGear: false,
    tip: 'Dengarkan suara peluit: 6 tiupan per menit adalah sinyal internasional minta tolong (SOS).'
  },

  // 5. P3K & Survival Darurat
  {
    id: 'f1',
    name: 'Emergency Thermal Blanket (Selimut Aluminium)',
    category: 'firstaid',
    categoryLabel: 'P3K & Perlengkapan Darurat',
    weightGrams: 60,
    isEssential: true,
    isTeamGear: false,
    tip: 'Memantulkan 90% radiasi panas tubuh kembali ke korban hipotermia. Wajib dibawa tiap pendaki!'
  },
  {
    id: 'f2',
    name: 'Pouch P3K Lengkap (Paracetamol, Obat Diare, Antihistamin, Plester Blister)',
    category: 'firstaid',
    categoryLabel: 'P3K & Perlengkapan Darurat',
    weightGrams: 220,
    isEssential: true,
    isTeamGear: false,
    tip: 'Sertakan obat pribadi khusus asma/alergi jika memiliki riwayat medis.'
  },
  {
    id: 'f3',
    name: 'Oralit & Bubuk Elektrolit Rehidrasi',
    category: 'firstaid',
    categoryLabel: 'P3K & Perlengkapan Darurat',
    weightGrams: 70,
    isEssential: true,
    isTeamGear: false,
    tip: 'Mencegah kram otot betis dan hyponatremia akibat keringat berlebih di tanjakan.'
  },
  {
    id: 'f4',
    name: 'Pisau Lipat Multitool / Survival Tool',
    category: 'firstaid',
    categoryLabel: 'P3K & Perlengkapan Darurat',
    weightGrams: 160,
    isEssential: false,
    isTeamGear: true,
    tip: 'Berguna untuk memotong tali, membuka kaleng, dan perbaikan darurat gear tenda.'
  },

  // 6. Dokumen & Higiene
  {
    id: 'h1',
    name: 'Plastik Trash Bag Tebal (Zero Waste)',
    category: 'hygiene',
    categoryLabel: 'Dokumen & Pengelolaan Sampah',
    weightGrams: 90,
    isEssential: true,
    isTeamGear: true,
    tip: 'Bawa turun kembali SEMUA sampah logistik Anda tanpa terkecuali (Leave No Trace).'
  },
  {
    id: 'h2',
    name: 'Dokumen Resmi (SIMAKSI, KTP & Surat Keterangan Sehat)',
    category: 'hygiene',
    categoryLabel: 'Dokumen & Pengelolaan Sampah',
    weightGrams: 50,
    isEssential: true,
    isTeamGear: false,
    tip: 'Bungkus dalam plastik ziplock kedap air agar tidak rusak terkena air hujan di ransel.'
  },
  {
    id: 'h3',
    name: 'Trekking Pole (Tongkat Pendakian)',
    category: 'hygiene',
    categoryLabel: 'Dokumen & Pengelolaan Sampah',
    weightGrams: 480,
    isEssential: true,
    isTeamGear: false,
    tip: 'Mengurangi beban tekanan pada sendi lutut hingga 25% saat menuruni jalur curam.'
  },
  {
    id: 'h4',
    name: 'Cover Bag Ransel (Waterproof Raincover)',
    category: 'hygiene',
    categoryLabel: 'Dokumen & Pengelolaan Sampah',
    weightGrams: 120,
    isEssential: true,
    isTeamGear: false,
    tip: 'Melindungi seluruh badan carrier dari cipratan lumpur dan basah hujan.'
  }
];
