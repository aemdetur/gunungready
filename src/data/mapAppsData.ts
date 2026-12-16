export interface MapAppPlatformLink {
  label: string;
  url: string;
  type: 'android' | 'ios' | 'web';
}

export interface MapAppItem {
  id: string;
  name: string;
  shortName: string;
  developer: string;
  taglineId: string;
  taglineEn: string;
  descriptionId: string;
  descriptionEn: string;
  pricingId: string;
  pricingEn: string;
  isFreeFriendly: boolean;
  supportsAndroid: boolean;
  supportsIos: boolean;
  supportsGeoPdf: boolean;
  offlineFormats: string[];
  bestForId: string;
  bestForEn: string;
  highlightsId: string[];
  highlightsEn: string[];
  accentColor: 'emerald' | 'sky' | 'amber' | 'teal' | 'orange' | 'indigo';
  badgeId: string;
  badgeEn: string;
  links: MapAppPlatformLink[];
}

export const MAP_APPS: MapAppItem[] = [
  {
    id: 'alpinequest',
    name: 'AlpineQuest Off-Road Explorer',
    shortName: 'AlpineQuest',
    developer: 'Psyberia',
    taglineId: 'Favorit pendaki & SAR untuk peta topografi offline ekstrem',
    taglineEn: 'Hiker & SAR favorite for advanced offline topo navigation',
    descriptionId:
      'Aplikasi navigasi outdoor khusus Android yang sangat ringan, stabil tanpa sinyal, dan mendukung banyak lapisan peta topografi, satelit, serta impor jalur GPX/KML/KMZ.',
    descriptionEn:
      'Lightweight, rock-solid Android offline navigation app supporting multi-layer topographic and satellite maps plus GPX/KML/KMZ track imports.',
    pricingId: 'Gratis (Lite) / Berbayar (Full)',
    pricingEn: 'Free (Lite) / Paid (Full)',
    isFreeFriendly: true,
    supportsAndroid: true,
    supportsIos: false,
    supportsGeoPdf: false,
    offlineFormats: ['GPX', 'KML', 'KMZ', 'MBTiles', 'QCT'],
    bestForId: 'Ekspedisi panjang, navigasi rimba & tim SAR',
    bestForEn: 'Long expeditions, backcountry & SAR teams',
    highlightsId: [
      'Penyimpanan peta offline hemat ruang & sangat cepat dibuka tanpa internet',
      'Kompas GPS, altimeter barometrik & perekaman jejak akurat',
      'Tersedia versi Lite gratis dan versi Full sekali beli tanpa langganan'
    ],
    highlightsEn: [
      'Fast, compact offline map caching with zero signal required',
      'GPS compass, barometric altimeter & accurate track recording',
      'Free Lite edition and one-time purchase Full version'
    ],
    accentColor: 'emerald',
    badgeId: 'Populer di ID',
    badgeEn: 'Popular in ID',
    links: [
      {
        label: 'Google Play (Full)',
        url: 'https://play.google.com/store/apps/details?id=psyberia.alpinequest.full',
        type: 'android'
      },
      {
        label: 'Google Play (Lite)',
        url: 'https://play.google.com/store/apps/details?id=psyberia.alpinequest.lite',
        type: 'android'
      },
      {
        label: 'Website Resmi',
        url: 'https://www.alpinequest.net/',
        type: 'web'
      }
    ]
  },
  {
    id: 'avenza-maps',
    name: 'Avenza Maps',
    shortName: 'Avenza Maps',
    developer: 'Avenza Systems Inc.',
    taglineId: 'Standar peta GeoPDF resmi & jalur pendakian Indonesia',
    taglineEn: 'Industry standard for official GeoPDF trail maps',
    descriptionId:
      'Aplikasi peta offline yang sangat populer untuk membuka file peta GeoPDF bergeoreferensi dari basecamp, taman nasional, maupun komunitas pendaki tanpa koneksi seluler.',
    descriptionEn:
      'Widely used offline map viewer for georeferenced GeoPDF maps from national parks, basecamps, and hiking communities without cellular service.',
    pricingId: 'Gratis (hingga 3 peta) / Pro',
    pricingEn: 'Free (up to 3 maps) / Pro',
    isFreeFriendly: true,
    supportsAndroid: true,
    supportsIos: true,
    supportsGeoPdf: true,
    offlineFormats: ['GeoPDF', 'GeoTIFF', 'JPG', 'KML', 'KMZ', 'GPX'],
    bestForId: 'Peta jalur resmi taman nasional & basecamp (GeoPDF)',
    bestForEn: 'Official national park & basecamp GeoPDF maps',
    highlightsId: [
      'Membuka peta GeoPDF resmi dengan posisi GPS real-time tepat di atas peta',
      'Menambah pin foto, catatan sumber air, dan mengukur jarak jalur',
      'Mendukung Android & iOS serta mudah berbagi data KML/GPX'
    ],
    highlightsEn: [
      'Displays real-time GPS dot directly over official GeoPDF maps',
      'Drop photo pins, water source notes, and measure trail distances',
      'Available on Android & iOS with easy KML/GPX sharing'
    ],
    accentColor: 'sky',
    badgeId: 'Standar GeoPDF',
    badgeEn: 'GeoPDF Standard',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.Avenza',
        type: 'android'
      },
      {
        label: 'App Store (iOS)',
        url: 'https://apps.apple.com/app/avenza-maps-offline-mapping/id388424049',
        type: 'ios'
      },
      {
        label: 'Website Resmi',
        url: 'https://www.avenzamaps.com/',
        type: 'web'
      }
    ]
  },
  {
    id: 'mdpl',
    name: 'MDPL - Sahabat Pendakianmu',
    shortName: 'MDPL',
    developer: 'MDPL App',
    taglineId: 'Aplikasi navigasi gunung lokal khusus Indonesia & Malaysia',
    taglineEn: 'Local hiking companion built for Indonesia & Malaysia peaks',
    descriptionId:
      'Aplikasi pendakian karya anak bangsa yang menyediakan peta offline ratusan gunung di Indonesia, info pos, shelter, area camp, peringatan keluar jalur, dan pemantauan keluarga.',
    descriptionEn:
      'Local hiking app offering offline maps for hundreds of Indonesian peaks, posts, shelters, campsites, off-track alerts, and family trip monitoring.',
    pricingId: 'Gratis / Fitur Premium',
    pricingEn: 'Free / Premium Features',
    isFreeFriendly: true,
    supportsAndroid: true,
    supportsIos: false,
    supportsGeoPdf: false,
    offlineFormats: ['Peta Offline', 'GPX', 'Topo', 'Satelit'],
    bestForId: 'Pendaki Nusantara yang ingin jalur gunung siap pakai',
    bestForEn: 'Indonesian hikers looking for ready-to-use local trails',
    highlightsId: [
      'Database ratusan jalur pendakian lengkap dengan pos, shelter & sumber air',
      'Fitur off-track warning untuk mencegah tersesat di persimpangan',
      'Fitur pemantauan keluarga otomatis saat perangkat kembali mendapat sinyal'
    ],
    highlightsEn: [
      'Hundreds of local routes with posts, shelters, and camp areas',
      'Off-track warning alerts to help prevent taking wrong turns',
      'Automatic family tracking updates whenever signal returns'
    ],
    accentColor: 'amber',
    badgeId: 'Lokal Nusantara',
    badgeEn: 'Local Favorite',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=app.mdpl',
        type: 'android'
      },
      {
        label: 'Website Resmi',
        url: 'https://mdpl.app/',
        type: 'web'
      }
    ]
  },
  {
    id: 'gaia-gps',
    name: 'Gaia GPS',
    shortName: 'Gaia GPS',
    developer: 'TrailBehind / Outside',
    taglineId: 'Perencanaan rute profesional, kontur & lapisan peta lengkap',
    taglineEn: 'Pro route planning with rich topographic map layers',
    descriptionId:
      'Platform navigasi outdoor kelas dunia yang unggul dalam perencanaan rute multi-hari, overlay kontur elevasi, profil kemiringan, dan sinkronisasi lintas perangkat web serta HP.',
    descriptionEn:
      'World-class outdoor navigation platform excelling at multi-day route planning, elevation contours, slope shading, and seamless web-to-mobile sync.',
    pricingId: 'Gratis / Langganan Premium',
    pricingEn: 'Free / Premium Subscription',
    isFreeFriendly: false,
    supportsAndroid: true,
    supportsIos: true,
    supportsGeoPdf: false,
    offlineFormats: ['GPX', 'KML', 'KMZ', 'GeoJSON'],
    bestForId: 'Perencanaan rute & navigasi lintas perangkat (Android/iOS/Web)',
    bestForEn: 'Cross-device trip planning on Android, iOS & Web',
    highlightsId: [
      'Tampilan lapisan peta topografi, satelit, dan OpenHikingMap yang tajam',
      'Sinkronisasi rute & waypoint otomatis antara browser laptop dan HP',
      'Analisis profil elevasi, jarak total, dan estimasi waktu tempuh'
    ],
    highlightsEn: [
      'Sharp topo, satellite, and OpenHikingMap overlay layers',
      'Automatic route & waypoint sync across web and mobile',
      'Elevation profile analysis, distance, and ETA tracking'
    ],
    accentColor: 'teal',
    badgeId: 'Pro Topo',
    badgeEn: 'Pro Topo',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.trailbehind.android.gaiagps.pro',
        type: 'android'
      },
      {
        label: 'App Store (iOS)',
        url: 'https://apps.apple.com/us/app/gaia-gps-hiking-offroad-maps/id1201979492',
        type: 'ios'
      },
      {
        label: 'Website Resmi',
        url: 'https://www.gaiagps.com/',
        type: 'web'
      }
    ]
  },
  {
    id: 'alltrails',
    name: 'AllTrails',
    shortName: 'AllTrails',
    developer: 'AllTrails, LLC',
    taglineId: 'Eksplorasi jalur populer lengkap dengan ulasan & foto pendaki',
    taglineEn: 'Discover popular trails with community reviews & photos',
    descriptionId:
      'Aplikasi pencarian jalur hiking dan trail running dengan komunitas global terbesar. Cocok untuk melihat kondisi jalur terkini dari ulasan pendaki lain sebelum berangkat.',
    descriptionEn:
      'Leading trail discovery app with a massive global hiking community. Great for checking recent trail conditions, photos, and hiker reviews.',
    pricingId: 'Gratis / AllTrails+',
    pricingEn: 'Free / AllTrails+',
    isFreeFriendly: true,
    supportsAndroid: true,
    supportsIos: true,
    supportsGeoPdf: false,
    offlineFormats: ['GPX', 'KML', 'Peta Offline (+)'],
    bestForId: 'Mencari referensi jalur populer, foto & ulasan terkini',
    bestForEn: 'Checking popular trail reviews, ratings & recent photos',
    highlightsId: [
      'Ulasan kondisi jalur, foto terbaru, dan tingkat kesulitan dari komunitas',
      'Perekam aktivitas hiking, trail run, dan ringkasan statistik perjalanan',
      'Mode offline & notifikasi salah jalur tersedia di AllTrails+'
    ],
    highlightsEn: [
      'Community reviews, recent trail photos, and difficulty ratings',
      'Activity recorder for hiking, trail running, and elevation stats',
      'Offline maps and wrong-turn alerts available with AllTrails+'
    ],
    accentColor: 'orange',
    badgeId: 'Komunitas Global',
    badgeEn: 'Global Community',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.alltrails.alltrails',
        type: 'android'
      },
      {
        label: 'App Store (iOS)',
        url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
        type: 'ios'
      },
      {
        label: 'Website Resmi',
        url: 'https://www.alltrails.com/',
        type: 'web'
      }
    ]
  },
  {
    id: 'fo-maps',
    name: 'FO Maps: Offline GeoPDF & GPS',
    shortName: 'FO Maps',
    developer: 'FO Maps',
    taglineId: 'Alternatif gratis tanpa batas untuk peta GeoPDF & MBTiles',
    taglineEn: 'Free unlimited GeoPDF & MBTiles offline GPS map viewer',
    descriptionId:
      'Aplikasi pemetaan offline ringan untuk Android dan iOS yang memungkinkan membuka peta GeoPDF, MBTiles, dan peta dasar topografi tanpa wajib membuat akun atau batas jumlah peta.',
    descriptionEn:
      'Lightweight offline mapping app for Android and iOS supporting unlimited GeoPDF, MBTiles, and topographic base maps with no mandatory sign-up.',
    pricingId: 'Gratis (Tanpa Batas Peta)',
    pricingEn: 'Free (Unlimited Maps)',
    isFreeFriendly: true,
    supportsAndroid: true,
    supportsIos: true,
    supportsGeoPdf: true,
    offlineFormats: ['GeoPDF', 'MBTiles', 'OSM', 'GPX', 'KML'],
    bestForId: 'Alternatif gratis Avenza untuk banyak file peta GeoPDF',
    bestForEn: 'Free Avenza alternative for multiple GeoPDF maps',
    highlightsId: [
      'Membuka banyak peta GeoPDF & MBTiles secara gratis tanpa batas slot',
      'Tidak wajib login/buat akun untuk langsung mulai bernavigasi offline',
      'Rekam jalur GPS dengan elevasi, penanda foto, dan pengukuran jarak'
    ],
    highlightsEn: [
      'Open unlimited GeoPDF & MBTiles maps completely free',
      'No account required to start offline GPS navigation right away',
      'Track recording with elevation, photo markers & distance tools'
    ],
    accentColor: 'indigo',
    badgeId: 'Gratis Unlimited',
    badgeEn: 'Free Unlimited',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.fomaps.app',
        type: 'android'
      },
      {
        label: 'App Store (iOS)',
        url: 'https://apps.apple.com/us/app/fo-maps-geopdf-gps-offline/id6479928208',
        type: 'ios'
      },
      {
        label: 'Website Resmi',
        url: 'https://fomaps.com/',
        type: 'web'
      }
    ]
  }
];
