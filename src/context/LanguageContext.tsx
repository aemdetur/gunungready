import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

export type Language = 'id' | 'en';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
  tr: (text: string) => string;
}

// Key-based translation dictionary (for all component t() calls)
const TRANSLATIONS: Record<Language, Record<string, string>> = {
  id: {
    // Top Bar & Navbar
    'nav.condition': 'KONDISI GUNUNG 2026:',
    'nav.simaksi_live': 'LIVE SIMAKSI & PVMBG',
    'nav.explore': 'Jelajah Gunung',
    'nav.tektok': 'Tektok Jawa & Bali',
    'nav.pre_climb': 'Pra Pendakian',
    'nav.blog': 'Blog',
    'nav.audit': 'Cek Kesiapan',
    'nav.audit_now': 'Audit Sekarang',
    'nav.gear': 'Ransel dan Beban',
    'nav.logistics': 'Logistik Dan Air',
    'nav.planner': 'Rencana Tim',
    'nav.emergency': 'SOP Darurat',
    'nav.sar': 'SAR 115',
    'nav.lang': 'Bahasa',
    'nav.lang_toggle': 'ID / EN',

    // Hero Section
    'hero.monitoring': 'Monitoring Real-Time PVMBG & Status Jalur 2026',
    'hero.title': 'Status Operasional Seluruh Gunung Indonesia',
    'hero.desc': 'Data resmi status pembukaan jalur pendakian, level aktivitas vulkanik PVMBG, dan parameter keselamatan.',
    'hero.total': 'Total Terdata',
    'hero.open': 'Buka Normal',
    'hero.weather_alert': 'Waspada Cuaca',
    'hero.standby': 'Siaga / Kuota',
    'hero.closed': 'Ditutup',
    'hero.search_placeholder': 'Cari nama gunung / lokasi...',
    'hero.filter_all': 'Semua',
    'hero.filter_open': 'Buka Normal',
    'hero.filter_alert': 'Waspada Cuaca',
    'hero.filter_standby': 'Siaga / Kuota',
    'hero.filter_closed': 'Ditutup',
    'hero.difficulty': 'Tingkat Kesulitan',
    'hero.summit_temp': 'Suhu Puncak',
    'hero.btn_trails': 'Jalur',
    'hero.btn_fare': 'Tarif Angkutan',
    'hero.btn_audit': 'Audit',
    'hero.quick_access': 'Akses cepat fitur persiapan ekspedisi:',
    'hero.stat_1_title': 'Pilihan Tektok 1-Day',
    'hero.stat_1_sub': 'Jawa Barat, Tengah, Jatim & Bali',
    'hero.stat_2_title': 'Durasi Tempuh Terukur',
    'hero.stat_2_sub': 'Lengkap batas jam putar balik',
    'hero.stat_3_title': 'SOP Zero Waste & Safety',
    'hero.stat_3_sub': 'Disiplin Leave No Trace',
    'hero.stat_4_title': 'Pos SAR & PVMBG Siaga',
    'hero.stat_4_sub': 'Kontak darurat dan RS rujukan',

    // Mountain Explorer
    'exp.badge': 'Database Jalur, Elevasi & Angkutan Umum',
    'exp.title': 'Eksplorasi Gunung & Panduan Angkutan Menuju Basecamp',
    'exp.desc': 'Informasi komprehensif jalur resmi, elevasi pos, titik sumber air, rute angkutan umum dari stasiun/terminal terdekat beserta tarif resminya.',
    'exp.tab_all': 'Semua Wilayah',
    'exp.tab_jawa': 'Pulau Jawa',
    'exp.tab_sumatera': 'Pulau Sumatera',
    'exp.tab_bali': 'Pulau Bali',
    'exp.tab_ntb': 'NTB/NTT',
    'exp.diff_all': 'Semua Tingkat',
    'exp.diff_beginner': 'Pemula',
    'exp.diff_intermediate': 'Menengah',
    'exp.diff_advanced': 'Mahir',
    'exp.diff_extreme': 'Ekstrem',
    'exp.modal_tab_trails': 'Jalur & Pos Elevasi',
    'exp.modal_tab_transport': 'Rute Angkutan & Tarif',
    'exp.modal_tab_simaksi': 'Syarat SIMAKSI',
    'exp.modal_tab_contact': 'Kontak SAR & Basecamp',

    // Tektok Explorer
    'tektok.badge': '30+ Pilihan 1-Day Hike',
    'tektok.title': 'Daftar Gunung Tektok Jawa & Bali',
    'tektok.desc': 'Mendaki naik dan turun dalam 1 hari tanpa bermalam (zero camping). Solusi efisien untuk pendaki dengan waktu terbatas, penikmat sunrise kilat, maupun latihan fisik kardio di alam terbuka.',
    'tektok.calc_title': 'Kalkulator Pace & Estimasi Waktu Start',
    'tektok.calc_select': 'Pilih Gunung Tektok:',
    'tektok.calc_target': 'Target Tiba di Puncak:',
    'tektok.calc_pace': 'Kecepatan Langkah (Pace):',
    'tektok.pace_relaxed': 'Santai (Banyak foto & istirahat)',
    'tektok.pace_standard': 'Standar (Irama stabil konstan)',
    'tektok.pace_fast': 'Cepat / Trail Running (Fisik prima)',
    'tektok.start_basecamp': 'Jam Start Basecamp',
    'tektok.return_basecamp': 'Kembali ke Basecamp',
    'tektok.cutoff': 'Batas Wajib Putar Balik',
    'tektok.search_placeholder': 'Cari gunung, kota, atau jalur...',
    'tektok.tab_all': 'Semua Wilayah',
    'tektok.tab_bali': 'Pulau Bali',

    // Footer
    'footer.tagline': 'Platform komprehensif persiapan ekspedisi pendakian gunung dan kesiapan fisik pendaki se-Indonesia.',
    'footer.disclaimer': 'Data SIMAKSI dan status PVMBG diperbarui secara berkala berdasarkan portal resmi balai taman nasional dan instansi terkait.',
    'footer.all_rights': 'Hak Cipta Terpelihara.'
  },
  en: {
    // Top Bar & Navbar
    'nav.condition': 'MOUNTAIN CONDITIONS 2026:',
    'nav.simaksi_live': 'LIVE PERMITS & VOLCANO STATUS',
    'nav.explore': 'Explore Mountains',
    'nav.tektok': '1-Day Hikes (Java & Bali)',
    'nav.pre_climb': 'Pre-Hike Prep',
    'nav.blog': 'Blog',
    'nav.audit': 'Readiness Check',
    'nav.audit_now': 'Audit Now',
    'nav.gear': 'Backpack & Load',
    'nav.logistics': 'Logistics & Water',
    'nav.planner': 'Team Planner',
    'nav.emergency': 'Emergency SOP',
    'nav.sar': 'SAR 115',
    'nav.lang': 'Language',
    'nav.lang_toggle': 'EN / ID',

    // Hero Section
    'hero.monitoring': 'Real-Time PVMBG Monitoring & Trail Status 2026',
    'hero.title': 'Operational Status of Indonesian Mountains',
    'hero.desc': 'Official climbing trail status, PVMBG volcanic activity alert levels, and essential mountain safety parameters across Indonesia.',
    'hero.total': 'Total Tracked',
    'hero.open': 'Normal Open',
    'hero.weather_alert': 'Weather Alert',
    'hero.standby': 'Standby / Quota',
    'hero.closed': 'Closed',
    'hero.search_placeholder': 'Search mountain name / region...',
    'hero.filter_all': 'All Mountains',
    'hero.filter_open': 'Normal Open',
    'hero.filter_alert': 'Weather Alert',
    'hero.filter_standby': 'Standby / Quota',
    'hero.filter_closed': 'Closed',
    'hero.difficulty': 'Difficulty Level',
    'hero.summit_temp': 'Summit Temp',
    'hero.btn_trails': 'Trails',
    'hero.btn_fare': 'Public Transit',
    'hero.btn_audit': 'Audit',
    'hero.quick_access': 'Quick expedition preparation shortcuts:',
    'hero.stat_1_title': '30+ 1-Day Hikes',
    'hero.stat_1_sub': 'West, Central, East Java & Bali',
    'hero.stat_2_title': 'Calculated Trail Times',
    'hero.stat_2_sub': 'Strict cut-off turnaround limits',
    'hero.stat_3_title': 'Zero Waste & Safety SOP',
    'hero.stat_3_sub': 'Strict Leave No Trace discipline',
    'hero.stat_4_title': '24/7 SAR & PVMBG Watch',
    'hero.stat_4_sub': 'Emergency hotlines & hospitals',

    // Mountain Explorer
    'exp.badge': 'Official Trails, Elevation Profiles & Public Transit',
    'exp.title': 'Mountain Directory & Public Transit to Basecamps',
    'exp.desc': 'Comprehensive directory of official trails, waypoint elevations, water sources, and public transportation from nearest airports/terminals with fare estimates.',
    'exp.tab_all': 'All Regions',
    'exp.tab_jawa': 'Pulau Jawa (Java)',
    'exp.tab_sumatera': 'Pulau Sumatera (Sumatra)',
    'exp.tab_bali': 'Pulau Bali',
    'exp.tab_ntb': 'NTB/NTT (Lesser Sunda)',
    'exp.diff_all': 'All Levels',
    'exp.diff_beginner': 'Beginner',
    'exp.diff_intermediate': 'Intermediate',
    'exp.diff_advanced': 'Advanced',
    'exp.diff_extreme': 'Extreme',
    'exp.modal_tab_trails': 'Trails & Elevation',
    'exp.modal_tab_transport': 'Transit & Fares',
    'exp.modal_tab_simaksi': 'Permit Requirements',
    'exp.modal_tab_contact': 'SAR & Basecamp Contacts',

    // Tektok Explorer
    'tektok.badge': '30+ 1-Day Hikes',
    'tektok.title': '1-Day Hikes (Java & Bali)',
    'tektok.desc': 'Ascend and descend within a single day without overnight camping (zero camping). The smart solution for busy hikers, golden sunrise seekers, and cardio endurance trail runners.',
    'tektok.calc_title': 'Pace Calculator & Start Time Estimator',
    'tektok.calc_select': 'Select Mountain:',
    'tektok.calc_target': 'Target Summit Arrival:',
    'tektok.calc_pace': 'Hiking Pace:',
    'tektok.pace_relaxed': 'Relaxed (Photo stops & frequent breaks)',
    'tektok.pace_standard': 'Standard (Steady consistent rhythm)',
    'tektok.pace_fast': 'Fast / Trail Running (Peak conditioning)',
    'tektok.start_basecamp': 'Start from Basecamp',
    'tektok.return_basecamp': 'Return to Basecamp',
    'tektok.cutoff': 'Strict Turnaround Cut-off',
    'tektok.search_placeholder': 'Search mountain, city, or trail...',
    'tektok.tab_all': 'All Regions',
    'tektok.tab_bali': 'Bali Island',

    // Footer
    'footer.tagline': 'Indonesia premier expedition preparation and mountaineering readiness platform.',
    'footer.disclaimer': 'SIMAKSI online permit data and PVMBG status are continuously referenced from national park authorities and official agencies.',
    'footer.all_rights': 'All Rights Reserved.'
  }
};

// Phrase translations for dynamic text when language is English
const EN_PHRASES: Record<string, string> = {
  // Common terms & Statuses
  'Buka Normal': 'Normal Open',
  'Waspada Cuaca': 'Weather Alert',
  'Kuota Terbatas': 'Limited Quota',
  'Tutup Musiman': 'Seasonal Closure',
  'Level I (Normal)': 'Level I (Normal)',
  'Level II (Waspada)': 'Level II (Alert)',
  'Level III (Siaga)': 'Level III (Standby)',
  'Pemula': 'Beginner',
  'Menengah': 'Intermediate',
  'Mahir': 'Advanced',
  'Ekstrem': 'Extreme',
  'Pemula (Mudah)': 'Beginner (Easy)',
  'Menengah (Sedang)': 'Intermediate (Moderate)',
  'Mahir (Tantangan)': 'Advanced (Challenging)',
  'Ekstrem (Teknikal)': 'Extreme (Technical)',
  'Melimpah': 'Abundant',
  'Musiman': 'Seasonal',
  'Terbatas': 'Limited',
  'Tidak Ada': 'None (Dry)',
  'Rendah': 'Low',
  'Sedang': 'Moderate',
  'Tinggi': 'High',
  'Sangat Tinggi': 'Very High',
  'Pulau Jawa': 'Java',
  'Pulau Sumatera': 'Sumatra',
  'Pulau Bali': 'Bali',
  'NTB/NTT': 'Lesser Sunda (NTB/NTT)',

  // Card & Modal elements
  'Suhu Puncak': 'Summit Temp',
  'Angin': 'Wind',
  'Hipotermia': 'Hypothermia',
  'Kelembapan': 'Humidity',
  'Peluang Hujan': 'Rain Chance',
  'Profil Jalur': 'Trail Profile',
  'Rute & Tarif': 'Transit & Fares',
  'Tarif Sekali Jalan:': 'One-Way Fare:',
  'Panduan Lengkap': 'Full Guide',
  'Full Guide': 'Full Guide',
  'Akses Angkutan Umum ke Basecamp': 'Public Transit to Basecamp',
  'Angkutan Terdekat & Tarif': 'Public Transit & Fares',
  'Klik Info Penuh': 'Click for Full Info',
  'Klik untuk Info Penuh': 'Click for Full Info',
  'Profil Jalur & Elevasi': 'Trails & Elevation Profile',
  'Angkutan Umum & Tarif': 'Public Transit & Fares',
  'Lengkap': 'Complete',
  'SIMAKSI & SOP': 'Permits & SOP',
  'Pos Darurat & SAR': 'Emergency & SAR',
  'Pilih Jalur Pendakian:': 'Select Trail:',
  'Jarak Tempuh': 'Distance',
  'Estimasi Waktu Naik': 'Est. Ascent Time',
  'Ketersediaan Air': 'Water Availability',
  'Tingkat Kesulitan': 'Difficulty Level',
  'Tempat Berkemah Favorit': 'Popular Campsites',
  'Titik Pos & Waypoint Jalur': 'Trail Waypoints & Shelters',
  'Buka Jalur Ini di Navigasi / Audit': 'Open Trail in Audit / Planner',
  'Portal Resmi SIMAKSI & Izin Masuk': 'Official Permit Portal & Registration',
  'Syarat & Ketentuan Pendakian': 'Climbing Rules & Regulations',
  'Buka Portal Registrasi SIMAKSI': 'Open Official Permit Registration',
  'Kontak Darurat Basecamp & SAR': 'Basecamp & SAR Emergency Contacts',
  'Hubungi Basecamp Sekarang': 'Call Basecamp Hotline',
  'Hubungi SAR 115 Sekarang': 'Call National SAR 115',
  'Rumah Sakit Rujukan Terdekat': 'Nearest Referral Hospital',
  'Tutup': 'Close',

  // Readiness Audit
  'Audit Kesiapan Pendakian Pribadi': 'Mountaineering Readiness Audit',
  'Self-Assessment Keselamatan': 'Safety Self-Assessment',
  'Algoritma Standar Outdoor': 'Standard Mountaineering Algorithm',
  'Target Gunung yang Ingin Dituju:': 'Target Mountain for Audit:',
  'Pertanyaan Terjawab:': 'Questions Answered:',
  'Uji kesiapan fisik, kelayakan gear pelindung hipotermia, pemahaman medis darurat (AMS & Hipotermia), serta perencanaan logistik Anda sebelum melangkah ke basecamp.':
    'Evaluate your physical cardio endurance, hypothermia protective gear, mountain medicine knowledge (AMS & Hypothermia), and logistics planning prior to embarking on your expedition.',
  'Lihat Hasil Audit': 'View Audit Results',
  'Ulangi Audit': 'Retake Audit',
  'Salin Ringkasan Hasil': 'Copy Audit Summary',
  'Lanjut ke Checklist Ransel': 'Proceed to Pack Checklist',
  'Hasil Audit Kesiapan Pendakian': 'Climbing Readiness Audit Results',
  'Skor Kesiapan Anda': 'Your Readiness Score',
  'Predikat Kesiapan:': 'Readiness Evaluation:',
  'Sangat Siap (Ekspedisi Aman)': 'Highly Prepared (Safe Expedition)',
  'Cukup Siap (Perlu Pembenahan)': 'Moderately Prepared (Refinement Needed)',
  'Berisiko Tinggi (Tunda Pendakian)': 'High Risk (Climb Postponement Advised)',
  'Peringatan Kritis Keselamatan': 'Critical Safety Warnings',
  'Rekomendasi Tindakan Segera': 'Immediate Action Recommendations',

  // Gear Packer
  'Kalkulator Beban Ransel & Checklist Perlengkapan': 'Backpack Weight Calculator & Gear Checklist',
  'Berat Badan Pendaki (kg):': 'Hiker Body Weight (kg):',
  'Batas Maksimal Aman (25% - 30% BB):': 'Safe Maximum Load (25% - 30% BW):',
  'Total Berat Ransel Saat Ini:': 'Current Total Pack Weight:',
  'Status Beban Ransel': 'Pack Weight Status',
  'Ringan & Nyaman (Ultralight)': 'Light & Agile (Ultralight)',
  'Ideal & Aman (Rekomendasi Standar)': 'Ideal & Safe (Standard Recommendation)',
  'Beban Berat (Waspada Cedera Lutut)': 'Heavy Pack (Knee Strain Risk)',
  'Kelebihan Beban / Overload (Bahaya Cedera!)': 'Overloaded! (Critical Injury Hazard)',
  'Hanya Tampilkan Beban Kelompok': 'Show Team Gear Only',
  'Pilih Semua Wajib': 'Check All Mandatory',
  'Reset Checklist': 'Reset Checklist',
  'Tambah Alat Kustom': 'Add Custom Gear',
  'Salin Ringkasan Ransel': 'Copy Pack Summary',

  // Logistics
  'Kalkulator Logistik Makanan, Kalori & Pasokan Air': 'Food Logistics, Calorie & Water Calculator',
  'Jumlah Pendaki (Orang):': 'Number of Hikers (Persons):',
  'Durasi Pendakian (Hari):': 'Trip Duration (Days):',
  'Ketersediaan Air di Jalur:': 'Water Availability on Trail:',
  'Kebutuhan Kalori Harian per Orang': 'Daily Calorie Target per Person',
  'Total Kebutuhan Kalori Tim': 'Total Team Calories Needed',
  'Kebutuhan Air Bersih Harian': 'Daily Hydration Target',
  'Total Pasokan Air Dibawa': 'Total Water Reserve Needed',
  'Kebutuhan Gas Kaleng Portabel': 'Portable Stove Gas Canisters',
  'Rekomendasi Menu Makanan': 'Nutritional Menu Recommendations',
  'Daftar Belanja Logistik': 'Expedition Grocery List',

  // Trip Planner
  'Manajemen Ekspedisi & Rencana Tim Pendakian': 'Expedition Management & Team Trip Planner',
  'Nama Rombongan / Tim:': 'Team / Expedition Name:',
  'Tanggal Keberangkatan:': 'Departure Date:',
  'Rencana Jadwal Perjalanan (Itinerary)': 'Itinerary Schedule',
  'Estimasi Anggaran & Biaya (Budget)': 'Cost & Budget Breakdown',
  'Distribusi Peran Tim': 'Team Role Allocation',
  'Ketua Tim / Leader': 'Expedition Leader',
  'Navigasi & Peta': 'Navigator & Scout',
  'Logistik & Konsumsi': 'Logistics & Quartermaster',
  'Medis & P3K': 'First Aid Medic',
  'Sweeper': 'Tail Sweeper',

  // Emergency
  'Protokol Darurat Gunung & Penanganan Krisis': 'Mountain Emergency Protocols & Crisis Management',
  'Nomor Panggilan Darurat Nasional': 'National Emergency Hotlines',
  'Basarnas (SAR Nasional)': 'National Search & Rescue (BASARNAS)',
  'Polisi (Darurat)': 'National Police',
  'Ambulans & Medis': 'Medical Ambulance',
  'BPBD / Bencana': 'Disaster Management Agency',
  'Hipotermia (Gejala & Penanganan)': 'Hypothermia (Symptoms & Protocols)',
  'Penyakit Ketinggian (AMS / HAPE / HACE)': 'Altitude Sickness (AMS, HAPE, HACE)',
  'Sinyal Bahaya SOS (Peluit & Cermin)': 'SOS Distress Signals (Whistle & Mirror)',
  'Pembuatan Tandu Darurat': 'Improvised Stretcher Guide',
  'Daftar Kontak SAR & Rumah Sakit Rujukan': 'SAR & Referral Hospitals Directory'
};

const EN_REGEX: [RegExp, string][] = [
  [/\bGunung\b/g, 'Mount'],
  [/\bmdpl\b/gi, 'm ASL'],
  [/\bHari\b/g, 'Days'],
  [/\bMalam\b/g, 'Nights'],
  [/\bjam\b/g, 'hrs'],
  [/\bmenit\b/g, 'mins'],
  [/\borang\b/g, 'person'],
  [/\brombongan\b/g, 'group'],
  [/\bBuka Normal\b/g, 'Normal Open'],
  [/\bWaspada Cuaca\b/g, 'Weather Alert'],
  [/\bKuota Terbatas\b/g, 'Limited Quota'],
  [/\bTutup Musiman\b/g, 'Seasonal Closure'],
  [/\bPemula\b/g, 'Beginner'],
  [/\bMenengah\b/g, 'Intermediate'],
  [/\bMahir\b/g, 'Advanced'],
  [/\bEkstrem\b/g, 'Extreme'],
  [/\bMelimpah\b/g, 'Abundant'],
  [/\bMusiman\b/g, 'Seasonal'],
  [/\bTerbatas\b/g, 'Limited'],
  [/\bTidak Ada\b/g, 'None (Dry)'],
  [/\bMata air\b/gi, 'Water spring'],
  [/\bJalur Utama\b/gi, 'Main Trail'],
  [/\bJalur\b/g, 'Trail'],
  [/\bPos\b/g, 'Post'],
  [/\bPuncak\b/g, 'Summit'],
  [/\bJawa Barat\b/g, 'West Java'],
  [/\bJawa Tengah\b/g, 'Central Java'],
  [/\bJawa Timur\b/g, 'East Java'],
  [/\bSumatera Barat\b/g, 'West Sumatra'],
  [/\bSumatera Selatan\b/g, 'South Sumatra']
];

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('gunungready_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'id';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('gunungready_lang', lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    const nextLang: Language = language === 'id' ? 'en' : 'id';
    setLanguage(nextLang);
  };

  // String translator
  const tr = (text: string): string => {
    if (!text || language === 'id') {
      // IN INDONESIAN MODE: RETURN EXACT INDONESIAN TEXT
      return text;
    }

    // IN ENGLISH MODE: TRANSLATE TO ENGLISH
    const trimmed = text.trim();
    if (EN_PHRASES[trimmed]) return EN_PHRASES[trimmed];
    if (EN_PHRASES[text]) return EN_PHRASES[text];

    let result = text;
    for (const [regex, replacement] of EN_REGEX) {
      result = result.replace(regex, replacement);
    }
    return result;
  };

  // Key-based translator (t)
  const t = (key: string, fallback?: string): string => {
    if (language === 'id') {
      // IN INDONESIAN MODE: Return Indonesian translation or fallback
      if (TRANSLATIONS.id[key]) {
        return TRANSLATIONS.id[key];
      }
      return fallback || key;
    }

    // IN ENGLISH MODE: Return English translation or translate fallback
    if (TRANSLATIONS.en[key]) {
      return TRANSLATIONS.en[key];
    }
    return fallback ? tr(fallback) : tr(key);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t, tr }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {/* key={language} guarantees 100% clean, instant React re-render when switching modes */}
      <div key={`lang-${language}`} className="contents">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
