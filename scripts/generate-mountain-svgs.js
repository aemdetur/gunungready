/**
 * Generator for lightweight, high-performance SVG vector illustrations for every mountain.
 * Produces crisp, beautiful, zero-dependency images (< 5 KB each) that load instantly
 * in development and in production publish.
 */

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '../public/images/mountains');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Visual themes definition
const THEMES = {
  volcanic_dawn: {
    skyTop: '#090d16',
    skyMid: '#31102f',
    skyBottom: '#d946ef',
    sunGlow: '#fde047',
    mountainFar: '#2e1065',
    mountainMid: '#4c1d95',
    mountainClose: '#1e1b4b',
    ridgeHighlight: '#a855f7',
    mistColor: 'rgba(236, 72, 153, 0.25)',
    textColor: '#fdf4ff'
  },
  golden_sunrise: {
    skyTop: '#082f49',
    skyMid: '#c2410c',
    skyBottom: '#f59e0b',
    sunGlow: '#fef08a',
    mountainFar: '#1e293b',
    mountainMid: '#334155',
    mountainClose: '#0f172a',
    ridgeHighlight: '#f97316',
    mistColor: 'rgba(251, 191, 36, 0.3)',
    textColor: '#fffbeb'
  },
  alpine_savanna: {
    skyTop: '#022c22',
    skyMid: '#0d9488',
    skyBottom: '#84cc16',
    sunGlow: '#fef9c3',
    mountainFar: '#14532d',
    mountainMid: '#166534',
    mountainClose: '#064e3b',
    ridgeHighlight: '#a3e635',
    mistColor: 'rgba(163, 230, 53, 0.2)',
    textColor: '#f0fdf4'
  },
  mystic_forest: {
    skyTop: '#022c22',
    skyMid: '#065f46',
    skyBottom: '#34d399',
    sunGlow: '#a7f3d0',
    mountainFar: '#064e3b',
    mountainMid: '#047857',
    mountainClose: '#022c22',
    ridgeHighlight: '#10b981',
    mistColor: 'rgba(52, 211, 153, 0.2)',
    textColor: '#ecfdf5'
  },
  starry_twilight: {
    skyTop: '#030712',
    skyMid: '#1e1b4b',
    skyBottom: '#4338ca',
    sunGlow: '#818cf8',
    mountainFar: '#111827',
    mountainMid: '#1e293b',
    mountainClose: '#0f172a',
    ridgeHighlight: '#6366f1',
    mistColor: 'rgba(129, 140, 248, 0.2)',
    textColor: '#eef2ff'
  },
  caldera_lake: {
    skyTop: '#082f49',
    skyMid: '#0369a1',
    skyBottom: '#38bdf8',
    sunGlow: '#bae6fd',
    mountainFar: '#0c4a6e',
    mountainMid: '#075985',
    mountainClose: '#082f49',
    ridgeHighlight: '#0284c7',
    mistColor: 'rgba(56, 189, 248, 0.25)',
    textColor: '#f0f9ff'
  }
};

interface MountainArtMeta {
  id: string;
  name: string;
  elevation: number;
  region: string;
  theme: keyof typeof THEMES;
  peakShape: 'stratovolcano' | 'caldera_lake' | 'rolling_savanna' | 'temple_peak' | 'rocky_crest';
  tagline: string;
}

const ALL_MOUNTAINS = [
  // Major Mountains
  { id: 'rinjani', name: 'Gunung Rinjani', elevation: 3726, region: 'Lombok & NTB', theme: 'caldera_lake', peakShape: 'caldera_lake', tagline: 'Danau Segara Anak & Kaldera Samalas' },
  { id: 'semeru', name: 'Gunung Semeru', elevation: 3676, region: 'Jawa Timur', theme: 'volcanic_dawn', peakShape: 'stratovolcano', tagline: 'Mahameru Atap Pulau Jawa' },
  { id: 'prau', name: 'Gunung Prau', elevation: 2590, region: 'Jawa Tengah', theme: 'starry_twilight', peakShape: 'rolling_savanna', tagline: 'Golden Sunrise Dieng & Bukit Teletubbies' },
  { id: 'merbabu', name: 'Gunung Merbabu', elevation: 3145, region: 'Jawa Tengah', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Sabana Emas & View Megah Merapi' },
  { id: 'kerinci', name: 'Gunung Kerinci', elevation: 3805, region: 'Jambi / Sumbar', theme: 'golden_sunrise', peakShape: 'stratovolcano', tagline: 'Puncak Indrapura Atap Sumatera' },
  { id: 'gede', name: 'Gunung Gede - Pangrango', elevation: 2958, region: 'Jawa Barat', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Alun-alun Surya Kencana & Edelweiss' },
  { id: 'lawu', name: 'Gunung Lawu', elevation: 3265, region: 'Jawa Tengah / Timur', theme: 'volcanic_dawn', peakShape: 'temple_peak', tagline: 'Hargo Dumilah & Candi Purba' },
  { id: 'bromo', name: 'Gunung Bromo', elevation: 2329, region: 'Jawa Timur', theme: 'golden_sunrise', peakShape: 'stratovolcano', tagline: 'Lautan Pasir & Kawah Aktif Tengger' },
  
  // Bali Mountains
  { id: 'batur', name: 'Gunung Batur', elevation: 1717, region: 'Kintamani, Bali', theme: 'golden_sunrise', peakShape: 'caldera_lake', tagline: 'Danau Batur & Kaldera Sunrise Kintamani' },
  { id: 'agung', name: 'Gunung Agung', elevation: 3142, region: 'Karangasem, Bali', theme: 'volcanic_dawn', peakShape: 'temple_peak', tagline: 'Puncak Suci Tertinggi Pulau Dewata' },
  { id: 'abang', name: 'Gunung Abang', elevation: 2151, region: 'Bangli, Bali', theme: 'mystic_forest', peakShape: 'stratovolcano', tagline: 'Hutan Lumut Kaldera Batur Timur' },
  { id: 'catur', name: 'Gunung Catur / Pucak Mangu', elevation: 2096, region: 'Bedugul, Bali', theme: 'mystic_forest', peakShape: 'temple_peak', tagline: 'Pura Pucak Mangu & Danau Beratan' },
  { id: 'batukaru', name: 'Gunung Batukaru', elevation: 2276, region: 'Tabanan, Bali', theme: 'mystic_forest', peakShape: 'mystic_forest', tagline: 'Suaka Hutan Lindung Bali Barat' },
  { id: 'lesung', name: 'Gunung Lesung', elevation: 1865, region: 'Buleleng, Bali', theme: 'caldera_lake', peakShape: 'caldera_lake', tagline: 'Danau Tamblingan & Kano Tradisional' },
  { id: 'adeng', name: 'Gunung Adeng', elevation: 1826, region: 'Baturiti, Bali', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Kanopi Bambu Sejuk & Air Panas Angseri' },
  { id: 'sanghyang', name: 'Gunung Sanghyang', elevation: 2087, region: 'Bedugul, Bali', theme: 'mystic_forest', peakShape: 'mystic_forest', tagline: 'Rimba Belantara Pakis Purba Tamblingan' },
  { id: 'pohen', name: 'Gunung Pohen (Bukit Pohen)', elevation: 2063, region: 'Bedugul, Bali', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Puncak Geothermal Kebun Raya Eka Karya' },

  // Tektok Mountains
  { id: 'kencana', name: 'Gunung Kencana', elevation: 1803, region: 'Cisarua, Bogor', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Tanjakan Sambalado & Kebun Teh Puncak' },
  { id: 'munara', name: 'Gunung Munara', elevation: 1119, region: 'Rumpin, Bogor', theme: 'golden_sunrise', peakShape: 'rocky_crest', tagline: 'Tebing Batu Purba & Gua Petapaan' },
  { id: 'batu-jonggol', name: 'Gunung Batu Jonggol', elevation: 875, region: 'Jonggol, Bogor', theme: 'golden_sunrise', peakShape: 'rocky_crest', tagline: 'Punggung Dinding Cadas Vertikal' },
  { id: 'manglayang', name: 'Gunung Manglayang', elevation: 1818, region: 'Bandung Timur', theme: 'mystic_forest', peakShape: 'stratovolcano', tagline: 'Hutan Pinus Palasari & Tanjakan Curam' },
  { id: 'burangrang', name: 'Gunung Burangrang', elevation: 2050, region: 'Bandung Barat', theme: 'alpine_savanna', peakShape: 'stratovolcano', tagline: 'Sisa Kaldera Gunung Sunda Purba' },
  { id: 'papandayan', name: 'Gunung Papandayan', elevation: 2665, region: 'Garut, Jabar', theme: 'volcanic_dawn', peakShape: 'caldera_lake', tagline: 'Hutan Mati & Kawah Belerang Aktif' },
  { id: 'guntur', name: 'Gunung Guntur', elevation: 2249, region: 'Garut, Jabar', theme: 'golden_sunrise', peakShape: 'stratovolcano', tagline: 'Tanjakan Pasir Kerikil Curam' },
  { id: 'lembu', name: 'Gunung Lembu', elevation: 792, region: 'Purwakarta, Jabar', theme: 'caldera_lake', peakShape: 'rocky_crest', tagline: 'Batu Lembu & View Danau Jatiluhur' },
  { id: 'pulosari', name: 'Gunung Pulosari', elevation: 1346, region: 'Pandeglang, Banten', theme: 'mystic_forest', peakShape: 'stratovolcano', tagline: 'Kawah Ratu & Situs Purba Banten' },
  { id: 'gede-putri-tektok', name: 'Gunung Gede (Tektok Putri)', elevation: 2958, region: 'Cianjur, Jabar', theme: 'alpine_savanna', peakShape: 'stratovolcano', tagline: 'Speed Hike via Gunung Putri' },
  { id: 'cikuray-tektok', name: 'Gunung Cikuray (Tektok)', elevation: 2821, region: 'Garut, Jabar', theme: 'golden_sunrise', peakShape: 'stratovolcano', tagline: 'Kerucut Sempurna Samudra di Atas Awan' },
  { id: 'prau-tektok', name: 'Gunung Prau (Tektok)', elevation: 2590, region: 'Dieng, Jateng', theme: 'starry_twilight', peakShape: 'rolling_savanna', tagline: 'Tektok Kilat via Patak Banteng' },
  { id: 'andong', name: 'Gunung Andong', elevation: 1726, region: 'Magelang, Jateng', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Punggung Unta & 360 Panorama Jateng' },
  { id: 'telomoyo', name: 'Gunung Telomoyo', elevation: 1894, region: 'Magelang, Jateng', theme: 'golden_sunrise', peakShape: 'rocky_crest', tagline: 'Jalur Aspal Berliku & Samudra Awan' },
  { id: 'ungaran', name: 'Gunung Ungaran', elevation: 2050, region: 'Semarang, Jateng', theme: 'alpine_savanna', peakShape: 'stratovolcano', tagline: 'Candi Gedong Songo & Kebun Teh Promasan' },
  { id: 'bismo', name: 'Gunung Bismo', elevation: 2365, region: 'Wonosobo, Jateng', theme: 'mystic_forest', peakShape: 'rocky_crest', tagline: 'Bibir Kaldera Kawah Purba Dieng' },
  { id: 'kembang', name: 'Gunung Kembang', elevation: 2340, region: 'Wonosobo, Jateng', theme: 'alpine_savanna', peakShape: 'stratovolcano', tagline: 'Anak Gunung Sindoro Terbersih Zero Waste' },
  { id: 'nglanggeran', name: 'Gunung Api Purba Nglanggeran', elevation: 700, region: 'Gunungkidul, DIY', theme: 'golden_sunrise', peakShape: 'rocky_crest', tagline: 'Gugusan Batu Hitam Purba 60 Juta Tahun' },
  { id: 'merbabu-selo-tektok', name: 'Gunung Merbabu (Tektok Selo)', elevation: 3145, region: 'Boyolali, Jateng', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Endurance Trail via Jalur Selo' },
  { id: 'muria-rahtawu', name: 'Gunung Muria (Puncak 29)', elevation: 1602, region: 'Kudus, Jateng', theme: 'mystic_forest', peakShape: 'rocky_crest', tagline: 'Punggung Naga Sanga Songo & Petilasan' },
  { id: 'penanggungan', name: 'Gunung Penanggungan', elevation: 1653, region: 'Mojokerto, Jatim', theme: 'volcanic_dawn', peakShape: 'temple_peak', tagline: 'Pawitra Suci & Puluhan Candi Megalitikum' },
  { id: 'lorokan', name: 'Gunung Lorokan', elevation: 1100, region: 'Mojokerto, Jatim', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Bukit Rumput Hijau Pacet' },
  { id: 'pundak', name: 'Gunung Pundak', elevation: 1585, region: 'Mojokerto, Jatim', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Camping Ground Sabana Welirang' },
  { id: 'ijen', name: 'Gunung Ijen (Kawah Ijen)', elevation: 2799, region: 'Banyuwangi, Jatim', theme: 'caldera_lake', peakShape: 'caldera_lake', tagline: 'Danau Asam Toska & Fenomena Blue Fire' },
  { id: 'panderman', name: 'Gunung Panderman', elevation: 2045, region: 'Kota Batu, Jatim', theme: 'starry_twilight', peakShape: 'rocky_crest', tagline: 'Puncak Basundara & City Light Kota Batu' },
  { id: 'butak-tektok', name: 'Gunung Butak (Tektok)', elevation: 2868, region: 'Malang / Blitar', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Sabana Edelweiss Lembah Kawi' },
  { id: 'lemongan', name: 'Gunung Lemongan', elevation: 1651, region: 'Lumajang, Jatim', theme: 'volcanic_dawn', peakShape: 'stratovolcano', tagline: 'Kaldera Beranak Danau Ranu Vulkanik' },
  { id: 'batur-tektok', name: 'Gunung Batur (Tektok)', elevation: 1717, region: 'Kintamani, Bali', theme: 'golden_sunrise', peakShape: 'caldera_lake', tagline: 'Sunrise Kilat Toya Bungkah' },
  { id: 'abang-tektok', name: 'Gunung Abang (Tektok)', elevation: 2151, region: 'Kintamani, Bali', theme: 'mystic_forest', peakShape: 'stratovolcano', tagline: 'Tektok Rimba Kaldera Batur' },
  { id: 'catur-tektok', name: 'Gunung Catur (Tektok)', elevation: 2096, region: 'Bedugul, Bali', theme: 'mystic_forest', peakShape: 'temple_peak', tagline: 'Tektok Danau Beratan Pucak Mangu' },
  { id: 'lesung-tektok', name: 'Gunung Lesung (Tektok)', elevation: 1865, region: 'Tamblingan, Bali', theme: 'caldera_lake', peakShape: 'caldera_lake', tagline: 'Tektok Kano Tradisional Tamblingan' },
  { id: 'adeng-tektok', name: 'Gunung Adeng (Tektok)', elevation: 1826, region: 'Tabanan, Bali', theme: 'alpine_savanna', peakShape: 'rolling_savanna', tagline: 'Tektok Jalur Hutan Bambu Angseri' }
];

function generateSVG(m) {
  const t = THEMES[m.theme] || THEMES.golden_sunrise;
  const isVolcano = m.peakShape === 'stratovolcano';
  const isLake = m.peakShape === 'caldera_lake';
  const isTemple = m.peakShape === 'temple_peak';
  const isSavanna = m.peakShape === 'rolling_savanna';

  // SVG dimensions: 800 x 480
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="100%" height="100%">
  <defs>
    <!-- Sky Gradient -->
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.skyTop}" />
      <stop offset="55%" stop-color="${t.skyMid}" />
      <stop offset="100%" stop-color="${t.skyBottom}" />
    </linearGradient>

    <!-- Sun / Glow Gradient -->
    <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.sunGlow}" stop-opacity="0.95" />
      <stop offset="40%" stop-color="${t.sunGlow}" stop-opacity="0.6" />
      <stop offset="100%" stop-color="${t.sunGlow}" stop-opacity="0" />
    </radialGradient>

    <!-- Mountain Layers Gradients -->
    <linearGradient id="farMountGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.mountainFar}" stop-opacity="0.9" />
      <stop offset="100%" stop-color="${t.mountainFar}" stop-opacity="1" />
    </linearGradient>

    <linearGradient id="midMountGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.mountainMid}" />
      <stop offset="100%" stop-color="${t.mountainClose}" />
    </linearGradient>

    <linearGradient id="closeMountGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${t.mountainClose}" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>

    <!-- Badge Card Gradient -->
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#020b07" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#061e14" stop-opacity="0.95" />
    </linearGradient>
  </defs>

  <!-- Sky Background -->
  <rect width="800" height="480" fill="url(#skyGrad)" />

  <!-- Stars if Starry/Volcanic Dawn -->
  ${
    m.theme === 'starry_twilight' || m.theme === 'volcanic_dawn'
      ? `
  <g fill="#ffffff" opacity="0.6">
    <circle cx="95" cy="55" r="1.2" />
    <circle cx="160" cy="85" r="1" />
    <circle cx="240" cy="40" r="1.4" opacity="0.9" />
    <circle cx="310" cy="90" r="1" />
    <circle cx="480" cy="50" r="1.3" />
    <circle cx="620" cy="65" r="1" />
    <circle cx="710" cy="45" r="1.5" opacity="0.9" />
    <circle cx="750" cy="95" r="1.1" />
    <circle cx="180" cy="120" r="0.8" />
    <circle cx="560" cy="110" r="0.9" />
  </g>`
      : ''
  }

  <!-- Sun / Solar Glow -->
  <circle cx="400" cy="190" r="160" fill="url(#sunGrad)" />
  <circle cx="400" cy="190" r="42" fill="${t.sunGlow}" opacity="0.85" />

  <!-- Distant Atmospheric Clouds -->
  <path d="M-40,210 Q90,170 230,205 T510,195 T840,215 L840,480 L-40,480 Z" fill="${t.mistColor}" />

  <!-- Layer 1: Distant Mountain Silhouette -->
  ${
    isVolcano
      ? `<path d="M-30,480 L180,240 L380,140 L420,140 L620,240 L830,480 Z" fill="url(#farMountGrad)" opacity="0.75" />`
      : isLake
      ? `<path d="M-40,480 L120,220 L300,160 L500,170 L720,210 L840,480 Z" fill="url(#farMountGrad)" opacity="0.7" />`
      : `<path d="M-50,480 L150,230 L320,170 L520,180 L710,230 L850,480 Z" fill="url(#farMountGrad)" opacity="0.75" />`
  }

  <!-- Layer 2: Main Ridge Profile (Iconic to each type) -->
  ${
    isVolcano
      ? `
  <!-- Symmetrical Stratovolcano Cone -->
  <polygon points="400,148 210,360 590,360" fill="url(#midMountGrad)" />
  <!-- Crater Lip / Steam -->
  <ellipse cx="400" cy="148" rx="20" ry="5" fill="#3f3f46" />
  <path d="M395,145 Q405,110 400,90 Q410,70 420,50" stroke="#f4f4f5" stroke-width="3" stroke-linecap="round" opacity="0.4" fill="none" />
  <!-- Ridges & Flutes -->
  <path d="M400,148 L350,360 M400,148 L430,360 M400,148 L470,360" stroke="${t.ridgeHighlight}" stroke-width="1.8" opacity="0.35" />
  `
      : isLake
      ? `
  <!-- Caldera Wall & Blue Crater Lake -->
  <path d="M-20,480 L140,260 L360,200 L440,200 L680,280 L820,480 Z" fill="url(#midMountGrad)" />
  <!-- Crater Lake Mirror -->
  <ellipse cx="400" cy="340" rx="260" ry="55" fill="#0284c7" opacity="0.75" />
  <!-- Active Cinder Cone inside lake (Barujari / Batur mini) -->
  <polygon points="380,310 330,350 430,350" fill="#1e293b" />
  <circle cx="380" cy="308" r="4" fill="#fbbf24" opacity="0.6" />
  `
      : isTemple
      ? `
  <!-- Holy Peak Profile with Balinese Temple Gate Candi Bentar Silhouette -->
  <path d="M-20,480 L220,210 L390,155 L430,155 L600,220 L820,480 Z" fill="url(#midMountGrad)" />
  <!-- Candi Bentar (Split Gateway) Silhouette on foreground ridge -->
  <g fill="#020617" opacity="0.95">
    <!-- Left Gate Pillar -->
    <path d="M330,330 L350,330 L345,260 L340,250 L343,240 L335,240 L332,260 Z" />
    <rect x="325" y="325" width="28" height="6" />
    <!-- Right Gate Pillar -->
    <path d="M370,330 L350,330 L355,260 L360,250 L357,240 L365,240 L368,260 Z" />
    <rect x="347" y="325" width="28" height="6" />
  </g>
  `
      : `
  <!-- Rolling Savanna / Undulating Alpine Ridges -->
  <path d="M-40,480 Q160,250 360,220 T760,260 L840,480 Z" fill="url(#midMountGrad)" />
  <path d="M120,480 Q320,290 560,280 T840,320 L840,480 Z" fill="${t.ridgeHighlight}" opacity="0.25" />
  `
  }

  <!-- Layer 3: Foreground Ridges & Terrain -->
  <path d="M-20,480 Q180,340 380,360 T820,380 L820,480 Z" fill="url(#closeMountGrad)" />

  <!-- Foreground Vegetation / Trees / Grass -->
  <g fill="#020805" opacity="0.9">
    <polygon points="60,480 75,410 90,480" />
    <polygon points="80,480 95,420 110,480" />
    <polygon points="120,480 132,435 145,480" />
    <polygon points="680,480 695,415 710,480" />
    <polygon points="720,480 735,425 750,480" />
  </g>

  <!-- Golden Mist Layer at Base -->
  <rect y="440" width="800" height="40" fill="url(#closeMountGrad)" opacity="0.85" />

  <!-- Modern Alpine Luxury Watermark & Identification Badge -->
  <g transform="translate(24, 24)">
    <!-- Glass Backdrop -->
    <rect x="0" y="0" width="310" height="74" rx="14" fill="url(#badgeGrad)" stroke="#10b981" stroke-width="1" stroke-opacity="0.35" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))" />
    
    <!-- Pulse Emerald Dot -->
    <circle cx="20" cy="22" r="5" fill="#10b981" />
    <circle cx="20" cy="22" r="8" fill="#34d399" opacity="0.3" />

    <!-- Island / Region Label -->
    <text x="34" y="25" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#34d399" letter-spacing="1.2">
      ${m.region.toUpperCase()}
    </text>

    <!-- Mountain Name -->
    <text x="18" y="47" font-family="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" font-weight="900" fill="#ffffff" letter-spacing="0.2">
      ${m.name}
    </text>

    <!-- Elevation Badge -->
    <rect x="18" y="54" width="76" height="15" rx="4" fill="#042f2e" stroke="#059669" stroke-width="0.8" />
    <text x="56" y="65" text-anchor="middle" font-family="'Space Grotesk', monospace" font-size="9" font-weight="800" fill="#6ee7b7">
      ${m.elevation} MDPL
    </text>

    <!-- Trail Feature Highlight -->
    <text x="100" y="65" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="9" font-weight="600" fill="#94a3b8">
      ${m.tagline.length > 30 ? m.tagline.substring(0, 30) + '...' : m.tagline}
    </text>
  </g>

  <!-- Official SIMAKSI Ready Badge (Bottom Right) -->
  <g transform="translate(640, 436)">
    <rect x="0" y="0" width="136" height="24" rx="8" fill="#02140d" fill-opacity="0.85" stroke="#10b981" stroke-width="0.8" stroke-opacity="0.4" />
    <circle cx="12" cy="12" r="3.5" fill="#34d399" />
    <text x="22" y="15.5" font-family="'Space Grotesk', monospace" font-size="9.5" font-weight="700" fill="#a7f3d0" letter-spacing="0.5">
      SIMAKSI VERIFIED
    </text>
  </g>
</svg>
`;
}

// Generate all files
let count = 0;
for (const m of ALL_MOUNTAINS) {
  const filePath = path.join(OUTPUT_DIR, `${m.id}.svg`);
  const svgContent = generateSVG(m);
  fs.writeFileSync(filePath, svgContent.trim(), 'utf8');
  count++;
}

console.log(`Successfully generated ${count} lightweight mountain SVG artworks in ${OUTPUT_DIR}`);
