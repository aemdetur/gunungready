export interface Waypoint {
  name: string;
  elevation: number; // in mdpl
  distanceKm: number;
  estHours: number;
  hasWater: boolean;
  waterNote?: string;
  isCampsite: boolean;
  terrain: string;
}

export interface Trail {
  id: string;
  name: string;
  basecamp: string;
  distanceKm: number;
  avgHoursAscent: number;
  difficulty: 'Pemula' | 'Menengah' | 'Mahir' | 'Ekstrem';
  waterAvailability: 'Melimpah' | 'Musiman' | 'Terbatas' | 'Tidak Ada';
  popularCamps: string[];
  waypoints: Waypoint[];
}

export interface TransportStep {
  from: string;
  to: string;
  vehicle: string;
  fare: string;
  duration: string;
  notes?: string;
}

export interface TransportOption {
  name: string;
  nearestCity: string;
  startingHub: string;
  steps: TransportStep[];
  totalEstFare: string;
  totalEstTime: string;
  carterOption?: {
    vehicle: string;
    fare: string;
    capacity: string;
    notes: string;
  };
  ojekOption?: {
    fare: string;
    notes: string;
  };
  tips: string;
}

export interface MountainTransport {
  nearestStations: string[];
  nearestTerminals: string[];
  options: TransportOption[];
}

export interface Mountain {
  id: string;
  name: string;
  elevation: number;
  location: string;
  island: 'Pulau Jawa' | 'Pulau Sumatera' | 'Pulau Bali' | 'NTB/NTT';
  difficulty: 'Pemula' | 'Menengah' | 'Mahir' | 'Ekstrem';
  recommendedDays: string;
  statusJalur: 'Buka Normal' | 'Waspada Cuaca' | 'Kuota Terbatas' | 'Tutup Musiman' | 'Ditutup';
  pvmbgLevel: 'Level I (Normal)' | 'Level II (Waspada)' | 'Level III (Siaga)' | 'Level IV (Awas)' | 'DITUTUP';
  simaksiPortal: string;
  simaksiRequirements: string[];
  image: string;
  description: string;
  bestSeason: string;
  weather: {
    tempSummitMin: number;
    tempSummitMax: number;
    windKmh: number;
    humidity: number;
    rainChancePercent: number;
    hypothermiaRisk: 'Rendah' | 'Sedang' | 'Tinggi' | 'Sangat Tinggi';
  };
  trails: Trail[];
  emergencyContact: {
    basecampName: string;
    phone: string;
    sarLocal: string;
    nearestHospital: string;
  };
  transport: MountainTransport;
}

export const MOUNTAINS: Mountain[] = [
  {
    id: 'rinjani',
    name: 'Gunung Rinjani',
    elevation: 3726,
    location: 'Kabupaten Lombok Timur & Lombok Utara, Nusa Tenggara Barat (NTB)',
    island: 'NTB/NTT',
    difficulty: 'Mahir',
    recommendedDays: '3 Hari 2 Malam / 4 Hari 3 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level II (Waspada)',
    simaksiPortal: 'e-Rinjani App (Taman Nasional Gunung Rinjani)',
    simaksiRequirements: [
      'Registrasi online via aplikasi e-Rinjani resmi',
      'Surat Keterangan Sehat dari dokter asli (maksimal H-3)',
      'Asuransi jiwa pendakian aktif',
      'Wajib menggunakan pemandu (Guide) atau Porter resmi berlisensi',
      'Pengecekan perlengkapan standar safety di pintu gerbang'
    ],
    image: '/images/mountains/rinjani.jpg',
    description: 'Gunung berapi tertinggi kedua di Indonesia dengan panorama kaldera Danau Segara Anak yang magis, jalur punggungan Letter E yang menantang, serta elevasi tajam dari sabana Sembalun.',
    bestSeason: 'April - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 2,
      tempSummitMax: 11,
      windKmh: 28,
      humidity: 82,
      rainChancePercent: 20,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Pos Resor Sembalun TNGR',
      phone: '0811-390-3456',
      sarLocal: 'Kantor SAR Mataram (0370-653111)',
      nearestHospital: 'RSUD Selong Lombok Timur'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Lombok (LOP) - Praya (Hub Utama)',
        'Pelabuhan Lembar Lombok (Kapal Ferry dari Bali)'
      ],
      nearestTerminals: [
        'Terminal Mandalika Mataram',
        'Terminal Pancor / Selong (Lombok Timur)'
      ],
      options: [
        {
          name: 'Rute Mataram / Bandara Lombok ke Basecamp Sembalun',
          nearestCity: 'Kota Mataram / Praya Lombok',
          startingHub: 'Bandara Internasional Lombok (LOP) / Terminal Mandalika',
          steps: [
            {
              from: 'Bandara Internasional Lombok (LOP)',
              to: 'Terminal Mandalika Mataram',
              vehicle: 'Bus DAMRI Bandara',
              fare: 'Rp 35.000 / orang',
              duration: '45 menit',
              notes: 'Tersedia setiap 1 jam di pintu keluar bandara'
            },
            {
              from: 'Terminal Mandalika Mataram',
              to: 'Pasar Aikmel (Lombok Timur)',
              vehicle: 'Engkel / Minibus Umum Jurusan Aikmel',
              fare: 'Rp 25.000 / orang',
              duration: '1.5 jam',
              notes: 'Beroperasi sampai pukul 15.00 WITA'
            },
            {
              from: 'Pasar Aikmel',
              to: 'Pintu Gerbang Basecamp Sembalun',
              vehicle: 'Mobil Pickup Terbuka / Carter Lokal',
              fare: 'Rp 35.000 - Rp 50.000 / orang',
              duration: '1 jam',
              notes: 'Jalan menanjak perbukitan Pusuk Sembalun'
            }
          ],
          totalEstFare: 'Rp 95.000 - Rp 110.000 / orang (sekali jalan)',
          totalEstTime: '±3 - 3.5 jam',
          carterOption: {
            vehicle: 'Mobil Avanza / Elf Carter Sharing',
            fare: 'Rp 500.000 - Rp 650.000 / mobil',
            capacity: '6 - 10 orang (sekitar Rp 65.000 - Rp 85.000 / orang)',
            notes: 'Langsung jemput di Bandara LOP atau Pelabuhan Lembar tanpa repot ganti angkutan'
          },
          ojekOption: {
            fare: 'Rp 150.000 - Rp 200.000',
            notes: 'Ojek dari Terminal Aikmel langsung ke Sembalun jika tiba sendirian'
          },
          tips: 'Sangat disarankan carter sharing bersama pendaki lain dari Bandara LOP karena angkutan umum reguler jarang beroperasi setelah pukul 14.00 WITA.'
        }
      ]
    },
    trails: [
      {
        id: 'sembalun',
        name: 'Jalur Sembalun (Populer Summit)',
        basecamp: 'Desa Sembalun Lawang (1.156 mdpl)',
        distanceKm: 14.5,
        avgHoursAscent: 10,
        difficulty: 'Mahir',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Sembalun', 'Pos 3 Sembalun', 'Plawangan Sembalun (2.639 mdpl)'],
        waypoints: [
          { name: 'Pintu Gerbang Sembalun', elevation: 1156, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Padang rumput terbuka' },
          { name: 'Pos 1 (Pemantauan)', elevation: 1300, distanceKm: 3.2, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Sabana landai' },
          { name: 'Pos 2 (Tengengean)', elevation: 1500, distanceKm: 5.6, estHours: 3.0, hasWater: true, waterNote: 'Mata air sungai jernih dekat pos', isCampsite: true, terrain: 'Sabana terbuka' },
          { name: 'Pos 3 (Padabalong)', elevation: 1800, distanceKm: 8.0, estHours: 4.5, hasWater: true, waterNote: 'Mata air pipa mengalir', isCampsite: true, terrain: 'Awal punggungan Bukit Penyesalan' },
          { name: 'Plawangan Sembalun', elevation: 2639, distanceKm: 11.8, estHours: 8.0, hasWater: true, waterNote: 'Mata air turun ke arah danau 20 menit', isCampsite: true, terrain: 'Punggungan kaldera berangin kencang' },
          { name: 'Puncak Dewi Anjani', elevation: 3726, distanceKm: 14.5, estHours: 11.5, hasWater: false, isCampsite: false, terrain: 'Pasir kerikil vulkanik gembur sudut 45°' }
        ]
      },
      {
        id: 'senaru',
        name: 'Jalur Senaru (Jalur Hutan Hujan & Danau)',
        basecamp: 'Desa Senaru (601 mdpl)',
        distanceKm: 16.2,
        avgHoursAscent: 12,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Senaru', 'Pos 3 Mondokan Lokak', 'Plawangan Senaru (2.641 mdpl)'],
        waypoints: [
          { name: 'Gerbang Jebak Gawah', elevation: 601, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang hutan tropis' },
          { name: 'Pos 1 Senaru', elevation: 915, distanceKm: 3.5, estHours: 2.0, hasWater: false, isCampsite: false, terrain: 'Hutan rimba rapat' },
          { name: 'Pos 2 Montong Satas', elevation: 1500, distanceKm: 7.2, estHours: 4.5, hasWater: true, waterNote: 'Sumber air mata air jernih', isCampsite: true, terrain: 'Kerapatan kanopi hutan' },
          { name: 'Pos 3 Mondokan Lokak', elevation: 2000, distanceKm: 10.5, estHours: 6.5, hasWater: true, waterNote: 'Mata air 100m ke bawah lembah', isCampsite: true, terrain: 'Transisi vegetasi cemara gunung' },
          { name: 'Plawangan Senaru', elevation: 2641, distanceKm: 13.8, estHours: 9.5, hasWater: false, waterNote: 'Air di danau Segara Anak', isCampsite: true, terrain: 'Puncak tebing menghadap Segara Anak' }
        ]
      }
    ]
  },
  {
    id: 'semeru',
    name: 'Gunung Semeru',
    elevation: 3676,
    location: 'Kabupaten Lumajang & Malang, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Ekstrem',
    recommendedDays: '3 Hari 2 Malam / 4 Hari 3 Malam',
    statusJalur: 'Ditutup',
    pvmbgLevel: 'Level III (Siaga)',
    simaksiPortal: 'Booking Online TNBTS (Taman Nasional Bromo Tengger Semeru) - Jalur Saat Ini DITUTUP',
    simaksiRequirements: [
      'Pemberitahuan Resmi BBTNBTS: Seluruh jalur pendakian Gunung Semeru DITUTUP TOTAL demi keselamatan',
      'Rekomendasi PVMBG: Status Level III (Siaga) - Dilarang beraktivitas dalam radius 5 km dari kawah Jonggring Saloko',
      'Waspada potensi awan panas guguran (APG), guguran lava, dan banjir lahar di sepanjang aliran Besuk Kobokan',
      'Surat Keterangan Sehat dan booking online diberlakukan hanya saat jalur resmi dibuka kembali oleh BBTNBTS'
    ],
    image: '/images/mountains/semeru.jpg',
    description: 'Atap pulau Jawa yang legendaris (3.676 mdpl). Menyimpan pesona danau Ranu Kumbolo nan syahdu, padang Oro-oro Ombo bertabur bunga Verbena, dan tantangan tanjakan pasir Jonggring Saloko. Jalur pendakian saat ini ditutup total oleh Balai Besar TNBTS karena aktivitas vulkanik Level III (Siaga) mitigasi awan panas guguran.',
    bestSeason: 'Mei - September',
    weather: {
      tempSummitMin: -2,
      tempSummitMax: 8,
      windKmh: 35,
      humidity: 88,
      rainChancePercent: 35,
      hypothermiaRisk: 'Sangat Tinggi'
    },
    emergencyContact: {
      basecampName: 'Resor Ranu Pane TNBTS',
      phone: '0341-491828',
      sarLocal: 'SAR Lumajang & SAR Bromo (0341-392115)',
      nearestHospital: 'RSUD Haryoto Lumajang'
    },
    transport: {
      nearestStations: [
        'Stasiun Malang Kotabaru (ML) - 35 km ke Pasar Tumpang (Paling Populer)',
        'Stasiun Klakah Lumajang (KK) - 48 km ke Senduro'
      ],
      nearestTerminals: [
        'Terminal Arjosari Malang',
        'Terminal Minak Koncar Lumajang'
      ],
      options: [
        {
          name: 'Rute Stasiun Malang Kotabaru -> Pasar Tumpang -> Basecamp Ranu Pane',
          nearestCity: 'Kota Malang',
          startingHub: 'Stasiun Malang Kotabaru (ML) / Terminal Arjosari',
          steps: [
            {
              from: 'Stasiun Malang Kotabaru',
              to: 'Terminal Arjosari',
              vehicle: 'Angkot Biru (ADL / AL / AMG)',
              fare: 'Rp 5.000 / orang',
              duration: '20 menit',
              notes: 'Banyak mangkal di depan pintu timur stasiun'
            },
            {
              from: 'Terminal Arjosari',
              to: 'Pasar Tumpang (Titik Kumpul Jeep)',
              vehicle: 'Angkot Putih Hijau (TA - Tumpang Arjosari)',
              fare: 'Rp 10.000 / orang',
              duration: '40 menit',
              notes: 'Turun pas di pangkalan Jeep Pasar Tumpang'
            },
            {
              from: 'Pasar Tumpang',
              to: 'Basecamp Desa Ranu Pane (TNBTS)',
              vehicle: 'Jeep 4x4 Terbuka / Truk Sayur Bersama',
              fare: 'Rp 100.000 - Rp 130.000 / orang (sharing rombongan)',
              duration: '2 - 2.5 jam',
              notes: 'Jalur menanjak ekstrem via Gubugklakah, Ngadas, dan Jemplang'
            }
          ],
          totalEstFare: 'Rp 115.000 - Rp 145.000 / orang (sekali jalan)',
          totalEstTime: '±3 - 3.5 jam',
          carterOption: {
            vehicle: 'Jeep Hardtop 4x4 TNBTS',
            fare: 'Rp 700.000 - Rp 850.000 / mobil',
            capacity: '6 - 8 orang',
            notes: 'Bisa minta supir jemput langsung di pintu Stasiun Malang tanpa perlu transit angkot'
          },
          ojekOption: {
            fare: 'Rp 120.000 - Rp 150.000 / orang',
            notes: 'Ojek motor trail dari Pasar Tumpang ke Ranu Pane jika mendaki solo'
          },
          tips: 'Kumpul di pelataran Stasiun Malang Kotabaru saat pagi hari untuk mencari teman rombongan sewa Jeep carteran agar biaya per orang lebih hemat.'
        }
      ]
    },
    trails: [
      {
        id: 'ranupane',
        name: 'Jalur Ranu Pane - Kalimati',
        basecamp: 'Desa Ranu Pane (2.100 mdpl)',
        distanceKm: 17.5,
        avgHoursAscent: 11,
        difficulty: 'Mahir',
        waterAvailability: 'Melimpah',
        popularCamps: ['Ranu Kumbolo (2.400 mdpl)', 'Kalimati (2.700 mdpl)'],
        waypoints: [
          { name: 'Basecamp Ranu Pane', elevation: 2100, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Desa tertinggi di Jawa' },
          { name: 'Pos 1 (Landep)', elevation: 2200, distanceKm: 3.5, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Jalur paving blok hutan' },
          { name: 'Pos 2 (Walang)', elevation: 2280, distanceKm: 5.5, estHours: 2.5, hasWater: false, isCampsite: false, terrain: 'Tebing sisi bukit Ayek-ayek' },
          { name: 'Pos 3 Semeru', elevation: 2350, distanceKm: 7.2, estHours: 3.5, hasWater: false, isCampsite: false, terrain: 'Punggungan berkayu' },
          { name: 'Pos 4 & Danau Ranu Kumbolo', elevation: 2400, distanceKm: 10.5, estHours: 4.5, hasWater: true, waterNote: 'Air danau jernih (wajib ambil dari bibir danau, dilarang mencuci di air)', isCampsite: true, terrain: 'Lembah danau megah' },
          { name: 'Kalimati', elevation: 2700, distanceKm: 14.8, estHours: 7.5, hasWater: true, waterNote: 'Sumber air Sumber Mani (1 km ke barat)', isCampsite: true, terrain: 'Sabana dasar vegetasi pinus' },
          { name: 'Puncak Mahameru', elevation: 3676, distanceKm: 17.5, estHours: 12.0, hasWater: false, isCampsite: false, terrain: 'Pasir gembur sudut 45 derajat, bebatuan lepas' }
        ]
      }
    ]
  },
  {
    id: 'prau',
    name: 'Gunung Prau',
    elevation: 2590,
    location: 'Dataran Tinggi Dieng (Wonosobo, Batang & Kendal), Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '2 Hari 1 Malam / Tek-Tok (1 Hari)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Registrasi Onsite / Online Patakbanteng',
    simaksiRequirements: [
      'KTP atau kartu identitas resmi asli',
      'Surat keterangan sehat bagi pendaki luar kota',
      'Pemeriksaan sampah plastik wajib (deposit kantong sampah)',
      'Tenda berkapasitas sesuai rombongan dan sleeping bag individual'
    ],
    image: '/images/mountains/prau.jpg',
    description: 'Pilihan favorit pendaki pemula maupun fotografer alam untuk menyaksikan panorama Golden Sunrise terbaik di Asia Tenggara dengan siluet kembar Sindoro-Sumbing.',
    bestSeason: 'Juni - September',
    weather: {
      tempSummitMin: 4,
      tempSummitMax: 16,
      windKmh: 18,
      humidity: 75,
      rainChancePercent: 15,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Prau Patakbanteng',
      phone: '0852-2868-8889',
      sarLocal: 'SAR Wonosobo (0286-321113)',
      nearestHospital: 'RSUD KRT Setjonegoro Wonosobo'
    },
    transport: {
      nearestStations: [
        'Stasiun Purwokerto (PWT) - 95 km (Paling Populer Kereta Api)',
        'Stasiun Kutoarjo (KTA) - 78 km',
        'Stasiun Semarang Poncol / Tawang - 110 km'
      ],
      nearestTerminals: [
        'Terminal Mendolo Wonosobo (Hub Utama Bus AKAP)',
        'Terminal Dieng (Kejajar)'
      ],
      options: [
        {
          name: 'Rute Stasiun Purwokerto -> Terminal Mendolo -> Basecamp Patakbanteng',
          nearestCity: 'Kota Wonosobo & Purwokerto',
          startingHub: 'Stasiun Purwokerto (PWT) / Terminal Mendolo Wonosobo',
          steps: [
            {
              from: 'Stasiun Purwokerto',
              to: 'Terminal Mendolo Wonosobo',
              vehicle: 'Bus 3/4 Mikrobus Jurusan Purwokerto - Wonosobo',
              fare: 'Rp 35.000 - Rp 45.000 / orang',
              duration: '2.5 jam',
              notes: 'Naik dari seberang pintu keluar stasiun atau Terminal Bulupitu'
            },
            {
              from: 'Terminal Mendolo Wonosobo',
              to: 'Basecamp Patakbanteng (Dieng)',
              vehicle: 'Mikrobus Kuning / Minibus Jurusan Wonosobo - Dieng',
              fare: 'Rp 25.000 - Rp 30.000 / orang',
              duration: '1 jam',
              notes: 'Turun tepat di depan gapura Basecamp Patakbanteng / Kalilembu'
            }
          ],
          totalEstFare: 'Rp 60.000 - Rp 75.000 / orang (sekali jalan)',
          totalEstTime: '±3.5 jam',
          carterOption: {
            vehicle: 'Elf Carter Wonosobo / Dieng',
            fare: 'Rp 350.000 - Rp 450.000 / elf',
            capacity: '12 - 15 orang (sekitar Rp 30.000 / orang)',
            notes: 'Sangat cocok untuk rombongan yang tiba di Wonosobo pada malam hari'
          },
          ojekOption: {
            fare: 'Rp 60.000 - Rp 80.000 / orang',
            notes: 'Ojek dari Terminal Mendolo ke Dieng jika tiba larut malam di atas jam 18.00 WIB'
          },
          tips: 'Mikrobus kuning Dieng dari Terminal Mendolo beroperasi jam 05.00 - 17.30 WIB. Katakan pada kondektur: "Turun di Basecamp Patakbanteng".'
        }
      ]
    },
    trails: [
      {
        id: 'patakbanteng',
        name: 'Jalur Patakbanteng (Jalur Tercepat & Populer)',
        basecamp: 'Desa Patakbanteng, Dieng (2.050 mdpl)',
        distanceKm: 4.2,
        avgHoursAscent: 3.5,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Sunrise Camp Puncak Prau (2.565 mdpl)'],
        waypoints: [
          { name: 'Basecamp Patakbanteng', elevation: 2050, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman & tangga desa' },
          { name: 'Pos 1 Srayu', elevation: 2180, distanceKm: 1.1, estHours: 0.8, hasWater: true, waterNote: 'Warung warga di musim ramai', isCampsite: false, terrain: 'Perkebunan kentang warga' },
          { name: 'Pos 2 Semangkok', elevation: 2310, distanceKm: 2.2, estHours: 1.8, hasWater: false, isCampsite: false, terrain: 'Tangga tanah berakar' },
          { name: 'Pos 3 Cacingan', elevation: 2450, distanceKm: 3.1, estHours: 2.5, hasWater: false, isCampsite: false, terrain: 'Bebatuan terjal bertali pengaman' },
          { name: 'Plawangan Prau', elevation: 2550, distanceKm: 3.8, estHours: 3.0, hasWater: false, isCampsite: false, terrain: 'Awal padang bukit teletubbies' },
          { name: 'Sunrise Camp & Puncak Prau', elevation: 2590, distanceKm: 4.2, estHours: 3.5, hasWater: false, waterNote: 'Tidak ada mata air alami di puncak, bawa minimal 3L dari bawah', isCampsite: true, terrain: 'Bukit rumput savana terbuka luas' }
        ]
      },
      {
        id: 'diengkulon',
        name: 'Jalur Dieng Wetan / Kalilembu (Jalur Landai)',
        basecamp: 'Desa Kalilembu (2.020 mdpl)',
        distanceKm: 5.5,
        avgHoursAscent: 4,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Sunrise Camp Puncak Prau'],
        waypoints: [
          { name: 'Basecamp Kalilembu', elevation: 2020, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Kebun sayur terasering' },
          { name: 'Pos 1 Kalilembu', elevation: 2150, distanceKm: 1.5, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Hutan pinus teduh' },
          { name: 'Pos 2 Kalilembu', elevation: 2320, distanceKm: 3.2, estHours: 2.2, hasWater: false, isCampsite: false, terrain: 'Jalur tanah landai berundak' },
          { name: 'Bukit Teletubbies Prau', elevation: 2550, distanceKm: 5.0, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Hamparan rumput hijau bunga daisy' },
          { name: 'Puncak 2590 mdpl', elevation: 2590, distanceKm: 5.5, estHours: 4.0, hasWater: false, isCampsite: true, terrain: 'Punggungan bukit' }
        ]
      }
    ]
  },
  {
    id: 'merbabu',
    name: 'Gunung Merbabu',
    elevation: 3145,
    location: 'Kabupaten Boyolali, Magelang & Semarang, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Booking Online Taman Nasional Gunung Merbabu (tngunungmerbabu.org)',
    simaksiRequirements: [
      'Wajib booking tiket dan simaksi online via portal BTNGMb',
      'Wajib membawa gelang RFID registrasi di basecamp',
      'Surat sehat dokter dari klinik/puskesmas',
      'Pengecekan perlengkapan pribadi & tim di gerbang pendakian'
    ],
    image: '/images/mountains/merbabu.jpg',
    description: 'Dikenal dengan sabana rumput hijau bertingkat yang menakjubkan, padang bunga edelweiss abadi, dan jalur punggungan megah dengan pemandangan Gunung Merapi dari dekat.',
    bestSeason: 'Mei - Oktober',
    weather: {
      tempSummitMin: 3,
      tempSummitMax: 14,
      windKmh: 24,
      humidity: 80,
      rainChancePercent: 20,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Basecamp Merbabu Selo Boyolali',
      phone: '0812-2595-8833',
      sarLocal: 'SAR Boyolali (0276-321113)',
      nearestHospital: 'RSUD Pandan Arang Boyolali'
    },
    transport: {
      nearestStations: [
        'Stasiun Solo Balapan (SLO) - 48 km ke Selo',
        'Stasiun Lempuyangan Yogyakarta (LPN) - 58 km',
        'Stasiun Klaten (KT) - 42 km'
      ],
      nearestTerminals: [
        'Terminal Penggung / Boyolali Kota',
        'Terminal Tirtonadi Solo',
        'Terminal Tidar Magelang (untuk jalur Suwanting/Wekas)'
      ],
      options: [
        {
          name: 'Rute Stasiun Solo Balapan -> Terminal Boyolali -> Basecamp Selo (Tarubatang)',
          nearestCity: 'Kabupaten Boyolali / Kota Solo',
          startingHub: 'Stasiun Solo Balapan (SLO) / Terminal Tirtonadi',
          steps: [
            {
              from: 'Stasiun Solo Balapan / Terminal Tirtonadi',
              to: 'Terminal Boyolali / Pasar Sunggingan',
              vehicle: 'Bus AKAP Jurusan Solo - Semarang (turun di Boyolali)',
              fare: 'Rp 15.000 / orang',
              duration: '45 menit',
              notes: 'Bus banyak tersedia 24 jam'
            },
            {
              from: 'Pasar Sunggingan / Terminal Boyolali',
              to: 'Pasar Selo Boyolali',
              vehicle: 'Minibus / Isuzu Angkutan Pedesaan Jurusan Selo',
              fare: 'Rp 20.000 - Rp 25.000 / orang',
              duration: '50 menit',
              notes: 'Beroperasi mulai jam 06.00 hingga 15.30 WIB'
            },
            {
              from: 'Pasar Selo',
              to: 'Basecamp Merbabu Selo (Dusun Genting/Tarubatang)',
              vehicle: 'Ojek Pangkalan Lokal Selo',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '10 menit',
              notes: 'Jalanan aspal menanjak ke arah kaki Merbabu'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 60.000 / orang (sekali jalan)',
          totalEstTime: '±2 jam',
          carterOption: {
            vehicle: 'Mobil Pickup Terbuka / Minibus Carter Boyolali',
            fare: 'Rp 250.000 - Rp 350.000 / mobil',
            capacity: '8 - 10 orang (sekitar Rp 30.000 / orang)',
            notes: 'Bisa langsung antar rombongan sampai depan pintu registrasi Basecamp Selo'
          },
          ojekOption: {
            fare: 'Rp 20.000 / orang',
            notes: 'Ojek dari Pasar Selo ke Basecamp Genting'
          },
          tips: 'Angkutan pedesaan Boyolali-Selo mulai sepi setelah jam 15.00 WIB. Jika tiba sore/malam, pilih carter pickup bersama tim dari Terminal Boyolali.'
        }
      ]
    },
    trails: [
      {
        id: 'selo',
        name: 'Jalur Selo (Jalur Savana Populer)',
        basecamp: 'Dusun Genting, Desa Tarubatang, Selo (1.564 mdpl)',
        distanceKm: 6.8,
        avgHoursAscent: 6.5,
        difficulty: 'Menengah',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Pos 3 Batu Tulis (2.593 mdpl)', 'Sabana 1 (2.770 mdpl)', 'Sabana 2 (2.856 mdpl)'],
        waypoints: [
          { name: 'Pintu Masuk Selo', elevation: 1564, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang taman nasional' },
          { name: 'Pos 1 Dok-dok-an', elevation: 1810, distanceKm: 1.8, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Hutan pinus dan semak' },
          { name: 'Pos 2 Pandean', elevation: 2197, distanceKm: 3.2, estHours: 2.5, hasWater: false, isCampsite: false, terrain: 'Tanjakan tanah berbatu' },
          { name: 'Pos 3 Batu Tulis', elevation: 2593, distanceKm: 4.7, estHours: 4.0, hasWater: false, isCampsite: true, terrain: 'Area datar perbatasan hutan dan sabana' },
          { name: 'Sabana 1 Merbabu', elevation: 2770, distanceKm: 5.4, estHours: 4.8, hasWater: false, isCampsite: true, terrain: 'Lembah savana rumput spektakuler' },
          { name: 'Sabana 2 Merbabu', elevation: 2856, distanceKm: 6.0, estHours: 5.5, hasWater: false, isCampsite: true, terrain: 'Area camp terbaik sebelum summit' },
          { name: 'Puncak Kenteng Songo & Triangulasi', elevation: 3145, distanceKm: 6.8, estHours: 6.5, hasWater: false, isCampsite: false, terrain: 'Puncak bebatuan lapang berangin kencang' }
        ]
      }
    ]
  },
  {
    id: 'kerinci',
    name: 'Gunung Kerinci',
    elevation: 3805,
    location: 'Kabupaten Kerinci (Jambi) & Solok Selatan (Sumatera Barat)',
    island: 'Pulau Sumatera',
    difficulty: 'Ekstrem',
    recommendedDays: '3 Hari 2 Malam',
    statusJalur: 'Kuota Terbatas',
    pvmbgLevel: 'Level II (Waspada)',
    simaksiPortal: 'Balai Besar TNKS (Taman Nasional Kerinci Seblat)',
    simaksiRequirements: [
      'Surat Keterangan Bebas Narkoba / Surat Sehat resmi',
      'Fotokopi KTP/Paspor 2 rangkap',
      'Surat izin orang tua/wali untuk usia <18 tahun',
      'Wajib didampingi guide lokal resmi Kersik Tuo',
      'Pengecekan perlengkapan standar ekspedisi hujan tropis'
    ],
    image: '/images/mountains/kerinci.jpg',
    description: 'Gunung berapi tertinggi di Indonesia dan puncak tertinggi di pulau Sumatera, membelah hutan hujan tropis Kerinci Seblat yang lebat dengan satwa liar endemik dan jalur akar tebing.',
    bestSeason: 'Juni - September',
    weather: {
      tempSummitMin: 1,
      tempSummitMax: 10,
      windKmh: 32,
      humidity: 90,
      rainChancePercent: 30,
      hypothermiaRisk: 'Sangat Tinggi'
    },
    emergencyContact: {
      basecampName: 'Pos R10 Kersik Tuo Kayu Aro',
      phone: '0852-6688-9900',
      sarLocal: 'Pos SAR Kerinci (0748-21444)',
      nearestHospital: 'RSUD Mayjen H.A Thalib Sungai Penuh'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Minangkabau (BIM) Padang (Hub Utama Kereta Bandara & Travel)',
        'Stasiun Simpang Haru Padang'
      ],
      nearestTerminals: [
        'Terminal Bareh Solok',
        'Terminal Sungai Penuh (Jambi)'
      ],
      options: [
        {
          name: 'Rute Bandara Padang (BIM) -> Kersik Tuo Kayu Aro (Rute Populer)',
          nearestCity: 'Kota Padang & Sungai Penuh',
          startingHub: 'Bandara Internasional Minangkabau (BIM) / Kota Padang',
          steps: [
            {
              from: 'Bandara BIM Padang',
              to: 'Pool Travel Padang (Amanah / Kerinci Wisata / Safir)',
              vehicle: 'Kereta Bandara Minangkabau Ekspres / Taksi Online',
              fare: 'Rp 10.000 - Rp 25.000 / orang',
              duration: '35 menit',
              notes: 'Pemberangkatan travel banyak di pusat Kota Padang'
            },
            {
              from: 'Pool Travel Padang',
              to: 'Basecamp R10 Kersik Tuo (Kayu Aro)',
              vehicle: 'Travel Eksekutif Avanza/Innova Jurusan Padang - Sungai Penuh',
              fare: 'Rp 130.000 - Rp 160.000 / orang',
              duration: '6 - 8 jam',
              notes: 'Melewati panorama Danau Diatas & Danau Dibawah di Alahan Panjang'
            },
            {
              from: 'Basecamp R10 Kersik Tuo',
              to: 'Pintu Rimba Gunung Kerinci',
              vehicle: 'Ojek Pangkalan Kebun Teh Kayu Aro',
              fare: 'Rp 30.000 - Rp 40.000 / orang',
              duration: '20 menit',
              notes: 'Membelah kebun teh tertua Indonesia sejauh 4 km'
            }
          ],
          totalEstFare: 'Rp 170.000 - Rp 225.000 / orang (sekali jalan)',
          totalEstTime: '±7 - 8.5 jam',
          carterOption: {
            vehicle: 'Mobil Avanza / Innova Carter 1 Unit',
            fare: 'Rp 850.000 - Rp 1.100.000 / mobil',
            capacity: '5 - 7 orang',
            notes: 'Langsung jemput rombongan di terminal kedatangan Bandara BIM Padang ke homestay Kersik Tuo'
          },
          ojekOption: {
            fare: 'Rp 35.000 / orang',
            notes: 'Ojek dari R10 ke Pintu Rimba sangat dianjurkan untuk menghemat tenaga sebelum tanjakan'
          },
          tips: 'Pesan tiket travel Padang - Sungai Penuh minimal H-1 sebelum tiba di Bandara Padang. Minta sopir menurunkan Anda tepat di Simpang Macan Kersik Tuo.'
        }
      ]
    },
    trails: [
      {
        id: 'kersiktuo',
        name: 'Jalur Kersik Tuo (Kayu Aro)',
        basecamp: 'Kersik Tuo, Kayu Aro (1.400 mdpl)',
        distanceKm: 12.0,
        avgHoursAscent: 10,
        difficulty: 'Ekstrem',
        waterAvailability: 'Melimpah',
        popularCamps: ['Shelter 2 (3.056 mdpl)', 'Shelter 3 (3.300 mdpl)'],
        waypoints: [
          { name: 'Pos R10 Kersik Tuo', elevation: 1400, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Perkebunan teh tertua dunia' },
          { name: 'Pintu Rimba', elevation: 1800, distanceKm: 2.5, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Gerbang hutan primer kanopi lebat' },
          { name: 'Pos 1 (Bangku Panjang)', elevation: 1890, distanceKm: 3.5, estHours: 1.8, hasWater: false, isCampsite: false, terrain: 'Tanah basah bertangga akar' },
          { name: 'Pos 2 (Batu Lumut)', elevation: 2010, distanceKm: 5.0, estHours: 2.8, hasWater: true, waterNote: 'Mata air sungai kecil 50m ke bawah', isCampsite: false, terrain: 'Hutan lumut lembap' },
          { name: 'Pos 3 (Pondok Panorama)', elevation: 2225, distanceKm: 6.8, estHours: 4.0, hasWater: false, isCampsite: false, terrain: 'Jalur lorong tanah licin' },
          { name: 'Shelter 1', elevation: 2505, distanceKm: 8.2, estHours: 5.5, hasWater: false, isCampsite: true, terrain: 'Area datar sempit di tengah hutan' },
          { name: 'Shelter 2', elevation: 3056, distanceKm: 10.0, estHours: 7.5, hasWater: true, waterNote: 'Mata air pipa alami jernih', isCampsite: true, terrain: 'Lembah terlindung angin' },
          { name: 'Shelter 3', elevation: 3300, distanceKm: 10.9, estHours: 8.5, hasWater: true, waterNote: 'Mata air rembesan batu belerang', isCampsite: true, terrain: 'Batas vegetasi cantigi terakhir' },
          { name: 'Puncak Indrapura', elevation: 3805, distanceKm: 12.0, estHours: 10.5, hasWater: false, isCampsite: false, terrain: 'Batu cadas vulkanik bertebing jurang kawah aktif' }
        ]
      }
    ]
  },
  {
    id: 'gede',
    name: 'Gunung Gede - Pangrango',
    elevation: 2958,
    location: 'Kabupaten Cianjur, Sukabumi & Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Sistem Informasi Pendakian Online TNGGP (gedepangrango.org)',
    simaksiRequirements: [
      'Booking resmi website TNGGP (maksimal H-30 s/d H-3)',
      'Wajib membawa print e-Simaksi berbarcode resmi',
      'Surat keterangan sehat dokter wajib asli',
      'Pemeriksaan tas ketat untuk pencegahan sampah dan perburuan liar'
    ],
    image: '/images/mountains/gede.jpg',
    description: 'Taman nasional tertua di Jawa Barat dengan kawah Ratu yang berasap megah, air terjun Cibeureum, sumber air panas alami pancegahan, dan padang edelweiss Surya Kencana seluas 50 hektar.',
    bestSeason: 'Mei - Oktober',
    weather: {
      tempSummitMin: 5,
      tempSummitMax: 17,
      windKmh: 16,
      humidity: 85,
      rainChancePercent: 25,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Balai TNGGP Cibodas',
      phone: '0263-512776',
      sarLocal: 'SAR Cianjur / PMI Cianjur (0263-261444)',
      nearestHospital: 'RSUD Cimacan Cianjur'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line Jabodetabek (Paling Populer)',
        'Stasiun Cianjur (CJ) - Kereta Api Siliwangi'
      ],
      nearestTerminals: [
        'Terminal Baranangsiang Bogor',
        'Terminal Pasir Hayam Cianjur'
      ],
      options: [
        {
          name: 'Rute Stasiun KRL Bogor -> Ciawi -> Pertigaan Cibodas',
          nearestCity: 'Kota Bogor & Cianjur',
          startingHub: 'Stasiun Bogor (BOG) / Terminal Baranangsiang',
          steps: [
            {
              from: 'Stasiun KRL Bogor',
              to: 'Sukasari / Simpang Ciawi',
              vehicle: 'Angkot Biru No. 02 / 03 Bogor',
              fare: 'Rp 5.000 - Rp 7.000 / orang',
              duration: '25 menit',
              notes: 'Bisa juga pesan ojek online langsung ke Ciawi'
            },
            {
              from: 'Simpang Ciawi',
              to: 'Pertigaan Cibodas (Pasar Cipanas)',
              vehicle: 'Elf L300 / Kol Jurusan Bogor - Cianjur',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '1.5 jam',
              notes: 'Tersedia 24 jam melintasi Puncak Pas'
            },
            {
              from: 'Pertigaan Cibodas',
              to: 'Pintu Gerbang Balai TNGGP Cibodas',
              vehicle: 'Angkot Kuning Cibodas',
              fare: 'Rp 7.000 - Rp 10.000 / orang',
              duration: '15 menit',
              notes: 'Turun di pertigaan dekat warung basecamp Cibodas'
            }
          ],
          totalEstFare: 'Rp 37.000 - Rp 52.000 / orang (sekali jalan)',
          totalEstTime: '±2 - 2.5 jam',
          carterOption: {
            vehicle: 'Angkot Carter Stasiun Bogor ke Basecamp',
            fare: 'Rp 350.000 - Rp 450.000 / angkot',
            capacity: '10 - 12 orang (sekitar Rp 35.000 - Rp 45.000 / orang)',
            notes: 'Bisa langsung nego carter di seberang Stasiun Bogor tanpa transit, drop langsung ke Basecamp Cibodas atau Gunung Putri'
          },
          ojekOption: {
            fare: 'Rp 20.000 - Rp 30.000',
            notes: 'Dari Pasar Cipanas ke Basecamp Gunung Putri jika memilih naik via jalur Putri'
          },
          tips: 'Jika mendaki lewat jalur Gunung Putri, minta turun di Pasar Cipanas lalu naik ojek atau angkot carter ke Desa Gunung Putri (Rp 15.000 - Rp 25.000).'
        }
      ]
    },
    trails: [
      {
        id: 'cibodas',
        name: 'Jalur Cibodas (Jalur Wisata Berbatu)',
        basecamp: 'Pintu Masuk Cibodas (1.275 mdpl)',
        distanceKm: 9.7,
        avgHoursAscent: 6.5,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Kandang Badak (2.400 mdpl)'],
        waypoints: [
          { name: 'Pintu Gerbang Cibodas', elevation: 1275, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Jalur batu tertata rapi' },
          { name: 'Telaga Biru', elevation: 1575, distanceKm: 1.5, estHours: 0.8, hasWater: true, isCampsite: false, terrain: 'Danau alami kebiruan' },
          { name: 'Rawa Gayonggong', elevation: 1620, distanceKm: 2.2, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Jembatan kayu di atas rawa' },
          { name: 'Pos Air Panas (Hot Springs)', elevation: 2150, distanceKm: 5.3, estHours: 3.2, hasWater: true, waterNote: 'Aliran air panas belerang alami melewati tebing', isCampsite: false, terrain: 'Tebing batu basah bertali sling kawat' },
          { name: 'Kandang Batu', elevation: 2220, distanceKm: 6.1, estHours: 3.8, hasWater: true, isCampsite: true, terrain: 'Bebatuan besar di sela kanopi' },
          { name: 'Kandang Badak', elevation: 2400, distanceKm: 7.8, estHours: 4.8, hasWater: true, waterNote: 'Mata air pipa dan sungai kecil bersih', isCampsite: true, terrain: 'Pertigaan puncak Gede dan Pangrango' },
          { name: 'Puncak Gunung Gede', elevation: 2958, distanceKm: 9.7, estHours: 6.5, hasWater: false, isCampsite: false, terrain: 'Punggung bibir kawah terbuka dan bebatuan' }
        ]
      },
      {
        id: 'gunungputri',
        name: 'Jalur Gunung Putri (Jalur Tercepat ke Surya Kencana)',
        basecamp: 'Desa Gunung Putri, Pacet (1.450 mdpl)',
        distanceKm: 7.5,
        avgHoursAscent: 5.5,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Alun-Alun Surya Kencana (2.750 mdpl)'],
        waypoints: [
          { name: 'Basecamp Putri', elevation: 1450, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman dan kebun sayur' },
          { name: 'Pos 1 (Tanah Merah)', elevation: 1800, distanceKm: 1.8, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Tanjakan tanah merah terjal' },
          { name: 'Pos 2 (Hutan Lindung)', elevation: 2100, distanceKm: 3.2, estHours: 2.2, hasWater: false, isCampsite: false, terrain: 'Akar pohon lebat' },
          { name: 'Pos 3 (Simpang Maleber)', elevation: 2350, distanceKm: 4.5, estHours: 3.2, hasWater: false, isCampsite: false, terrain: 'Lereng curam tanah' },
          { name: 'Alun-Alun Surya Kencana Barat', elevation: 2750, distanceKm: 6.2, estHours: 4.5, hasWater: true, waterNote: 'Aliran sungai jernih di tengah sabana edelweiss', isCampsite: true, terrain: 'Padang savana edelweiss raksasa' },
          { name: 'Puncak Gede', elevation: 2958, distanceKm: 7.5, estHours: 5.5, hasWater: false, isCampsite: false, terrain: 'Puncak bibir kawah' }
        ]
      }
    ]
  },
  {
    id: 'lawu',
    name: 'Gunung Lawu',
    elevation: 3265,
    location: 'Perbatasan Karanganyar (Jawa Tengah) & Magetan (Jawa Timur)',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Cemoro Sewu / Candi Cetho Onsite & Online',
    simaksiRequirements: [
      'Identitas resmi KTP/SIM/Paspor',
      'Surat pernyataan mentaati kearifan lokal & larangan gunung',
      'Perlengkapan tahan dingin (sleeping bag, matras, jaket windproof)',
      'Manajemen sampah mandiri zero trash'
    ],
    image: '/images/mountains/lawu.jpg',
    description: 'Gunung sarat mistis dan sejarah kerajaan Majapahit, memiliki warung legendaris tertinggi di Indonesia (Warung Mbok Yem di Hargo Dumilah 3.150 mdpl), serta sabana Bulak Peperangan yang elok.',
    bestSeason: 'Juni - Oktober',
    weather: {
      tempSummitMin: 2,
      tempSummitMax: 15,
      windKmh: 20,
      humidity: 78,
      rainChancePercent: 18,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Posko Jalur Cemoro Sewu',
      phone: '0813-9300-3265',
      sarLocal: 'SAR Karanganyar & AGL (Anak Gunung Lawu) (0271-495115)',
      nearestHospital: 'RSUD Karanganyar'
    },
    transport: {
      nearestStations: [
        'Stasiun Solo Balapan (SLO) - 52 km (Pusat Kereta Eksekutif & Ekonomi)',
        'Stasiun Solo Jebres (SK) - 49 km',
        'Stasiun Madiun (MN) - 55 km (untuk akses via Magetan)'
      ],
      nearestTerminals: [
        'Terminal Tirtonadi Solo (Hub Bus Utama)',
        'Terminal Tawangmangu',
        'Terminal Magetan'
      ],
      options: [
        {
          name: 'Rute Stasiun Solo Balapan -> Terminal Tawangmangu -> Cemoro Sewu / Kandang',
          nearestCity: 'Kota Solo (Surakarta) & Karanganyar',
          startingHub: 'Stasiun Solo Balapan (SLO) / Terminal Tirtonadi',
          steps: [
            {
              from: 'Stasiun Solo Balapan',
              to: 'Terminal Tirtonadi Solo',
              vehicle: 'Bus Batik Solo Trans (BST) Koridor 2 / Ojek',
              fare: 'Rp 4.000 - Rp 10.000 / orang',
              duration: '10 menit',
              notes: 'Jarak hanya 2 km dari stasiun ke terminal bus'
            },
            {
              from: 'Terminal Tirtonadi Solo',
              to: 'Terminal Tawangmangu',
              vehicle: 'Bus Reguler Jurusan Solo - Tawangmangu (Rela / Langsung Jaya)',
              fare: 'Rp 20.000 - Rp 25.000 / orang',
              duration: '1.5 jam',
              notes: 'Bus berangkat setiap 15-30 menit'
            },
            {
              from: 'Terminal Tawangmangu',
              to: 'Basecamp Cemoro Sewu / Cemoro Kandang',
              vehicle: 'Minibus Elf Gunung / Angkutan Sarangan atau Ojek',
              fare: 'Rp 20.000 - Rp 30.000 / orang',
              duration: '30 menit',
              notes: 'Mendaki tanjakan bukit jalan tembus Karanganyar - Magetan'
            }
          ],
          totalEstFare: 'Rp 44.000 - Rp 65.000 / orang (sekali jalan)',
          totalEstTime: '±2.5 jam',
          carterOption: {
            vehicle: 'Elf Carter Solo ke Lawu',
            fare: 'Rp 400.000 - Rp 550.000 / mobil',
            capacity: '12 - 15 orang (sekitar Rp 35.000 - Rp 45.000 / orang)',
            notes: 'Jemput langsung di Stasiun Solo Balapan dan diantar hingga depan gerbang Cemoro Sewu atau Candi Cetho'
          },
          ojekOption: {
            fare: 'Rp 35.000 - Rp 50.000',
            notes: 'Ojek dari Terminal Tawangmangu ke Cemoro Sewu jika elf sudah tidak jalan di sore hari'
          },
          tips: 'Bus Solo-Tawangmangu beroperasi sampai pukul 17.00 WIB. Gerbang Cemoro Sewu (Jatim) dan Cemoro Kandang (Jateng) hanya berjarak 200 meter di perbatasan provinsi.'
        }
      ]
    },
    trails: [
      {
        id: 'cemorosewu',
        name: 'Jalur Cemoro Sewu (Jalur Berbatu Tertata)',
        basecamp: 'Cemoro Sewu, Magetan (1.820 mdpl)',
        distanceKm: 7.0,
        avgHoursAscent: 6,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 4 Lawu', 'Hargo Dalem / Warung Mbok Yem (3.150 mdpl)'],
        waypoints: [
          { name: 'Basecamp Cemoro Sewu', elevation: 1820, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang beraspal dingin' },
          { name: 'Pos 1 (Wes-wesan)', elevation: 2200, distanceKm: 1.8, estHours: 1.2, hasWater: true, isCampsite: false, terrain: 'Jalan setapak batu tertata rapi' },
          { name: 'Pos 2 (Watu Gedeg)', elevation: 2500, distanceKm: 3.2, estHours: 2.3, hasWater: false, isCampsite: false, terrain: 'Tanjakan batu lereng bukit' },
          { name: 'Pos 3 (Watu Gede)', elevation: 2780, distanceKm: 4.5, estHours: 3.5, hasWater: false, isCampsite: false, terrain: 'Bebatuan besar terjal' },
          { name: 'Pos 4 (Watu Kapur)', elevation: 3025, distanceKm: 5.7, estHours: 4.5, hasWater: false, isCampsite: true, terrain: 'Area lapang berangin' },
          { name: 'Pos 5 & Hargo Dalem (Mbok Yem)', elevation: 3150, distanceKm: 6.5, estHours: 5.3, hasWater: true, waterNote: 'Sendang Drajat mata air sakral jernih', isCampsite: true, terrain: 'Lembah perlindungan dengan pondok warung' },
          { name: 'Puncak Hargo Dumilah', elevation: 3265, distanceKm: 7.0, estHours: 6.0, hasWater: false, isCampsite: false, terrain: 'Puncak tertinggi berpagar monumen tugu' }
        ]
      }
    ]
  },
  {
    id: 'bromo',
    name: 'Gunung Bromo',
    elevation: 2329,
    location: 'Kawasan TNBTS (Probolinggo, Pasuruan, Malang & Lumajang), Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok) / 2 Hari 1 Malam',
    statusJalur: 'Kuota Terbatas',
    pvmbgLevel: 'Level II (Waspada)',
    simaksiPortal: 'Booking Online TNBTS Resmi (bookingbromo.bromotenggersemeru.org)',
    simaksiRequirements: [
      'Booking resmi kuota harian tiket portal TNBTS online (bookingbromo.bromotenggersemeru.org)',
      'Identitas resmi KTP/Paspor yang sesuai data booking',
      'Masker debu vulkanik/respirator & kacamata pelindung debu pasir',
      'Patuhi Rekomendasi Resmi PVMBG: Status Level II (Waspada) - Radius aman 1 km dari bibir kawah aktif',
      'Dilarang menuruni dinding kaldera kawah aktif atau mendekati kawah saat peningkatan hembusan abu'
    ],
    image: '/images/mountains/bromo.jpg',
    description: 'Ikon geowisata kaldera vulkanik purba dunia dengan hamparan lautan pasir hitam berbisik seluas 10 km², kawah aktif bergemuruh megah, Pura Luhur Poten suku Tengger, dan Golden Sunrise Penanjakan berlatar siluet Batok dan Semeru.',
    bestSeason: 'Mei - Oktober (Musim Kemarau & Milky Way)',
    weather: {
      tempSummitMin: 3,
      tempSummitMax: 16,
      windKmh: 24,
      humidity: 75,
      rainChancePercent: 15,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Resor Bromo Cemorolawang TNBTS',
      phone: '0335-581026',
      sarLocal: 'Pos SAR Bromo & Pos TNBTS (0341-491828)',
      nearestHospital: 'RSUD dr. Mohammad Saleh Probolinggo'
    },
    transport: {
      nearestStations: [
        'Stasiun Probolinggo (PB) - 45 km (Jalur Utama Paling Populer & Hemat)',
        'Stasiun Malang Kotabaru (ML) - 53 km (Jalur Jeep via Tumpang)',
        'Stasiun Pasuruan (PS) - 58 km (Jalur Tosari)'
      ],
      nearestTerminals: [
        'Terminal Bayuangga Probolinggo (Hub Bison Bromo)',
        'Terminal Arjosari Malang'
      ],
      options: [
        {
          name: 'Rute Stasiun Probolinggo -> Terminal Bayuangga -> Cemorolawang (Klasik & Hemat)',
          nearestCity: 'Kota Probolinggo',
          startingHub: 'Stasiun Probolinggo (PB) / Terminal Bayuangga',
          steps: [
            {
              from: 'Stasiun Probolinggo (PB)',
              to: 'Terminal Bayuangga Probolinggo',
              vehicle: 'Angkot Kuning (Lin B / D) Kota Probolinggo',
              fare: 'Rp 5.000 - Rp 7.000 / orang',
              duration: '15 - 20 menit',
              notes: 'Tersedia di pintu keluar stasiun kereta'
            },
            {
              from: 'Terminal Bayuangga',
              to: 'Desa Cemorolawang (Ngadisari / TNBTS)',
              vehicle: 'Bison / Minibus Elf Jurusan Sukapura - Cemorolawang',
              fare: 'Rp 35.000 - Rp 50.000 / orang',
              duration: '1.5 jam',
              notes: 'Armada Bison hijau/putih mangkal di dalam terminal'
            }
          ],
          totalEstFare: 'Rp 40.000 - Rp 57.000 / orang (sekali jalan)',
          totalEstTime: '±2 jam',
          carterOption: {
            vehicle: 'Bison / Elf Carter Rombongan',
            fare: 'Rp 350.000 - Rp 450.000 / mobil',
            capacity: '10 - 14 orang (sekitar Rp 35.000 / orang)',
            notes: 'Bisa langsung carter di pelataran parkir Stasiun Probolinggo tanpa perlu pindah ke Terminal Bayuangga'
          },
          ojekOption: {
            fare: 'Rp 70.000 - Rp 100.000 / orang',
            notes: 'Ojek pangkalan dari Sukapura ke Cemorolawang jika tiba malam hari'
          },
          tips: 'Bison umum di Terminal Bayuangga biasanya menunggu kuota penuh (12-14 penumpang). Jika Anda datang rombongan 5 orang lebih, langsung tawar carter 1 mobil dari Stasiun Probolinggo agar bisa langsung berangkat.'
        },
        {
          name: 'Rute Stasiun Malang Kotabaru -> Tumpang -> Lautan Pasir Bromo (Jalur Jeep 4x4)',
          nearestCity: 'Kota Malang',
          startingHub: 'Stasiun Malang Kotabaru (ML)',
          steps: [
            {
              from: 'Stasiun Malang Kotabaru',
              to: 'Pasar Tumpang',
              vehicle: 'Angkot AL/ADL ke Arjosari + Angkot TA ke Tumpang',
              fare: 'Rp 15.000 / orang (total)',
              duration: '1 jam',
              notes: 'Pangkalan Jeep Bromo berjejer di Pasar Tumpang'
            },
            {
              from: 'Pasar Tumpang',
              to: 'Lautan Pasir Bromo / Cemorolawang',
              vehicle: 'Jeep 4x4 TNBTS (Hardtop Terbuka)',
              fare: 'Rp 150.000 - Rp 200.000 / orang (sharing rombongan)',
              duration: '2 jam',
              notes: 'Rute spektakuler melintasi Jemplang dan Bukit Teletubbies'
            }
          ],
          totalEstFare: 'Rp 165.000 - Rp 215.000 / orang (sekali jalan)',
          totalEstTime: '±3 jam',
          carterOption: {
            vehicle: 'Jeep 4x4 Hardtop Paket Bromo',
            fare: 'Rp 900.000 - Rp 1.250.000 / jeep',
            capacity: '6 orang (sekitar Rp 150.000 - Rp 200.000 / orang)',
            notes: 'Sudah mencakup rute Sunrise Penanjakan + Kawah Bromo + Pasir Berbisik + Bukit Teletubbies'
          },
          tips: 'Jalur Malang sangat disukai karena armada Jeep langsung membawa Anda ke spot Sunrise Penanjakan dan kaldera pasir tanpa perlu sewa jeep tambahan lagi.'
        }
      ]
    },
    trails: [
      {
        id: 'cemorolawang',
        name: 'Jalur Cemorolawang - Lautan Pasir (Jalur Klasik)',
        basecamp: 'Desa Cemorolawang, Ngadisari (2.200 mdpl)',
        distanceKm: 4.5,
        avgHoursAscent: 2.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Area Camping Cemorolawang', 'Mentigen Viewpoint'],
        waypoints: [
          { name: 'Pintu Masuk Cemorolawang', elevation: 2200, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang desa & tebing kaldera' },
          { name: 'Turunan Kaldera Cemoro Lawang', elevation: 2050, distanceKm: 1.0, estHours: 0.5, hasWater: false, isCampsite: false, terrain: 'Jalur paving menurun ke kaldera' },
          { name: 'Hamparan Lautan Pasir Berbisik', elevation: 2000, distanceKm: 2.2, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Pasir vulkanik halus berangin kencang' },
          { name: 'Pura Luhur Poten', elevation: 2050, distanceKm: 3.5, estHours: 1.8, hasWater: true, waterNote: 'Warung warga dan toilet sekitar pura', isCampsite: false, terrain: 'Area datar kaki kawah Bromo' },
          { name: 'Tangga Kawah Bromo (250 Anak Tangga)', elevation: 2150, distanceKm: 4.0, estHours: 2.2, hasWater: false, isCampsite: false, terrain: 'Tangga beton bertali besi' },
          { name: 'Bibir Kawah Aktif Bromo', elevation: 2329, distanceKm: 4.5, estHours: 2.5, hasWater: false, isCampsite: false, terrain: 'Pematang bibir kawah kawah berasap belerang' }
        ]
      }
    ]
  },
  {
    id: 'batur',
    name: 'Gunung Batur',
    elevation: 1717,
    location: 'Kecamatan Kintamani, Kabupaten Bangli, Bali',
    island: 'Pulau Bali',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Sunrise Hike / Tektok)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Retribusi Kintamani & Asosiasi Pemandu PPGB',
    simaksiRequirements: [
      'Tiket retribusi resmi kawasan Geopark Kintamani (BKSDA Bali & Pemkab Bangli)',
      'Wajib menggunakan Pemandu Lokal Resmi PPGB (Persatuan Pemandu Gunung Batur)',
      'Registrasi di Pos Toya Bungkah / Pasar Agung sebelum mulai mendaki',
      'Peralatan wajib: Headlamp / senter terang (start sunrise jam 03.30 WITA)',
      'Jaket windbreaker / penahan angin (suhu pagi mencapai 14°C - 16°C)'
    ],
    image: '/images/mountains/batur.jpg',
    description: 'Gunung berapi aktif ikonik di dalam kaldera purba Kintamani (UNESCO Global Geopark). Destinasi pendakian sunrise terpopuler di Pulau Bali dengan panorama magis Danau Batur, hamparan batuan lava hitam (black lava), dan siluet Gunung Abang serta Gunung Rinjani di ufuk timur.',
    bestSeason: 'April - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 24,
      windKmh: 18,
      humidity: 75,
      rainChancePercent: 15,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Asosiasi Pemandu Toya Bungkah (PPGB)',
      phone: '0812-3855-4422',
      sarLocal: 'Pos SAR Denpasar / SAR Bali (0361-705530)',
      nearestHospital: 'RSUD Bangli & Puskesmas Kintamani 1'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional I Gusti Ngurah Rai (DPS) - 78 km ke Kintamani',
        'Pelabuhan Padangbai Karangasem (Ferry Lombok) - 58 km'
      ],
      nearestTerminals: [
        'Terminal Mengwi Badung (Denpasar) - 62 km',
        'Terminal Batubulan Gianyar - 54 km'
      ],
      options: [
        {
          name: 'Rute Bandara Ngurah Rai / Denpasar -> Ubud -> Kintamani (Toya Bungkah)',
          nearestCity: 'Kota Bangli & Ubud',
          startingHub: 'Bandara Internasional Ngurah Rai (DPS) / Ubud',
          steps: [
            {
              from: 'Bandara Ngurah Rai (DPS)',
              to: 'Ubud / Denpasar',
              vehicle: 'Taksi Bandara / Shuttle Bus Kura-Kura / Minibus',
              fare: 'Rp 40.000 - Rp 100.000 / orang',
              duration: '1.5 jam',
              notes: 'Banyak pendaki memilih menginap di Ubud sebelum mendaki dini hari'
            },
            {
              from: 'Ubud (Pusat Kota)',
              to: 'Desa Toya Bungkah / Kintamani',
              vehicle: 'Shuttle Trekking Batur / Mobil Carter Wisata',
              fare: 'Rp 80.000 - Rp 120.000 / orang (sharing)',
              duration: '1 jam 15 menit',
              notes: 'Jalanan aspal mulus melintasi Penelokan dengan panorama kaldera'
            }
          ],
          totalEstFare: 'Rp 120.000 - Rp 220.000 / orang (sekali jalan)',
          totalEstTime: '±2.5 jam',
          carterOption: {
            vehicle: 'Mobil Avanza / Innova Carter 1 Hari',
            fare: 'Rp 500.000 - Rp 650.000 / mobil (PP)',
            capacity: '5 - 6 orang',
            notes: 'Pilihan paling praktis untuk rombongan yang start jam 01.30 WITA dari Kuta/Sanur/Ubud'
          },
          ojekOption: {
            fare: 'Rp 80.000 - Rp 100.000 / orang',
            notes: 'Ojek lokal dari Penelokan ke Toya Bungkah tepi Danau Batur'
          },
          tips: 'Sebagian besar pendaki memulai perjalanan dari Toya Bungkah pukul 03.30 WITA agar tiba di puncak tepat pukul 05.45 WITA sebelum matahari terbit.'
        }
      ]
    },
    trails: [
      {
        id: 'toya-bungkah',
        name: 'Jalur Toya Bungkah (Jalur Sunrise Utama & Populer)',
        basecamp: 'Desa Toya Bungkah, Kintamani (1.050 mdpl)',
        distanceKm: 3.8,
        avgHoursAscent: 2.2,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Bibir Kawah Utama Batur (1.717 mdpl)', 'Warung Sunrise Puncak'],
        waypoints: [
          { name: 'Pintu Masuk Toya Bungkah', elevation: 1050, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang registrasi & kebun sayur warga' },
          { name: 'Pos 1 Hutan Pinus', elevation: 1220, distanceKm: 1.2, estHours: 0.6, hasWater: true, waterNote: 'Warung kopi & teh warga', isCampsite: false, terrain: 'Jalur tanah berpasir landai' },
          { name: 'Pos 2 Batuan Lava Hitam', elevation: 1450, distanceKm: 2.4, estHours: 1.3, hasWater: false, isCampsite: false, terrain: 'Bebatuan vulkanik lepas dan pasir hitam' },
          { name: 'Bibir Kawah Kaldera Batur', elevation: 1680, distanceKm: 3.4, estHours: 1.9, hasWater: true, waterNote: 'Warung teh jahe & telur rebus uap belerang', isCampsite: true, terrain: 'Pematang pasir kawah aktif' },
          { name: 'Puncak Tertinggi Batur (Sunrise Point)', elevation: 1717, distanceKm: 3.8, estHours: 2.2, hasWater: true, waterNote: 'Warung tradisional puncak', isCampsite: false, terrain: 'Puncak batuan vulkanik berangin sejuk' }
        ]
      },
      {
        id: 'pasar-agung-batur',
        name: 'Jalur Pura Pasar Agung Batur (Jalur Cepat)',
        basecamp: 'Pelataran Pura Pasar Agung Batur (1.200 mdpl)',
        distanceKm: 3.2,
        avgHoursAscent: 1.8,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Sunrise Shelter Puncak'],
        waypoints: [
          { name: 'Pelataran Pura Pasar Agung Batur', elevation: 1200, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Tangga dan jalan setapak pura' },
          { name: 'Batas Kawasan Hutan Cemara', elevation: 1400, distanceKm: 1.3, estHours: 0.7, hasWater: false, isCampsite: false, terrain: 'Jalur tanah menanjak di bawah pohon cemara' },
          { name: 'Punggung Batuan Vulkanik', elevation: 1620, distanceKm: 2.5, estHours: 1.4, hasWater: false, isCampsite: false, terrain: 'Bebatuan cadas bertali pengaman' },
          { name: 'Puncak Kawah Batur', elevation: 1717, distanceKm: 3.2, estHours: 1.8, hasWater: true, isCampsite: false, terrain: 'Puncak terbuka pandangan 360 derajat' }
        ]
      }
    ]
  },
  {
    id: 'agung',
    name: 'Gunung Agung',
    elevation: 3142,
    location: 'Kecamatan Rendang, Bebandem & Selat, Kabupaten Karangasem, Bali',
    island: 'Pulau Bali',
    difficulty: 'Mahir',
    recommendedDays: '1 Hari (Tektok Dini Hari) / 2 Hari 1 Malam',
    statusJalur: 'Kuota Terbatas',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Asosiasi Pemandu Pura Pasar Agung & Pura Besakih',
    simaksiRequirements: [
      'Wajib didampingi Pemandu Lokal Resmi (Asosiasi Guide Gunung Agung Karangasem)',
      'Surat Keterangan Sehat dari fasilitas kesehatan / dokter asli',
      'Mengenakan kain selendang adat / kamen saat melintasi area perbatasan pura suci',
      'Dilarang keras mendaki saat berlangsung upacara adat besar (Piodalan / Karya Ida Bhatara Turun Kabeh)',
      'Mematuhi pantangan adat Bali: dilarang membawa daging sapi, tidak berkata kotor/kasar, dan larangan bagi yang cuntaka/berduka',
      'Pengecekan perlengkapan standar gunung tinggi (jaket tebal, jas hujan, headlamp cadangan, P3K)'
    ],
    image: '/images/mountains/agung.jpg',
    description: 'Puncak tertinggi dan gunung paling disucikan di seluruh Pulau Bali. Menghadirkan pendakian spiritual dengan elevasi menantang menembus hutan pinus menuju bentang cadas vulkanik raksasa. Dari bibir kawah dan puncaknya terhampar pemandangan magis seluruh penjuru Pulau Dewata hingga Selat Lombok.',
    bestSeason: 'Juli - Oktober',
    weather: {
      tempSummitMin: 4,
      tempSummitMax: 14,
      windKmh: 28,
      humidity: 82,
      rainChancePercent: 20,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Posko Pemandu Jalur Pura Pasar Agung Sebudi',
      phone: '0813-3899-7711',
      sarLocal: 'Pos SAR Karangasem & Kantor SAR Denpasar (0361-705530)',
      nearestHospital: 'RSUD Karangasem & RSU Balimed Karangasem'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional I Gusti Ngurah Rai (DPS) - 85 km ke Pasar Agung',
        'Pelabuhan Padangbai Karangasem - 38 km'
      ],
      nearestTerminals: [
        'Terminal Karangsokong Amlapura (Karangasem) - 30 km',
        'Terminal Batubulan Gianyar - 56 km'
      ],
      options: [
        {
          name: 'Rute Denpasar / Sanur -> Klungkung -> Sebudi (Basecamp Pasar Agung)',
          nearestCity: 'Kota Amlapura & Klungkung',
          startingHub: 'Kota Denpasar / Sanur / Bandara DPS',
          steps: [
            {
              from: 'Denpasar / Sanur',
              to: 'Kota Semarapura (Klungkung)',
              vehicle: 'Bus Trans Sarbagita / Minibus AKDP Jurusan Denpasar - Karangasem',
              fare: 'Rp 20.000 - Rp 30.000 / orang',
              duration: '1 jam',
              notes: 'Turun di simpang Bypass Klungkung atau Pasar Klungkung'
            },
            {
              from: 'Kota Klungkung',
              to: 'Desa Sebudi, Selat (Kaki Pasar Agung)',
              vehicle: 'Angkutan Desa Minibus Jurusan Selat / Duda',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '50 menit',
              notes: 'Beroperasi sampai pukul 16.00 WITA'
            },
            {
              from: 'Desa Sebudi',
              to: 'Pelataran Pura Pasar Agung (Start Pendakian)',
              vehicle: 'Ojek Pangkalan Lokal Sebudi',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '15 menit',
              notes: 'Jalan menanjak aspal mulus menuju pelataran parkir Pura Pasar Agung'
            }
          ],
          totalEstFare: 'Rp 70.000 - Rp 100.000 / orang (sekali jalan)',
          totalEstTime: '±2.5 jam',
          carterOption: {
            vehicle: 'Mobil Carter Avanza / APV dari Denpasar/Kuta PP',
            fare: 'Rp 650.000 - Rp 800.000 / mobil',
            capacity: '5 - 6 orang',
            notes: 'Sangat disarankan karena pendakian Pasar Agung biasanya start pukul 01.30 dini hari'
          },
          tips: 'Jika mendaki via Pasar Agung, rute berakhir di bibir kawah selatan (puncak Pasar Agung 2.850 - 3.031 mdpl). Jika ingin ke puncak tertinggi sejati 3.142 mdpl, gunakan jalur resmi Pura Besakih dengan durasi tempuh 6-8 jam naik.'
        }
      ]
    },
    trails: [
      {
        id: 'pasar-agung-sebudi',
        name: 'Jalur Pura Pasar Agung (Rute Populer ke Bibir Kawah)',
        basecamp: 'Pelataran Pura Pasar Agung Sebudi, Selat (1.500 mdpl)',
        distanceKm: 4.8,
        avgHoursAscent: 4.5,
        difficulty: 'Menengah',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Batas Hutan Pinus', 'Bibir Kawah Puncak Pasar Agung'],
        waypoints: [
          { name: 'Pelataran Pura Pasar Agung', elevation: 1500, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Tangga pura & gapura candi bentar' },
          { name: 'Batas Hutan Pinus & Cemara', elevation: 1850, distanceKm: 1.4, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Tanah berakar lembap dan bebatuan' },
          { name: 'Pos Batuan Cadas', elevation: 2200, distanceKm: 2.6, estHours: 2.3, hasWater: false, isCampsite: false, terrain: 'Tanjakan batuan keras miring 45 derajat' },
          { name: 'Zona Aliran Lahar Beku', elevation: 2600, distanceKm: 3.7, estHours: 3.4, hasWater: false, isCampsite: false, terrain: 'Medan cadas terbuka tanpa vegetasi' },
          { name: 'Bibir Kawah Selatan Agung', elevation: 2850, distanceKm: 4.4, estHours: 4.1, hasWater: false, isCampsite: false, terrain: 'Pematang tebing kawah raksasa berpasap' },
          { name: 'Puncak Kawah Pasar Agung', elevation: 3031, distanceKm: 4.8, estHours: 4.5, hasWater: false, isCampsite: false, terrain: 'Puncak batu cadas berangin kencang' }
        ]
      },
      {
        id: 'besakih',
        name: 'Jalur Pura Besakih (Rute Puncak Tertinggi Sejati 3.142 mdpl)',
        basecamp: 'Desa Besakih, Rendang (1.100 mdpl)',
        distanceKm: 7.5,
        avgHoursAscent: 7.0,
        difficulty: 'Mahir',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 2 Cemara Kembar', 'Pos 3 Pondok Tirta'],
        waypoints: [
          { name: 'Kompleks Pura Besakih', elevation: 1100, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Kompleks pura agung & tangga batu' },
          { name: 'Pintu Rimba Besakih', elevation: 1350, distanceKm: 1.5, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Perkebunan salak & hutan bambu' },
          { name: 'Pos 1 Hutan Lindung', elevation: 1750, distanceKm: 2.8, estHours: 2.2, hasWater: false, isCampsite: false, terrain: 'Hutan tropis lebat rimbun' },
          { name: 'Pos 2 Pondok Tirta', elevation: 2150, distanceKm: 4.2, estHours: 3.6, hasWater: true, waterNote: 'Mata air musiman tetesan tebing', isCampsite: true, terrain: 'Area datar perkemahan di antara pohon cemara' },
          { name: 'Pos 3 Batas Vegetasi', elevation: 2600, distanceKm: 5.6, estHours: 5.0, hasWater: false, isCampsite: false, terrain: 'Punggung cadas sempit berlereng curam' },
          { name: 'Puncak Sejati Gunung Agung', elevation: 3142, distanceKm: 7.5, estHours: 7.0, hasWater: false, isCampsite: false, terrain: 'Titik tertinggi Pulau Bali dengan panorama samudra' }
        ]
      }
    ]
  },
  {
    id: 'abang',
    name: 'Gunung Abang',
    elevation: 2151,
    location: 'Desa Abang Batudinding & Suter, Kintamani, Kabupaten Bangli, Bali',
    island: 'Pulau Bali',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari (Tektok 5 - 6 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Pendakian Desa Suter / Pokdarwis Gunung Abang',
    simaksiRequirements: [
      'Registrasi tiket simaksi resmi di Pos Pendakian Desa Suter',
      'Wajib menjaga etika dan sopan santun di Pura Penyawangan dan Pura Puncak Tuluk Biyu',
      'Dilarang membawa daging sapi ke area pura suci',
      'Membawa selendang kuning khas Bali jika berencana bersembahyang di puncak',
      'Bawa perbekalan air minum minimal 2.5 liter per orang (tidak ada sumber air di jalur pendakian)'
    ],
    image: '/images/mountains/abang.jpg',
    description: 'Puncak tertinggi ketiga di Bali yang menjulang di bibir timur kaldera Danau Batur. Jalur mendaki menembus hutan lumut purba yang magis, melintasi peninggalan pura kuno, dan menyajikan panorama kaldera Batur berair hijau toska tepat di bawah kaki gunung.',
    bestSeason: 'April - November',
    weather: {
      tempSummitMin: 11,
      tempSummitMax: 20,
      windKmh: 20,
      humidity: 85,
      rainChancePercent: 20,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Pos Pendakian Jalur Desa Suter Kintamani',
      phone: '0819-9944-3321',
      sarLocal: 'Pos SAR Denpasar / Kintamani (0361-705530)',
      nearestHospital: 'RSUD Bangli & Puskesmas Kintamani 1'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 75 km ke Desa Suter'
      ],
      nearestTerminals: [
        'Terminal Batubulan Gianyar - 50 km',
        'Terminal Mengwi Badung - 58 km'
      ],
      options: [
        {
          name: 'Rute Denpasar -> Gianyar -> Kintamani -> Desa Suter',
          nearestCity: 'Kota Bangli & Gianyar',
          startingHub: 'Denpasar / Ubud',
          steps: [
            {
              from: 'Denpasar / Ubud',
              to: 'Kota Bangli / Penelokan Kintamani',
              vehicle: 'Minibus AKDP / Carter',
              fare: 'Rp 40.000 - Rp 60.000 / orang',
              duration: '1.5 jam',
              notes: 'Jalanan menanjak sejuk melewati perkebunan kopi dan jeruk'
            },
            {
              from: 'Penelokan Kintamani',
              to: 'Pos Pendakian Desa Suter',
              vehicle: 'Ojek / Mobil Carter Lokal',
              fare: 'Rp 30.000 - Rp 45.000 / orang',
              duration: '20 menit',
              notes: 'Akses aspal mulus di sebelah timur bibir kaldera'
            }
          ],
          totalEstFare: 'Rp 70.000 - Rp 105.000 / orang (sekali jalan)',
          totalEstTime: '±2 jam',
          tips: 'Paling ideal mulai mendaki pukul 03.00 WITA untuk mengejar golden sunrise di puncak menghadap Gunung Batur.'
        }
      ]
    },
    trails: [
      {
        id: 'suter',
        name: 'Jalur Desa Suter (Jalur Resmi Utama)',
        basecamp: 'Desa Suter, Kintamani (1.300 mdpl)',
        distanceKm: 4.5,
        avgHoursAscent: 3.2,
        difficulty: 'Menengah',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Pura Penyawangan Abang', 'Puncak Tuluk Biyu'],
        waypoints: [
          { name: 'Pos Registrasi Desa Suter', elevation: 1300, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang desa & kebun kopi warga' },
          { name: 'Pintu Hutan Pinus', elevation: 1450, distanceKm: 1.0, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalur tanah padat di bawah tegakan pinus' },
          { name: 'Pura Penyawangan Abang', elevation: 1720, distanceKm: 2.3, estHours: 1.5, hasWater: false, isCampsite: true, terrain: 'Area pura teduh di kelilingi pohon besar' },
          { name: 'Tanjakan Akar Lumut', elevation: 1950, distanceKm: 3.5, estHours: 2.4, hasWater: false, isCampsite: false, terrain: 'Tanjakan tanah berakar dan lumut basah' },
          { name: 'Pura Puncak Tuluk Biyu (Puncak Abang)', elevation: 2151, distanceKm: 4.5, estHours: 3.2, hasWater: false, isCampsite: true, terrain: 'Puncak berkanopi rindang dengan panorama Danau Batur' }
        ]
      }
    ]
  },
  {
    id: 'catur',
    name: 'Gunung Catur (Pucak Mangu)',
    elevation: 2096,
    location: 'Desa Pelaga, Petang (Badung) & Baturiti (Tabanan), Bali',
    island: 'Pulau Bali',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari (Tektok 5 - 6 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Tiket Candikuning / Pengelola Danau Beratan',
    simaksiRequirements: [
      'Registrasi tiket konservasi di Pos Candikuning / Pura Beratan',
      'Menjaga kesucian situs cagar budaya Pura Pucak Mangu di puncak',
      'Bawa cadangan air minum minimal 2.5 liter per orang',
      'Gunakan sepatu trekking anti-selip (jalur hutan lumut lembap)'
    ],
    image: '/images/mountains/catur.jpg',
    description: 'Puncak keempat tertinggi di Bali yang menjulang megah di tepi timur Danau Beratan Bedugul. Jalurnya membelah hutan hujan tropis lebat dengan situs bersejarah peninggalan Gua Jepang PD II dan Pura Pucak Mangu peninggalan abad pertengahan di puncaknya.',
    bestSeason: 'Sepanjang Tahun (Kecuali Hujan Badai)',
    weather: {
      tempSummitMin: 12,
      tempSummitMax: 21,
      windKmh: 16,
      humidity: 88,
      rainChancePercent: 25,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Pos Kawasan Wisata Danau Beratan Bedugul',
      phone: '0813-3766-5544',
      sarLocal: 'Kantor SAR Denpasar (0361-705530)',
      nearestHospital: 'RSUD Tabanan & Puskesmas Baturiti 1'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 68 km ke Bedugul'
      ],
      nearestTerminals: [
        'Terminal Mengwi Badung - 45 km',
        'Terminal Sukasada Singaraja - 26 km'
      ],
      options: [
        {
          name: 'Rute Denpasar -> Terminal Mengwi -> Bedugul (Danau Beratan)',
          nearestCity: 'Kota Tabanan & Singaraja',
          startingHub: 'Terminal Mengwi Denpasar',
          steps: [
            {
              from: 'Terminal Mengwi Denpasar',
              to: 'Pasar Candikuning Bedugul',
              vehicle: 'Bus AKDP Jurusan Denpasar - Singaraja',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '1 jam 15 menit',
              notes: 'Bus banyak tersedia dari pagi hingga sore hari'
            },
            {
              from: 'Pasar Candikuning',
              to: 'Pintu Awal Jalur Gua Jepang',
              vehicle: 'Jalan kaki / Ojek lokal',
              fare: 'Rp 15.000 / orang',
              duration: '10 menit',
              notes: 'Berjarak 1.2 km dari tepi danau Beratan'
            }
          ],
          totalEstFare: 'Rp 40.000 - Rp 50.000 / orang (sekali jalan)',
          totalEstTime: '±1.5 jam',
          tips: 'Pilihan tektok yang sangat praktis dan murah meriah dengan akses angkutan umum langsung dari Terminal Mengwi.'
        }
      ]
    },
    trails: [
      {
        id: 'candikuning-gua-jepang',
        name: 'Jalur Gua Jepang Candikuning (Danau Beratan)',
        basecamp: 'Desa Candikuning, Bedugul (1.240 mdpl)',
        distanceKm: 4.8,
        avgHoursAscent: 3.2,
        difficulty: 'Menengah',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Pelataran Luar Pura Pucak Mangu'],
        waypoints: [
          { name: 'Pintu Masuk Candikuning', elevation: 1240, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Jalan aspal pedesaan dan kebun sayur' },
          { name: 'Peninggalan Gua Jepang PD II', elevation: 1450, distanceKm: 1.3, estHours: 0.8, hasWater: false, isCampsite: false, terrain: 'Bungker batu peninggalan perang' },
          { name: 'Hutan Tropis Cemara Basah', elevation: 1720, distanceKm: 2.7, estHours: 1.8, hasWater: false, isCampsite: false, terrain: 'Jalur tanah berundak dan akar pohon rimbun' },
          { name: 'Punggungan Puncak Mangu', elevation: 1980, distanceKm: 4.1, estHours: 2.7, hasWater: false, isCampsite: false, terrain: 'Pematang punggungan dengan view Danau Beratan' },
          { name: 'Pura Pucak Mangu (Puncak Gunung Catur)', elevation: 2096, distanceKm: 4.8, estHours: 3.2, hasWater: false, isCampsite: true, terrain: 'Pelataran pura kuno di kelilingi pohon cemara' }
        ]
      }
    ]
  },
  {
    id: 'batukaru',
    name: 'Gunung Batukaru',
    elevation: 2276,
    location: 'Desa Wongaya Gede, Penebel, Kabupaten Tabanan, Bali',
    island: 'Pulau Bali',
    difficulty: 'Mahir',
    recommendedDays: '1 Hari (Tektok Panjang 8-10 Jam) / 2 Hari 1 Malam',
    statusJalur: 'Kuota Terbatas',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Jaga Pura Luhur Batukaru / Desa Adat Wongaya Gede',
    simaksiRequirements: [
      'Izin dan registrasi resmi di Pos Pura Luhur Batukaru / Kantor Desa Wongaya Gede',
      'Wajib didampingi Pemandu Lokal Adat Wongaya Gede untuk navigasi hutan primer',
      'Mematuhi pantangan adat: larangan bagi yang cuntaka/berduka, wajib berbahasa sopan',
      'Mengenakan kain kamen dan selendang saat melintasi area batas pura',
      'Dilarang mendaki saat Upacara Pujawali Agung Pura Luhur Batukaru'
    ],
    image: '/images/mountains/batukaru.jpg',
    description: 'Puncak kedua tertinggi di Bali dan gunung api purba yang diselimuti Cagar Alam Batukau. Hutan hujan basah perawan yang sangat lebat dengan kanopi lumut purba, satwa langka kijang, dan kawah mati berketinggian 2.276 mdpl yang sangat disakralkan umat Hindu Bali.',
    bestSeason: 'Mei - September',
    weather: {
      tempSummitMin: 10,
      tempSummitMax: 19,
      windKmh: 22,
      humidity: 92,
      rainChancePercent: 30,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Pos Registrasi Adat Pura Luhur Batukaru',
      phone: '0852-3788-9911',
      sarLocal: 'SAR Tabanan & Kantor SAR Denpasar (0361-705530)',
      nearestHospital: 'RSUD Tabanan & RSU Kasih Ibu Tabanan'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 62 km ke Penebel'
      ],
      nearestTerminals: [
        'Terminal Pesiapan Tabanan - 26 km',
        'Terminal Mengwi Badung - 38 km'
      ],
      options: [
        {
          name: 'Rute Denpasar -> Kota Tabanan -> Penebel -> Pura Batukaru',
          nearestCity: 'Kota Tabanan',
          startingHub: 'Terminal Mengwi Denpasar / Terminal Pesiapan',
          steps: [
            {
              from: 'Denpasar / Mengwi',
              to: 'Terminal Pesiapan Tabanan',
              vehicle: 'Angkutan AKDP / Trans Tabanan',
              fare: 'Rp 15.000 / orang',
              duration: '40 menit',
              notes: 'Pusat transit angkutan kabupaten Tabanan'
            },
            {
              from: 'Terminal Pesiapan',
              to: 'Pasar Penebel',
              vehicle: 'Angkutan Pedesaan Isuzu Elf',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '35 menit',
              notes: 'Melewati panorama sawah terasering Jatiluwih'
            },
            {
              from: 'Pasar Penebel',
              to: 'Pura Luhur Batukaru (Start Jalur)',
              vehicle: 'Ojek Lokal Penebel',
              fare: 'Rp 25.000 / orang',
              duration: '20 menit',
              notes: 'Jalanan aspal menanjak di kaki cagar alam'
            }
          ],
          totalEstFare: 'Rp 55.000 - Rp 75.000 / orang (sekali jalan)',
          totalEstTime: '±1.8 jam',
          tips: 'Jalur Batukaru sangat rimbun dan lebat. Mulailah sebelum pukul 06.00 WITA dan selalu bawa jas hujan karena hutan Batukau sering berkabut dan berhawa dingin.'
        }
      ]
    },
    trails: [
      {
        id: 'wongaya-gede',
        name: 'Jalur Pura Luhur Batukaru (Jalur Utama Wongaya Gede)',
        basecamp: 'Desa Wongaya Gede, Penebel (850 mdpl)',
        distanceKm: 6.2,
        avgHoursAscent: 5.5,
        difficulty: 'Mahir',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 2 Pondok Damar', 'Pos 3 Punggungan Lumut'],
        waypoints: [
          { name: 'Pintu Masuk Pura Luhur Batukaru', elevation: 850, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang pelataran pura suci' },
          { name: 'Batas Rimba Cagar Alam', elevation: 1100, distanceKm: 1.2, estHours: 0.8, hasWater: false, isCampsite: false, terrain: 'Hutan hujan tropis basah primer' },
          { name: 'Pos 1 Kayu Manis', elevation: 1450, distanceKm: 2.8, estHours: 2.1, hasWater: false, isCampsite: false, terrain: 'Jalur akar pohon raksasa licin' },
          { name: 'Pos 2 Pondok Damar', elevation: 1800, distanceKm: 4.2, estHours: 3.5, hasWater: true, waterNote: 'Mata air alami kecil di celah batu', isCampsite: true, terrain: 'Area datar perkemahan di bawah kanopi lumut' },
          { name: 'Pos 3 Punggungan Lumut Tebal', elevation: 2100, distanceKm: 5.4, estHours: 4.6, hasWater: false, isCampsite: false, terrain: 'Punggungan sempit berselimut lumut tebal' },
          { name: 'Pura Pucak Batukaru (Kawah Mati)', elevation: 2276, distanceKm: 6.2, estHours: 5.5, hasWater: false, isCampsite: true, terrain: 'Pelataran pura puncak dalam kawah mati' }
        ]
      }
    ]
  },
  {
    id: 'lesung',
    name: 'Gunung Lesung',
    elevation: 1865,
    location: 'Desa Munduk & Danau Tamblingan, Sukasada, Buleleng, Bali',
    island: 'Pulau Bali',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok 4 - 5 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos BKSDA Bali TWA Danau Buyan-Tamblingan / Desa Munduk',
    simaksiRequirements: [
      'Tiket masuk kawasan Taman Wisata Alam Danau Buyan & Tamblingan',
      'Registrasi di pos pemandu kano tradisional Danau Tamblingan',
      'Dilarang membuang sampah di kawasan danau sakral dan hutan adat'
    ],
    image: '/images/mountains/lesung.jpg',
    description: 'Gunung berhutan asri di selatan Danau Tamblingan dengan kawah mati menyerupai lesung penumbuk padi raksasa dan lubang gua vertikal misterius Naga Loka. Pendakian diawali dengan menyeberangi danau menggunakan kano kayu tradisional.',
    bestSeason: 'Sepanjang Tahun',
    weather: {
      tempSummitMin: 13,
      tempSummitMax: 22,
      windKmh: 14,
      humidity: 85,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Ekowisata Danau Tamblingan Munduk',
      phone: '0812-3644-8899',
      sarLocal: 'Pos SAR Buleleng (Singaraja) (0362-21115)',
      nearestHospital: 'RSUD Kabupaten Buleleng (Singaraja)'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 78 km ke Munduk'
      ],
      nearestTerminals: [
        'Terminal Sukasada Singaraja - 24 km',
        'Terminal Mengwi Badung - 55 km'
      ],
      options: [
        {
          name: 'Rute Bedugul -> Desa Munduk -> Danau Tamblingan',
          nearestCity: 'Kota Singaraja & Bedugul',
          startingHub: 'Pasar Candikuning Bedugul',
          steps: [
            {
              from: 'Bedugul',
              to: 'Desa Munduk / Danau Tamblingan',
              vehicle: 'Minibus / Taksi Lokal / Ojek',
              fare: 'Rp 30.000 - Rp 45.000 / orang',
              duration: '30 menit',
              notes: 'Melewati jalan panorama puncak bukit Danau Buyan'
            }
          ],
          totalEstFare: 'Rp 30.000 - Rp 45.000 / orang',
          totalEstTime: '±30 menit',
          tips: 'Sensasi menaiki kano kayu dayung menyeberangi Danau Tamblingan di pagi hari sangat tenang dan damai.'
        }
      ]
    },
    trails: [
      {
        id: 'tamblingan-lesung',
        name: 'Jalur Danau Tamblingan - Kawah Lesung',
        basecamp: 'Dermaga Danau Tamblingan (1.215 mdpl)',
        distanceKm: 4.0,
        avgHoursAscent: 2.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Area Camping Danau Tamblingan', 'Bibir Kawah Lesung'],
        waypoints: [
          { name: 'Dermaga Danau Tamblingan', elevation: 1215, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: true, terrain: 'Dermaga kano kayu tradisional' },
          { name: 'Pura Gubug Tamblingan', elevation: 1220, distanceKm: 0.8, estHours: 0.4, hasWater: true, isCampsite: false, terrain: 'Tepian danau dan hutan bambu' },
          { name: 'Gua Vertikal Naga Loka', elevation: 1550, distanceKm: 2.3, estHours: 1.6, hasWater: false, isCampsite: false, terrain: 'Celah batuan hutan primer basah' },
          { name: 'Bibir Kawah Gunung Lesung', elevation: 1865, distanceKm: 4.0, estHours: 2.8, hasWater: false, isCampsite: true, terrain: 'Tebing kawah lesung berpohon rimbun' }
        ]
      }
    ]
  },
  {
    id: 'adeng',
    name: 'Gunung Adeng',
    elevation: 1826,
    location: 'Kecamatan Baturiti, Kabupaten Tabanan, Bali',
    island: 'Pulau Bali',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok 3 - 4 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Desa Adat Angseri',
    simaksiRequirements: [
      'Izin di Pos Desa Adat Angseri',
      'Menghormati kesucian Pura Pucak Bukit Adeng di puncak',
      'Pakaian sopan saat berada di area suci'
    ],
    image: '/images/mountains/adeng.jpg',
    description: 'Gunung kerucut berhutan lebat di sisi barat Bedugul. Memiliki jalur pendakian yang teduh dan asri melintasi perkebunan sayur terasering Angseri menuju Pura Pucak Adeng yang tenang.',
    bestSeason: 'Sepanjang Tahun',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 23,
      windKmh: 12,
      humidity: 84,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Desa Adat Angseri Baturiti',
      phone: '0813-3922-1144',
      sarLocal: 'Kantor SAR Denpasar (0361-705530)',
      nearestHospital: 'Puskesmas Baturiti 1 & RSUD Tabanan'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 58 km'
      ],
      nearestTerminals: [
        'Terminal Mengwi Badung - 36 km'
      ],
      options: [
        {
          name: 'Rute Denpasar -> Baturiti -> Desa Angseri',
          nearestCity: 'Kota Tabanan & Bedugul',
          startingHub: 'Terminal Mengwi',
          steps: [
            {
              from: 'Mengwi',
              to: 'Simpang Baturiti / Angseri',
              vehicle: 'Bus AKDP / Minibus',
              fare: 'Rp 20.000 / orang',
              duration: '1 jam',
              notes: 'Akses jalan utama Denpasar - Singaraja'
            }
          ],
          totalEstFare: 'Rp 20.000 - Rp 35.000 / orang',
          totalEstTime: '±1.2 jam',
          tips: 'Setelah turun mendaki, Anda bisa berendam santai di pemandian air panas alami Air Panas Angseri.'
        }
      ]
    },
    trails: [
      {
        id: 'angseri-adeng',
        name: 'Jalur Desa Angseri - Pura Bukit Adeng',
        basecamp: 'Desa Angseri, Baturiti (1.150 mdpl)',
        distanceKm: 3.2,
        avgHoursAscent: 2.2,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pelataran Pura Pucak Adeng'],
        waypoints: [
          { name: 'Desa Angseri', elevation: 1150, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Jalan pedesaan dan kebun sayur' },
          { name: 'Hutan Bambu & Cemara', elevation: 1480, distanceKm: 1.6, estHours: 1.1, hasWater: false, isCampsite: false, terrain: 'Jalur setapak teduh di bawah pepohonan' },
          { name: 'Pura Pucak Bukit Adeng', elevation: 1826, distanceKm: 3.2, estHours: 2.2, hasWater: false, isCampsite: true, terrain: 'Puncak rindang bersuasana sakral' }
        ]
      }
    ]
  },
  {
    id: 'sanghyang',
    name: 'Gunung Sanghyang (Sengayang)',
    elevation: 2087
    ,
    location: 'Kawasan Hutan Lindung Batukau, Tabanan & Buleleng, Bali',
    island: 'Pulau Bali',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari (Tektok 6 - 7 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Kehutanan Danau Tamblingan / BKSDA Bali',
    simaksiRequirements: [
      'Lapor di Pos Konservasi Tamblingan',
      'Wajib bersama pemandu lokal berpengalaman karena jalur rimba masih rapat',
      'Membawa kompas / GPS dan perlengkapan navigasi mandiri'
    ],
    image: '/images/mountains/sanghyang.jpg',
    description: 'Gunung rimba perawan yang terletak di antara Gunung Batukaru dan Danau Tamblingan. Menawarkan petualangan menembus hutan tropis lebat dengan pohon pakis raksasa dan vegetasi lumut yang sangat lebat dan damai.',
    bestSeason: 'April - Oktober',
    weather: {
      tempSummitMin: 11,
      tempSummitMax: 20,
      windKmh: 18,
      humidity: 90,
      rainChancePercent: 25,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Pos Konservasi Tamblingan',
      phone: '0812-4677-2233',
      sarLocal: 'Pos SAR Buleleng (Singaraja) (0362-21115)',
      nearestHospital: 'RS Pratama Giri Emas Buleleng'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 75 km'
      ],
      nearestTerminals: [
        'Terminal Sukasada Singaraja - 26 km'
      ],
      options: [
        {
          name: 'Rute Bedugul -> Pos Rimba Tamblingan',
          nearestCity: 'Kota Singaraja',
          startingHub: 'Danau Tamblingan',
          steps: [
            {
              from: 'Bedugul',
              to: 'Pos Tamblingan',
              vehicle: 'Minibus / Ojek',
              fare: 'Rp 25.000 / orang',
              duration: '25 menit',
              notes: 'Akses melalui jalan tepi danau'
            }
          ],
          totalEstFare: 'Rp 25.000 / orang',
          totalEstTime: '±25 menit',
          tips: 'Jalur petualangan rimba murni. Sangat cocok bagi pendaki yang menyukai keheningan alam.'
        }
      ]
    },
    trails: [
      {
        id: 'rimba-sanghyang',
        name: 'Jalur Rimba Tamblingan - Sengayang',
        basecamp: 'Tepi Hutan Tamblingan (1.230 mdpl)',
        distanceKm: 5.5,
        avgHoursAscent: 4.2,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos Pohon Raksasa'],
        waypoints: [
          { name: 'Batas Hutan Tamblingan', elevation: 1230, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang hutan primer' },
          { name: 'Pos Lembah Pakis', elevation: 1560, distanceKm: 2.1, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Lembah paku-pakuan raksasa purba' },
          { name: 'Pos Pohon Beringin Raksasa', elevation: 1850, distanceKm: 3.8, estHours: 2.9, hasWater: false, isCampsite: true, terrain: 'Hutan lumut basah lebat' },
          { name: 'Puncak Triangulasi Sanghyang', elevation: 2087, distanceKm: 5.5, estHours: 4.2, hasWater: false, isCampsite: false, terrain: 'Puncak datar rimbun berselimut lumut' }
        ]
      }
    ]
  },
  {
    id: 'pohen',
    name: 'Gunung Pohen (Bukit Pohen)',
    elevation: 2063,
    location: 'Desa Candikuning, Baturiti, Kabupaten Tabanan, Bali',
    island: 'Pulau Bali',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok 3 - 4 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Pintu Kebun Raya Bedugul / Desa Candikuning',
    simaksiRequirements: [
      'Tiket masuk kawasan Kebun Raya Eka Karya Bedugul / Pos Candikuning',
      'Patuhi tanda batas kawasan instalasi geothermal',
      'Bawa perbekalan mandiri dan buang sampah pada tempatnya'
    ],
    image: '/images/mountains/pohen.jpg',
    description: 'Puncak berkabut di sebelah barat Danau Beratan dengan panorama menakjubkan ke arah kebun raya dan gugusan pegunungan Bedugul. Jalur relatif singkat dengan kontur hutan cemara gunung dan instalasi uap panas bumi alami.',
    bestSeason: 'Sepanjang Tahun',
    weather: {
      tempSummitMin: 13,
      tempSummitMax: 22,
      windKmh: 15,
      humidity: 86,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Keamanan Kebun Raya Bedugul',
      phone: '0368-2033211',
      sarLocal: 'Kantor SAR Denpasar (0361-705530)',
      nearestHospital: 'Puskesmas Baturiti 1 & RSUD Tabanan'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Ngurah Rai (DPS) - 65 km'
      ],
      nearestTerminals: [
        'Terminal Mengwi Badung - 42 km'
      ],
      options: [
        {
          name: 'Rute Terminal Mengwi -> Kebun Raya Bedugul',
          nearestCity: 'Bedugul',
          startingHub: 'Terminal Mengwi Denpasar',
          steps: [
            {
              from: 'Mengwi',
              to: 'Pintu Gerbang Kebun Raya Bedugul',
              vehicle: 'Bus AKDP / Mobil Pribadi',
              fare: 'Rp 25.000 / orang',
              duration: '1 jam',
              notes: 'Akses aspal lebar menuju Bedugul'
            }
          ],
          totalEstFare: 'Rp 25.000 / orang',
          totalEstTime: '±1 jam',
          tips: 'Setelah mendaki Bukit Pohen, Anda bisa menikmati piknik santai di hamparan rumput Kebun Raya Bedugul.'
        }
      ]
    },
    trails: [
      {
        id: 'geothermal-pohen',
        name: 'Jalur Pipa Geothermal Kebun Raya',
        basecamp: 'Pintu Kebun Raya Bedugul (1.300 mdpl)',
        distanceKm: 3.5,
        avgHoursAscent: 2.0,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Puncak Bukit Pohen'],
        waypoints: [
          { name: 'Pintu Masuk Kebun Raya', elevation: 1300, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Jalan beraspal dan taman cemara' },
          { name: 'Jalur Pipa Geothermal', elevation: 1620, distanceKm: 1.8, estHours: 0.9, hasWater: false, isCampsite: false, terrain: 'Jalur setapak tanah di samping pipa' },
          { name: 'Hutan Pakis & Cemara Gunung', elevation: 1880, distanceKm: 2.8, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Tanjakan tanah berlumut teduh' },
          { name: 'Puncak Bukit Pohen', elevation: 2063, distanceKm: 3.5, estHours: 2.0, hasWater: false, isCampsite: true, terrain: 'Puncak terbuka dengan pemandangan Bedugul' }
        ]
      }
    ]
  },
  {
    id: 'tambora',
    name: 'Gunung Tambora',
    elevation: 2851,
    location: 'Semenanjung Sanggar, Kabupaten Dompu & Bima, Nusa Tenggara Barat (NTB)',
    island: 'NTB/NTT',
    difficulty: 'Menengah',
    recommendedDays: '3 Hari 2 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Balai Taman Nasional Gunung Tambora (Portal Resmi TN Tambora)',
    simaksiRequirements: [
      'Surat izin masuk kawasan konservasi (SIMAKSI) di Pos Doro Ncanga / Pancasila',
      'Surat keterangan sehat dokter asli',
      'Peralatan navigasi dan logistik mandiri',
      'Wajib lapor di basecamp sebelum dan sesudah pendakian'
    ],
    image: '/images/mountains/tambora.jpg',
    description: 'Gunung berapi legendaris berkaldera raksasa sedalam 1.100 meter dan diameter 7 km saksi letusan dahsyat 1815. Menyajikan sabana Doro Ncanga, hutan tropis Pancasila, dan panorama kaldera terdalam di Indonesia.',
    bestSeason: 'Mei - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 8,
      tempSummitMax: 18,
      windKmh: 30,
      humidity: 75,
      rainChancePercent: 15,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Resor Doro Ncanga & Pancasila TN Tambora',
      phone: '0852-3890-1815',
      sarLocal: 'Pos SAR Bima / Dompu (0374-432115)',
      nearestHospital: 'RSUD Dompu'
    },
    transport: {
      nearestStations: [
        'Bandara Sultan Muhammad Salahuddin (BMU) Bima',
        'Pelabuhan Poto Tano Sumbawa Barat'
      ],
      nearestTerminals: [
        'Terminal Dara Bima',
        'Terminal Ginte Dompu'
      ],
      options: [
        {
          name: 'Rute Kota Bima / Dompu ke Basecamp Pancasila',
          nearestCity: 'Kota Bima / Dompu',
          startingHub: 'Bandara BMU Bima / Terminal Dara',
          steps: [
            {
              from: 'Bandara Bima (BMU)',
              to: 'Terminal Dompu / Cabang Banggo',
              vehicle: 'Bus / Minibus AKDP',
              fare: 'Rp 40.000 / orang',
              duration: '2 jam',
              notes: 'Jalan lintas Sumbawa beraspal mulus'
            },
            {
              from: 'Cabang Banggo / Dompu',
              to: 'Desa Pancasila (Kaki Tambora)',
              vehicle: 'Truk Kayu / Minibus Pedesaan',
              fare: 'Rp 50.000 / orang',
              duration: '3 - 4 jam',
              notes: 'Melewati pesisir Teluk Saleh'
            }
          ],
          totalEstFare: 'Rp 90.000 - Rp 110.000 / orang',
          totalEstTime: '±5 - 6 jam',
          carterOption: {
            vehicle: 'Toyota Hilux / Avanza Carter Sharing',
            fare: 'Rp 700.000 - Rp 900.000 / mobil',
            capacity: '5 - 7 orang',
            notes: 'Langsung antar ke pintu rimba Pancasila'
          },
          tips: 'Jalur Doro Ncanga bisa ditempuh dengan motor trail atau mobil 4WD hingga Pos 3 sabana.'
        }
      ]
    },
    trails: [
      {
        id: 'pancasila-tambora',
        name: 'Jalur Pancasila (Jalur Hutan & Kaldera)',
        basecamp: 'Desa Pancasila, Pekat, Dompu',
        distanceKm: 18.0,
        avgHoursAscent: 10,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 3 Pancasila', 'Pos 5 Pancasila (2.200 mdpl)'],
        waypoints: [
          { name: 'Pintu Rimba Pancasila', elevation: 550, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Kebun kopi & hutan sekunder' },
          { name: 'Pos 1 (Mata Air)', elevation: 850, distanceKm: 4.2, estHours: 2.0, hasWater: true, isCampsite: false, terrain: 'Hutan lebat kanopi tinggi' },
          { name: 'Pos 2', elevation: 1200, distanceKm: 7.5, estHours: 3.5, hasWater: false, isCampsite: false, terrain: 'Jalur tanah rimbun' },
          { name: 'Pos 3', elevation: 1550, distanceKm: 10.8, estHours: 5.5, hasWater: true, isCampsite: true, terrain: 'Area camp teduh mata air melimpah' },
          { name: 'Pos 4', elevation: 1850, distanceKm: 13.5, estHours: 7.0, hasWater: false, isCampsite: false, terrain: 'Tanjakan akar pepohonan' },
          { name: 'Pos 5 (Camp Terakhir)', elevation: 2200, distanceKm: 15.5, estHours: 8.5, hasWater: true, isCampsite: true, terrain: 'Batas vegetasi terbuka' },
          { name: 'Bibir Kaldera Tambora', elevation: 2851, distanceKm: 18.0, estHours: 10.5, hasWater: false, isCampsite: false, terrain: 'Pasir vulkanik bibir jurang kaldera megah' }
        ]
      }
    ]
  },
  {
    id: 'dempo',
    name: 'Gunung Dempo',
    elevation: 3173,
    location: 'Kota Pagar Alam, Sumatera Selatan',
    island: 'Pulau Sumatera',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam',
    statusJalur: 'Kuota Terbatas',
    pvmbgLevel: 'Level II (Waspada)',
    simaksiPortal: 'Brigade Gunung Dempo (Pos Kampung 4 Pagar Alam) - Kuota Terbatas',
    simaksiRequirements: [
      'Rekomendasi Resmi PVMBG: Status Level II (Waspada) - Dilarang beraktivitas dan bermalam dalam radius 1 km dari pusat kawah',
      'Pendaftaran on-site di Pos Kampung 4 / Pabrik Teh dengan kuota harian terbatas',
      'Kartu Identitas KTP asli dan surat keterangan sehat dokter asli',
      'Membayar retribusi tiket masuk dan asuransi pendakian resmi'
    ],
    image: '/images/mountains/dempo.jpg',
    description: 'Atap tertinggi Sumatera Selatan (3.173 mdpl) berhias kebun teh peninggalan kolonial nan asri, jalur Dinding Lemari yang menantang, serta kawah belerang toska yang menawan. Berstatus Level II (Waspada) PVMBG dengan pembatasan kuota dan larangan mendekati kawah aktif radius 1 km.',
    bestSeason: 'Mei - September',
    weather: {
      tempSummitMin: 4,
      tempSummitMax: 14,
      windKmh: 24,
      humidity: 82,
      rainChancePercent: 20,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Posko Brigade Dempo Kampung Empat',
      phone: '0812-7890-3173',
      sarLocal: 'Pos SAR Pagar Alam (0730-621115)',
      nearestHospital: 'RSUD Besemah Kota Pagar Alam'
    },
    transport: {
      nearestStations: [
        'Stasiun Lahat (LHT) - Kereta Api Sindang Marga dari Palembang',
        'Bandara Sultan Mahmud Badaruddin II (PLM) Palembang'
      ],
      nearestTerminals: [
        'Terminal Nendagung Pagar Alam',
        'Terminal Lahat'
      ],
      options: [
        {
          name: 'Rute Stasiun Lahat / Palembang ke Basecamp Kampung 4',
          nearestCity: 'Kota Pagar Alam / Lahat',
          startingHub: 'Stasiun Lahat / Terminal Palembang',
          steps: [
            {
              from: 'Stasiun Lahat (LHT)',
              to: 'Terminal Pagar Alam',
              vehicle: 'Travel / Minibus L300',
              fare: 'Rp 45.000 / orang',
              duration: '1.5 - 2 jam',
              notes: 'Melewati jalan berliku pemandangan Bukit Barisan'
            },
            {
              from: 'Terminal Pagar Alam',
              to: 'Pos Kampung 4 (Kebun Teh Dempo)',
              vehicle: 'Angkutan Desa / Ojek Lokal',
              fare: 'Rp 25.000 / orang',
              duration: '35 menit',
              notes: 'Melintasi hamparan kebun teh Gunung Dempo'
            }
          ],
          totalEstFare: 'Rp 70.000 / orang',
          totalEstTime: '±2.5 jam',
          carterOption: {
            vehicle: 'Mobil Carter Travel Pagar Alam',
            fare: 'Rp 350.000 / rombongan',
            capacity: '6 orang',
            notes: 'Langsung antar ke pintu rimba Kampung 4'
          },
          tips: 'Nikmati sunrise di hamparan kebun teh sebelum memulai pendakian pagi hari.'
        }
      ]
    },
    trails: [
      {
        id: 'kampung-empat',
        name: 'Jalur Kampung Empat (Jalur Utama)',
        basecamp: 'Kampung IV Pagar Alam (1.500 mdpl)',
        distanceKm: 8.5,
        avgHoursAscent: 7,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Shelter 2 Dempo (2.400 mdpl)', 'Plataran Kawah Dempo (3.050 mdpl)'],
        waypoints: [
          { name: 'Pintu Rimba Kebun Teh', elevation: 1500, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Batas kebun teh hijau' },
          { name: 'Shelter 1', elevation: 1850, distanceKm: 2.5, estHours: 1.5, hasWater: true, waterNote: 'Mata air sungai kecil 50m ke jurang kiri', isCampsite: false, terrain: 'Hutan lumut lembap' },
          { name: 'Shelter 2', elevation: 2400, distanceKm: 5.2, estHours: 4.0, hasWater: true, waterNote: 'Mata air pipa tetesan', isCampsite: true, terrain: 'Dinding Lemari tanjakan akar' },
          { name: 'Plataran Dempo', elevation: 3050, distanceKm: 7.2, estHours: 6.0, hasWater: true, waterNote: 'Mata air danau kawah', isCampsite: true, terrain: 'Lembah datar terlindung angin kencang' },
          { name: 'Puncak Merapi Dempo', elevation: 3173, distanceKm: 8.5, estHours: 7.0, hasWater: false, isCampsite: false, terrain: 'Batuan vulkanik kaldera danau toska' }
        ]
      }
    ]
  },

  {
    "id": "slamet",
    "name": "Gunung Slamet",
    "elevation": 3428,
    "location": "Kab. Purbalingga, Banyumas, Brebes, Tegal, & Pemalang, Jawa Tengah",
    "island": "Pulau Jawa",
    "difficulty": "Mahir",
    "recommendedDays": "2 Hari 1 Malam / 3 Hari 2 Malam",
    "statusJalur": "Kuota Terbatas",
    "pvmbgLevel": "Level II (Waspada)",
    "simaksiPortal": "https://slamet.purbalinggakab.go.id / Registrasi Basecamp Bambangan & Kompak Slamet",
    "simaksiRequirements": [
      "Rekomendasi Resmi PVMBG: Status Level II (Waspada) - Dilarang beraktivitas dalam radius 2 - 3 km dari kawah aktif",
      "KTP/Identitas Asli dan Surat Keterangan Sehat Dokter aktif",
      "Pendakian dibatasi kuota harian & dilarang camp/bermalam di bibir kawah puncak",
      "Peralatan thermal pakaian hangat lengkap dan kantong sampah wajib"
    ],
    "image": "/images/mountains/slamet.jpg",
    "description": "Gunung tertinggi di Jawa Tengah (3.428 mdpl) dan atap kedua Pulau Jawa. Berstatus Level II (Waspada) PVMBG seiring peningkatan aktivitas hembusan kawah. Pendakian dibuka dengan kuota terbatas dan pengawasan ketat, dilarang mendekati pusat kawah aktif dalam radius 2-3 km.",
    "bestSeason": "Mei - September (Musim Kemarau)",
    "weather": {
      "tempSummitMin": 4,
      "tempSummitMax": 14,
      "windKmh": 35,
      "humidity": 82,
      "rainChancePercent": 25,
      "hypothermiaRisk": "Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Basecamp Bambangan Slamet",
      "phone": "+62 813-2794-5511",
      "sarLocal": "SAR Purbalingga / Basarnas Pos Banyumas",
      "nearestHospital": "RSUD dr. R. Goeteng Taroenadibrata Purbalingga"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Purwokerto (PWT) - 38 km",
        "Stasiun Kroya"
      ],
      "nearestTerminals": [
        "Terminal Bobotsari Purbalingga",
        "Terminal Bulupitu Purwokerto"
      ],
      "options": [
        {
          "name": "Rute Kereta Api via Stasiun Purwokerto",
          "nearestCity": "Purwokerto",
          "startingHub": "Stasiun Purwokerto (PWT)",
          "steps": [
            {
              "from": "Stasiun Purwokerto",
              "to": "Terminal Bobotsari",
              "vehicle": "Angkutan Kota / Bus Mikro",
              "fare": "Rp 20.000",
              "duration": "±1 jam"
            },
            {
              "from": "Terminal Bobotsari",
              "to": "Basecamp Bambangan",
              "vehicle": "Mikrolet / Pick-up carter",
              "fare": "Rp 30.000 / orang",
              "duration": "±45 menit"
            }
          ],
          "totalEstFare": "Rp 50.000 / orang",
          "totalEstTime": "±2 jam",
          "carterOption": {
            "vehicle": "Mobil Carter Pick-up / Elf",
            "fare": "Rp 350.000 / rombongan",
            "capacity": "8-10 orang",
            "notes": "Langsung dari Stasiun Purwokerto ke Basecamp Bambangan"
          },
          "tips": "Pesan carter jika tiba di Purwokerto dini hari agar langsung istirahat di basecamp."
        }
      ]
    },
    "trails": [
      {
        "id": "bambangan",
        "name": "Jalur Bambangan (Jalur Klasik & Populer)",
        "basecamp": "Desa Kutabawa, Kec. Karangreja, Purbalingga (1.500 mdpl)",
        "distanceKm": 8.8,
        "avgHoursAscent": 8.5,
        "difficulty": "Mahir",
        "waterAvailability": "Terbatas",
        "popularCamps": [
          "Pos 5 Samarantu (2.250 mdpl)",
          "Pos 7 Samyang Rangkah (2.750 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Bambangan",
            "elevation": 1500,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Perkampungan dan ladang sayur sayuran"
          },
          {
            "name": "Pos 1 Pondok Gembirung",
            "elevation": 1937,
            "distanceKm": 2.1,
            "estHours": 1.5,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Jalan setapak tanah padat kebun"
          },
          {
            "name": "Pos 2 Pondok Walang",
            "elevation": 2250,
            "distanceKm": 3.5,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan pinus dan semak"
          },
          {
            "name": "Pos 3 Pondok Cemara",
            "elevation": 2510,
            "distanceKm": 4.8,
            "estHours": 3.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Tanjakan tanah akar pegunungan"
          },
          {
            "name": "Pos 4 Samarantu",
            "elevation": 2680,
            "distanceKm": 5.6,
            "estHours": 4.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan lebat misterius"
          },
          {
            "name": "Pos 5 Samyang Rangkah",
            "elevation": 2790,
            "distanceKm": 6.3,
            "estHours": 5.5,
            "hasWater": true,
            "waterNote": "Mata air pipa pos 5 (musiman)",
            "isCampsite": true,
            "terrain": "Area camp teduh"
          },
          {
            "name": "Pos 7 Samyang Kendit",
            "elevation": 2960,
            "distanceKm": 7.2,
            "estHours": 6.5,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Batas vegetasi terbuka"
          },
          {
            "name": "Pos 9 Plawangan Slamet",
            "elevation": 3200,
            "distanceKm": 8,
            "estHours": 7.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Gerbang pasir dan batu merah"
          },
          {
            "name": "Puncak Surono (Kawah Segoro Wedi)",
            "elevation": 3428,
            "distanceKm": 8.8,
            "estHours": 8.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Puncak pasir vulkanik kawah aktif raksasa"
          }
        ]
      }
    ]
  },

  {
    "id": "sumbing",
    "name": "Gunung Sumbing",
    "elevation": 3371,
    "location": "Kabupaten Wonosobo, Temanggung, & Magelang, Jawa Tengah",
    "island": "Pulau Jawa",
    "difficulty": "Mahir",
    "recommendedDays": "2 Hari 1 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "Registrasi Basecamp Garung / Butuh Nepal van Java / Bowongso",
    "simaksiRequirements": [
      "KTP/Paspor Asli",
      "Surat Keterangan Dokter",
      "Cek Kelengkapan Tenda & Matras",
      "SOP Sampah Kembali"
    ],
    "image": "/images/mountains/sumbing.jpg",
    "description": "Seven Summits Jawa ke-3 tertinggi. Berdiri berdampingan dengan Gunung Sindoro (Double S). Terkenal dengan pesona Puncak Rajawali, Puncak Sejati, serta eksotisme Kawah Banjaran berpasir putih dan jalur via Butuh yang dijuluki Nepal van Java.",
    "bestSeason": "Juni - Oktober",
    "weather": {
      "tempSummitMin": 3,
      "tempSummitMax": 15,
      "windKmh": 30,
      "humidity": 78,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Basecamp Sumbing Garung Wonosobo",
      "phone": "+62 822-2051-7878",
      "sarLocal": "SAR Wonosobo / BPBD Wonosobo",
      "nearestHospital": "RSUD KRT Setjonegoro Wonosobo"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Purwokerto (PWT) - 95 km",
        "Stasiun Kutoarjo (KTA) - 70 km"
      ],
      "nearestTerminals": [
        "Terminal Mendolo Wonosobo",
        "Terminal Temanggung"
      ],
      "options": [
        {
          "name": "Via Terminal Mendolo Wonosobo",
          "nearestCity": "Wonosobo",
          "startingHub": "Terminal Mendolo",
          "steps": [
            {
              "from": "Terminal Mendolo",
              "to": "Basecamp Garung Kalikajar",
              "vehicle": "Bus Mikro jurusan Magelang",
              "fare": "Rp 15.000",
              "duration": "±30 menit"
            }
          ],
          "totalEstFare": "Rp 15.000 / orang",
          "totalEstTime": "±30 menit",
          "tips": "Sangat mudah diakses di tepi jalan raya Wonosobo - Magelang."
        }
      ]
    },
    "trails": [
      {
        "id": "garung",
        "name": "Jalur Garung (Jalur Klasik)",
        "basecamp": "Desa Garung, Kalikajar, Wonosobo (1.450 mdpl)",
        "distanceKm": 7.6,
        "avgHoursAscent": 7.5,
        "difficulty": "Mahir",
        "waterAvailability": "Terbatas",
        "popularCamps": [
          "Pos 3 Pestan (2.450 mdpl)",
          "Pasar Setan Camp (2.850 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Garung",
            "elevation": 1450,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Desa dan jalur ojek ke kebun"
          },
          {
            "name": "Pos 1 Malim",
            "elevation": 1800,
            "distanceKm": 2,
            "estHours": 1,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Batas kebun tembakau"
          },
          {
            "name": "Pos 2 Gono",
            "elevation": 2220,
            "distanceKm": 3.8,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalan bebatuan terjal"
          },
          {
            "name": "Pos 3 Pestan",
            "elevation": 2470,
            "distanceKm": 5,
            "estHours": 4,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Punggung bukit terbuka berangin"
          },
          {
            "name": "Pasar Watu",
            "elevation": 2750,
            "distanceKm": 6,
            "estHours": 5.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Tanjakan batu terjal curam"
          },
          {
            "name": "Puncak Rajawali & Kawah",
            "elevation": 3371,
            "distanceKm": 7.6,
            "estHours": 7.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Batu tebing puncak dan kawah belerang"
          }
        ]
      }
    ]
  },

  {
    "id": "arjuno",
    "name": "Gunung Arjuno",
    "elevation": 3339,
    "location": "Kabupaten Malang, Pasuruan, & Kota Batu, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Mahir",
    "recommendedDays": "3 Hari 2 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://sipenerang.tahuraradensoerjo.jatimprov.go.id",
    "simaksiRequirements": [
      "Booking Online Tahura Raden Soerjo",
      "KTP/KTA Asli",
      "Surat Sehat Dokter",
      "Checklist Perlengkapan"
    ],
    "image": "/images/mountains/arjuno.jpg",
    "description": "Seven Summits Jawa ke-4 tertinggi. Terkenal berpasangan dengan Gunung Welirang di kawasan Tahura Raden Soerjo. Memiliki kekayaan situs sejarah candi era Majapahit di lerengnya, sabana Alas Lali Jiwo yang magis, serta Puncak Ogal-Agil (3.339 mdpl) yang megah.",
    "bestSeason": "Mei - Oktober",
    "weather": {
      "tempSummitMin": 5,
      "tempSummitMax": 16,
      "windKmh": 28,
      "humidity": 80,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Pos Tahura Tretes Prigen",
      "phone": "+62 812-3000-8789",
      "sarLocal": "SAR Pasuruan & Tahura R Soerjo",
      "nearestHospital": "RS Pusdik Sabhara Porong / RSUD Bangil"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Malang Kotabaru (ML) - 45 km",
        "Stasiun Bangil (BG) - 30 km"
      ],
      "nearestTerminals": [
        "Terminal Pandaan Pasuruan",
        "Terminal Arjosari Malang"
      ],
      "options": [
        {
          "name": "Via Stasiun Bangil / Terminal Pandaan",
          "nearestCity": "Pandaan / Pasuruan",
          "startingHub": "Terminal Pandaan",
          "steps": [
            {
              "from": "Terminal Pandaan",
              "to": "Tretes (Surya Kencana)",
              "vehicle": "Angkot L300",
              "fare": "Rp 15.000",
              "duration": "±30 menit"
            },
            {
              "from": "Tretes",
              "to": "Pos Perizinan Tahura",
              "vehicle": "Ojek / Jalan Kaki",
              "fare": "Rp 10.000",
              "duration": "±10 menit"
            }
          ],
          "totalEstFare": "Rp 25.000 / orang",
          "totalEstTime": "±40 menit",
          "tips": "Jalur Tretes memiliki sumber air melimpah di Pos Pondokan (2.400 mdpl)."
        }
      ]
    },
    "trails": [
      {
        "id": "tretes",
        "name": "Jalur Tretes Prigen",
        "basecamp": "Tretes, Prigen, Pasuruan (850 mdpl)",
        "distanceKm": 14.2,
        "avgHoursAscent": 10,
        "difficulty": "Mahir",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Pos Pondokan (2.400 mdpl)",
          "Lembah Ayah (2.800 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Tretes",
            "elevation": 850,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Jalan paving batas hotel Tretes"
          },
          {
            "name": "Pet Bocor",
            "elevation": 1200,
            "distanceKm": 2,
            "estHours": 1,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Paving berbatu dan warung"
          },
          {
            "name": "Pos 1 Kokosan",
            "elevation": 1550,
            "distanceKm": 4.5,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalan makadam berbatu hutan pinus"
          },
          {
            "name": "Pos 2 Kop-kopan",
            "elevation": 1850,
            "distanceKm": 7,
            "estHours": 4,
            "hasWater": true,
            "waterNote": "Mata air pipa sangat deras",
            "isCampsite": true,
            "terrain": "Lembah asri dengan mata air"
          },
          {
            "name": "Pos 3 Pondokan",
            "elevation": 2400,
            "distanceKm": 10.5,
            "estHours": 6.5,
            "hasWater": true,
            "waterNote": "Mata air gubuk penambang belerang",
            "isCampsite": true,
            "terrain": "Pertigaan Arjuno - Welirang"
          },
          {
            "name": "Alas Lali Jiwo",
            "elevation": 2750,
            "distanceKm": 12,
            "estHours": 8,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan cemara gunung khas"
          },
          {
            "name": "Puncak Ogal-Agil",
            "elevation": 3339,
            "distanceKm": 14.2,
            "estHours": 10,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Susunan batu balok puncak Arjuno"
          }
        ]
      }
    ]
  },

  {
    "id": "raung",
    "name": "Gunung Raung",
    "elevation": 3344,
    "location": "Kabupaten Banyuwangi, Bondowoso, & Jember, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Ekstrem",
    "recommendedDays": "3 Hari 2 Malam",
    "statusJalur": "Kuota Terbatas",
    "pvmbgLevel": "Level II (Waspada)",
    "simaksiPortal": "Registrasi Resmi Basecamp Kalibaru (Sekretariat Raung) - Kuota Harian Terbatas",
    "simaksiRequirements": [
      "Rekomendasi Resmi PVMBG: Status Level II (Waspada) - Dilarang beraktivitas/camp di bibir kawah aktif radius 3 km",
      "KTP/Identitas Asli dan Surat Keterangan Sehat",
      "Wajib Menggunakan Guide & Porter Berlisensi Berpengalaman",
      "Wajib Alat Panjat Standar UIAA (Harness, Helmet, Carabiner, Figure-8, Webbing)"
    ],
    "image": "/images/mountains/raung.jpg",
    "description": "Seven Summits Jawa paling ekstrem dan teknikal di Indonesia. Memiliki kaldera kering terdalam kedua di dunia (500 meter) dan jalur igir-igir tebing sempit \"Jembatan Shiratal Mustaqim\" menuju Puncak Sejati (3.344 mdpl) dengan jurang ratusan meter di kanan-kiri yang menuntut peralatan panjat tebing standar.",
    "bestSeason": "Juli - Oktober",
    "weather": {
      "tempSummitMin": 6,
      "tempSummitMax": 17,
      "windKmh": 42,
      "humidity": 75,
      "rainChancePercent": 15,
      "hypothermiaRisk": "Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Basecamp Raung Kalibaru (Pak Suto)",
      "phone": "+62 813-3665-2747",
      "sarLocal": "SAR Banyuwangi & Basarnas Pos Jember",
      "nearestHospital": "RSUD Genteng Banyuwangi"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Kalibaru (KBR) - 7 km",
        "Stasiun Rogojampi"
      ],
      "nearestTerminals": [
        "Terminal Kalibaru",
        "Terminal Brawijaya Banyuwangi"
      ],
      "options": [
        {
          "name": "Rute Kereta Api via Stasiun Kalibaru",
          "nearestCity": "Banyuwangi",
          "startingHub": "Stasiun Kalibaru",
          "steps": [
            {
              "from": "Stasiun Kalibaru",
              "to": "Basecamp Wonorejo Kalibaru",
              "vehicle": "Ojek Lokal Basecamp",
              "fare": "Rp 25.000",
              "duration": "±20 menit"
            }
          ],
          "totalEstFare": "Rp 25.000 / orang",
          "totalEstTime": "±20 menit",
          "tips": "Turun langsung di Stasiun Kalibaru Banyuwangi, dijemput langsung ojek basecamp."
        }
      ]
    },
    "trails": [
      {
        "id": "kalibaru",
        "name": "Jalur Kalibaru (Puncak Sejati Extreme)",
        "basecamp": "Dusun Wonorejo, Kalibaru Wetan, Banyuwangi (580 mdpl)",
        "distanceKm": 12.5,
        "avgHoursAscent": 11,
        "difficulty": "Ekstrem",
        "waterAvailability": "Tidak Ada",
        "popularCamps": [
          "Pos 7 (2.550 mdpl)",
          "Camp Bendera (2.900 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Wonorejo",
            "elevation": 580,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Perkebunan kopi dan kakao"
          },
          {
            "name": "Pos 1 Pak Suto",
            "elevation": 980,
            "distanceKm": 3,
            "estHours": 1.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Batas perkebunan kopi"
          },
          {
            "name": "Pos 4",
            "elevation": 1850,
            "distanceKm": 6,
            "estHours": 4,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan tropis lembap"
          },
          {
            "name": "Pos 7",
            "elevation": 2550,
            "distanceKm": 8.5,
            "estHours": 6.5,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Area camp terakhir yang teduh pohon"
          },
          {
            "name": "Camp Bendera",
            "elevation": 2900,
            "distanceKm": 10,
            "estHours": 8,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Batas punggung tebing terbuka"
          },
          {
            "name": "Puncak Bendera & Tusuk Gigi",
            "elevation": 3150,
            "distanceKm": 11.2,
            "estHours": 9.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Tebing batuan runcing wajib tali karmantel"
          },
          {
            "name": "Jembatan Shiratal Mustaqim & Puncak Sejati",
            "elevation": 3344,
            "distanceKm": 12.5,
            "estHours": 11,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Punggung batu selebar 1 meter dengan jurang 500m"
          }
        ]
      }
    ]
  },

  {
    "id": "welirang",
    "name": "Gunung Welirang",
    "elevation": 3156,
    "location": "Kabupaten Mojokerto, Pasuruan, & Batu, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Menengah",
    "recommendedDays": "2 Hari 1 Malam / 3 Hari 2 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://sipenerang.tahuraradensoerjo.jatimprov.go.id",
    "simaksiRequirements": [
      "Booking Online Tahura Raden Soerjo",
      "KTP Asli",
      "Surat Keterangan Dokter",
      "Masker Gas/Respirator untuk Kawah"
    ],
    "image": "/images/mountains/welirang.jpg",
    "description": "Seven Summits Jawa ke-7 tertinggi. Berdampingan langsung dengan Arjuno. Menyuguhkan kawah solfatara belerang aktif yang mengepulkan asap dramatis, jalur bekas tambang belerang bersejarah di Pondokan, serta panorama matahari terbit spektakuler menghadap Gunung Penanggungan.",
    "bestSeason": "Mei - September",
    "weather": {
      "tempSummitMin": 6,
      "tempSummitMax": 17,
      "windKmh": 30,
      "humidity": 79,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Sedang"
    },
    "emergencyContact": {
      "basecampName": "Pos Tahura Tretes Prigen",
      "phone": "+62 812-3000-8789",
      "sarLocal": "SAR Pasuruan & BPBD Mojokerto",
      "nearestHospital": "RSUD Bangil Pasuruan"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Bangil (BG) - 30 km",
        "Stasiun Mojokerto (MR) - 35 km"
      ],
      "nearestTerminals": [
        "Terminal Pandaan Pasuruan",
        "Terminal Kertajaya Mojokerto"
      ],
      "options": [
        {
          "name": "Via Prigen Tretes",
          "nearestCity": "Pandaan",
          "startingHub": "Terminal Pandaan",
          "steps": [
            {
              "from": "Terminal Pandaan",
              "to": "Basecamp Tretes",
              "vehicle": "Angkot L300",
              "fare": "Rp 15.000",
              "duration": "±30 menit"
            }
          ],
          "totalEstFare": "Rp 15.000 / orang",
          "totalEstTime": "±30 menit",
          "tips": "Satu pintu basecamp dengan jalur Arjuno via Tretes."
        }
      ]
    },
    "trails": [
      {
        "id": "welirang-tretes",
        "name": "Jalur Tretes - Kawah Belerang",
        "basecamp": "Tretes, Prigen, Pasuruan (850 mdpl)",
        "distanceKm": 11.5,
        "avgHoursAscent": 8.5,
        "difficulty": "Menengah",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Pos 2 Kop-Kopan (1.850 mdpl)",
          "Pos 3 Pondokan (2.400 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Tretes",
            "elevation": 850,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Gerbang wisata Tretes"
          },
          {
            "name": "Pos 2 Kop-Kopan",
            "elevation": 1850,
            "distanceKm": 7,
            "estHours": 4,
            "hasWater": true,
            "waterNote": "Mata air sangat jernih",
            "isCampsite": true,
            "terrain": "Lembah camp mata air melimpah"
          },
          {
            "name": "Pos 3 Pondokan",
            "elevation": 2400,
            "distanceKm": 9.2,
            "estHours": 6,
            "hasWater": true,
            "waterNote": "Mata air pipa pondok penambang",
            "isCampsite": true,
            "terrain": "Area camp pertigaan Arjuno-Welirang"
          },
          {
            "name": "Kawah Belerang & Puncak Welirang",
            "elevation": 3156,
            "distanceKm": 11.5,
            "estHours": 8.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Endapan belerang kuning keemasan dan kawah aktif"
          }
        ]
      }
    ]
  },

  {
    "id": "merapi",
    "name": "Gunung Merapi",
    "elevation": 2930,
    "location": "Kabupaten Sleman (DIY), Magelang, Boyolali, & Klaten (Jawa Tengah)",
    "island": "Pulau Jawa",
    "difficulty": "Menengah",
    "recommendedDays": "1 Hari (Tektok) / 2 Hari 1 Malam",
    "statusJalur": "Ditutup",
    "pvmbgLevel": "Level III (Siaga)",
    "simaksiPortal": "https://btnmerapi.id (Balai TNGM) - Jalur Puncak Saat Ini DITUTUP",
    "simaksiRequirements": [
      "Pemberitahuan Resmi Balai TNGM: Jalur pendakian menuju puncak Merapi DITUTUP TOTAL demi keselamatan jiwa",
      "Rekomendasi Resmi PVMBG/BPPTKG: Status Level III (Siaga) dengan potensi awan panas guguran dan guguran lava",
      "Radius bahaya sektoral 3 - 7 km meliputi Sungai Boyong, Bedog, Krasak, Bebeng, dan Gendol",
      "Aktivitas wisata alam hanya diizinkan di pos pemantauan zona aman kaki gunung (Bunker Kaliadem / Klangon)"
    ],
    "image": "/images/mountains/merapi.jpg",
    "description": "Gunung api paling aktif di Indonesia dan ikon legendaris poros bumi Jawa (2.930 mdpl). Memiliki kubah lava aktif di barat daya dan tengah kawah. Jalur pendakian ke puncak saat ini ditutup resmi oleh Balai Taman Nasional Gunung Merapi (TNGM) dan BPPTKG PVMBG karena status Level III (Siaga) akibat aktivitas awan panas guguran.",
    "bestSeason": "Mei - Agustus (Saat status PVMBG dinyatakan aman)",
    "weather": {
      "tempSummitMin": 7,
      "tempSummitMax": 18,
      "windKmh": 35,
      "humidity": 76,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Sedang"
    },
    "emergencyContact": {
      "basecampName": "Basecamp New Selo Boyolali",
      "phone": "+62 856-4700-1192",
      "sarLocal": "SAR Boyolali / SAR DIY / BPPTKG",
      "nearestHospital": "RSUD Pandan Arang Boyolali"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Solo Balapan (SLO) - 45 km",
        "Stasiun Lempuyangan Yogyakarta (LPN) - 50 km"
      ],
      "nearestTerminals": [
        "Terminal Boyolali",
        "Terminal Tirtonadi Solo"
      ],
      "options": [
        {
          "name": "Via Terminal Boyolali ke Selo",
          "nearestCity": "Boyolali / Solo",
          "startingHub": "Terminal Boyolali",
          "steps": [
            {
              "from": "Terminal Boyolali",
              "to": "Pasar Selo",
              "vehicle": "Bus Mikro / Minibus Selo",
              "fare": "Rp 20.000",
              "duration": "±1 jam"
            },
            {
              "from": "Pasar Selo",
              "to": "Basecamp New Selo",
              "vehicle": "Ojek Basecamp",
              "fare": "Rp 15.000",
              "duration": "±10 menit"
            }
          ],
          "totalEstFare": "Rp 35.000 / orang",
          "totalEstTime": "±1 jam 15 menit",
          "tips": "Pintu Selo berdampingan langsung dengan jalur Gunung Merbabu."
        }
      ]
    },
    "trails": [
      {
        "id": "new-selo",
        "name": "Jalur New Selo Boyolali",
        "basecamp": "Desa Samiran, Selo, Boyolali (1.600 mdpl)",
        "distanceKm": 4.8,
        "avgHoursAscent": 4.5,
        "difficulty": "Menengah",
        "waterAvailability": "Tidak Ada",
        "popularCamps": [
          "Pasar Bubrah (2.700 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp New Selo",
            "elevation": 1600,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Pintu gerbang ikonik New Selo"
          },
          {
            "name": "Pos 1",
            "elevation": 2150,
            "distanceKm": 2,
            "estHours": 1.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Kebun sayur dan hutan pinus"
          },
          {
            "name": "Pos 2",
            "elevation": 2400,
            "distanceKm": 3.2,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Batas vegetasi tanaman cantigi"
          },
          {
            "name": "Pasar Bubrah",
            "elevation": 2700,
            "distanceKm": 4.2,
            "estHours": 3.5,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Plataran pasir dan batuan vulkanik luas"
          },
          {
            "name": "Puncak Merapi (Batas Aman)",
            "elevation": 2930,
            "distanceKm": 4.8,
            "estHours": 4.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Pasir curam dan kubah lava kawah aktif"
          }
        ]
      }
    ]
  },

  {
    "id": "sindoro",
    "name": "Gunung Sindoro",
    "elevation": 3153,
    "location": "Kabupaten Temanggung & Wonosobo, Jawa Tengah",
    "island": "Pulau Jawa",
    "difficulty": "Menengah",
    "recommendedDays": "2 Hari 1 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "Registrasi Basecamp Kledung / Ndoro Arum / Bansari",
    "simaksiRequirements": [
      "KTP Asli",
      "Surat Sehat Dokter",
      "Checklist Perlengkapan Tenda & Matras",
      "SOP Sampah"
    ],
    "image": "/images/mountains/sindoro.jpg",
    "description": "Kembaran Gunung Sumbing yang berdiri anggun di dataran tinggi Temanggung-Wonosobo. Memiliki kaldera kawah aktif berpasir putih luas dengan danau musiman dan hamparan padang bunga edelweiss memukau di lereng atasnya.",
    "bestSeason": "Mei - Oktober",
    "weather": {
      "tempSummitMin": 4,
      "tempSummitMax": 15,
      "windKmh": 30,
      "humidity": 78,
      "rainChancePercent": 18,
      "hypothermiaRisk": "Sedang"
    },
    "emergencyContact": {
      "basecampName": "Basecamp Sindoro Kledung",
      "phone": "+62 857-4340-9889",
      "sarLocal": "SAR Kledung & BPBD Temanggung",
      "nearestHospital": "RSUD Temanggung / RS PKU Muhammadiyah Temanggung"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Purwokerto (PWT) - 90 km",
        "Stasiun Semarang Tawang (SMT) - 85 km"
      ],
      "nearestTerminals": [
        "Terminal Mendolo Wonosobo",
        "Terminal Madureso Temanggung"
      ],
      "options": [
        {
          "name": "Via Jalan Raya Kledung Temanggung - Wonosobo",
          "nearestCity": "Kledung / Temanggung",
          "startingHub": "Terminal Temanggung / Wonosobo",
          "steps": [
            {
              "from": "Terminal Temanggung",
              "to": "Basecamp Kledung",
              "vehicle": "Bus Mikro Temanggung - Wonosobo",
              "fare": "Rp 15.000",
              "duration": "±35 menit"
            }
          ],
          "totalEstFare": "Rp 15.000 / orang",
          "totalEstTime": "±35 menit",
          "tips": "Lokasi Basecamp Kledung persis berada di seberang rest area perbatasan Kledung."
        }
      ]
    },
    "trails": [
      {
        "id": "kledung",
        "name": "Jalur Kledung (Paling Populer)",
        "basecamp": "Desa Kledung, Temanggung (1.400 mdpl)",
        "distanceKm": 6.8,
        "avgHoursAscent": 6.5,
        "difficulty": "Menengah",
        "waterAvailability": "Tidak Ada",
        "popularCamps": [
          "Pos 3 (2.400 mdpl)",
          "Batu Tatah Pos 4 (2.750 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Kledung",
            "elevation": 1400,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Basecamp tepi jalan raya"
          },
          {
            "name": "Pos 1",
            "elevation": 1750,
            "distanceKm": 2.2,
            "estHours": 1,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalan ojek kebun tembakau"
          },
          {
            "name": "Pos 2",
            "elevation": 2100,
            "distanceKm": 3.5,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalan setapak hutan pinus"
          },
          {
            "name": "Pos 3 Sunrise Camp",
            "elevation": 2400,
            "distanceKm": 4.8,
            "estHours": 4,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Area camp favorit view Sumbing"
          },
          {
            "name": "Pos 4 Batu Tatah",
            "elevation": 2750,
            "distanceKm": 5.8,
            "estHours": 5.5,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Batas vegetasi berbatu"
          },
          {
            "name": "Kawah Sindoro & Puncak",
            "elevation": 3153,
            "distanceKm": 6.8,
            "estHours": 6.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Kaldera pasir kawah aktif putih"
          }
        ]
      }
    ]
  },

  {
    "id": "ciremai",
    "name": "Gunung Ciremai",
    "elevation": 3078,
    "location": "Kabupaten Kuningan & Majalengka, Jawa Barat",
    "island": "Pulau Jawa",
    "difficulty": "Mahir",
    "recommendedDays": "2 Hari 1 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://bookingciremai.menlhk.go.id (TN Gunung Ciremai)",
    "simaksiRequirements": [
      "Booking Online TNGC",
      "KTP/Identitas Asli",
      "Surat Keterangan Dokter",
      "Bawa Sampah Turun Kembali"
    ],
    "image": "/images/mountains/ciremai.jpg",
    "description": "Atap tertinggi di Jawa Barat (3.078 mdpl) yang berdiri mandiri (soliter). Memiliki kawah ganda menganga spektakuler, panorama sunrise Laut Jawa di utara, serta jalur pendakian legendaris Apuy, Palutungan, dan Linggajati dengan tanjakan Bapa Tere yang menantang mental.",
    "bestSeason": "Mei - Oktober",
    "weather": {
      "tempSummitMin": 5,
      "tempSummitMax": 16,
      "windKmh": 32,
      "humidity": 80,
      "rainChancePercent": 22,
      "hypothermiaRisk": "Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Balai TN Gunung Ciremai Kuningan",
      "phone": "+62 232-613-158",
      "sarLocal": "SAR Kuningan / BPBD Majalengka",
      "nearestHospital": "RSUD 45 Kuningan / RSUD Majalengka"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Cirebon Prujakan (CNP) - 35 km",
        "Stasiun Cirebon Kejaksan (CN) - 38 km"
      ],
      "nearestTerminals": [
        "Terminal Harjamukti Cirebon",
        "Terminal Kertawangunan Kuningan"
      ],
      "options": [
        {
          "name": "Via Stasiun Cirebon ke Apuy Majalengka",
          "nearestCity": "Cirebon / Majalengka",
          "startingHub": "Stasiun Cirebon",
          "steps": [
            {
              "from": "Stasiun Cirebon",
              "to": "Terminal Maja Majalengka",
              "vehicle": "Elf jurusan Cikijing/Maja",
              "fare": "Rp 25.000",
              "duration": "±1.5 jam"
            },
            {
              "from": "Terminal Maja",
              "to": "Basecamp Berod Apuy",
              "vehicle": "Pick-up ojek carter",
              "fare": "Rp 25.000 / orang",
              "duration": "±30 menit"
            }
          ],
          "totalEstFare": "Rp 50.000 / orang",
          "totalEstTime": "±2 jam",
          "tips": "Pilihan jalur tercepat dan paling ramah pemula di Ciremai adalah via Apuy."
        }
      ]
    },
    "trails": [
      {
        "id": "apuy",
        "name": "Jalur Apuy Majalengka (Jalur Paling Populer)",
        "basecamp": "Desa Argamukti, Argapura, Majalengka (1.250 mdpl)",
        "distanceKm": 7.2,
        "avgHoursAscent": 7,
        "difficulty": "Menengah",
        "waterAvailability": "Terbatas",
        "popularCamps": [
          "Pos 5 Sanghyang Rangkah (2.600 mdpl)",
          "Goa Walet (2.950 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Berod Apuy",
            "elevation": 1250,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Gerbang pos perizinan"
          },
          {
            "name": "Pos 1 Arban",
            "elevation": 1600,
            "distanceKm": 1.8,
            "estHours": 1.2,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan pinus teratur"
          },
          {
            "name": "Pos 2 Tegal Pasang",
            "elevation": 1950,
            "distanceKm": 3.2,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Hutan tropis lembap"
          },
          {
            "name": "Pos 3 Tegal Masawa",
            "elevation": 2200,
            "distanceKm": 4.5,
            "estHours": 3.8,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Tanjakan akar tanah"
          },
          {
            "name": "Pos 4 Tegal Jamuju",
            "elevation": 2450,
            "distanceKm": 5.5,
            "estHours": 5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Vegetasi pohon cantigi"
          },
          {
            "name": "Pos 5 Sanghyang Rangkah",
            "elevation": 2600,
            "distanceKm": 6.2,
            "estHours": 6,
            "hasWater": true,
            "waterNote": "Mata air pipa musiman",
            "isCampsite": true,
            "terrain": "Area camp luas terlindung"
          },
          {
            "name": "Goa Walet",
            "elevation": 2950,
            "distanceKm": 6.8,
            "estHours": 6.5,
            "hasWater": true,
            "waterNote": "Tetesan air goa walet",
            "isCampsite": true,
            "terrain": "Cekungan batu dekat bibir kawah"
          },
          {
            "name": "Puncak Kawah Sunan Mataram",
            "elevation": 3078,
            "distanceKm": 7.2,
            "estHours": 7,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Bibir kawah raksasa atap Jawa Barat"
          }
        ]
      }
    ]
  },

  {
    "id": "argapura",
    "name": "Gunung Argapura (Argopuro)",
    "elevation": 3088,
    "location": "Kabupaten Probolinggo, Jember, & Situbondo, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Mahir",
    "recommendedDays": "4 Hari 3 Malam / 5 Hari 4 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://bbksdajatim.org / Registrasi BKSDA Baderan & Bremi",
    "simaksiRequirements": [
      "KTP Asli",
      "Surat Sehat Dokter",
      "Peralatan Ekspedisi Long-Trail",
      "Logistik Minimal 4 Hari"
    ],
    "image": "/images/mountains/argapura.jpg",
    "description": "Memiliki jalur pendakian terpanjang di Pulau Jawa (mencapai 40-45 km) melintasi Suaka Margasatwa Dataran Tinggi Yang. Terkenal dengan pesona Danau Taman Hidup, padang sabana Cikasur yang menghijau dengan selada air segar, serta situs megalitikum Puncak Rengganis dan legenda Dewi Rengganis.",
    "bestSeason": "Mei - Oktober",
    "weather": {
      "tempSummitMin": 3,
      "tempSummitMax": 16,
      "windKmh": 28,
      "humidity": 82,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Sangat Tinggi"
    },
    "emergencyContact": {
      "basecampName": "Resor KSDA Baderan & Bremi",
      "phone": "+62 823-3112-4400",
      "sarLocal": "SAR Jember & BPBD Situbondo",
      "nearestHospital": "RSUD Besuki Situbondo / RSUD Waluyo Jati Kraksaan"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Probolinggo (PB) - 50 km",
        "Stasiun Jember (JR) - 65 km"
      ],
      "nearestTerminals": [
        "Terminal Besuki Situbondo",
        "Terminal Bayuangga Probolinggo"
      ],
      "options": [
        {
          "name": "Lintas Baderan ke Bremi",
          "nearestCity": "Besuki Situbondo / Probolinggo",
          "startingHub": "Terminal Besuki Situbondo",
          "steps": [
            {
              "from": "Terminal Besuki",
              "to": "Basecamp Baderan",
              "vehicle": "Angkot / Ojek Desa",
              "fare": "Rp 25.000",
              "duration": "±45 menit"
            }
          ],
          "totalEstFare": "Rp 25.000 / orang",
          "totalEstTime": "±45 menit",
          "tips": "Paling ideal mendaki lintas: Naik via Baderan (Situbondo) dan turun via Bremi (Probolinggo)."
        }
      ]
    },
    "trails": [
      {
        "id": "baderan-bremi",
        "name": "Jalur Lintas Baderan - Bremi (Jalur Terpanjang Jawa)",
        "basecamp": "Desa Baderan, Sumbermalang, Situbondo (780 mdpl)",
        "distanceKm": 42,
        "avgHoursAscent": 28,
        "difficulty": "Mahir",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Mata Air 1 (1.800 mdpl)",
          "Cikasur (2.200 mdpl)",
          "Cisentor (2.400 mdpl)",
          "Danau Taman Hidup (1.980 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Baderan",
            "elevation": 780,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Pos KSDA Baderan"
          },
          {
            "name": "Mata Air 1",
            "elevation": 1800,
            "distanceKm": 11,
            "estHours": 5,
            "hasWater": true,
            "waterNote": "Mata air sungai kecil",
            "isCampsite": true,
            "terrain": "Hutan pinus dan semak"
          },
          {
            "name": "Mata Air 2",
            "elevation": 2000,
            "distanceKm": 16,
            "estHours": 7.5,
            "hasWater": true,
            "waterNote": "Mata air jernih",
            "isCampsite": true,
            "terrain": "Perbukitan landai"
          },
          {
            "name": "Sabana Cikasur",
            "elevation": 2200,
            "distanceKm": 21,
            "estHours": 10,
            "hasWater": true,
            "waterNote": "Sungai jernih berlimpah selada air",
            "isCampsite": true,
            "terrain": "Padang sabana luas bekas landasan pesawat terbang Belanda"
          },
          {
            "name": "Cisentor",
            "elevation": 2400,
            "distanceKm": 28,
            "estHours": 14,
            "hasWater": true,
            "waterNote": "Pertemuan aliran sungai jernih",
            "isCampsite": true,
            "terrain": "Lembah camp pertigaan menuju Puncak Rengganis dan Argopuro"
          },
          {
            "name": "Puncak Rengganis & Puncak Argapura",
            "elevation": 3088,
            "distanceKm": 34,
            "estHours": 18,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Situs bebatuan candi kuno dan puncak tertinggi Argapura"
          },
          {
            "name": "Danau Taman Hidup",
            "elevation": 1980,
            "distanceKm": 38,
            "estHours": 23,
            "hasWater": true,
            "waterNote": "Danau vulkanik luas indah",
            "isCampsite": true,
            "terrain": "Danau mistis berkabut dikelilingi hutan lumut basah"
          },
          {
            "name": "Basecamp Bremi",
            "elevation": 950,
            "distanceKm": 42,
            "estHours": 28,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Perkebunan teh dan perkampungan Bremi Probolinggo"
          }
        ]
      }
    ]
  },

  {
    "id": "ijen",
    "name": "Gunung Ijen (Kawah Ijen)",
    "elevation": 2769,
    "location": "Kabupaten Banyuwangi & Bondowoso, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Pemula",
    "recommendedDays": "1 Hari (Tektok Dini Hari / Sunrise Hike)",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://tiket.bbksdajatim.org (TWA Kawah Ijen)",
    "simaksiRequirements": [
      "Booking Online BKSDA",
      "KTP Asli",
      "Surat Sehat Dokter",
      "Masker Gas Respirator Belerang Wajib"
    ],
    "image": "/images/mountains/ijen.jpg",
    "description": "Gunung wisata ramah pemula kelas dunia di ujung timur Jawa. Terkenal dengan fenomena api biru (Blue Fire) alami yang hanya ada dua di dunia, danau kawah asam toska terbesar di dunia, serta jalur pendakian jalan tanah lebar yang sangat terawat dan bersahabat untuk pemula.",
    "bestSeason": "Juli - Oktober",
    "weather": {
      "tempSummitMin": 8,
      "tempSummitMax": 20,
      "windKmh": 24,
      "humidity": 74,
      "rainChancePercent": 15,
      "hypothermiaRisk": "Rendah"
    },
    "emergencyContact": {
      "basecampName": "Pos Paltuding TWA Kawah Ijen",
      "phone": "+62 813-3399-5500",
      "sarLocal": "SAR Banyuwangi & BKSDA Wilayah V Banyuwangi",
      "nearestHospital": "RSUD Blambangan Banyuwangi"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Karangasem / Banyuwangi Kota (BWI) - 32 km",
        "Stasiun Ketapang (KTG) - 40 km"
      ],
      "nearestTerminals": [
        "Terminal Brawijaya Banyuwangi",
        "Terminal Karangente"
      ],
      "options": [
        {
          "name": "Via Stasiun Banyuwangi Kota ke Paltuding",
          "nearestCity": "Banyuwangi",
          "startingHub": "Stasiun Banyuwangi Kota (BWI)",
          "steps": [
            {
              "from": "Stasiun Banyuwangi Kota",
              "to": "Pos Paltuding Ijen",
              "vehicle": "Mobil Troper / Jeep Wisata Ijen",
              "fare": "Rp 75.000 / orang",
              "duration": "±1 jam 15 menit"
            }
          ],
          "totalEstFare": "Rp 75.000 / orang",
          "totalEstTime": "±1 jam 15 menit",
          "tips": "Berangkat pukul 00:30 tengah malam dari kota Banyuwangi untuk mengejar fenomena Blue Fire sebelum subuh."
        }
      ]
    },
    "trails": [
      {
        "id": "paltuding",
        "name": "Jalur Paltuding (Jalur Utama Wisata)",
        "basecamp": "Pos Paltuding, Licin, Banyuwangi (1.850 mdpl)",
        "distanceKm": 3.8,
        "avgHoursAscent": 2.5,
        "difficulty": "Pemula",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Pos Bundar / Paltuding Camp"
        ],
        "waypoints": [
          {
            "name": "Pos Paltuding Basecamp",
            "elevation": 1850,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": true,
            "terrain": "Gerbang tiket, warung, dan toilet bersih"
          },
          {
            "name": "Pos Bundar (Kantin Penambang)",
            "elevation": 2250,
            "distanceKm": 2,
            "estHours": 1.2,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Jalan tanah lebar menanjak mulus"
          },
          {
            "name": "Bibir Kawah Ijen",
            "elevation": 2386,
            "distanceKm": 3.2,
            "estHours": 2,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Punggung kawah pemandangan danau asam toska"
          },
          {
            "name": "Puncak Ijen (Puncak Merapi Ijen)",
            "elevation": 2769,
            "distanceKm": 3.8,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Titik tertinggi tepi kaldera Ijen"
          }
        ]
      }
    ]
  },

  {
    "id": "pundak",
    "name": "Gunung Pundak",
    "elevation": 1585,
    "location": "Kecamatan Pacet, Kabupaten Mojokerto, Jawa Timur",
    "island": "Pulau Jawa",
    "difficulty": "Pemula",
    "recommendedDays": "1 Hari (Tektok) / 2 Hari 1 Malam",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "https://sipenerang.tahuraradensoerjo.jatimprov.go.id (Tahura R. Soerjo)",
    "simaksiRequirements": [
      "Booking Online Tahura Raden Soerjo",
      "KTP/Kartu Pelajar",
      "Registrasi di Pos Claket/Pacet"
    ],
    "image": "/images/mountains/pundak.jpg",
    "description": "Gunung favorit pemula dan pendakian keluarga di lereng utara Gunung Welirang. Menawarkan padang savana ilalang terbuka di puncaknya dengan waktu tempuh hanya 1.5 - 2 jam, view gagah Gunung Welirang dan Penanggungan, serta fasilitas jalur yang ramah anak dan pemula.",
    "bestSeason": "Sepanjang Tahun (Kecuali cuaca ekstrem badai)",
    "weather": {
      "tempSummitMin": 14,
      "tempSummitMax": 24,
      "windKmh": 18,
      "humidity": 75,
      "rainChancePercent": 20,
      "hypothermiaRisk": "Rendah"
    },
    "emergencyContact": {
      "basecampName": "Pos Tahura Pacet Claket",
      "phone": "+62 812-3000-8789",
      "sarLocal": "SAR Mojokerto / Tahura R Soerjo",
      "nearestHospital": "RSUD Sumberglagah Pacet Mojokerto"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Mojokerto (MR) - 32 km"
      ],
      "nearestTerminals": [
        "Terminal Kertajaya Mojokerto"
      ],
      "options": [
        {
          "name": "Via Kota Mojokerto / Pacet",
          "nearestCity": "Pacet Mojokerto",
          "startingHub": "Terminal Kertajaya Mojokerto",
          "steps": [
            {
              "from": "Terminal Kertajaya",
              "to": "Pasar Pacet",
              "vehicle": "Angkutan Pedesaan / Bus Mikro",
              "fare": "Rp 15.000",
              "duration": "±45 menit"
            },
            {
              "from": "Pasar Pacet",
              "to": "Basecamp Pundak Claket",
              "vehicle": "Ojek Lokal",
              "fare": "Rp 15.000",
              "duration": "±15 menit"
            }
          ],
          "totalEstFare": "Rp 30.000 / orang",
          "totalEstTime": "±1 jam",
          "tips": "Sangat cocok untuk pendaki pemula yang ingin camping santai akhir pekan."
        }
      ]
    },
    "trails": [
      {
        "id": "claket",
        "name": "Jalur Claket Pacet",
        "basecamp": "Dusun Claket, Pacet, Mojokerto (1.100 mdpl)",
        "distanceKm": 2.5,
        "avgHoursAscent": 1.8,
        "difficulty": "Pemula",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Puncak Savana Pundak (1.585 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp Claket",
            "elevation": 1100,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "isCampsite": false,
            "terrain": "Gerbang pos tiket dan warung"
          },
          {
            "name": "Pos 1 Hutan Pinus",
            "elevation": 1250,
            "distanceKm": 0.9,
            "estHours": 0.5,
            "hasWater": true,
            "waterNote": "Mata air pipa jernih",
            "isCampsite": false,
            "terrain": "Hutan pinus teduh landai"
          },
          {
            "name": "Pos 2 Batas Savana",
            "elevation": 1420,
            "distanceKm": 1.8,
            "estHours": 1.2,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalan tanah dengan trap tangga alami"
          },
          {
            "name": "Puncak Padang Ilalang Pundak",
            "elevation": 1585,
            "distanceKm": 2.5,
            "estHours": 1.8,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Padang rumput datar terbuka dengan view Gunung Welirang"
          }
        ]
      }
    ]
  },
  {
    "id": "munara",
    "name": "Gunung Munara (Bukit Munara Rumpin)",
    "elevation": 390,
    "location": "Desa Kampung Sawah, Kecamatan Rumpin, Kabupaten Bogor, Jawa Barat",
    "island": "Pulau Jawa",
    "difficulty": "Pemula",
    "recommendedDays": "1 Hari (Tektok Santai 2-3 Jam / Camping 2D1N)",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "Registrasi Tiket On-site Basecamp Kampung Sawah Rumpin (Buka 24 Jam)",
    "simaksiRequirements": [
      "KTP / Identitas Pengunjung",
      "Tiket Masuk Wisata Rp 10.000 / orang",
      "Biaya Camping Rp 5.000 / orang (jika menginap)",
      "Retribusi Parkir Rp 10.000",
      "Iuran Kebersihan / Keramat Rp 2.000",
      "Dilarang Membuang Sampah Sembarangan"
    ],
    "image": "/images/mountains/munara.jpg",
    "description": "Bukit batu andesit purba setinggi 390 mdpl di barat daya Kecamatan Rumpin, Bogor (lebih dekat diakses dari Depok, Serpong, dan Jakarta Selatan). Meski jalur trekkingnya tergolong pendek dengan waktu tempuh 1 - 1.5 jam, jalurnya menawarkan sensasi hiking sejati dengan lorong labirin batu raksasa alami yang eksotis, pohon purba berakar gantung spektakuler, tanjakan terjal yang memompa stamina, serta situs petilasan keramat (Goa Sultan Hasanuddin Banten, Goa Soekarno, Telapak Kaki Kabayan, & Batu Adzan) berlatar panorama 360 derajat lanskap hijau Bogor dan Jabodetabek.",
    "bestSeason": "Sepanjang Tahun (Disarankan pagi 06:00 untuk sunrise atau sore 15:30 untuk sunset)",
    "weather": {
      "tempSummitMin": 22,
      "tempSummitMax": 31,
      "windKmh": 14,
      "humidity": 78,
      "rainChancePercent": 25,
      "hypothermiaRisk": "Rendah"
    },
    "emergencyContact": {
      "basecampName": "Pos Wisata Alam Gunung Munara Rumpin",
      "phone": "+62 857-7100-2938",
      "sarLocal": "BPBD Kabupaten Bogor / Damcar Rumpin",
      "nearestHospital": "Puskesmas Rumpin Bogor / RS Hermina Serpong"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Cisauk (CSK) - 22 km",
        "Stasiun Serpong (SRP) - 23 km",
        "Stasiun Parung Panjang - 20 km"
      ],
      "nearestTerminals": [
        "Pasar Rumpin Bogor",
        "Terminal Parung Bogor"
      ],
      "options": [
        {
          "name": "Rute KRL via Stasiun Cisauk / Serpong ke Rumpin",
          "nearestCity": "Serpong / Parung / Bogor",
          "startingHub": "Stasiun Cisauk / Serpong",
          "steps": [
            {
              "from": "Stasiun Cisauk / Serpong",
              "to": "Pasar Rumpin",
              "vehicle": "Angkutan Pedesaan / Taksi Online",
              "fare": "Rp 25.000 - Rp 35.000",
              "duration": "±45 menit"
            },
            {
              "from": "Pasar Rumpin",
              "to": "Basecamp Kampung Sawah Munara",
              "vehicle": "Ojek Lokal Rumpin",
              "fare": "Rp 15.000",
              "duration": "±15 menit"
            }
          ],
          "totalEstFare": "Rp 40.000 - Rp 50.000 / orang",
          "totalEstTime": "±1 jam",
          "carterOption": {
            "vehicle": "Mobil Pribadi / Carter Pickup",
            "fare": "Rp 150.000 / rombongan",
            "capacity": "6-7 orang",
            "notes": "Akses jalan aspal via Ciseeng atau Pasar Rumpin langsung ke parkiran basecamp"
          },
          "tips": "Parkir kendaraan tersedia luas di basecamp. Mulai mendaki pagi hari untuk menghindari terik matahari."
        }
      ]
    },
    "trails": [
      {
        "id": "kampung-sawah-munara",
        "name": "Jalur Kampung Sawah - Puncak Munara (Puncak Batu Belah)",
        "basecamp": "Desa Kampung Sawah, Kec. Rumpin, Bogor (80 mdpl)",
        "distanceKm": 3.2,
        "avgHoursAscent": 1.3,
        "difficulty": "Pemula",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Camp Plataran Puncak Munara (390 mdpl)",
          "Area Shelter Pohon Raksasa (160 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Basecamp & Gerbang Hutan Bambu",
            "elevation": 80,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "waterNote": "Warung, toilet, musala, dan parkiran di basecamp",
            "isCampsite": false,
            "terrain": "Jalur tanah landai dengan deretan bambu melengkung menyerupai gapura alami"
          },
          {
            "name": "Pohon Purba Berakar Gantung & Prasasti",
            "elevation": 160,
            "distanceKm": 0.8,
            "estHours": 0.35,
            "hasWater": true,
            "waterNote": "Warung istirahat warga",
            "isCampsite": false,
            "terrain": "Pohon raksasa berakar gantung spektakuler dengan situs prasasti petilasan"
          },
          {
            "name": "Labirin Batu Raksasa",
            "elevation": 240,
            "distanceKm": 1.6,
            "estHours": 0.7,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Lorong sempit di antara himpitan dua bongkahan batu andesit monolit raksasa alami"
          },
          {
            "name": "Goa Petilasan Sultan Hasanuddin & Goa Soekarno",
            "elevation": 310,
            "distanceKm": 2.3,
            "estHours": 0.95,
            "hasWater": true,
            "waterNote": "Warung warga & shelter",
            "isCampsite": true,
            "terrain": "Situs petilasan sejarah dengan Telapak Kaki Kabayan dan Batu Adzan"
          },
          {
            "name": "Dinding Webbing & Puncak Munara (Batu Belah)",
            "elevation": 390,
            "distanceKm": 3.2,
            "estHours": 1.3,
            "hasWater": true,
            "waterNote": "Warung kopi puncak tersedia",
            "isCampsite": true,
            "terrain": "Puncak tebing batu bertali webbing dengan panorama 360 derajat memukau"
          }
        ]
      }
    ]
  },
  {
    "id": "manglayang",
    "name": "Gunung Manglayang (Bandung Timur)",
    "elevation": 1827,
    "location": "Kecamatan Cilengkrang & Cileunyi (Kab. Bandung) / Tanjungsari (Kab. Sumedang), Jawa Barat",
    "island": "Pulau Jawa",
    "difficulty": "Menengah",
    "recommendedDays": "1 Hari (Tektok 4-5 Jam / Camping 2D1N)",
    "statusJalur": "Buka Normal",
    "pvmbgLevel": "Level I (Normal)",
    "simaksiPortal": "Registrasi On-site Wisata Alam Batu Kuda / Basecamp Barubeureum",
    "simaksiRequirements": [
      "KTP / Kartu Identitas Asli",
      "Tiket Masuk Wisata Rp 15.000 / orang",
      "Tiket Camping Rp 20.000 / orang (jika berkemah)",
      "Retribusi Parkir Rp 5.000 - Rp 10.000",
      "Wajib Membawa Kantong Sampah Sendiri"
    ],
    "image": "/images/mountains/manglayang.jpg",
    "description": "Gunung strato vulkanik megah setinggi 1.827 mdpl (berdasarkan peta resmi RBI Badan Informasi Geospasial / populer disebut 1.818 mdpl) yang menjulang anggun di timur cekungan Bandung. Berfungsi sebagai menara air alami pembawa berkah air bersih bagi jutaan warga melalui sungai-sungai berlimpah (Ci Beusi, Ci Panjalu, Ci Waru, dll). Sejak era kerajaan kuno telah menyandang predikat kabuyutan suci, diabadikan dalam naskah daun lontar abad ke-15 oleh bangsawan penjelajah Kerajaan Pajajaran Bujangga Manik: 'Sadiri aing ta inya... itu ta Bukit Langlayang, ti barat na Palasari'. Memiliki legenda megalitik Batu Kuda peninggalan Prabu Eyang Layang Kusumah, keindahan hutan pinus, pesona samudera awan di Bukit Papanggungan, serta jalur vertikal akar pohon legendaris di Barubeureum.",
    "bestSeason": "Mei - Oktober (Musim Kemarau)",
    "weather": {
      "tempSummitMin": 15,
      "tempSummitMax": 24,
      "windKmh": 18,
      "humidity": 82,
      "rainChancePercent": 25,
      "hypothermiaRisk": "Rendah"
    },
    "emergencyContact": {
      "basecampName": "Pos Pengelola Wisata Alam Batu Kuda Perhutani",
      "phone": "+62 821-2099-3144",
      "sarLocal": "Basarnas Kantor SAR Bandung & Komunitas Pendaki Gunung Bandung (KPGB)",
      "nearestHospital": "RSUD Ujungberung Kota Bandung / RS AMC Cileunyi"
    },
    "transport": {
      "nearestStations": [
        "Stasiun Cimekar (Cikimekar) - 8 km",
        "Stasiun KRL Bandung / Gedebage",
        "Stasiun Kereta Cepat Tegalluar - 12 km"
      ],
      "nearestTerminals": [
        "Terminal Cicaheum Kota Bandung",
        "Terminal Cileunyi Kabupaten Bandung"
      ],
      "options": [
        {
          "name": "Rute Angkutan Kota / KRL via Cibiru ke Batu Kuda",
          "nearestCity": "Bandung Timur / Cibiru",
          "startingHub": "Terminal Cicaheum / Bundaran Cibiru",
          "steps": [
            {
              "from": "Terminal Cicaheum",
              "to": "Bundaran Cibiru / Cipadung",
              "vehicle": "Angkot Jurusan Cicaheum - Cileunyi",
              "fare": "Rp 8.000",
              "duration": "±25 menit"
            },
            {
              "from": "Cipadung / Palasari",
              "to": "Pintu Gerbang Wisata Batu Kuda",
              "vehicle": "Ojek Pangkalan / Ojek Online",
              "fare": "Rp 15.000 - Rp 20.000",
              "duration": "±20 menit"
            }
          ],
          "totalEstFare": "Rp 25.000 - Rp 30.000 / orang",
          "totalEstTime": "±45 menit",
          "carterOption": {
            "vehicle": "Mobil Pribadi / Taksi Online",
            "fare": "Rp 60.000 - Rp 80.000 / mobil",
            "capacity": "4-5 orang",
            "notes": "Akses aspal mulus menanjak langsung ke area parkir luas Batu Kuda"
          },
          "tips": "Bumi perkemahan Batu Kuda memiliki fasilitas lengkap (toilet bersih, warung 24 jam, dan musala)."
        }
      ]
    },
    "trails": [
      {
        "id": "batu-kuda-manglayang",
        "name": "Jalur Batu Kuda (Rute Wisata Alam & Hutan Pinus)",
        "basecamp": "Desa Cibiru Wetan, Cileunyi / Cilengkrang (1.150 mdpl)",
        "distanceKm": 5.4,
        "avgHoursAscent": 2.5,
        "difficulty": "Menengah",
        "waterAvailability": "Melimpah",
        "popularCamps": [
          "Bumi Perkemahan Batu Kuda (1.180 mdpl)",
          "Bukit Papanggungan (1.450 mdpl)",
          "Plataran Puncak Utama Manglayang (1.827 mdpl)"
        ],
        "waypoints": [
          {
            "name": "Pintu Masuk Wisata Batu Kuda",
            "elevation": 1150,
            "distanceKm": 0,
            "estHours": 0,
            "hasWater": true,
            "waterNote": "Toilet, musala, warung makan, dan sumber air melimpah",
            "isCampsite": true,
            "terrain": "Hutan pinus asri nan teduh dengan jalan setapak batu tertata"
          },
          {
            "name": "Situs Megalitik Batu Kuda",
            "elevation": 1200,
            "distanceKm": 0.7,
            "estHours": 0.3,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Batu andesit unik menyerupai kepala kuda legenda Prabu Layang Kusumah"
          },
          {
            "name": "Bukit Papanggungan (Spot Samudera Awan)",
            "elevation": 1450,
            "distanceKm": 2.2,
            "estHours": 1.1,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Punggungan terbuka dengan panorama spektakuler matahari terbit dan Kota Bandung"
          },
          {
            "name": "Tanjakan Akar Pinus",
            "elevation": 1650,
            "distanceKm": 3.8,
            "estHours": 1.9,
            "hasWater": false,
            "isCampsite": false,
            "terrain": "Jalur tanah terjal dengan jalinan akar pohon pinus sebagai pijakan"
          },
          {
            "name": "Puncak Utama Gunung Manglayang",
            "elevation": 1827,
            "distanceKm": 5.4,
            "estHours": 2.5,
            "hasWater": false,
            "isCampsite": true,
            "terrain": "Puncak rimbun pepohonan dengan tugu triangulasi dan makam kehormatan kuno"
          }
        ]
      }
    ]
  },
  {
    id: 'leuser',
    name: 'Gunung Leuser',
    elevation: 3404,
    location: 'Kabupaten Gayo Lues & Aceh Selatan, Provinsi Aceh',
    island: 'Pulau Sumatera',
    difficulty: 'Ekstrem',
    recommendedDays: '10 - 14 Hari PP (Ekspedisi Rimba Terpanjang Indonesia)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Balai Besar Taman Nasional Gunung Leuser (BBTNGL) & Kantor Resort Kedah / SPTN III Blangkejeren',
    simaksiRequirements: [
      'Surat Permohonan SIMAKSI resmi ke Balai Besar TNGL (BBTNGL) / Kantor Resort Kedah',
      'Fotokopi KTP / Paspor dan Surat Keterangan Sehat dari dokter asli (maksimal H-3)',
      'Wajib didampingi Pemandu (Guide) dan Porter lokal berlisensi resmi Desa Kedah',
      'Surat pernyataan mematuhi peraturan konservasi Taman Nasional & SOP Zero Waste',
      'Pengecekan perlengkapan ekspedisi rimba, navigasi GPS/kompas, P3K lengkap, dan logistik minimal 12 - 14 hari'
    ],
    image: '/images/mountains/leuser.jpg',
    description: 'Gunung dengan rute ekspedisi rimba terpanjang, paling menantang, dan terliar di Indonesia (±102 km PP menembus 47 km hutan hujan primer perawan). Terletak di jantung Kawasan Ekosistem Leuser (Situs Warisan Dunia UNESCO) yang menjadi suaka terakhir di bumi bagi empat satwa langka terancam punah secara berdampingan: Orangutan Sumatera (Pongo abelii), Harimau Sumatera, Badak Sumatera, dan Gajah Sumatera. Jalur pendakian menyajikan lanskap lembah Alas purba, lumut gantung tebal, padang savana basah Kolam Badak, serta tiga puncak utama: Puncak Leuser (3.119 mdpl), Puncak Loser (3.404 mdpl), dan Puncak Tanpa Nama (3.466 mdpl).',
    bestSeason: 'Februari - Juli & September (Periode Curah Hujan Terendah di Dataran Tinggi Gayo)',
    weather: {
      tempSummitMin: 3,
      tempSummitMax: 13,
      windKmh: 26,
      humidity: 92,
      rainChancePercent: 35,
      hypothermiaRisk: 'Sangat Tinggi'
    },
    emergencyContact: {
      basecampName: 'Kantor Resort Kedah TNGL / Rain Forest Lodge Kedah (Pemandu Mr. Jali)',
      phone: '0813-6058-2931 / 0822-7206-8899',
      sarLocal: 'Pos SAR Kutacane / Basarnas Banda Aceh (0651-21324 / Call Center 115)',
      nearestHospital: 'RSUD Muhammad Ali Kasim Gayo Lues (Jl. Poros Blangkejeren - Kutacane) & Puskesmas Blangjerango'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Kualanamu Medan (KNO) - Hub Utama Transit Penerbangan',
        'Bandara Rembele Takengon Bener Meriah (TXE) - Hub Penerbangan Domestik Perintis'
      ],
      nearestTerminals: [
        'Terminal Terpadu Amplas Medan',
        'Terminal Blangkejeren (Gayo Lues)',
        'Pool Travel Antar Lintas Gayo Medan'
      ],
      options: [
        {
          name: 'Rute Medan (KNO) -> Kutacane / Takengon -> Blangkejeren -> Desa Kedah',
          nearestCity: 'Medan, Kutacane, dan Blangkejeren (Gayo Lues)',
          startingHub: 'Bandara Kualanamu Medan (KNO) / Kota Medan',
          steps: [
            {
              from: 'Bandara Kualanamu (KNO)',
              to: 'Pool Travel Medan - Kutacane / Blangkejeren (Jl. Sisingamangaraja Medan)',
              vehicle: 'Kereta Bandara Railink / Taksi Online',
              fare: 'Rp 20.000 - Rp 50.000 / orang',
              duration: '45 menit',
              notes: 'Pemberangkatan travel banyak beroperasi di sepanjang Jl. Sisingamangaraja Medan'
            },
            {
              from: 'Pool Travel Medan',
              to: 'Kota Blangkejeren (Kabupaten Gayo Lues)',
              vehicle: 'Travel Eksekutif Toyota HiAce / Kijang Innova (Jurusan Medan - Kutacane - Blangkejeren)',
              fare: 'Rp 170.000 - Rp 230.000 / orang',
              duration: '9 - 11 jam',
              notes: 'Melintasi jalan berkelok Bukit Barisan Tanah Karo, Berastagi, dan lembah Alas'
            },
            {
              from: 'Terminal Blangkejeren',
              to: 'Basecamp Desa Penosan Sepakat / Kedah (Kec. Blangjerango)',
              vehicle: 'Mobil Angkutan Pedesaan / Ojek Pangkalan',
              fare: 'Rp 40.000 - Rp 60.000 / orang',
              duration: '40 menit',
              notes: 'Tiba di homestay & registrasi simaksi di Kantor Resort Kedah TNGL'
            }
          ],
          totalEstFare: 'Rp 230.000 - Rp 340.000 / orang (sekali jalan)',
          totalEstTime: '±10 - 12 jam',
          carterOption: {
            vehicle: 'Mobil Carter 4x4 / Innova Khusus Rombongan Ekspedisi',
            fare: 'Rp 1.400.000 - Rp 1.900.000 / mobil',
            capacity: '5 - 6 orang + ransel ekspedisi besar',
            notes: 'Langsung antar jemput dari Bandara Kualanamu Medan ke pintu gerbang Rain Forest Lodge Kedah'
          },
          ojekOption: {
            fare: 'Rp 50.000 / orang',
            notes: 'Tersedia di pusat pasar Blangkejeren menuju Desa Kedah'
          },
          tips: 'Sangat disarankan menginap 1 malam di Basecamp Kedah (Rain Forest Lodge) untuk briefing keselamatan bersama guide lokal, repacking logistik 12 hari, dan verifikasi fisik sebelum masuk pintu rimba.'
        }
      ]
    },
    trails: [
      {
        id: 'kedah',
        name: 'Jalur Kedah (Blangjerango, Gayo Lues - Rute Resmi)',
        basecamp: 'Desa Penosan Sepakat / Kedah, Blangjerango (1.200 mdpl)',
        distanceKm: 51.0,
        avgHoursAscent: 48,
        difficulty: 'Ekstrem',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Angrik (Pos 3 - 2.150 mdpl)',
          'Camp Bivak 1 (Pos 4 - 2.420 mdpl)',
          'Camp Kolam Badak (2.780 mdpl)',
          'Bivak Kaleng (2.950 mdpl)',
          'Bivak Batu (3.100 mdpl)'
        ],
        waypoints: [
          {
            name: 'Basecamp Kedah / Rain Forest Lodge',
            elevation: 1200,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            isCampsite: true,
            terrain: 'Pemukiman dataran tinggi suku Gayo & pos registrasi TNGL'
          },
          {
            name: 'Pintu Rimba / Pos 1',
            elevation: 1450,
            distanceKm: 3.5,
            estHours: 1.5,
            hasWater: true,
            waterNote: 'Aliran sungai jernih batas kebun kopi',
            isCampsite: false,
            terrain: 'Perbatasan kebun kopi rakyat dengan gerbang hutan hujan primer'
          },
          {
            name: 'Camp Kayu Manis / Pos 2',
            elevation: 1820,
            distanceKm: 8.5,
            estHours: 4.0,
            hasWater: true,
            waterNote: 'Mata air anak sungai Alas',
            isCampsite: true,
            terrain: 'Hutan tropis lebat dengan pohon raksasa meranti dan liana rotan'
          },
          {
            name: 'Camp Angrik / Pos 3',
            elevation: 2150,
            distanceKm: 14.5,
            estHours: 7.5,
            hasWater: true,
            waterNote: 'Hulu sungai jernih pegunungan',
            isCampsite: true,
            terrain: 'Hutan lumut pegunungan (montane forest) lembap dan anggrek liar'
          },
          {
            name: 'Bivak 1 / Pos 4 (Camp Kulit Manis)',
            elevation: 2420,
            distanceKm: 21.0,
            estHours: 12.0,
            hasWater: true,
            waterNote: 'Rembesan tebing lumut',
            isCampsite: true,
            terrain: 'Jalur punggungan akar berkelok dengan vegetasi lumut gantung tebal'
          },
          {
            name: 'Puncak Kulit Manis / Pos 5',
            elevation: 2650,
            distanceKm: 27.5,
            estHours: 18.0,
            hasWater: false,
            isCampsite: false,
            terrain: 'Punggungan terbuka dengan jurang di kedua sisi dan view lembah Alas'
          },
          {
            name: 'Camp Kolam Badak (Lembah Alas)',
            elevation: 2780,
            distanceKm: 33.0,
            estHours: 23.0,
            hasWater: true,
            waterNote: 'Genangan kolam alami mata air tawar',
            isCampsite: true,
            terrain: 'Lembah savana basah dataran tinggi habitat purba badak & rusa'
          },
          {
            name: 'Bivak Kaleng (Camp Ekspedisi)',
            elevation: 2950,
            distanceKm: 39.5,
            estHours: 30.0,
            hasWater: true,
            waterNote: 'Mata air celah batu',
            isCampsite: true,
            terrain: 'Area shelter bersejarah bekas peninggalan ekspedisi penjelajah'
          },
          {
            name: 'Bivak Batu',
            elevation: 3100,
            distanceKm: 44.0,
            estHours: 36.0,
            hasWater: true,
            waterNote: 'Air rembesan celah batu cadas',
            isCampsite: true,
            terrain: 'Batas vegetasi alpine berupa semak cantigi kerdil dan batuan metamorf'
          },
          {
            name: 'Puncak Leuser',
            elevation: 3119,
            distanceKm: 47.5,
            estHours: 42.0,
            hasWater: false,
            isCampsite: false,
            terrain: 'Puncak bersejarah dengan pilar triangulasi beton kolonial'
          },
          {
            name: 'Puncak Loser (Titik Tertinggi Ekspedisi)',
            elevation: 3404,
            distanceKm: 51.0,
            estHours: 48.0,
            hasWater: false,
            isCampsite: false,
            terrain: 'Puncak tertinggi Pegunungan Leuser dengan panorama 360° samudera awan Pulau Sumatera'
          }
        ]
      }
    ]
  },
  {
    id: 'pakuan',
    name: 'Gunung Pakuan (Bogor)',
    elevation: 1287,
    location: 'Desa Cibadak, Sukamakmur, Kabupaten Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-Site Basecamp Situ Rawa Kembar (Situ Kembar Jonggol)',
    simaksiRequirements: [
      'KTP / Identitas Asli seluruh anggota rombongan',
      'Tiket Masuk & Pendakian Rp 25.000 / orang (Paket 3 Puncak Rp 30.000)',
      'Parkir Motor Rp 10.000, Mobil Rp 20.000',
      'Wajib membawa turun seluruh sampah kembali ke basecamp',
      'Menggunakan sepatu / sandal gunung bertapak grip baik',
      'Membawa jas hujan & lampu senter / headlamp jika kemalaman'
    ],
    image: '/images/mountains/pakuan.jpg',
    description: 'Gunung favorit pegiat alam di kawasan Sukamakmur, Jonggol, Bogor Timur dengan elevasi 1.287 mdpl. Termasuk rangkaian Seven Summits Bogor Timur, menyajikan keindahan danau Situ Rawa Kembar di basecamp, percabangan Curug Pakuan, hutan pinus, serta padang sabana terbuka dengan panorama spektakuler perbukitan Jonggol dan Gunung Gede-Pangrango.',
    bestSeason: 'Sepanjang Tahun (Terbaik Mei - Oktober saat cuaca cerah)',
    weather: {
      tempSummitMin: 18,
      tempSummitMax: 26,
      windKmh: 14,
      humidity: 78,
      rainChancePercent: 25,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Basecamp Situ Rawa Kembar (Rawa Sekond)',
      phone: '0857-1234-5678 / Pengelola Wisata Situ Kembar',
      sarLocal: 'BPBD & Damkar Kabupaten Bogor / Polsek Sukamakmur',
      nearestHospital: 'Puskesmas Sukamakmur 24 Jam / RSUD Cileungsi'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line',
        'Stasiun Nambo (NMB) - KRL Jalur Cibubur/Cileungsi'
      ],
      nearestTerminals: [
        'Terminal Cileungsi (Hub Bus AKAP & Angkot Jonggol)',
        'Terminal Baranangsiang Bogor',
        'Pasar / Terminal Jonggol'
      ],
      options: [
        {
          name: 'Rute Angkutan Umum via KRL Stasiun Bogor / Nambo & Angkot Sukamakmur',
          nearestCity: 'Cibubur / Bogor / Jonggol',
          startingHub: 'Stasiun Bogor / Stasiun Nambo / Terminal Cileungsi',
          steps: [
            {
              from: 'Stasiun Bogor / Terminal Baranangsiang',
              to: 'Pasar Citeureup / Simpang Sukamakmur',
              vehicle: 'Angkot 08 / 02 Jurusan Citeureup - Pasir Mukti',
              fare: 'Rp 10.000 - Rp 15.000',
              duration: '45 menit',
              notes: 'Tersedia rutin setiap 15 menit'
            },
            {
              from: 'Pasar Citeureup / Simpang Mengker Jonggol',
              to: 'Pasar Sukamakmur (Kantor Kecamatan)',
              vehicle: 'Angkutan Pedesaan / Elf Jurusan Jonggol - Sukamakmur',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Beroperasi sampai sore jam 16.30 WIB'
            },
            {
              from: 'Pasar Sukamakmur / Simpang Cibadak',
              to: 'Basecamp Situ Rawa Kembar (Gunung Pakuan)',
              vehicle: 'Ojek Pangkalan / Carter Pickup Warga',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '25 menit',
              notes: 'Jalanan pedesaan perbukitan aspal & bebatuan cor'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 65.000 / orang',
          totalEstTime: '±1.5 - 2 Jam perjalanan',
          carterOption: {
            vehicle: 'Mobil Pickup Bak / Carter APV Rombongan',
            fare: 'Rp 250.000 - Rp 350.000 / mobil PP',
            capacity: '8 - 10 orang',
            notes: 'Pemesanan langsung dari Pasar Citeureup atau Jonggol'
          },
          ojekOption: {
            fare: 'Rp 25.000 - Rp 30.000 / orang',
            notes: 'Pangkalan ojek di Simpang Desa Cibadak atau Pasar Sukamakmur'
          },
          tips: 'Untuk kendaraan roda dua atau roda empat pribadi dapat langsung parkir di Basecamp Situ Rawa Kembar dengan akses jalan cor. Jika hujan, harap berhati-hati di tanjakan bebatuan.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-situ-kembar',
        name: 'Jalur Situ Rawa Kembar (Sukamakmur)',
        basecamp: 'Basecamp Situ Rawa Kembar, Desa Cibadak, Sukamakmur, Bogor',
        distanceKm: 3.2,
        avgHoursAscent: 1.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Tepi Danau Situ Rawa Kembar',
          'Camp Punggung Sabana Pos 3',
          'Plataran Puncak Pakuan'
        ],
        waypoints: [
          {
            name: 'Basecamp Situ Rawa Kembar (Rawa Sekond)',
            elevation: 920,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air bersih melimpah, warung 24 jam, toilet & mushola',
            isCampsite: true,
            terrain: 'Area danau Situ Kembar, jalan bebatuan cor & warung warga'
          },
          {
            name: 'Pos 1 Pintu Rimba Hutan Pinus',
            elevation: 1020,
            distanceKm: 0.9,
            estHours: 0.5,
            hasWater: true,
            waterNote: 'Mata air pipa kebun warga',
            isCampsite: false,
            terrain: 'Perkebunan kopi, tegakan hutan pinus teduh, tanah landai'
          },
          {
            name: 'Pos 2 Percabangan Curug Pakuan',
            elevation: 1140,
            distanceKm: 1.8,
            estHours: 1.0,
            hasWater: true,
            waterNote: 'Aliran sungai bening menuju Curug Pakuan',
            isCampsite: false,
            terrain: 'Jalur tanah hutan berakar, tanjakan mulai rapat'
          },
          {
            name: 'Pos 3 Punggung Sabana Sukamakmur',
            elevation: 1230,
            distanceKm: 2.6,
            estHours: 1.4,
            hasWater: false,
            isCampsite: true,
            terrain: 'Punggung bukit terbuka dengan vegetasi ilalang sabana berangin'
          },
          {
            name: 'Puncak Gunung Pakuan (1.287 mdpl)',
            elevation: 1287,
            distanceKm: 3.2,
            estHours: 1.8,
            hasWater: false,
            isCampsite: true,
            terrain: 'Puncak perbukitan sabana 360°, tugu batu puncak, view Pegunungan Jonggol & Gede'
          }
        ]
      }
    ]
  },
  {
    id: 'batu-jonggol',
    name: 'Gunung Batu (Jonggol)',
    elevation: 875,
    location: 'Desa Sukaharja, Sukamakmur, Kabupaten Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok 3 Jam PP) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi Langsung On-site Basecamp Sukaharja (Gunung Batu)',
    simaksiRequirements: [
      'KTP / Identitas Asli seluruh pendaki',
      'Tiket Masuk & Pendakian Rp 15.000 - Rp 20.000 / orang',
      'Parkir Motor Rp 10.000, Mobil Rp 20.000',
      'Wajib membawa turun seluruh sampah',
      'Gunakan sarung tangan & sepatu trekking ber-grip (tebing batu curam)',
      'Dilarang mendaki ke puncak batuan saat hujan lebat atau badai petir'
    ],
    image: '/images/mountains/batu-jonggol.jpg',
    description: 'Bukit batu andesit monolit yang menjulang gagah setinggi 875 mdpl di kawasan Sukamakmur, Jonggol, Bogor Timur. Terkenal dengan tanjakan tebing batu cadas curam bertali karmantel/webbing yang memompa adrenalin, punggungan sempit dramatis, serta pemandangan spektakuler 360 derajat ke arah lembah hijau persawahan Jonggol dan perbukitan Bogor.',
    bestSeason: 'Sepanjang Tahun (Hindari saat hujan lebat karena batu licin)',
    weather: {
      tempSummitMin: 20,
      tempSummitMax: 29,
      windKmh: 16,
      humidity: 75,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Basecamp Resmi Gunung Batu Sukaharja',
      phone: '0858-9876-5432 / Pengelola Wisata Sukaharja',
      sarLocal: 'BPBD Kabupaten Bogor / Polsek Sukamakmur',
      nearestHospital: 'Puskesmas Sukamakmur 24 Jam / RSUD Cileungsi'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line',
        'Stasiun Nambo (NMB) - KRL Jalur Cileungsi'
      ],
      nearestTerminals: [
        'Terminal Cileungsi (Hub Bus AKAP & Angkot Jonggol)',
        'Pasar / Terminal Jonggol',
        'Terminal Baranangsiang Bogor'
      ],
      options: [
        {
          name: 'Rute Angkutan Umum via Cibubur / Cileungsi ke Sukamakmur',
          nearestCity: 'Cibubur / Jonggol / Bogor',
          startingHub: 'Terminal Cileungsi / Stasiun Nambo',
          steps: [
            {
              from: 'Terminal Cileungsi / Cibubur',
              to: 'Pasar Jonggol / Simpang Mengker',
              vehicle: 'Angkot Jurusan Cileungsi - Jonggol',
              fare: 'Rp 10.000 - Rp 15.000',
              duration: '40 menit',
              notes: 'Tersedia rutin setiap 15 menit'
            },
            {
              from: 'Pasar Jonggol / Simpang Mengker',
              to: 'Simpang Sukaharja Sukamakmur',
              vehicle: 'Angkutan Pedesaan / Elf Sukamakmur',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Beroperasi sampai sore pukul 16.30 WIB'
            },
            {
              from: 'Simpang Sukaharja',
              to: 'Basecamp Gunung Batu Sukaharja',
              vehicle: 'Ojek Pangkalan / Carter Pickup',
              fare: 'Rp 20.000 - Rp 30.000 / orang',
              duration: '20 menit',
              notes: 'Jalanan pedesaan aspal dan cor'
            }
          ],
          totalEstFare: 'Rp 45.000 - Rp 60.000 / orang',
          totalEstTime: '±1.5 - 2 Jam perjalanan',
          carterOption: {
            vehicle: 'Mobil Pickup Bak / Carter APV Rombongan',
            fare: 'Rp 250.000 - Rp 350.000 / mobil PP',
            capacity: '8 - 10 orang',
            notes: 'Pemesanan di Simpang Mengker atau Pasar Jonggol'
          },
          ojekOption: {
            fare: 'Rp 20.000 - Rp 25.000 / orang',
            notes: 'Tersedia di pangkalan simpang desa Sukaharja'
          },
          tips: 'Gunakan sarung tangan kain atau kulit untuk memudahkan cengkeraman saat memanjat tebing bertali webbing di 200 meter terakhir.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-sukaharja',
        name: 'Jalur Sukaharja (Jalur Utama Gunung Batu)',
        basecamp: 'Basecamp Sukaharja, Sukamakmur, Bogor',
        distanceKm: 2.1,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: [
          'Camp Ground Pos 2 Sukaharja',
          'Bawah Tebing Puncak Batu'
        ],
        waypoints: [
          {
            name: 'Basecamp Sukaharja (Pendaftaran)',
            elevation: 420,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah, warung makan, toilet',
            isCampsite: false,
            terrain: 'Pelataran parkir cor & gerbang pendakian warga'
          },
          {
            name: 'Pos 1 Saung Bambu / Pintu Rimba',
            elevation: 540,
            distanceKm: 0.6,
            estHours: 0.4,
            hasWater: true,
            waterNote: 'Warung minuman & kelapa muda warga',
            isCampsite: false,
            terrain: 'Perkebunan singkong dan hutan bambu teduh'
          },
          {
            name: 'Pos 2 Batas Vegetasi & Camp Ground',
            elevation: 690,
            distanceKm: 1.2,
            estHours: 0.8,
            hasWater: false,
            waterNote: 'Wajib bawa air mandiri dari basecamp',
            isCampsite: true,
            terrain: 'Area datar terbuka dengan ilalang dan pepohonan rindang'
          },
          {
            name: 'Pos 3 Tebing Webbing Dinding Cadas',
            elevation: 780,
            distanceKm: 1.7,
            estHours: 1.2,
            hasWater: false,
            isCampsite: false,
            terrain: 'Dinding tebing batu andesit miring 60°-80° bertali webbing pengaman'
          },
          {
            name: 'Puncak Gunung Batu (875 mdpl)',
            elevation: 875,
            distanceKm: 2.1,
            estHours: 1.5,
            hasWater: false,
            isCampsite: true,
            terrain: 'Punggung batu andesit sempit dengan jurang di sisi kiri-kanan, panorama 360° Jonggol'
          }
        ]
      }
    ]
  },
  {
    id: 'kencana',
    name: 'Gunung Kencana (Cisarua Bogor)',
    elevation: 1803,
    location: 'Desa Tugu Utara, Kecamatan Cisarua, Kabupaten Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok 3 Jam PP) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Kampung LC (Lahan Cadangan)',
    simaksiRequirements: [
      'KTP / Identitas Asli',
      'Tiket Masuk Perhutani & Basecamp Rp 25.000 / orang',
      'Parkir Motor Rp 10.000, Mobil Rp 20.000',
      'Membawa jas hujan ponco & air minum minimal 1.5 liter',
      'Wajib membawa turun seluruh sampah'
    ],
    image: '/images/mountains/kencana.jpg',
    description: 'Gunung favorit pendaki Jabodetabek di kawasan Puncak Cisarua dengan ketinggian 1.803 mdpl. Terkenal dengan "Tanjakan Sambalado" legendaris berupa tangga kayu curam bersudut 60 derajat di awal pendakian, perkebunan teh yang menghampar hijau di kaki gunung, serta puncak asri dengan gardu pandang menghadap langsung ke arah Gunung Gede-Pangrango dan Gunung Salak.',
    bestSeason: 'Sepanjang Tahun (Terbaik pagi hari untuk sunrise dan pemandangan bersih tanpa kabut)',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 22,
      windKmh: 18,
      humidity: 85,
      rainChancePercent: 30,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Kampung LC (Tugu Utara Cisarua)',
      phone: '0812-8765-4321 / Pengelola Wisata Alam Kencana',
      sarLocal: 'BPBD Kabupaten Bogor / Pos SAR Gadog Ciawi',
      nearestHospital: 'RSPG Cisarua Bogor / RSUD Ciawi 24 Jam'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line'
      ],
      nearestTerminals: [
        'Terminal Baranangsiang Bogor',
        'Pasar Cisarua Puncak'
      ],
      options: [
        {
          name: 'Rute KRL Stasiun Bogor -> Angkot Cisarua -> Ojek Kampung LC',
          nearestCity: 'Kota Bogor / Cisarua Puncak',
          startingHub: 'Stasiun Bogor (BOG)',
          steps: [
            {
              from: 'Stasiun Bogor (BOG)',
              to: 'Sukasari / Simpang Ciawi',
              vehicle: 'Angkot 02 Jurusan Sukasari',
              fare: 'Rp 8.000',
              duration: '30 menit',
              notes: 'Tersedia 24 jam'
            },
            {
              from: 'Sukasari / Ciawi',
              to: 'Pasar Cisarua / Simpang Telaga Saat Puncak',
              vehicle: 'Angkot Biru Jurusan Cisarua / Cianjur',
              fare: 'Rp 15.000',
              duration: '45 menit',
              notes: 'Turun di pertigaan Telaga Saat / Perkebunan Teh Ciliwung'
            },
            {
              from: 'Simpang Telaga Saat / Cisarua',
              to: 'Basecamp Kampung LC (Gunung Kencana)',
              vehicle: 'Ojek Pangkalan / Carter Pickup',
              fare: 'Rp 30.000 - Rp 40.000 / orang',
              duration: '25 menit',
              notes: 'Melewati hamparan kebun teh dan Danau Telaga Saat'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 65.000 / orang',
          totalEstTime: '±1.5 - 2 Jam perjalanan',
          carterOption: {
            vehicle: 'Mobil Pickup Bak / Carter APV Rombongan',
            fare: 'Rp 250.000 - Rp 350.000 / mobil PP',
            capacity: '8 - 10 orang',
            notes: 'Pemesanan di Pasar Cisarua atau Simpang Gadog'
          },
          ojekOption: {
            fare: 'Rp 30.000 / orang',
            notes: 'Pangkalan ojek di Simpang Telaga Saat Puncak'
          },
          tips: 'Kondisi jalan dari Simpang Telaga Saat menuju Kampung LC berbatu makadam dan kebun teh. Naik ojek lokal sangat disarankan bagi yang belum terbiasa medan kebun teh.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-kampung-lc',
        name: 'Jalur Kampung LC (Tanjakan Sambalado)',
        basecamp: 'Basecamp Kampung LC, Tugu Utara, Cisarua, Bogor',
        distanceKm: 2.4,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Pos 2 Hutan Pinus',
          'Plataran Puncak Kencana'
        ],
        waypoints: [
          {
            name: 'Basecamp Kampung LC (Pendaftaran)',
            elevation: 1350,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah, warung makan, toilet & mushola',
            isCampsite: false,
            terrain: 'Pelataran kebun teh dan gerbang loket Perhutani'
          },
          {
            name: 'Pos 1 Tanjakan Sambalado',
            elevation: 1480,
            distanceKm: 0.5,
            estHours: 0.3,
            hasWater: false,
            waterNote: 'Warung kecil di atas tangga sambalado',
            isCampsite: false,
            terrain: 'Tangga kayu curam 60 derajat membelah tebing kebun teh'
          },
          {
            name: 'Pos 2 Shelter Hutan Tropis',
            elevation: 1620,
            distanceKm: 1.2,
            estHours: 0.8,
            hasWater: true,
            waterNote: 'Mata air pipa shelter pos 2',
            isCampsite: true,
            terrain: 'Jalur tanah hutan tropis basah dengan akar pepohonan rindang'
          },
          {
            name: 'Pos 3 Punggung Cemara',
            elevation: 1740,
            distanceKm: 1.9,
            estHours: 1.2,
            hasWater: false,
            isCampsite: true,
            terrain: 'Punggungan bukit landai sejuk berangin'
          },
          {
            name: 'Puncak Gunung Kencana (1.803 mdpl)',
            elevation: 1803,
            distanceKm: 2.4,
            estHours: 1.5,
            hasWater: false,
            isCampsite: true,
            terrain: 'Plataran puncak berpagar kayu dengan pemandangan megah Gunung Gede-Pangrango dan Salak'
          }
        ]
      }
    ]
  },
  {
    id: 'salak',
    name: 'Gunung Salak (Puncak Manik)',
    elevation: 2211,
    location: 'Kabupaten Bogor & Sukabumi, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Mahir',
    recommendedDays: '2 Hari 1 Malam / 1 Hari (Tektok Endurance)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi Online SIMAKSI TNGHS (Taman Nasional Gunung Halimun Salak)',
    simaksiRequirements: [
      'Booking online portal TNGHS resmi / On-site Resor Cidahu & Pasir Reungit',
      'KTP / Identitas Asli seluruh anggota rombongan',
      'Surat Keterangan Sehat dari dokter yang masih berlaku',
      'Wajib membawa perlengkapan bivak & survival kit standar pendakian',
      'Dilarang melintasi kawah saat gas belerang pekat atau cuaca buruk',
      'Bawa turun kembali seluruh sampah ke basecamp'
    ],
    image: '/images/mountains/salak.jpg',
    description: 'Gunung strato vulkanik purba legendaris di barat Jawa dengan puncak tertinggi Puncak Salak 1 (Puncak Manik 2.211 mdpl) dan Puncak Salak 2 (2.180 mdpl). Terkenal dengan hutan lumut basah yang rapat, jalur punggungan curam menantang, kawah aktif Kawah Ratu yang mengeluarkan uap belerang magis, serta aura mistis sejarah Prabu Siliwangi. Menjadi salah satu ujian ketahanan fisik, mental, dan navigasi paling disegani di Jawa Barat.',
    bestSeason: 'Mei - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 12,
      tempSummitMax: 20,
      windKmh: 22,
      humidity: 88,
      rainChancePercent: 35,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Pos Resor Cidahu / Pasir Reungit TNGHS',
      phone: '0812-9876-1122 / Kantor Balai TNGHS',
      sarLocal: 'Kantor SAR Jakarta / BPBD Kabupaten Bogor (0251-8791000)',
      nearestHospital: 'RSUD Leuwiliang Bogor / RSUD Sekarwangi Sukabumi'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line',
        'Stasiun Cicurug (Sukabumi) - KA Pangrango'
      ],
      nearestTerminals: [
        'Terminal Baranangsiang Bogor',
        'Terminal Cibadak Sukabumi',
        'Sub Terminal Cicurug'
      ],
      options: [
        {
          name: 'Rute via KRL Stasiun Bogor -> Angkot Cicurug -> Ojek Cidahu',
          nearestCity: 'Bogor / Sukabumi',
          startingHub: 'Stasiun Bogor (BOG) / Terminal Baranangsiang',
          steps: [
            {
              from: 'Stasiun Bogor / Baranangsiang',
              to: 'Simpang Ciawi / Cicurug Sukabumi',
              vehicle: 'Angkot 02 Sukasari dilanjut Elf Sukabumi / Bus AKDP',
              fare: 'Rp 15.000 - Rp 25.000',
              duration: '50 menit',
              notes: 'Tersedia 24 jam di jalur Bogor-Sukabumi'
            },
            {
              from: 'Pasar Cicurug / Simpang Cidahu',
              to: 'Basecamp Resor Cidahu TNGHS (Jawa Barat)',
              vehicle: 'Angkot Pedesaan / Ojek Pangkalan',
              fare: 'Rp 20.000 - Rp 30.000 / orang',
              duration: '35 menit',
              notes: 'Jalanan beraspal menanjak melewati perkampungan & hutan pinus'
            }
          ],
          totalEstFare: 'Rp 40.000 - Rp 60.000 / orang',
          totalEstTime: '±1.5 - 2 Jam perjalanan',
          carterOption: {
            vehicle: 'Mobil Carter Elf / Pickup Wisata TNGHS',
            fare: 'Rp 300.000 - Rp 450.000 / mobil PP',
            capacity: '10 - 14 orang',
            notes: 'Pemesanan di Stasiun Bogor atau Simpang Ciawi'
          },
          ojekOption: {
            fare: 'Rp 25.000 - Rp 35.000 / orang',
            notes: 'Tersedia di Simpang Cidahu Cicurug'
          },
          tips: 'Jalur Gunung Salak sangat basah dan berlumut. Pastikan membawa gaiter untuk mencegah lintah (pacet) serta headlamp cadangan karena hari cepat gelap di dalam kanopi hutan rapat.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-cidahu',
        name: 'Jalur Cidahu (Sukabumi - via Puncak Manik)',
        basecamp: 'Basecamp Resor Cidahu TNGHS, Sukabumi',
        distanceKm: 8.5,
        avgHoursAscent: 7.0,
        difficulty: 'Mahir',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Ground Cangkuang Pos 1',
          'Camp Simpang Bajuri Pos 3',
          'Bawah Puncak Salak 1'
        ],
        waypoints: [
          {
            name: 'Basecamp Resor Cidahu (Loket TNGHS)',
            elevation: 900,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah di kantor resor, warung makan, toilet',
            isCampsite: false,
            terrain: 'Pelataran pos jaga dan gerbang wisata alam hutan damar'
          },
          {
            name: 'Pos 1 Cangkuang',
            elevation: 1150,
            distanceKm: 2.2,
            estHours: 1.5,
            hasWater: true,
            waterNote: 'Aliran sungai jernih berbatu',
            isCampsite: true,
            terrain: 'Bumi perkemahan luas di bawah naungan pohon damar dan pinus'
          },
          {
            name: 'Pos 2 Kawah Ratu',
            elevation: 1350,
            distanceKm: 4.5,
            estHours: 3.5,
            hasWater: true,
            waterNote: 'Aliran sungai air panas belerang (bawa air dari pos sebelumnya)',
            isCampsite: false,
            terrain: 'Hamparan kawah belerang vulkanik aktif dengan batuan putih dan kepulan uap'
          },
          {
            name: 'Pos 3 Simpang Bajuri',
            elevation: 1450,
            distanceKm: 5.8,
            estHours: 4.5,
            hasWater: true,
            waterNote: 'Mata air alami di jalur sungai kecil',
            isCampsite: true,
            terrain: 'Persimpangan jalur Cidahu dan Pasir Reungit, hutan tropis berakar rapat'
          },
          {
            name: 'Puncak Salak 1 (Puncak Manik 2.211 mdpl)',
            elevation: 2211,
            distanceKm: 8.5,
            estHours: 7.0,
            hasWater: false,
            isCampsite: true,
            terrain: 'Puncak tertinggi berpagar vegetasi cantigi dan lumut, situs makam keramat Mbah Manik'
          }
        ]
      }
    ]
  },
  {
    id: 'luhur',
    name: 'Gunung Luhur (Sukamakmur Bogor)',
    elevation: 1750,
    location: 'Desa Sukawangi, Kecamatan Sukamakmur, Kabupaten Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari (Tektok) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Gunung Luhur Sukamakmur',
    simaksiRequirements: [
      'KTP / Identitas Asli seluruh pendaki',
      'Tiket Masuk & Pendakian Rp 25.000 / orang',
      'Parkir Motor Rp 10.000, Mobil Rp 20.000',
      'Membawa jas hujan & perlengkapan trekking standar',
      'Wajib membawa turun seluruh sampah'
    ],
    image: '/images/mountains/luhur.jpg',
    description: 'Gunung tertinggi di kawasan Sukamakmur, Jonggol, Bogor Timur dengan puncak kembar Puncak Pancawangi (1.750 mdpl) dan Puncak Rimba (1.702 mdpl). Dijuluki "Negeri di Atas Awan" Bogor karena menyuguhkan lautan awan menakjubkan saat sunrise, perkebunan teh yang menghampar hijau, serta jalur tanjakan tanah akar dan bebatuan yang menantang stamina di perbukitan Bogor Timur.',
    bestSeason: 'Sepanjang Tahun (Terbaik Mei - Oktober saat cuaca cerah untuk lautan awan)',
    weather: {
      tempSummitMin: 15,
      tempSummitMax: 24,
      windKmh: 16,
      humidity: 82,
      rainChancePercent: 25,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Gunung Luhur Pancawangi',
      phone: '0856-1122-3344 / Pengelola Wisata Sukawangi',
      sarLocal: 'BPBD Kabupaten Bogor / Polsek Sukamakmur',
      nearestHospital: 'Puskesmas Sukamakmur 24 Jam / RSUD Cileungsi'
    },
    transport: {
      nearestStations: [
        'Stasiun Bogor (BOG) - KRL Commuter Line',
        'Stasiun Nambo (NMB) - KRL Jalur Cileungsi'
      ],
      nearestTerminals: [
        'Terminal Cileungsi (Hub Bus AKAP & Angkot Jonggol)',
        'Pasar / Terminal Jonggol',
        'Terminal Baranangsiang Bogor'
      ],
      options: [
        {
          name: 'Rute KRL Stasiun Bogor / Nambo -> Pasar Jonggol -> Sukawangi Sukamakmur',
          nearestCity: 'Cibubur / Jonggol / Bogor',
          startingHub: 'Terminal Cileungsi / Stasiun Bogor',
          steps: [
            {
              from: 'Terminal Cileungsi / Stasiun Bogor',
              to: 'Pasar Jonggol / Simpang Mengker',
              vehicle: 'Angkot Jurusan Cileungsi-Jonggol / Citeureup',
              fare: 'Rp 10.000 - Rp 15.000',
              duration: '40 menit',
              notes: 'Tersedia rutin'
            },
            {
              from: 'Pasar Jonggol / Simpang Mengker',
              to: 'Pasar Sukamakmur',
              vehicle: 'Angkutan Pedesaan / Elf Sukamakmur',
              fare: 'Rp 15.000',
              duration: '35 menit',
              notes: 'Beroperasi sampai pukul 16.30 WIB'
            },
            {
              from: 'Pasar Sukamakmur',
              to: 'Basecamp Gunung Luhur (Desa Sukawangi)',
              vehicle: 'Ojek Pangkalan / Carter Pickup',
              fare: 'Rp 25.000 - Rp 35.000',
              duration: '30 menit',
              notes: 'Melalui Jalur Puncak 2 pemandangan perbukitan asri'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 65.000 / orang',
          totalEstTime: '±2 Jam perjalanan',
          carterOption: {
            vehicle: 'Mobil Pickup Bak / Carter APV Rombongan',
            fare: 'Rp 300.000 - Rp 400.000 / mobil PP',
            capacity: '8 - 10 orang',
            notes: 'Pemesanan di Pasar Jonggol atau Simpang Ciawi'
          },
          ojekOption: {
            fare: 'Rp 25.000 - Rp 35.000 / orang',
            notes: 'Tersedia di pangkalan simpang Sukamakmur'
          },
          tips: 'Bawa pakaian hangat karena angin di puncak sabana dan kebun teh Gunung Luhur berhembus cukup kencang pada dini hari.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-pancawangi',
        name: 'Jalur Pancawangi (Jalur Utama Sukawangi)',
        basecamp: 'Basecamp Sukawangi, Sukamakmur, Bogor',
        distanceKm: 3.8,
        avgHoursAscent: 2.5,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Saung Kebun Teh Pos 2',
          'Camp Plataran Puncak Pancawangi'
        ],
        waypoints: [
          {
            name: 'Basecamp Sukawangi (1.100 mdpl)',
            elevation: 1100,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah, warung makan, toilet',
            isCampsite: false,
            terrain: 'Pelataran parkir cor desa Sukawangi dan gerbang kebun teh'
          },
          {
            name: 'Pos 1 Hutan Bambu & Kopi',
            elevation: 1250,
            distanceKm: 1.0,
            estHours: 0.6,
            hasWater: true,
            waterNote: 'Mata air pipa kebun warga',
            isCampsite: false,
            terrain: 'Jalan tanah setapak rindang hutan bambu dan kopi'
          },
          {
            name: 'Pos 2 Saung Kebun Teh (Negeri di Atas Awan)',
            elevation: 1420,
            distanceKm: 2.1,
            estHours: 1.3,
            hasWater: true,
            waterNote: 'Warung warga dan saung istirahat',
            isCampsite: true,
            terrain: 'Hamparan kebun teh berkabut dengan view lembah Jonggol'
          },
          {
            name: 'Pos 3 Shelter Bayangan Puncak Rimba',
            elevation: 1580,
            distanceKm: 3.0,
            estHours: 1.9,
            hasWater: false,
            isCampsite: true,
            terrain: 'Hutan basah dengan tanjakan akar rapat dan batuan'
          },
          {
            name: 'Puncak Pancawangi Gunung Luhur (1.750 mdpl)',
            elevation: 1750,
            distanceKm: 3.8,
            estHours: 2.5,
            hasWater: false,
            isCampsite: true,
            terrain: 'Puncak tertinggi Sukamakmur dengan panorama spektakuler 360° laut awan'
          }
        ]
      }
    ]
  },
  {
    id: 'putri-lembang',
    name: 'Gunung Putri (Lembang Bandung)',
    elevation: 1587,
    location: 'Desa Jayagiri, Kecamatan Lembang, Kabupaten Bandung Barat, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok Santai 1-2 Jam PP) / 2 Hari 1 Malam (Camping)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Tiket Masuk & Camping Wisata Alam Gunung Putri Lembang',
    simaksiRequirements: [
      'Tiket Masuk Hiking Rp 10.000 / orang (Camping Rp 25.000 / orang)',
      'KTP / Identitas Pengunjung',
      'Parkir Motor Rp 5.000, Mobil Rp 15.000',
      'Menjaga kebersihan & dilarang mencorat-coret cagar budaya Benteng Belanda',
      'Wajib membawa turun seluruh sampah'
    ],
    image: '/images/mountains/putri.jpg',
    description: 'Destinasi hiking dan camping paling ramah pemula di kawasan Lembang, Bandung Barat dengan ketinggian 1.587 mdpl. Menawarkan jalur trekking ringan melewati hutan pinus Jayagiri yang sejuk, peninggalan bersejarah Benteng Kolonial Belanda tahun 1913, serta Tugu Sespim di puncak dengan pemandangan magis city light Kota Bandung di malam hari dan lautan awan berlatar siluet megah Gunung Tangkuban Parahu dan Burangrang.',
    bestSeason: 'Sepanjang Tahun (Sangat indah saat sunrise pukul 05.30 WIB)',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 25,
      windKmh: 12,
      humidity: 80,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Pengelola Wisata Alam Gunung Putri Jayagiri',
      phone: '0813-2233-4455 / Pengelola LMDH Jayagiri Lembang',
      sarLocal: 'Kantor SAR Bandung / Polsek Lembang',
      nearestHospital: 'Klinik Sespim Polri / RSUD Lembang'
    },
    transport: {
      nearestStations: [
        'Stasiun Bandung (BD) - Kereta Api Jarak Jauh & Commuter',
        'Stasiun Cimahi (CMI)'
      ],
      nearestTerminals: [
        'Terminal Ledeng (Bandung Utara)',
        'Pasar / Terminal Lembang',
        'Terminal Leuwi Panjang Bandung'
      ],
      options: [
        {
          name: 'Rute Angkutan Kota dari Stasiun Bandung / Ledeng ke Lembang',
          nearestCity: 'Kota Bandung / Lembang',
          startingHub: 'Stasiun Bandung / Terminal Ledeng',
          steps: [
            {
              from: 'Stasiun Bandung / Stasiun Cimahi',
              to: 'Terminal Ledeng (Jalan Setiabudi)',
              vehicle: 'Angkot St. Hall-Lembang atau Angkot Ciroyom-Lembang',
              fare: 'Rp 8.000 - Rp 10.000',
              duration: '35 menit',
              notes: 'Tersedia dari pagi hingga malam'
            },
            {
              from: 'Terminal Ledeng',
              to: 'Pasar Lembang / Simpang Jayagiri',
              vehicle: 'Angkot Hijau Ledeng-Lembang / Subang',
              fare: 'Rp 8.000',
              duration: '20 menit',
              notes: 'Turun di depan gerbang Desa Jayagiri Lembang'
            },
            {
              from: 'Simpang Jayagiri / Pasar Lembang',
              to: 'Gerbang Wisata Alam Gunung Putri Lembang',
              vehicle: 'Ojek Pangkalan / Jalan Kaki Santai',
              fare: 'Rp 10.000 - Rp 15.000 / orang',
              duration: '10 menit',
              notes: 'Akses jalan beraspal mulus hingga area parkir'
            }
          ],
          totalEstFare: 'Rp 26.000 - Rp 35.000 / orang',
          totalEstTime: '±1 Jam perjalanan',
          carterOption: {
            vehicle: 'Taksi Online / Carter Mobil Pribadi',
            fare: 'Rp 75.000 - Rp 120.000 / mobil sekali jalan',
            capacity: '4 - 6 orang',
            notes: 'Bisa langsung pesan dari pusat Kota Bandung via aplikasi online'
          },
          ojekOption: {
            fare: 'Rp 10.000 - Rp 15.000 / orang',
            notes: 'Pangkalan ojek di pertigaan Jayagiri Lembang'
          },
          tips: 'Sangat cocok untuk pendakian santai keluarga atau tektok sunrise sebelum beraktivitas. Tersedia warung 24 jam dan toilet bersih di dekat puncak.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-jayagiri',
        name: 'Jalur Jayagiri (Jalur Benteng Belanda)',
        basecamp: 'Gerbang Wisata Alam Gunung Putri, Jayagiri, Lembang',
        distanceKm: 1.8,
        avgHoursAscent: 0.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Ground Hutan Pinus',
          'Plataran Tugu Sespim Puncak'
        ],
        waypoints: [
          {
            name: 'Gerbang Tiket & Parkir Jayagiri (1.420 mdpl)',
            elevation: 1420,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah, warung makan, toilet, musala',
            isCampsite: false,
            terrain: 'Pelataran parkir aspal luas dan gerbang loket Perhutani'
          },
          {
            name: 'Pos 1 Hutan Pinus Jayagiri',
            elevation: 1480,
            distanceKm: 0.6,
            estHours: 0.3,
            hasWater: true,
            waterNote: 'Warung kopi dan saung santai warga',
            isCampsite: true,
            terrain: 'Jalan setapak paving dan tanah datar di bawah kanopi pinus yang sangat asri'
          },
          {
            name: 'Pos 2 Benteng Peninggalan Belanda (1913)',
            elevation: 1540,
            distanceKm: 1.2,
            estHours: 0.5,
            hasWater: false,
            waterNote: 'Warung minuman di dekat benteng',
            isCampsite: true,
            terrain: 'Bangunan cagar budaya bunker benteng kolonial Belanda di tengah hutan'
          },
          {
            name: 'Puncak Tugu Sespim Gunung Putri (1.587 mdpl)',
            elevation: 1587,
            distanceKm: 1.8,
            estHours: 0.8,
            hasWater: true,
            waterNote: 'Warung puncak 24 jam dan toilet bersih',
            isCampsite: true,
            terrain: 'Pelataran puncak berumput hijau dengan Tugu Sespim, view 360° Bandung dan Tangkuban Parahu'
          }
        ]
      }
    ]
  },
  {
    id: 'tangkuban-perahu',
    name: 'Gunung Tangkuban Parahu (Tangkuban Perahu)',
    elevation: 2084,
    location: 'Lembang (Kab. Bandung Barat) & Ciater (Kab. Subang), Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok) / Wisata Geologi',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Pos Loket TWA Gunung Tangkuban Parahu (PT GRPP & BKSDA)',
    simaksiRequirements: [
      'Tiket resmi TWA Gunung Tangkuban Parahu (weekday Rp 30.000 / weekend Rp 37.500)',
      'Mematuhi radius aman bibir kawah dan rekomendasi PVMBG (dilarang menuruni dasar kawah aktif saat ada pelepasan gas vulkanik)',
      'Masker anti-debu/respirator belerang (terutama di area hembusan gas Kawah Ratu & Kawah Domas)',
      'Dilarang melompati pagar pembatas tebing kawah kaldera',
      'Patuhi jam operasional kawasan TWA (07.00 - 17.00 WIB)'
    ],
    image: '/images/mountains/tangkuban-perahu.svg',
    description: 'Gunung berapi aktif legendaris di utara cekungan Bandung dengan bentuk khas menyerupai perahu terbalik (Legenda Sangkuriang). Menampilkan kaldera raksasa menakjubkan dengan 9 kawah vulkanik purba, yang paling termasyhur adalah Kawah Ratu yang luas berasap putih dan Kawah Domas dengan kolam air belerang mendidih alami. Jalur trekking Jayagiri menawarkan pendakian sejuk di bawah naungan hutan pinus.',
    bestSeason: 'Mei - Oktober (Musim Kemarau & Pagi Cerah)',
    weather: {
      tempSummitMin: 13,
      tempSummitMax: 22,
      windKmh: 18,
      humidity: 82,
      rainChancePercent: 25,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Pengelola TWA Gunung Tangkuban Parahu',
      phone: '022-82782245 / 0812-2144-8899',
      sarLocal: 'Pos SAR Bandung & Polsek Lembang',
      nearestHospital: 'RSUD Lembang & Klinik Sespim Polri Lembang'
    },
    transport: {
      nearestStations: [
        'Stasiun Bandung (BD) - Kereta Api Jarak Jauh & Commuter',
        'Stasiun Padalarang (KCIC Whoosh Kereta Cepat Jakarta-Bandung)',
        'Stasiun Cimahi (CMI)'
      ],
      nearestTerminals: [
        'Terminal Ledeng (Bandung Utara)',
        'Terminal Lembang',
        'Terminal Subang (via Ciater)'
      ],
      options: [
        {
          name: 'Rute Stasiun Bandung -> Terminal Ledeng -> Lembang -> Gerbang Tangkuban Parahu',
          nearestCity: 'Kota Bandung / Lembang',
          startingHub: 'Stasiun Bandung (Pintu Utara / Selatan) / Stasiun Padalarang',
          steps: [
            {
              from: 'Stasiun Bandung',
              to: 'Terminal Ledeng (Jalan Setiabudi)',
              vehicle: 'Angkot St. Hall - Lembang / Ciroyom - Lembang',
              fare: 'Rp 8.000 - Rp 10.000 / orang',
              duration: '35 menit',
              notes: 'Tersedia tepat di seberang pintu utara stasiun KA Bandung'
            },
            {
              from: 'Terminal Ledeng',
              to: 'Pasar Lembang / Simpang Panorama',
              vehicle: 'Angkot Hijau Ledeng - Lembang',
              fare: 'Rp 8.000 / orang',
              duration: '20 menit',
              notes: 'Pemberhentian di pusat pertokoan & kuliner Lembang'
            },
            {
              from: 'Pasar Lembang',
              to: 'Gerbang Utama TWA Tangkuban Parahu / Pintu Jayagiri',
              vehicle: 'Angkot Lembang - Subang / Ciater (Kuning/Krem)',
              fare: 'Rp 10.000 - Rp 15.000 / orang',
              duration: '25 menit',
              notes: 'Turun tepat di depan pintu gerbang loket masuk TWA di Jalan Raya Tangkuban Parahu'
            },
            {
              from: 'Gerbang Loket TWA',
              to: 'Pelataran Parkir Bibir Kawah Ratu (Puncak 2.084 mdpl)',
              vehicle: 'Shuttle Bus TWA Ontang-Anting / Ojek Resmi Wisata',
              fare: 'Rp 10.000 - Rp 20.000 / orang',
              duration: '15 menit',
              notes: 'Jalanan aspal mulus menanjak melintasi hutan pinus dan perkebunan teh'
            }
          ],
          totalEstFare: 'Rp 36.000 - Rp 53.000 / orang (sekali jalan)',
          totalEstTime: '±1.5 jam',
          carterOption: {
            vehicle: 'Taksi Online (Grab / GoCar) / Carter Mobil dari Kota Bandung',
            fare: 'Rp 140.000 - Rp 220.000 / mobil',
            capacity: '4 - 6 orang (Rp 30.000 - Rp 45.000 / orang)',
            notes: 'Sangat efisien untuk rombongan yang membawa perlengkapan santai dan ingin langsung ke bibir kawah'
          },
          ojekOption: {
            fare: 'Rp 25.000 - Rp 35.000 / orang',
            notes: 'Ojek pangkalan dari Alun-Alun Lembang langsung ke Gerbang Jayagiri atau Kawah Ratu'
          },
          tips: 'Jika mendaki via hiking trail Jayagiri, turun di Jayagiri Lembang lalu jalan kaki menyusuri hutan pinus menuju Kawah Ratu (sekitar 2.5 - 3 jam pendakian santai).'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-hiking-jayagiri',
        name: 'Jalur Hiking Jayagiri - Kawah Ratu (Rute Pejalan Kaki Alam)',
        basecamp: 'Desa Jayagiri, Lembang (1.450 mdpl)',
        distanceKm: 5.2,
        avgHoursAscent: 2.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Hutan Pinus Jayagiri',
          'Camp Ground Punggungan Kawah'
        ],
        waypoints: [
          {
            name: 'Pintu Gerbang Jayagiri Lembang (1.450 mdpl)',
            elevation: 1450,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Warung warga, toilet, musala, dan warung kopi hangat',
            isCampsite: false,
            terrain: 'Pelataran parkir dan jalan setapak semen di tepi pemukiman'
          },
          {
            name: 'Pos 1 Hutan Lindung Pinus & Puspa',
            elevation: 1620,
            distanceKm: 1.6,
            estHours: 0.9,
            hasWater: true,
            waterNote: 'Warung saung bambu musiman',
            isCampsite: true,
            terrain: 'Jalur tanah lembap berundak di bawah naungan pohon pinus dan tegakan rasamala rindang'
          },
          {
            name: 'Pos 2 Punggungan Cadas Kabut',
            elevation: 1840,
            distanceKm: 3.4,
            estHours: 1.8,
            hasWater: false,
            waterNote: 'Bawa cadangan air minum dari bawah',
            isCampsite: false,
            terrain: 'Jalur tanah berakar terjal dengan bebatuan vulkanik berselimut kabut'
          },
          {
            name: 'Bibir Kawah Upas & Kawah Ratu (2.084 mdpl)',
            elevation: 2084,
            distanceKm: 5.2,
            estHours: 2.8,
            hasWater: true,
            waterNote: 'Pusat wisata, puluhan warung makanan khas Sunda, toko cenderamata, musala, dan toilet',
            isCampsite: false,
            terrain: 'Tepian kawah kaldera raksasa berturap pagar kayu dengan pemandangan danau kawah berasap belerang'
          }
        ]
      },
      {
        id: 'jalur-kaldera-domas',
        name: 'Jalur Eksplorasi Kawah Domas & Kawah Upas',
        basecamp: 'Pelataran Parkir Kawah Ratu (2.080 mdpl)',
        distanceKm: 2.5,
        avgHoursAscent: 1.2,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Area Terbuka Pematang Kawah Upas'],
        waypoints: [
          {
            name: 'Pelataran Kawah Ratu (2.080 mdpl)',
            elevation: 2080,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            isCampsite: false,
            terrain: 'Jalan paving berpagar pengaman menghadap jurang kawah kaldera'
          },
          {
            name: 'Jalur Setapak Kawah Upas',
            elevation: 2040,
            distanceKm: 1.1,
            estHours: 0.5,
            hasWater: false,
            isCampsite: false,
            terrain: 'Pematang cadas berbatu vulkanik hitam dan vegetasi cantigi gunung'
          },
          {
            name: 'Mata Air Belerang Kawah Domas (1.920 mdpl)',
            elevation: 1920,
            distanceKm: 2.5,
            estHours: 1.2,
            hasWater: true,
            waterNote: 'Kolam rendam air panas belerang dan tempat rebus telur vulkanik',
            isCampsite: false,
            terrain: 'Dasar lembah kawah terbuka dengan hembusan uap solfatara dan kolam belerang alami'
          }
        ]
      }
    ]
  },
  {
    id: 'pancar',
    name: 'Gunung Pancar (Sentul Bogor)',
    elevation: 800,
    location: 'Desa Karang Tengah, Babakan Madang, Sentul, Kab. Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok / Trail Running) / Camping Santai',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Loket Resmi TWA Gunung Pancar (BKSDA Jawa Barat & Koperasi Mitra)',
    simaksiRequirements: [
      'Tiket masuk kawasan TWA Gunung Pancar (weekday Rp 7.500 / weekend Rp 10.000)',
      'Tiket parkir kendaraan (motor Rp 5.000 / mobil Rp 10.000)',
      'Tarif camping ground Rp 25.000 - Rp 35.000 / orang per malam (jika menginap)',
      'Menjaga kebersihan dan membawa pulang sampah (zero waste pine forest)',
      'Dilarang menyalakan api unggun sembarangan di luar tungku perapian yang disediakan',
      'Patuhi jam buka rekreasi (07.00 - 18.00 WIB untuk kunjungan harian)'
    ],
    image: '/images/mountains/pancar.svg',
    description: 'Destinasi alam favorit di kawasan Sentul, Bogor dengan hutan pinus (Pinus merkusii) tertua dan terindah di dekat ibu kota. Terkenal dengan pemandian air panas alami belerang (Giri Tirta & Kawah Merah), rute trail running menantang yang asri, serta jalur pendakian ringan menuju Puncak Batu Gede 800 mdpl yang menyuguhkan pemandangan perbukitan hijau Bogor dan kota Sentul dari ketinggian.',
    bestSeason: 'Sepanjang Tahun (Sangat Indah Saat Pagi Hari Berkabut)',
    weather: {
      tempSummitMin: 20,
      tempSummitMax: 29,
      windKmh: 12,
      humidity: 80,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Pengelola TWA Hutan Pinus Gunung Pancar',
      phone: '0813-8899-7722 / Koperasi Giri Tirta',
      sarLocal: 'Tagana & BPBD Kab. Bogor / Polsek Babakan Madang (021-87961110)',
      nearestHospital: 'RS EMC Sentul City & Puskesmas Babakan Madang'
    },
    transport: {
      nearestStations: [
        'Stasiun KRL Bogor (BOG) - Jalur Commuter Line Jabodetabek',
        'Stasiun LRT Jabodebek Harjamukti Cibubur (Akses Langsung Tol Jagorawi)',
        'Stasiun KRL Cikeas / Cilebut'
      ],
      nearestTerminals: [
        'Terminal Baranangsiang Kota Bogor',
        'Sentul City Bellanova Intermodal Hub',
        'Terminal Cibinong'
      ],
      options: [
        {
          name: 'Rute Stasiun KRL Bogor -> Bellanova Sentul -> Hutan Pinus Gunung Pancar',
          nearestCity: 'Kota Bogor & Sentul City',
          startingHub: 'Stasiun KRL Bogor (BOG) / Terminal Baranangsiang',
          steps: [
            {
              from: 'Stasiun Bogor',
              to: 'Terminal Baranangsiang / Botani Square',
              vehicle: 'Angkot 03 / 02 Merah Kota Bogor atau Biskita Transpakuan',
              fare: 'Rp 4.000 - Rp 5.000 / orang',
              duration: '15 menit',
              notes: 'Pusat transit moda angkutan ke arah Tol Jagorawi'
            },
            {
              from: 'Baranangsiang / Botani Square',
              to: 'Bellanova Country Mall Sentul City',
              vehicle: 'Angkot 08 Jurusan Citeureup atau TransPakuan Sentul',
              fare: 'Rp 6.000 - Rp 8.000 / orang',
              duration: '20 menit',
              notes: 'Turun di halte bundaran Bellanova Sentul'
            },
            {
              from: 'Bellanova Sentul City',
              to: 'Gerbang TWA Hutan Pinus Karang Tengah Gunung Pancar',
              vehicle: 'Angkot 44 Merah (Sentul - Babakan Madang) / Ojek Online',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '25 menit',
              notes: 'Jalan beraspal melintasi JungleLand dan pedesaan Karang Tengah yang asri'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 38.000 / orang (sekali jalan)',
          totalEstTime: '±1 Jam',
          carterOption: {
            vehicle: 'Taksi Online (Grab / GoCar) dari Stasiun KRL Bogor langsung ke Basecamp',
            fare: 'Rp 65.000 - Rp 95.000 / mobil',
            capacity: '4 - 6 orang (Rp 15.000 - Rp 20.000 / orang)',
            notes: 'Akses sangat cepat via jalan Tol Jagorawi Exit Sentul Selatan'
          },
          ojekOption: {
            fare: 'Rp 25.000 - Rp 35.000 / orang',
            notes: 'Pangkalan ojek Bellanova Mall atau simpang Babakan Madang siap antar hingga gerbang TWA'
          },
          tips: 'Sangat cocok untuk tektok singkat pagi hari mulai pukul 06.30 WIB. Setelah menuruni puncak, Anda bisa langsung berendam relaksasi di kolam pemandian air panas alami belerang.'
        },
        {
          name: 'Rute Stasiun LRT Harjamukti Cibubur -> Sentul -> Gunung Pancar',
          nearestCity: 'Cibubur & Sentul',
          startingHub: 'Stasiun LRT Jabodebek Harjamukti (Cibubur)',
          steps: [
            {
              from: 'Stasiun LRT Harjamukti',
              to: 'Sentul City (AEON Mall / Bellanova)',
              vehicle: 'Bus Feeder Sentul City / Bus JR Connexion',
              fare: 'Rp 15.000 / orang',
              duration: '30 menit',
              notes: 'Akses bebas hambatan tol Jagorawi'
            },
            {
              from: 'Sentul City',
              to: 'Gerbang TWA Gunung Pancar Karang Tengah',
              vehicle: 'Ojek Online / Angkot Karang Tengah',
              fare: 'Rp 20.000 - Rp 30.000 / orang',
              duration: '20 menit',
              notes: 'Jalanan menanjak sejuk di kelilingi pohon pinus'
            }
          ],
          totalEstFare: 'Rp 35.000 - Rp 45.000 / orang (sekali jalan)',
          totalEstTime: '±50 menit',
          tips: 'Rute tercepat bagi pendaki yang berdomisili di Jakarta Timur, Depok, dan Bekasi.'
        }
      ]
    },
    trails: [
      {
        id: 'jalur-puncak-batu-gede',
        name: 'Jalur Hutan Pinus - Puncak Batu Gede (800 mdpl)',
        basecamp: 'Gerbang TWA Karang Tengah (420 mdpl)',
        distanceKm: 2.8,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: [
          'Camp Ground Hutan Pinus Bukit Giri',
          'Puncak Batu Gede Viewpoint'
        ],
        waypoints: [
          {
            name: 'Gerbang Tiket TWA Gunung Pancar (420 mdpl)',
            elevation: 420,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Toilet bersih, kafe hutan pinus, warung makan, musala, dan parkiran luas',
            isCampsite: false,
            terrain: 'Jalan aspal mulus di bawah naungan pohon pinus raksasa'
          },
          {
            name: 'Pos 1 Lembah Pemandian Air Panas Alami (510 mdpl)',
            elevation: 510,
            distanceKm: 0.9,
            estHours: 0.4,
            hasWater: true,
            waterNote: 'Kolam pemandian air panas alami belerang Giri Tirta & warung kelapa muda',
            isCampsite: true,
            terrain: 'Jalan setapak paving dan tanah datar dengan aliran sungai kecil'
          },
          {
            name: 'Pos 2 Punggung Bukit Pinus Asri (660 mdpl)',
            elevation: 660,
            distanceKm: 1.9,
            estHours: 0.9,
            hasWater: false,
            waterNote: 'Bawa air minum botol dari pos pemandian',
            isCampsite: true,
            terrain: 'Tanjakan tanah merah padat di sela-sela tegakan pohon pinus merkusii berhawa sejuk'
          },
          {
            name: 'Puncak Batu Gede Gunung Pancar (800 mdpl)',
            elevation: 800,
            distanceKm: 2.8,
            estHours: 1.5,
            hasWater: true,
            waterNote: 'Warung sederhana puncak (kopi, teh hangat, mi instan)',
            isCampsite: true,
            terrain: 'Plataran puncak dengan formasi batuan andesit besar (Batu Gede) berlatar siluet Gunung Salak dan Sentul City'
          }
        ]
      }
    ]
  },
  {
    id: 'andong',
    name: 'Gunung Andong',
    elevation: 1726,
    location: 'Kecamatan Ngablak & Grabag, Kabupaten Magelang, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: 'Tek-Tok (1 Hari) / 2 Hari 1 Malam (Camp)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi Langsung On-site di Basecamp Sawit / Pendem',
    simaksiRequirements: [
      'KTP atau kartu identitas resmi asli (wajib bagi penanggung jawab rombongan)',
      'Tiket retribusi simaksi Rp 20.000 / orang + asuransi',
      'Pemeriksaan kelengkapan standar pendakian (sepatu/sandal gunung, jas hujan, headlamp jika subuh)',
      'Kantong sampah mandiri (wajib membawa turun seluruh sampah konsumsi)',
      'Dilarang membawa senjata tajam, miras, dan menyalakan kembang api/petasan'
    ],
    image: '/images/mountains/andong.jpg',
    description: 'Gunung perisai ramah keluarga dan pendaki pemula di Magelang dengan panorama 360 derajat spektakuler berlatar 6 gunung megah (Merbabu, Merapi, Telomoyo, Ungaran, Sindoro, dan Sumbing). Memiliki 4 puncak unik (Puncak Makam, Jiwa, Alap-alap, dan Andong) serta punggungan eksotis "Jembatan Setan".',
    bestSeason: 'Sepanjang Tahun (Terbaik Mei - Oktober)',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 24,
      windKmh: 12,
      humidity: 70,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Basecamp Taruna Jayagiri (Jalur Sawit)',
      phone: '0857-2993-8711 / 0813-9240-8020',
      sarLocal: 'SAR Kabupaten Magelang (0293-788115) / Basarnas Semarang 115',
      nearestHospital: 'RSUD Tidar Kota Magelang / Puskesmas Ngablak'
    },
    transport: {
      nearestStations: [
        'Stasiun Tugu Yogyakarta (YK) - 55 km (Akses Kereta Cepat & Bandara YIA)',
        'Stasiun Semarang Poncol / Tawang - 65 km',
        'Stasiun Solo Balapan (SLO) - 60 km'
      ],
      nearestTerminals: [
        'Terminal Tidar Kota Magelang - 28 km',
        'Terminal Tingkir Salatiga - 22 km',
        'Pasar Ngablak Magelang - 3.5 km'
      ],
      options: [
        {
          name: 'Rute Stasiun Yogyakarta -> Terminal Magelang -> Pasar Ngablak -> Basecamp Sawit',
          nearestCity: 'Kota Magelang & Yogyakarta',
          startingHub: 'Stasiun Tugu Yogyakarta / Terminal Tidar Magelang',
          steps: [
            {
              from: 'Stasiun Tugu Yogyakarta',
              to: 'Terminal Jombor / Tidar Magelang',
              vehicle: 'Bus AKDP Jurusan Yogya - Magelang / Trans Jogja',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '1 - 1.5 jam',
              notes: 'Beroperasi setiap 15 menit dari jam 05.00 - 19.00 WIB'
            },
            {
              from: 'Terminal Tidar Magelang',
              to: 'Pasar Ngablak (Pertigaan Sawit)',
              vehicle: 'Angkutan Pedesaan / Mikrobus Jurusan Magelang - Kopeng',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '45 menit',
              notes: 'Minta turun di Simpang Tiga Pasar Ngablak arah Gunung Andong'
            },
            {
              from: 'Pasar Ngablak',
              to: 'Basecamp Sawit Gunung Andong',
              vehicle: 'Ojek Lokal / Jalan Kaki',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '10 menit',
              notes: 'Tersedia pangkalan ojek resmi pemuda desa Sawit'
            }
          ],
          totalEstFare: 'Rp 45.000 - Rp 65.000 / orang (sekali jalan)',
          totalEstTime: '±2.5 jam',
          carterOption: {
            vehicle: 'GrabCar / Mobil Carter Magelang',
            fare: 'Rp 150.000 - Rp 200.000 / mobil',
            capacity: '4 - 6 orang',
            notes: 'Bisa langsung diantar sampai ke pelataran parkir Basecamp Sawit'
          },
          ojekOption: {
            fare: 'Rp 35.000 - Rp 50.000 / orang',
            notes: 'Ojek langsung dari Terminal Tidar Magelang ke Basecamp Sawit'
          },
          tips: 'Jalur akses dari jalan raya Magelang - Kopeng sangat mulus beraspal dan dapat dilalui mobil pribadi serta bus pariwisata medium.'
        }
      ]
    },
    trails: [
      {
        id: 'sawit',
        name: 'Jalur Sawit (Jalur Utama, Rapi & Paling Populer)',
        basecamp: 'Desa Sawit, Girirejo, Ngablak (1.300 mdpl)',
        distanceKm: 2.3,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Puncak Jiwa (1.726 mdpl)', 'Puncak Alap-alap (1.700 mdpl)'],
        waypoints: [
          { name: 'Basecamp Taruna Jayagiri Sawit', elevation: 1300, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman desa, musala, dan warung logistik 24 jam' },
          { name: 'Gerbang Jalur Pendakian', elevation: 1350, distanceKm: 0.4, estHours: 0.2, hasWater: true, isCampsite: false, terrain: 'Jalan cor semen ramah kaki di sela kebun sayur kubis & wortel' },
          { name: 'Pos 1 Kemuning', elevation: 1420, distanceKm: 0.9, estHours: 0.5, hasWater: true, waterNote: 'Warung warga menjual gorengan dan minuman hangat', isCampsite: false, terrain: 'Hutan pinus rindang dengan anak tangga batu tertata rapi' },
          { name: 'Pos 2 Dewadaru', elevation: 1540, distanceKm: 1.5, estHours: 0.9, hasWater: true, waterNote: 'Warung istirahat dan bangku bambu teduh', isCampsite: false, terrain: 'Tanjakan tanah berundak teduh dinaungi pepohonan hijau' },
          { name: 'Pos 3 Watu Gambir', elevation: 1650, distanceKm: 1.9, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Bebatuan andesit terbuka dengan pemandangan lembah Ngablak' },
          { name: 'Puncak Jiwa & Puncak Andong (1.726 mdpl)', elevation: 1726, distanceKm: 2.3, estHours: 1.5, hasWater: true, waterNote: 'Tersedia warung makan legendaris di puncak dengan menu mi instan, teh manis, dan nasi hangat', isCampsite: true, terrain: 'Punggungan sabana rumput terbuka dengan panorama megah 360 derajat Merbabu-Merapi-Telomoyo-Sindoro-Sumbing' }
        ]
      },
      {
        id: 'pendem',
        name: 'Jalur Pendem (Jalur Alternatif via Makam Ki Joko Pekik)',
        basecamp: 'Desa Pendem, Ngablak (1.280 mdpl)',
        distanceKm: 2.5,
        avgHoursAscent: 1.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Puncak Makam (1.710 mdpl)', 'Puncak Jiwa (1.726 mdpl)'],
        waypoints: [
          { name: 'Basecamp Pendem', elevation: 1280, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Area pemukiman warga desa Pendem dengan fasilitas parkir luas' },
          { name: 'Pos 1 Pendem', elevation: 1400, distanceKm: 0.8, estHours: 0.5, hasWater: true, isCampsite: false, terrain: 'Jalan setapak tanah padat kebun tembakau dan sayuran' },
          { name: 'Pos 2 Lembah Bambu', elevation: 1520, distanceKm: 1.6, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Rerimbunan rumpun bambu sejuk dan tanah berakar' },
          { name: 'Puncak Makam Keramat', elevation: 1710, distanceKm: 2.2, estHours: 1.5, hasWater: false, isCampsite: true, terrain: 'Situs makam leluhur dengan tanah datar rindang' },
          { name: 'Puncak Andong', elevation: 1726, distanceKm: 2.5, estHours: 1.8, hasWater: true, isCampsite: true, terrain: 'Puncak utama bersambung dengan Jalur Sawit' }
        ]
      }
    ]
  },
  {
    id: 'telomoyo',
    name: 'Gunung Telomoyo',
    elevation: 1894,
    location: 'Perbatasan Kabupaten Magelang & Kabupaten Semarang, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: 'Tek-Tok (1 Hari) / Setengah Hari (Half-Day Trip)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Tiket Masuk Wisata Alam Loket Dalangan (Grabag) & Sepakung (Banyubiru)',
    simaksiRequirements: [
      'KTP atau kartu identitas resmi pengunjung',
      'Tiket retribusi wisata Rp 15.000 / orang + asuransi wisata alam',
      'Bagi pengendara motor/mobil wajib cek kampas rem dan transmisi karena turunan panjang',
      'Patuhi batas kecepatan maksimal 20 km/jam di jalur wisata',
      'Dilarang melompat pagar pembatas tebing dan wajib membawa kantong sampah mandiri'
    ],
    image: '/images/mountains/telomoyo.svg',
    description: 'Gunung stratovolcano elok diapit Magelang dan Semarang yang menyajikan panorama spektakuler bentangan danau Rawa Pening, lautan awan pagi hari, serta siluet Gunung Andong, Merbabu, dan Ungaran. Dapat dijelajahi dengan trekking santai via jalur Arsal atau jalur lingkar beraspal dengan udara pegunungan yang sangat sejuk.',
    bestSeason: 'Sepanjang Tahun (Terbaik Juni - September saat langit cerah)',
    weather: {
      tempSummitMin: 15,
      tempSummitMax: 25,
      windKmh: 15,
      humidity: 68,
      rainChancePercent: 18,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pengelola Wisata Alam Telomoyo Dalangan & Arsal',
      phone: '0812-2578-4330 / 0858-6922-1140',
      sarLocal: 'SAR Kabupaten Magelang (0293-788115) / BPBD Kab. Semarang (024-6923456)',
      nearestHospital: 'RSUD dr. Gunawan Mangunkusumo Ambarawa / RSUD Tidar Magelang'
    },
    transport: {
      nearestStations: [
        'Stasiun Ambarawa (Wisata Heritage) - 18 km',
        'Stasiun Semarang Tawang / Poncol (SMT) - 55 km',
        'Stasiun Solo Balapan (SLO) - 62 km'
      ],
      nearestTerminals: [
        'Terminal Bawen Kabupaten Semarang - 24 km (Hub Bus Tol Trans Jawa)',
        'Terminal Tingkir Salatiga - 20 km',
        'Pasar Grabag Magelang - 10 km'
      ],
      options: [
        {
          name: 'Rute Terminal Bawen -> Pertigaan Secang -> Pasar Grabag -> Pintu Dalangan',
          nearestCity: 'Kota Salatiga, Ambarawa & Magelang',
          startingHub: 'Terminal Bawen / Terminal Tingkir Salatiga',
          steps: [
            {
              from: 'Terminal Bawen',
              to: 'Pasar Grabag (Magelang)',
              vehicle: 'Mikrobus / Angkutan Umum Jurusan Bawen - Magelang via Secang',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '45 menit',
              notes: 'Turun di Simpang Tiga Pasar Grabag'
            },
            {
              from: 'Pasar Grabag',
              to: 'Pintu Masuk Wisata Telomoyo (Dalangan)',
              vehicle: 'Ojek Pangkalan Grabag / Angkutan Pedesaan',
              fare: 'Rp 20.000 - Rp 25.000 / orang',
              duration: '20 menit',
              notes: 'Melewati panorama perbukitan pinus dan perkebunan kopi'
            }
          ],
          totalEstFare: 'Rp 35.000 - Rp 45.000 / orang (sekali jalan)',
          totalEstTime: '±1.5 jam',
          carterOption: {
            vehicle: 'Jeep Wisata Komunitas Telomoyo Adventure',
            fare: 'Rp 350.000 - Rp 400.000 / jeep',
            capacity: '4 - 5 orang',
            notes: 'Paket antar jemput jelajah puncak Telomoyo, Awang-Awang Sky View, dan Embung Kledung'
          },
          ojekOption: {
            fare: 'Rp 40.000 - Rp 50.000 / orang (PP)',
            notes: 'Ojek lokal antar-jemput dari loket bawah sampai menara pemancar puncak'
          },
          tips: 'Waktu terbaik tiba di gerbang masuk adalah pukul 04.30 - 05.00 pagi untuk berburu fenomena samudra awan Rawa Pening dan matahari terbit emas.'
        }
      ]
    },
    trails: [
      {
        id: 'arsal',
        name: 'Jalur Trekking Arsal - Dalangan (Jalur Trekking Alami & Teduh)',
        basecamp: 'Pintu Masuk Wisata Dalangan, Grabag (1.450 mdpl)',
        distanceKm: 3.2,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Camp Awang-Awang Telomoyo', 'Pelataran Puncak Tower (1.894 mdpl)'],
        waypoints: [
          { name: 'Loket Tiket Dalangan', elevation: 1450, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang loket resmi, tempat parkir kendaraan, dan deretan kafe lokal' },
          { name: 'Jalur Setapak Pinus Arsal', elevation: 1550, distanceKm: 0.8, estHours: 0.4, hasWater: true, waterNote: 'Warung kopi dan fasilitas toilet bersih', isCampsite: false, terrain: 'Jalan setapak beralas tanah padat dan serasah pinus yang teduh' },
          { name: 'Spot Kaca Awang-Awang Sky View', elevation: 1700, distanceKm: 1.8, estHours: 0.9, hasWater: true, waterNote: 'Kafe modern dengan dek kaca pemandangan Gunung Andong & Merbabu', isCampsite: false, terrain: 'Balkon tebing panoramik berpagar besi kokoh' },
          { name: 'Tikungan Samudra Awan', elevation: 1810, distanceKm: 2.6, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Punggungan terbuka langsung menghadap bentangan danau Rawa Pening' },
          { name: 'Puncak Menara Telomoyo (1.894 mdpl)', elevation: 1894, distanceKm: 3.2, estHours: 1.5, hasWater: true, waterNote: 'Banyak warung makan puncak (teh poci hangat, gorengan mendoan, mi kuah)', isCampsite: true, terrain: 'Kawasan pemancar telekomunikasi dengan pemandangan 360 derajat mengagumkan' }
        ]
      },
      {
        id: 'sepakung',
        name: 'Jalur Sepakung - Gumuk Reco (Pintu Masuk Kabupaten Semarang)',
        basecamp: 'Desa Wisata Sepakung, Banyubiru (1.380 mdpl)',
        distanceKm: 3.8,
        avgHoursAscent: 2.0,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Camping Ground Inggit Sepakung (1.720 mdpl)', 'Puncak Telomoyo'],
        waypoints: [
          { name: 'Desa Wisata Sepakung', elevation: 1380, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Desa wisata asri dengan homestay dan balai kesenian' },
          { name: 'Gumuk Reco & Ayunan Langit', elevation: 1500, distanceKm: 1.1, estHours: 0.6, hasWater: true, isCampsite: false, terrain: 'Tebing batu kapur purba dan jembatan kaca' },
          { name: 'Hutan Pinus Ondo Rante', elevation: 1650, distanceKm: 2.2, estHours: 1.2, hasWater: true, waterNote: 'Sumber air alami pegunungan', isCampsite: false, terrain: 'Jalur tanah berundak bambu sejuk alami' },
          { name: 'Camping Ground Inggit', elevation: 1720, distanceKm: 2.9, estHours: 1.5, hasWater: true, isCampsite: true, terrain: 'Area perkemahan rumput datar berlatar Danau Rawa Pening' },
          { name: 'Puncak Telomoyo', elevation: 1894, distanceKm: 3.8, estHours: 2.0, hasWater: true, isCampsite: true, terrain: 'Puncak tertinggi bersambung dengan Jalur Dalangan' }
        ]
      }
    ]
  },
  {
    id: 'seroja',
    name: 'Gunung Seroja (Bukit Seroja)',
    elevation: 1500,
    location: 'Desa Maron, Kecamatan Garung, Kabupaten Wonosobo, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok Santai 2 Jam PP) / 2 Hari 1 Malam (Family Camping)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Loket Tiket Wisata Alam Bukit Seroja Maron (On-site)',
    simaksiRequirements: [
      'Registrasi langsung di loket tiket Basecamp Seroja Maron',
      'Membawa kartu identitas diri (KTP/SIM/Kartu Pelajar)',
      'Menjaga kebersihan dan membawa turun kembali semua sampah logistik',
      'Dilarang membuat perapian terbuka di dekat semak kering dan area perkebunan teh'
    ],
    image: '/images/mountains/seroja.svg',
    description: 'Bukit panorama menakjubkan yang bertengger di atas Danau Telaga Menjer pada ketinggian 1.500 mdpl. Menyajikan perpaduan pemandangan spektakuler danau hijau toska, kebun teh berundak, serta latar belakang siluet megah Gunung Sindoro dan Dieng. Sangat ramah keluarga, pemula, dan menjadi lokasi favorit berburu sunrise tanpa perlu trekking berat.',
    bestSeason: 'Mei - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 24,
      windKmh: 12,
      humidity: 78,
      rainChancePercent: 15,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Pengelola Wisata Alam Bukit Seroja Maron',
      phone: '0821-3655-4421',
      sarLocal: 'SAR Wonosobo & BPBD Wonosobo (0811-2828-115)',
      nearestHospital: 'RSUD KRT Setjonegoro Wonosobo & Puskesmas Garung'
    },
    transport: {
      nearestStations: [
        'Stasiun Purwokerto (PWT) - 86 km',
        'Stasiun Kutoarjo (KTA) - 78 km'
      ],
      nearestTerminals: [
        'Terminal Mendolo Wonosobo - 14 km'
      ],
      options: [
        {
          name: 'Rute Terminal Mendolo -> Pasar Garung -> Telaga Menjer / Seroja',
          nearestCity: 'Kota Wonosobo',
          startingHub: 'Terminal Mendolo Wonosobo',
          steps: [
            {
              from: 'Terminal Mendolo',
              to: 'Pasar Garung',
              vehicle: 'Mikrobus Dieng / Angkutan Kuning',
              fare: 'Rp 10.000 / orang',
              duration: '25 menit',
              notes: 'Naik angkutan umum jurusan Wonosobo - Dieng, turun di pertigaan PLTA Menjer / Garung'
            },
            {
              from: 'Pasar Garung',
              to: 'Basecamp Bukit Seroja Maron',
              vehicle: 'Ojek Pangkalan Garung / Ojek Online',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '15 menit',
              notes: 'Melewati jalan beraspal mulus tepi Telaga Menjer'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 30.000 / orang (sekali jalan)',
          totalEstTime: '±40 menit',
          carterOption: {
            vehicle: 'Mobil Carter / Angkot Drop Wonosobo',
            fare: 'Rp 150.000 - Rp 200.000 / mobil',
            capacity: '6 - 7 orang',
            notes: 'Antar jemput langsung dari Stasiun Purwokerto/Kutoarjo atau Terminal Mendolo'
          },
          ojekOption: {
            fare: 'Rp 30.000 / orang (PP)',
            notes: 'Ojek lokal antar-jemput dari Pasar Garung ke Bukit Seroja'
          },
          tips: 'Kunjungi pada waktu fajar (05.00 pagi) untuk menikmati kabut pagi mengambang tipis di atas permukaan Telaga Menjer berlatar matahari terbit keemasan.'
        }
      ]
    },
    trails: [
      {
        id: 'maron',
        name: 'Jalur Bukit Seroja via Maron',
        basecamp: 'Pintu Masuk Wisata Desa Maron, Garung (1.350 mdpl)',
        distanceKm: 1.8,
        avgHoursAscent: 0.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Camping Ground Dek Kayu Seroja', 'Puncak Bukit Seroja'],
        waypoints: [
          { name: 'Gerbang Loket Maron', elevation: 1350, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Area parkir mobil/motor, mushola, toilet, dan kedai kopi' },
          { name: 'Jalur Kebun Teh & Pinus', elevation: 1410, distanceKm: 0.7, estHours: 0.3, hasWater: true, waterNote: 'Warung teh lokal dan gazebo santai', isCampsite: false, terrain: 'Jalan setapak bertangga semen dan serasah pinus yang sangat teduh' },
          { name: 'Spot Gardu Pandang Telaga Menjer', elevation: 1470, distanceKm: 1.3, estHours: 0.5, hasWater: true, waterNote: 'Spot foto instagramable dan kafe lereng', isCampsite: false, terrain: 'Balkon kayu kokoh dengan pemandangan danau 180 derajat' },
          { name: 'Puncak Bukit Seroja (1.500 mdpl)', elevation: 1500, distanceKm: 1.8, estHours: 0.8, hasWater: true, waterNote: 'Kantin dan fasilitas air bersih tersedia di area camp', isCampsite: true, terrain: 'Hamparan rumput hijau datar berlatar belakang siluet Gunung Sindoro' }
        ]
      }
    ]
  },
  {
    id: 'sikendil',
    name: 'Gunung Sikendil',
    elevation: 1800,
    location: 'Sibajag Green Canyon, Perbatasan Sigedang (Wonosobo) & Candiroto (Temanggung), Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari (Tektok Cepat 1.5 Jam PP) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Sikendil Sibajag (On-site Langsung)',
    simaksiRequirements: [
      'Pendaftaran langsung di Basecamp Sikendil Sibajag Green Canyon',
      'Tiket simaksi dan retribusi kebersihan',
      'Wajib menggunakan sepatu/sandal gunung dengan grip memadai',
      'Membawa turun seluruh sampah pribadi (zero waste)'
    ],
    image: '/images/mountains/sikendil.svg',
    description: 'Puncak eksotis berketinggian 1.800 mdpl yang berdiri gagah tepat berhadapan dengan dinding kerucut raksasa Gunung Sindoro. Memiliki jalur trekking yang sangat ringkas dan bersahabat (±45 menit dari basecamp), menjadikannya destinasi tektok favorit para pemburu golden sunrise dan pendaki pemula yang mendambakan panorama Sindoro berskala megah dari jarak dekat.',
    bestSeason: 'April - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 12,
      tempSummitMax: 22,
      windKmh: 16,
      humidity: 80,
      rainChancePercent: 18,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Basecamp Gunung Sikendil Sibajag',
      phone: '0857-4321-8890',
      sarLocal: 'SAR Temanggung (0856-4355-6789) & SAR Wonosobo (0811-2828-115)',
      nearestHospital: 'RSUD Djojonegoro Temanggung & RS PKU Muhammadiyah Wonosobo'
    },
    transport: {
      nearestStations: [
        'Stasiun Semarang Poncol (SMC) - 88 km',
        'Stasiun Purwokerto (PWT) - 95 km'
      ],
      nearestTerminals: [
        'Terminal Madureso Temanggung - 32 km',
        'Terminal Mendolo Wonosobo - 24 km'
      ],
      options: [
        {
          name: 'Rute Wonosobo -> Kejajar -> Perkebunan Teh Tambi / Sibajag',
          nearestCity: 'Kabupaten Temanggung & Wonosobo',
          startingHub: 'Terminal Mendolo Wonosobo / Simpang Tiga Kejajar',
          steps: [
            {
              from: 'Terminal Mendolo Wonosobo',
              to: 'Simpang Tiga Kejajar / Sigedang',
              vehicle: 'Mikrobus Jurusan Dieng',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Minta turun di Simpang Tambi / Sigedang arah Temanggung'
            },
            {
              from: 'Simpang Sigedang',
              to: 'Basecamp Sibajag Sikendil',
              vehicle: 'Ojek Lokal / Angkutan Pedesaan',
              fare: 'Rp 20.000 / orang',
              duration: '20 menit',
              notes: 'Melintasi jalanan asri tengah perkebunan teh Tambi yang sejuk'
            }
          ],
          totalEstFare: 'Rp 35.000 / orang (sekali jalan)',
          totalEstTime: '±55 menit',
          carterOption: {
            vehicle: 'Jeep Wisata Dieng / Carter Avanza',
            fare: 'Rp 300.000 - Rp 350.000 / mobil',
            capacity: '5 - 6 orang',
            notes: 'Layanan antar jemput dari Alun-Alun Wonosobo atau Temanggung langsung ke basecamp'
          },
          ojekOption: {
            fare: 'Rp 35.000 / orang (PP)',
            notes: 'Ojek lokal siap siaga dari Simpang Sigedang ke pintu basecamp'
          },
          tips: 'Mulai mendaki sekitar pukul 04.30 subuh menggunakan headlamp. Dalam 40-50 menit Anda sudah sampai di puncak tepat saat matahari terbit di balik punggung Gunung Sindoro.'
        }
      ]
    },
    trails: [
      {
        id: 'sibajag',
        name: 'Jalur Sikendil via Sibajag Green Canyon',
        basecamp: 'Basecamp Sibajag, Sigedang (1.520 mdpl)',
        distanceKm: 1.5,
        avgHoursAscent: 0.8,
        difficulty: 'Pemula',
        waterAvailability: 'Musiman',
        popularCamps: ['Puncak Sikendil (1.800 mdpl)'],
        waypoints: [
          { name: 'Basecamp Sibajag', elevation: 1520, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Basecamp ramah pendaki, penitipan kendaraan, toilet, dan warung logistik' },
          { name: 'Batas Perkebunan Teh', elevation: 1610, distanceKm: 0.5, estHours: 0.3, hasWater: false, isCampsite: false, terrain: 'Jalan setapak bertanah di sela tanaman teh dan pohon pinus' },
          { name: 'Punggungan Sabana Sikendil', elevation: 1720, distanceKm: 1.0, estHours: 0.5, hasWater: false, isCampsite: false, terrain: 'Punggungan terbuka dengan hembusan angin sejuk menghadap Gunung Sindoro' },
          { name: 'Puncak Sikendil (1.800 mdpl)', elevation: 1800, distanceKm: 1.5, estHours: 0.8, hasWater: false, isCampsite: true, terrain: 'Area puncak datar berumput dengan pemandangan megah 360 derajat' }
        ]
      }
    ]
  },
  {
    id: 'sibuthak',
    name: 'Gunung Sibuthak',
    elevation: 2235,
    location: 'Desa Kalidesel, Kecamatan Watumalang, Kabupaten Wonosobo, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam (Sangat Direkomendasikan) / 1 Hari (Tektok 5-6 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Kompak Gunung Sibuthak Kalidesel (On-site & Reservasi WhatsApp)',
    simaksiRequirements: [
      'Registrasi data identitas pendaki di Basecamp Kalidesel',
      'Pengecekan perlengkapan standar pendakian dingin (jaket hangat, tenda, sleeping bag, matras)',
      'Wajib membawa persediaan air yang cukup (mata air berada di jalur tengah)',
      'Dilarang keras membuang sampah sembarangan di area savana dan batas hutan'
    ],
    image: '/images/mountains/sibuthak.svg',
    description: 'Permata tersembunyi di kawasan selatan Pegunungan Dieng berketinggian 2.235 mdpl. Gunung Sibuthak terkenal dengan bentang padang sabana rumput emas nan luas menyerupai bukit Teletubbies, spot sunrise camp yang hening, serta pemandangan terbuka tanpa halangan ke arah Gunung Sindoro, Sumbing, Slamet, dan gugusan kawah Dieng.',
    bestSeason: 'Mei - September (Musim Kemarau)',
    weather: {
      tempSummitMin: 7,
      tempSummitMax: 18,
      windKmh: 20,
      humidity: 82,
      rainChancePercent: 20,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Sibuthak Kompak Kalidesel',
      phone: '0852-9012-3344',
      sarLocal: 'SAR Wonosobo (0811-2828-115) & Polsek Watumalang',
      nearestHospital: 'RSUD KRT Setjonegoro Wonosobo & Puskesmas Watumalang'
    },
    transport: {
      nearestStations: [
        'Stasiun Kutoarjo (KTA) - 76 km',
        'Stasiun Purwokerto (PWT) - 88 km'
      ],
      nearestTerminals: [
        'Terminal Mendolo Wonosobo - 18 km',
        'Terminal Sawangan Watumalang - 9 km'
      ],
      options: [
        {
          name: 'Rute Wonosobo Kota -> Watumalang -> Desa Kalidesel',
          nearestCity: 'Kota Wonosobo',
          startingHub: 'Terminal Mendolo / Pasar Induk Wonosobo',
          steps: [
            {
              from: 'Terminal Mendolo Wonosobo',
              to: 'Kecamatan Watumalang',
              vehicle: 'Angkutan Pedesaan Mikrobus',
              fare: 'Rp 12.000 / orang',
              duration: '30 menit',
              notes: 'Turun di Simpang Pasar Watumalang'
            },
            {
              from: 'Pasar Watumalang',
              to: 'Basecamp Kalidesel Sibuthak',
              vehicle: 'Ojek Lokal Watumalang / Pick-up Carter',
              fare: 'Rp 20.000 - Rp 25.000 / orang',
              duration: '25 menit',
              notes: 'Jalanan pedesaan asri menanjak menuju Desa Tertinggi Kalidesel'
            }
          ],
          totalEstFare: 'Rp 32.000 - Rp 37.000 / orang (sekali jalan)',
          totalEstTime: '±1 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Angkot Wonosobo',
            fare: 'Rp 200.000 - Rp 250.000 / rombongan',
            capacity: '8 - 10 orang',
            notes: 'Layanan rombongan langsung dari Terminal Mendolo sampai pintu Basecamp Kalidesel'
          },
          ojekOption: {
            fare: 'Rp 40.000 / orang (PP)',
            notes: 'Ojek warga lokal standby untuk drop pulang-pergi'
          },
          tips: 'Suhu malam hari di sabana Sibuthak bisa mencapai 7°C. Pastikan membawa sleeping bag tebal berdaya tahan dingin dan windbreaker windproof.'
        }
      ]
    },
    trails: [
      {
        id: 'kalidesel',
        name: 'Jalur Kalidesel (Jalur Sabana Teletubbies)',
        basecamp: 'Desa Wisata Kalidesel, Watumalang (1.680 mdpl)',
        distanceKm: 3.6,
        avgHoursAscent: 3.0,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Camp Sabana 1', 'Pelataran Puncak Sibuthak (2.235 mdpl)'],
        waypoints: [
          { name: 'Basecamp Kompak Kalidesel', elevation: 1680, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Rumah basecamp warga, area parkir, toilet, dan musala' },
          { name: 'Pos 1 Batas Ladang Kalidesel', elevation: 1820, distanceKm: 1.0, estHours: 0.7, hasWater: false, isCampsite: false, terrain: 'Jalan setapak bertanah melintasi kebun sayur kol dan kentang' },
          { name: 'Pos 2 Pintu Rimba & Sumber Air', elevation: 1980, distanceKm: 2.0, estHours: 1.5, hasWater: true, waterNote: 'Mata air pipa alami terakhir sebelum memasuki sabana terbuka', isCampsite: false, terrain: 'Hutan vegetasi cantigi dan semak pegunungan teduh' },
          { name: 'Pos 3 Sabana Bawah (Bukit Teletubbies)', elevation: 2120, distanceKm: 2.9, estHours: 2.3, hasWater: false, isCampsite: true, terrain: 'Padang rumput terbuka yang luas dan bergelombang asri' },
          { name: 'Puncak Gunung Sibuthak (2.235 mdpl)', elevation: 2235, distanceKm: 3.6, estHours: 3.0, hasWater: false, isCampsite: true, terrain: 'Puncak bukit sabana terbuka dengan panorama 360 derajat Sindoro, Sumbing, dan Dieng' }
        ]
      }
    ]
  },
  {
    id: 'bismo',
    name: 'Gunung Bismo',
    elevation: 2365,
    location: 'Kawasan Dataran Tinggi Dieng, Kabupaten Wonosobo, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam / 1 Hari (Tektok Populer 3.5 - 4 Jam PP)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Silandak, Sikunang & Deroduwur (On-site)',
    simaksiRequirements: [
      'Registrasi kartu identitas resmi di Basecamp (Silandak / Sikunang / Deroduwur)',
      'Tiket simaksi dan asuransi pendakian resmi',
      'Wajib membawa perlengkapan bivak/tenda kokoh karena angin kaldera cukup kencang',
      'Wajib mematuhi etika konservasi alam dan membawa turun seluruh sampah'
    ],
    image: '/images/mountains/bismo.svg',
    description: 'Gunung api purba berdinding kaldera tapal kuda spektakuler di jajaran Dataran Tinggi Dieng berketinggian 2.365 mdpl. Memiliki formasi puncak yang sangat unik: Puncak Indraprasta (tertinggi), Puncak Nganjir, Puncak Tugu Nusa, dan Puncak Sikunang. Dari bibir kalderanya, pendaki disuguhkan jurang dramatis ke kawah purba amfiteater serta panorama lautan awan yang menawan.',
    bestSeason: 'Mei - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 6,
      tempSummitMax: 17,
      windKmh: 24,
      humidity: 80,
      rainChancePercent: 15,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Bismo Silandak & Sikunang',
      phone: '0822-4211-9988',
      sarLocal: 'SAR Wonosobo (0811-2828-115) & Relawan Bismo Rescue',
      nearestHospital: 'RSUD KRT Setjonegoro Wonosobo & Puskesmas Kejajar 1'
    },
    transport: {
      nearestStations: [
        'Stasiun Purwokerto (PWT) - 86 km',
        'Stasiun Kutoarjo (KTA) - 82 km'
      ],
      nearestTerminals: [
        'Terminal Mendolo Wonosobo - 16 km'
      ],
      options: [
        {
          name: 'Rute Terminal Mendolo -> Garung / Mojotengah -> Basecamp Silandak',
          nearestCity: 'Kota Wonosobo & Kejajar',
          startingHub: 'Terminal Mendolo Wonosobo',
          steps: [
            {
              from: 'Terminal Mendolo',
              to: 'Pertigaan Garung / Slukatan',
              vehicle: 'Mikrobus Dieng',
              fare: 'Rp 10.000 / orang',
              duration: '20 menit',
              notes: 'Minta turun di pertigaan menuju Desa Slukatan'
            },
            {
              from: 'Pertigaan Garung',
              to: 'Basecamp Bismo via Silandak',
              vehicle: 'Ojek Basecamp Silandak',
              fare: 'Rp 15.000 / orang',
              duration: '15 menit',
              notes: 'Melintasi desa lereng Bismo dengan pemandangan kebun carica'
            }
          ],
          totalEstFare: 'Rp 25.000 / orang (sekali jalan)',
          totalEstTime: '±35 menit',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Angkot Wonosobo',
            fare: 'Rp 180.000 - Rp 220.000 / rombongan',
            capacity: '7 - 8 orang',
            notes: 'Antar langsung rombongan dari Terminal Mendolo ke halaman Basecamp Silandak'
          },
          ojekOption: {
            fare: 'Rp 30.000 - Rp 40.000 / orang',
            notes: 'Tersedia Ojek Tani/Pendaki dari Basecamp Silandak sampai Pos 2 untuk memangkas waktu tanjakan!'
          },
          tips: 'Bagi pendaki tektok, manfaatkan layanan ojek pos 2 di jalur Silandak untuk menghemat waktu dan tenaga, sehingga Anda bisa mencapai Puncak Indraprasta dalam 1.5 - 2 jam saja!'
        }
      ]
    },
    trails: [
      {
        id: 'silandak',
        name: 'Jalur Silandak (Jalur Favorit dengan Fasilitas Ojek Pos 2)',
        basecamp: 'Desa Slukatan, Mojotengah / Garung (1.600 mdpl)',
        distanceKm: 4.8,
        avgHoursAscent: 3.5,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 3 Camp Hutan', 'Puncak Indraprasta (2.365 mdpl)'],
        waypoints: [
          { name: 'Basecamp Silandak', elevation: 1600, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Basecamp lengkap, pendaftaran, persewaan alat, warung makan' },
          { name: 'Pos 1 Gardu Pandang Slukatan', elevation: 1780, distanceKm: 1.2, estHours: 0.8, hasWater: true, waterNote: 'Warung makanan dan ojek shelter', isCampsite: false, terrain: 'Jalan semen dan makadam kebun penduduk' },
          { name: 'Pos 2 Batas Hutan (Drop Ojek)', elevation: 1960, distanceKm: 2.3, estHours: 1.5, hasWater: true, waterNote: 'Tandon air bersih dari pipa gunung', isCampsite: false, terrain: 'Titik akhir ojek, mulai memasuki pintu rimba hutan heterogen' },
          { name: 'Pos 3 Hutan Pakis & Camp', elevation: 2150, distanceKm: 3.5, estHours: 2.4, hasWater: false, isCampsite: true, terrain: 'Tanah datar berpayung pepohonan pakis hutan Dieng yang rimbun' },
          { name: 'Puncak Indraprasta (2.365 mdpl)', elevation: 2365, distanceKm: 4.8, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Bibir kaldera amfiteater dengan panorama spektakuler Sindoro, Sumbing, Prau, dan Telaga Menjer' }
        ]
      },
      {
        id: 'sikunang',
        name: 'Jalur Sikunang (Jalur Singkat via Utara Kejajar)',
        basecamp: 'Desa Sikunang, Kejajar (1.820 mdpl)',
        distanceKm: 3.8,
        avgHoursAscent: 2.5,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Puncak Sikunang', 'Puncak Tugu Nusa'],
        waypoints: [
          { name: 'Basecamp Sikunang', elevation: 1820, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pintu masuk utara dekat kawasan wisata Dieng' },
          { name: 'Batas Ladang Kentang Sikunang', elevation: 1950, distanceKm: 1.1, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan tanah berundak melewati terasering Dieng' },
          { name: 'Pos Singgahan Rimba', elevation: 2120, distanceKm: 2.2, estHours: 1.4, hasWater: false, isCampsite: false, terrain: 'Jalur setapak hutan pinus dan cantigi' },
          { name: 'Puncak Tugu Nusa & Kaldera Bismo', elevation: 2365, distanceKm: 3.8, estHours: 2.5, hasWater: false, isCampsite: true, terrain: 'Punggungan terbuka kaldera tapal kuda memanjang menuju Indraprasta' }
        ]
      }
    ]
  },
  {
    id: 'wilis',
    name: 'Gunung Wilis',
    elevation: 2563,
    location: 'Kawasan Pegunungan Wilis, Perbatasan Kabupaten Kediri, Nganjuk, Madiun, Ponorogo, Tulungagung & Trenggalek, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Mahir',
    recommendedDays: '2 Hari 1 Malam / 3 Hari 2 Malam (Ekspedisi Rimba)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Kare (Madiun) & Pos Roro Kuning / Bajulan (Nganjuk) (On-site)',
    simaksiRequirements: [
      'Registrasi kartu identitas (KTP/SIM/Paspor) di pos basecamp setempat',
      'Membawa perlengkapan survival dan navigasi rimba (kompas, peta, GPS offline)',
      'Wajib menggunakan tenda/flysheet berkualitas waterproof karena kelembapan hutan Wilis sangat tinggi',
      'Membawa water filter / alat sterilisasi air untuk mengambil sumber mata air rimba',
      'Menaati kearifan lokal dan dilarang merusak hutan lumut purba serta ekosistem satwa'
    ],
    image: '/images/mountains/wilis.svg',
    description: 'Gugusan pegunungan api purba non-aktif yang membentang di enam kabupaten di Jawa Timur. Gunung Wilis terkenal dengan hutan hujan tropis basah perawan yang diselimuti lumut purba (mossy forest), vegetasi cantigi rapat, serta aliran mata air pegunungan yang sangat jernih. Memiliki puncak-puncak legendaris seperti Puncak Trogati / Argokaloso (2.563 mdpl) sebagai puncak tertinggi, Puncak Limas (2.184 mdpl), dan Puncak Wilis yang menyajikan sensasi petualangan rimba sejati nan hening.',
    bestSeason: 'Mei - September (Musim Kemarau)',
    weather: {
      tempSummitMin: 8,
      tempSummitMax: 18,
      windKmh: 20,
      humidity: 88,
      rainChancePercent: 25,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Basecamp Pendakian Kare Madiun & Pos Bajulan Nganjuk',
      phone: '0812-3488-7650',
      sarLocal: 'Basarnas Pos Trenggalek / Madiun (0351-462100) & BPBD Nganjuk',
      nearestHospital: 'RSUD dr. Soedono Madiun & RSUD Nganjuk'
    },
    transport: {
      nearestStations: [
        'Stasiun Madiun (MN) - 34 km ke Kare',
        'Stasiun Nganjuk (NJ) - 28 km ke Bajulan',
        'Stasiun Kediri (KD) - 32 km ke Besuki'
      ],
      nearestTerminals: [
        'Terminal Purboyo Madiun - 36 km',
        'Terminal Anjuk Ladang Nganjuk - 26 km'
      ],
      options: [
        {
          name: 'Rute Stasiun/Terminal Madiun -> Dungus -> Basecamp Kare (Puncak Limas & Trogati)',
          nearestCity: 'Kota Madiun & Nganjuk',
          startingHub: 'Stasiun Madiun / Terminal Purboyo',
          steps: [
            {
              from: 'Stasiun / Terminal Madiun',
              to: 'Pasar Dungus',
              vehicle: 'Angkutan Umum / Bus Mini Madiun-Dungus',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Pusat transit kecamatan sebelum lereng Wilis'
            },
            {
              from: 'Pasar Dungus',
              to: 'Basecamp Desa Candi, Kare',
              vehicle: 'Ojek Pangkalan / Angkutan Pedesaan',
              fare: 'Rp 25.000 - Rp 30.000 / orang',
              duration: '30 menit',
              notes: 'Melewati perkebunan kopi Kandangan dan hutan pinus asri'
            }
          ],
          totalEstFare: 'Rp 40.000 - Rp 45.000 / orang (sekali jalan)',
          totalEstTime: '±1.2 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Elf Madiun',
            fare: 'Rp 250.000 - Rp 300.000 / rombongan',
            capacity: '7 - 8 orang',
            notes: 'Antar jemput langsung dari Stasiun Madiun ke Basecamp Candi Kare'
          },
          ojekOption: {
            fare: 'Rp 45.000 / orang (PP)',
            notes: 'Ojek lokal dari Pasar Dungus langsung ke titik start Dusun Candi'
          },
          tips: 'Jalur pendakian Wilis memiliki vegetasi yang sangat lebat dan minim petunjuk arah buatan. Sangat disarankan mendaki bersama pemandu lokal atau pendaki yang sudah berpengalaman navigasi rimba.'
        }
      ]
    },
    trails: [
      {
        id: 'kare',
        name: 'Jalur Kare - Dusun Candi (Madiun)',
        basecamp: 'Dusun Candi, Desa Kare, Madiun (780 mdpl)',
        distanceKm: 11.2,
        avgHoursAscent: 8.5,
        difficulty: 'Mahir',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Pondok Damar', 'Pos 3 Hutan Lumut Rimba', 'Puncak Limas (2.184 mdpl)'],
        waypoints: [
          { name: 'Basecamp Candi Kare', elevation: 780, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Basecamp ramah pendaki, musala, fasilitas mandi, dan tempat parkir' },
          { name: 'Batas Perkebunan Kopi Kandangan', elevation: 1100, distanceKm: 2.8, estHours: 1.8, hasWater: true, waterNote: 'Mata air pipa kebun kopi', isCampsite: false, terrain: 'Jalan tanah makadam melintasi perkebunan kopi tua kolonial' },
          { name: 'Pos 2 Pondok Damar', elevation: 1450, distanceKm: 5.2, estHours: 3.5, hasWater: true, waterNote: 'Mata air sungai pegunungan jernih', isCampsite: true, terrain: 'Area datar luas di bawah naungan pohon damar dan pinus' },
          { name: 'Pos 3 Hutan Lumut Rimba', elevation: 1850, distanceKm: 7.8, estHours: 5.5, hasWater: true, waterNote: 'Sumber air rembesan batu alami', isCampsite: true, terrain: 'Kawasan hutan hujan basah lebat berselimut lumut hijau tebal' },
          { name: 'Puncak Limas', elevation: 2184, distanceKm: 9.6, estHours: 7.2, hasWater: false, isCampsite: true, terrain: 'Puncak berbatu dengan view lembah Madiun dan jajaran punggungan Wilis' },
          { name: 'Puncak Trogati / Argokaloso (2.563 mdpl)', elevation: 2563, distanceKm: 11.2, estHours: 8.5, hasWater: false, isCampsite: true, terrain: 'Puncak tertinggi Pegunungan Wilis dengan tugu triangulasi purba' }
        ]
      },
      {
        id: 'bajulan',
        name: 'Jalur Roro Kuning - Bajulan (Nganjuk)',
        basecamp: 'Desa Wisata Bajulan, Loceret, Nganjuk (650 mdpl)',
        distanceKm: 12.5,
        avgHoursAscent: 9.0,
        difficulty: 'Mahir',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Pondok Seng', 'Camp Lembah Pinus', 'Puncak Sekartaji'],
        waypoints: [
          { name: 'Pintu Gerbang Roro Kuning', elevation: 650, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Kawasan wisata air terjun dan loket registrasi pendakian' },
          { name: 'Pos 1 Sekartaji', elevation: 1050, distanceKm: 3.1, estHours: 2.0, hasWater: true, waterNote: 'Aliran sungai lereng pegunungan', isCampsite: false, terrain: 'Jalan setapak tanah di sela hutan pinus dan semak' },
          { name: 'Pos 2 Pondok Seng', elevation: 1520, distanceKm: 6.5, estHours: 4.5, hasWater: true, waterNote: 'Sungai kecil berair jernih pegunungan', isCampsite: true, terrain: 'Tempat istirahat favorit pendaki dengan shelter seng dan sumber air' },
          { name: 'Pos 3 Savana Cemara', elevation: 2020, distanceKm: 9.8, estHours: 7.0, hasWater: false, isCampsite: true, terrain: 'Punggungan terbuka berpagar pohon cemara gunung dan cantigi' },
          { name: 'Puncak Wilis / Trogati (2.563 mdpl)', elevation: 2563, distanceKm: 12.5, estHours: 9.0, hasWater: false, isCampsite: true, terrain: 'Titik tertinggi bersambung dengan pertemuan jalur Madiun dan Kediri' }
        ]
      }
    ]
  },
  {
    id: 'rogojembangan',
    name: 'Gunung Rogojembangan',
    elevation: 2177,
    location: 'Kabupaten Pekalongan & Banjarnegara, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam / 1 Hari Tektok Jungle Trek',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Curug Muncar Petungkriyono / Perhutani KPH Pekalongan Timur',
    simaksiRequirements: [
      'Registrasi langsung di Pos Basecamp Desa Curug Muncar (Petungkriyono) atau Pos Wanayasa',
      'Kartu identitas resmi (KTP / SIM / Kartu Pelajar) asli',
      'Surat keterangan sehat bagi pendaki luar kota',
      'Wajib membawa perlengkapan standar hutan hujan (jas hujan, gaiter, headlamp cadangan)',
      'Membawa kembali seluruh sampah logistik (Zero Waste SOP)'
    ],
    image: '/images/mountains/rogojembangan.svg',
    description: 'Puncak tertinggi di jajaran Pegunungan Serayu Utara bagian barat (2.177 mdpl) yang membelah Pekalongan dan Banjarnegara. Terkenal dengan hutan lumut alami yang basah dan rapat, air terjun Curug Muncar bertingkat di kaki gunung, habitat satwa endemik Owa Jawa di Petungkriyono, serta pesona panorama bentang pegunungan tengah Jawa yang masih sangat asri.',
    bestSeason: 'Mei - Oktober',
    weather: {
      tempSummitMin: 12,
      tempSummitMax: 20,
      windKmh: 16,
      humidity: 85,
      rainChancePercent: 30,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Rogojembangan Curug Muncar Petungkriyono',
      phone: '0852-2514-8890',
      sarLocal: 'Pos SAR Pekalongan & BPBD Banjarnegara (0285-433399 / 0286-591211)',
      nearestHospital: 'RSUD Kajen Pekalongan (0285-381001)'
    },
    transport: {
      nearestStations: [
        'Stasiun Pekalongan (PK) - 48 km ke Petungkriyono',
        'Stasiun Purwokerto (PWT) - 75 km via Banjarnegara'
      ],
      nearestTerminals: [
        'Terminal Kajen Pekalongan',
        'Terminal Induk Banjarnegara'
      ],
      options: [
        {
          name: 'Rute Stasiun Pekalongan -> Doro -> Petungkriyono -> Curug Muncar',
          nearestCity: 'Kota Pekalongan / Kajen',
          startingHub: 'Stasiun Pekalongan (PK) / Terminal Pekalongan',
          steps: [
            {
              from: 'Stasiun Pekalongan',
              to: 'Pasar Doro Pekalongan',
              vehicle: 'Angkutan Pedesaan (Angkot Kuning/Mikrolet)',
              fare: 'Rp 15.000 / orang',
              duration: '45 menit',
              notes: 'Tersedia rutin dari pagi hingga sore hari'
            },
            {
              from: 'Pasar Doro',
              to: 'Basecamp Curug Muncar Petungkriyono',
              vehicle: 'Mobil Bak Terbuka / Ojek Lokal Petungkriyono',
              fare: 'Rp 35.000 - Rp 50.000 / orang',
              duration: '60 menit',
              notes: 'Jalur menanjak berkelok menyusuri hutan lindung Petungkriyono'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 65.000 / orang (sekali jalan)',
          totalEstTime: '±1.8 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Elf Petungkriyono',
            fare: 'Rp 300.000 - Rp 350.000 / rombongan',
            capacity: '7 - 9 orang',
            notes: 'Antar jemput langsung dari Stasiun Pekalongan ke Curug Muncar'
          },
          ojekOption: {
            fare: 'Rp 60.000 / orang (sekali jalan)',
            notes: 'Ojek pangkalan Pasar Doro siap antar ke basecamp pendakian'
          },
          tips: 'Jalur Petungkriyono memiliki kelembaban tinggi dan pacet di musim hujan, gunakan celana panjang rapat, gaiter, dan bawa lotion antiserangga.'
        }
      ]
    },
    trails: [
      {
        id: 'curug-muncar',
        name: 'Jalur Curug Muncar (Petungkriyono, Pekalongan)',
        basecamp: 'Desa Curug Muncar, Petungkriyono, Pekalongan (950 mdpl)',
        distanceKm: 6.8,
        avgHoursAscent: 4.5,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Watu Meja', 'Pos 3 Hutan Lumut', 'Plataran Puncak Rogojembangan'],
        waypoints: [
          { name: 'Basecamp Curug Muncar', elevation: 950, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Area registrasi, warung kopi, dan titik awal jalur trekking' },
          { name: 'Pos 1 Hutan Pinus', elevation: 1250, distanceKm: 1.8, estHours: 1.0, hasWater: true, waterNote: 'Mata air pipa warga', isCampsite: false, terrain: 'Jalur tanah padat di bawah tegakan pinus dan pakis hutan' },
          { name: 'Pos 2 Watu Meja (Sumber Air)', elevation: 1600, distanceKm: 3.6, estHours: 2.3, hasWater: true, waterNote: 'Aliran mata air jernih pegunungan', isCampsite: true, terrain: 'Area datar di samping batu besar dengan sumber air alami' },
          { name: 'Pos 3 Hutan Lumut Rimba', elevation: 1950, distanceKm: 5.2, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Kanopi hutan hujan basah berselimut lumut tebal dan anggrek liar' },
          { name: 'Puncak Rogojembangan (2.177 mdpl)', elevation: 2177, distanceKm: 6.8, estHours: 4.5, hasWater: false, isCampsite: true, terrain: 'Puncak terbuka dengan tugu triangulasi dan view jajaran Slamet & Sindoro' }
        ]
      },
      {
        id: 'wanayasa',
        name: 'Jalur Wanayasa / Gumelem (Banjarnegara)',
        basecamp: 'Kecamatan Wanayasa, Banjarnegara (1.020 mdpl)',
        distanceKm: 7.5,
        avgHoursAscent: 5.0,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Pos 2 Kali Padas', 'Pos 3 Punggungan Serayu'],
        waypoints: [
          { name: 'Basecamp Wanayasa', elevation: 1020, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman lereng dan pos pendaftaran pendakian' },
          { name: 'Pos 1 Batas Perkebunan Teh', elevation: 1300, distanceKm: 2.2, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Hamparan perkebunan teh rakyat berhawa sejuk' },
          { name: 'Pos 2 Kali Padas', elevation: 1650, distanceKm: 4.1, estHours: 2.7, hasWater: true, waterNote: 'Mata air rembesan bebatuan padas', isCampsite: true, terrain: 'Lembah terlindung angin cocok untuk istirahat' },
          { name: 'Pos 3 Punggungan Serayu', elevation: 1900, distanceKm: 5.8, estHours: 3.8, hasWater: false, isCampsite: true, terrain: 'Punggungan berbukit dengan vegetasi cantigi dan semak pegunungan' },
          { name: 'Puncak Rogojembangan (2.177 mdpl)', elevation: 2177, distanceKm: 7.5, estHours: 5.0, hasWater: false, isCampsite: true, terrain: 'Titik triangulasi puncak pertemuan jalur Pekalongan dan Banjarnegara' }
        ]
      }
    ]
  },
  {
    id: 'penanjakan-tngl',
    name: 'Gunung Penanjakan TNGL',
    elevation: 2770,
    location: 'Kabupaten Pasuruan & Probolinggo (Kawasan Konservasi Taman Nasional)',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (Sunrise Trek) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Booking Online Tiket Kawasan Konservasi Taman Nasional / Loket Resmi Gerbang Penanjakan',
    simaksiRequirements: [
      'Karcis tiket masuk resmi SIMAKSI Kawasan Konservasi Taman Nasional',
      'Kartu identitas resmi (KTP / Paspor / SIM / Pelajar) asli',
      'Jaket hangat bertingkat (thermal windbreaker), sarung tangan, kupluk (suhu pagi mencapai 4°C - 8°C)',
      'Senter kepala / headlamp untuk trekking dini hari mengejar sunrise',
      'Dilarang membuang sampah dan dilarang merusak vegetasi cemara gunung'
    ],
    image: '/images/mountains/penanjakan.svg',
    description: 'Puncak legendaris berketinggian 2.770 mdpl yang menjadi ikon titik pandang (viewpoint) panorama matahari terbit termegah di dunia. Dari puncaknya terbentang lanskap kaldera vulkanik spektakuler: kawah aktif Bromo yang mengepulkan asap solfatara, kerucut simetris Gunung Batok, hamparan lautan awan menenggelamkan Lautan Pasir, serta atap Gunung Semeru yang menjulang megah di latar cakrawala. Menyediakan rute trekking jalan kaki hutan cemara bagi pendaki yang menginginkan petualangan mandiri tanpa jip.',
    bestSeason: 'April - November (Musim Kemarau & Milky Way)',
    weather: {
      tempSummitMin: 4,
      tempSummitMax: 14,
      windKmh: 24,
      humidity: 78,
      rainChancePercent: 20,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Pos Resor Penanjakan Wonokitri / Cemoro Lawang',
      phone: '0812-3255-7799',
      sarLocal: 'Pos SAR & Ranger Konservasi (0341-392115 / 0343-421115)',
      nearestHospital: 'Puskesmas Rawat Inap Tosari & RSUD Bangil Pasuruan'
    },
    transport: {
      nearestStations: [
        'Stasiun Pasuruan (PS) - 45 km via Tosari Wonokitri (Akses Tercepat)',
        'Stasiun Probolinggo (PB) - 52 km via Sukapura Cemoro Lawang',
        'Stasiun Malang Kotabaru (ML) - 60 km via Nongkojajar'
      ],
      nearestTerminals: [
        'Terminal Untung Suropati Pasuruan',
        'Terminal Bayuangga Probolinggo'
      ],
      options: [
        {
          name: 'Rute Stasiun Pasuruan -> Tosari -> Wonokitri -> Penanjakan 1',
          nearestCity: 'Kota Pasuruan / Tosari',
          startingHub: 'Stasiun Pasuruan (PS) / Terminal Pasuruan',
          steps: [
            {
              from: 'Stasiun Pasuruan',
              to: 'Kecamatan Tosari (Tengger)',
              vehicle: 'Angkutan Elf / Minibus Pasuruan - Tosari',
              fare: 'Rp 30.000 / orang',
              duration: '1.5 jam',
              notes: 'Beroperasi teratur dari pagi hingga sore hari'
            },
            {
              from: 'Tosari',
              to: 'Desa Wonokitri (Pintu Masuk Penanjakan)',
              vehicle: 'Ojek Lokal Tengger / Shuttle Angkutan Pedesaan',
              fare: 'Rp 20.000 / orang',
              duration: '20 menit',
              notes: 'Desa tertinggi di lereng barat kaldera sebelum batas kawasan konservasi'
            }
          ],
          totalEstFare: 'Rp 50.000 / orang (sekali jalan)',
          totalEstTime: '±1.8 jam',
          carterOption: {
            vehicle: 'Mobil Carter Elf / Jip Lokal Wonokitri',
            fare: 'Rp 400.000 - Rp 500.000 / rombongan',
            capacity: '6 - 8 orang',
            notes: 'Layanan antar jemput rombongan pendaki dari stasiun langsung ke Wonokitri'
          },
          ojekOption: {
            fare: 'Rp 50.000 / orang (sekali jalan)',
            notes: 'Ojek motor warga Tosari menuju Pos Pintu Gerbang Dingklik Penanjakan'
          },
          tips: 'Mulai trekking jalan kaki dari Dingklik / Wonokitri pukul 03.00 pagi untuk mencapai bibir gardu pandang Penanjakan 1 tepat sebelum sunrise pukul 05.15 WIB.'
        }
      ]
    },
    trails: [
      {
        id: 'wonokitri-trek',
        name: 'Jalur Trekking Wonokitri - Dingklik (Pasuruan)',
        basecamp: 'Pos Registrasi Wonokitri, Tosari, Pasuruan (1.950 mdpl)',
        distanceKm: 5.5,
        avgHoursAscent: 3.0,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Rest Area Dingklik', 'Shelter Bukit Kingkong', 'Pelataran Penanjakan 1'],
        waypoints: [
          { name: 'Pos Masuk Wonokitri', elevation: 1950, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang portal tiket, warung kuliner hangat, dan toilet' },
          { name: 'Pos Dingklik View', elevation: 2450, distanceKm: 2.8, estHours: 1.5, hasWater: true, waterNote: 'Warung warga dan fasilitas air bersih', isCampsite: false, terrain: 'Jalur beraspal beton melintasi hutan cemara lereng gunung' },
          { name: 'Bukit Cinta (Love Hill)', elevation: 2600, distanceKm: 3.8, estHours: 2.1, hasWater: true, waterNote: 'Warung teh dan kopi hangat', isCampsite: false, terrain: 'Spot panorama terbuka dengan monumen perjumpaan' },
          { name: 'Bukit Kingkong (Kingkong Hill)', elevation: 2680, distanceKm: 4.6, estHours: 2.5, hasWater: true, waterNote: 'Warung pendaki', isCampsite: false, terrain: 'Tebing batu alami dengan angle sunrise spektakuler' },
          { name: 'Puncak Gardu Pandang Penanjakan 1 (2.770 mdpl)', elevation: 2770, distanceKm: 5.5, estHours: 3.0, hasWater: true, waterNote: 'Fasilitas umum gardu pandang', isCampsite: true, terrain: 'Puncak tertinggi gardu pandang 360° kaldera laut pasir dan Semeru' }
        ]
      },
      {
        id: 'seruni-point',
        name: 'Jalur Seruni Point - Penanjakan 2 (Probolinggo)',
        basecamp: 'Cemoro Lawang, Ngadisari, Sukapura, Probolinggo (2.200 mdpl)',
        distanceKm: 4.2,
        avgHoursAscent: 2.5,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Plataran Seruni Point', 'Shelter Tangga Langit'],
        waypoints: [
          { name: 'Cemoro Lawang', elevation: 2200, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pusat penginapan dan basecamp trekking tepi kaldera' },
          { name: 'Pos Masuk Seruni Point', elevation: 2400, distanceKm: 1.8, estHours: 1.0, hasWater: true, waterNote: 'Warung warga lokal Tengger', isCampsite: false, terrain: 'Jalan setapak beton menanjak teratur' },
          { name: 'Gardu Seruni Point (Penanjakan 2)', elevation: 2550, distanceKm: 3.0, estHours: 1.8, hasWater: true, waterNote: 'Tersedia warung dan toilet', isCampsite: true, terrain: 'Bangunan pilar gapura khas Majapahit menghadap kawah Bromo' },
          { name: 'Puncak Penanjakan 1 Sambungan', elevation: 2770, distanceKm: 4.2, estHours: 2.5, hasWater: true, isCampsite: true, terrain: 'Puncak menara pemancar dan tribun sunrise kaldera utama' }
        ]
      }
    ]
  },
  {
    id: 'tidar',
    name: 'Gunung Tidar',
    elevation: 503,
    location: 'Kota Magelang, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1 - 2 Jam Santai)',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'UPT Kawasan Konservasi Kebun Raya Gunung Tidar Kota Magelang',
    simaksiRequirements: [
      'Membeli karcis retribusi resmi di Loket Pintu Masuk Kebun Raya Gunung Tidar (Rp 5.000 / orang)',
      'Menjaga etika, kesopanan lisan, dan tata tertib di kawasan sakral Pakuning Tanah Jawa',
      'Dilarang merusak tanaman botani koleksi kebun raya dan dilarang memberi makan sembarangan satwa liar (monyet ekor panjang)',
      'Dilarang membuang sampah sembarangan (tersedia tempat sampah terpilah di sepanjang tangga)',
      'Memakai pakaian dan alas kaki yang nyaman (tersedia ratusan anak tangga batu berpegangan besi)'
    ],
    image: '/images/mountains/tidar.svg',
    description: 'Dikenal secara legendaris sebagai \'Pakuning Tanah Jawa\' (Paku Pulau Jawa) yang berdiri kokoh di tengah Kota Magelang. Memiliki kawasan kebun raya konservasi botani yang asri, pepohonan pinus rindang nan teduh, 540 anak tangga beton tertata rapi dengan penerangan malam, situs budaya petilasan Syekh Subakir dan Kyai Sepanjang, serta Monumen Tanah Jawa beraksara kuno \'SA\' (Sopo Siro Sopo Ingsun). Sangat ramah bagi pemula, keluarga, hingga pelari gunung untuk latihan tektok kardio.',
    bestSeason: 'Sepanjang Tahun (Januari - Desember)',
    weather: {
      tempSummitMin: 20,
      tempSummitMax: 29,
      windKmh: 10,
      humidity: 75,
      rainChancePercent: 25,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Kantor UPT Kebun Raya Gunung Tidar Magelang',
      phone: '0293-363112',
      sarLocal: 'BPBD Kota Magelang & Damkar SAR (0293-314999)',
      nearestHospital: 'RSUD Tidar Kota Magelang (0293-362260)'
    },
    transport: {
      nearestStations: [
        'Stasiun Yogyakarta / Lempuyangan (YK) - 42 km ke Kota Magelang',
        'Stasiun Kutoarjo (KTA) - 50 km ke Magelang via Salaman'
      ],
      nearestTerminals: [
        'Terminal Tidar Kota Magelang (Hanya 3.2 km ke Gerbang Tidar)',
        'Terminal Jombor Sleman (Bus Patas Jogja - Magelang)'
      ],
      options: [
        {
          name: 'Rute Stasiun Yogyakarta -> Terminal Jombor -> Magelang Tidar',
          nearestCity: 'Kota Magelang',
          startingHub: 'Stasiun Yogyakarta (Tugu) / Terminal Tidar Magelang',
          steps: [
            {
              from: 'Stasiun Yogyakarta / Terminal Jombor',
              to: 'Terminal Tidar Kota Magelang',
              vehicle: 'Bus Patas / AKDP Jogja - Magelang (PO Ramayana / Nusantara)',
              fare: 'Rp 20.000 / orang',
              duration: '50 menit',
              notes: 'Berangkat setiap 15 menit dari Terminal Jombor Sleman'
            },
            {
              from: 'Terminal Tidar Magelang',
              to: 'Pintu Gerbang Kebun Raya Gunung Tidar (Magersari)',
              vehicle: 'Angkot Jalur Kota / Ojek Online',
              fare: 'Rp 10.000 / orang',
              duration: '10 menit',
              notes: 'Lokasi gerbang berada di tepi jalan protokol Magersari Kota Magelang'
            }
          ],
          totalEstFare: 'Rp 30.000 / orang (sekali jalan)',
          totalEstTime: '±1.0 jam',
          carterOption: {
            vehicle: 'Taksi / Rental Mobil Kota Magelang',
            fare: 'Rp 150.000 / mobil',
            capacity: '4 - 6 orang',
            notes: 'Antar langsung dari stasiun atau penginapan ke pelataran parkir Gunung Tidar'
          },
          ojekOption: {
            fare: 'Rp 10.000 - Rp 15.000 / orang',
            notes: 'Ojek online sangat mudah diakses di seluruh penjuru Kota Magelang'
          },
          tips: 'Waktu terbaik mendaki adalah pagi hari pukul 06.00 WIB untuk menghirup udara segar pinus atau sore hari pukul 16.30 WIB untuk menikmati sunset di atas kota.'
        }
      ]
    },
    trails: [
      {
        id: 'magersari',
        name: 'Jalur Tangga Utama Magersari (Pintu Timur)',
        basecamp: 'Pintu Gerbang Kebun Raya Gunung Tidar, Magersari, Kota Magelang (360 mdpl)',
        distanceKm: 1.2,
        avgHoursAscent: 0.7,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pelataran Monumen Tanah Jawa', 'Area Saung Hutan Pinus'],
        waypoints: [
          { name: 'Loket Tiket Magersari', elevation: 360, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang utama beraspal, loket tiket, deretan warung kuliner, dan musala' },
          { name: 'Anak Tangga Hutan Pinus (Pos 1)', elevation: 410, distanceKm: 0.4, estHours: 0.25, hasWater: true, waterNote: 'Kran air dan tempat istirahat teduh', isCampsite: false, terrain: 'Anak tangga cor beton berundak nyaman dengan railing besi pelindung' },
          { name: 'Petilasan Kyai Sepanjang', elevation: 460, distanceKm: 0.8, estHours: 0.45, hasWater: true, waterNote: 'Fasilitas musala dan toilet bersih', isCampsite: false, terrain: 'Pelataran ziarah sejarah dinaungi kanopi pohon-pohon purba' },
          { name: 'Puncak Monumen Tugu Tanah Jawa (503 mdpl)', elevation: 503, distanceKm: 1.2, estHours: 0.7, hasWater: true, waterNote: 'Kran air dan gazebo istirahat', isCampsite: true, terrain: 'Plataran puncak berumput hijau dengan Monumen Paku Jawa beraksara SA dan view Gunung Merapi' }
        ]
      },
      {
        id: 'barat-rindam',
        name: 'Jalur Tangga Barat Pintu Rindam / Akmil',
        basecamp: 'Pintu Gerbang Barat Potrobangsan Magelang (370 mdpl)',
        distanceKm: 1.4,
        avgHoursAscent: 0.8,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Gardu Pandang Barat', 'Puncak Tidar'],
        waypoints: [
          { name: 'Gerbang Barat Potrobangsan', elevation: 370, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Jalur akses tenang di samping kawasan latihan militer Rindam' },
          { name: 'Terasering Kebun Koleksi Botani', elevation: 430, distanceKm: 0.6, estHours: 0.35, hasWater: true, waterNote: 'Fasilitas kebun raya', isCampsite: false, terrain: 'Jalur paving blok rindang dengan plang edukasi jenis pohon langka' },
          { name: 'Puncak Tidar (503 mdpl)', elevation: 503, distanceKm: 1.4, estHours: 0.8, hasWater: true, isCampsite: true, terrain: 'Puncak lapang dengan pemandangan lanskap kota dan pegunungan Menoreh' }
        ]
      }
    ]
  },
  {
    id: 'kobar',
    name: 'Gunung Kobar',
    elevation: 1375,
    location: 'Desa Silurah, Kecamatan Wonotunggal, Kabupaten Batang, Jawa Tengah',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari Tektok (3 - 4 Jam) / 2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Desa Wisata Silurah Wonotunggal / Perhutani KPH Pekalongan Timur',
    simaksiRequirements: [
      'Registrasi di Pos Basecamp Desa Wisata Budaya Silurah Wonotunggal Batang',
      'Kartu identitas asli (KTP / SIM / Kartu Pelajar)',
      'Wajib membawa perlengkapan standar trekking rimba (sepatu bergerigi, jas hujan, headlamp)',
      'Menghormati situs kearifan lokal punden cagar budaya Patung Ganesha dan peninggalan purba',
      'Bawa turun seluruh sampah plastik dan logistik tanpa sisa'
    ],
    image: '/images/mountains/kobar.svg',
    description: 'Puncak pegunungan asri yang tersembunyi di lereng utara Jawa Tengah, tepatnya di kawasan desa cagar budaya Silurah, Kecamatan Wonotunggal, Kabupaten Batang (1.375 mdpl). Menyimpan pesona rimba hutan lindung yang masih sangat alami, situs purbakala bersejarah Patung Ganesha Silurah, rute penjelajahan hutan (jungle trekking) menantang, serta panorama bentang alam perbukitan hijau yang menyegarkan mata.',
    bestSeason: 'April - November',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 24,
      windKmh: 14,
      humidity: 82,
      rainChancePercent: 30,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Basecamp Desa Wisata Silurah Wonotunggal Batang',
      phone: '0857-4288-1920',
      sarLocal: 'BPBD Kabupaten Batang & Relawan SAR Batang (0285-391090)',
      nearestHospital: 'RSUD Kalisari Batang & RSUD Limpung Batang'
    },
    transport: {
      nearestStations: [
        'Stasiun Batang (BTG) - 28 km ke Wonotunggal',
        'Stasiun Pekalongan (PK) - 34 km via Warungasem - Bandar'
      ],
      nearestTerminals: [
        'Terminal Bintoro Batang',
        'Terminal Bandar Batang'
      ],
      options: [
        {
          name: 'Rute Stasiun Batang -> Bandar -> Wonotunggal -> Desa Silurah',
          nearestCity: 'Kabupaten Batang / Pekalongan',
          startingHub: 'Stasiun Batang (BTG) / Alun-alun Batang',
          steps: [
            {
              from: 'Stasiun Batang / Alun-alun Batang',
              to: 'Pasar Bandar Batang',
              vehicle: 'Angkutan Pedesaan (Angkot Kuning)',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Rute menghubungkan pesisir kota Batang ke kaki perbukitan Bandar'
            },
            {
              from: 'Pasar Bandar',
              to: 'Basecamp Pendakian Desa Silurah Wonotunggal',
              vehicle: 'Ojek Lokal / Pick-up Carter Pedesaan',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '35 menit',
              notes: 'Menyusuri jalan aspal pedesaan dan lembah sungai bebatuan'
            }
          ],
          totalEstFare: 'Rp 40.000 - Rp 50.000 / orang (sekali jalan)',
          totalEstTime: '±1.2 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Avanza Batang',
            fare: 'Rp 250.000 - Rp 300.000 / rombongan',
            capacity: '6 - 7 orang',
            notes: 'Antar jemput dari stasiun ke pos pendakian Silurah'
          },
          ojekOption: {
            fare: 'Rp 40.000 / orang (sekali jalan)',
            notes: 'Ojek pangkalan siap melayani dari pusat kecamatan Wonotunggal ke Desa Silurah'
          },
          tips: 'Sebelum mendaki, luangkan waktu mengunjungi cagar budaya Patung Ganesha Silurah yang berusia ratusan tahun di dekat aliran sungai pegunungan.'
        }
      ]
    },
    trails: [
      {
        id: 'silurah-cagar-budaya',
        name: 'Jalur Silurah Rimba Cagar Budaya',
        basecamp: 'Dusun Krajan, Desa Silurah, Wonotunggal, Batang (680 mdpl)',
        distanceKm: 4.8,
        avgHoursAscent: 3.0,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Aliran Sungai Watu Kurung', 'Pos 3 Hutan Lindung Damar', 'Plataran Puncak Kobar'],
        waypoints: [
          { name: 'Basecamp Desa Silurah', elevation: 680, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Rumah singgah pendaki, toilet, musala, dan tempat istirahat' },
          { name: 'Pos 1 Batas Hutan Lindung', elevation: 890, distanceKm: 1.4, estHours: 0.8, hasWater: true, waterNote: 'Saluran air bersih warga', isCampsite: false, terrain: 'Jalan setapak tanah melintasi perkebunan kopi dan cengkeh warga' },
          { name: 'Pos 2 Mata Air Watu Kurung', elevation: 1120, distanceKm: 2.7, estHours: 1.7, hasWater: true, waterNote: 'Mata air sungai pegunungan jernih', isCampsite: true, terrain: 'Area datar di samping tebing batu dengan sumber air alami' },
          { name: 'Pos 3 Punggungan Damar', elevation: 1280, distanceKm: 3.9, estHours: 2.4, hasWater: false, isCampsite: true, terrain: 'Punggungan berangin di bawah naungan pohon damar dan rasamala' },
          { name: 'Puncak Gunung Kobar (1.375 mdpl)', elevation: 1375, distanceKm: 4.8, estHours: 3.0, hasWater: false, isCampsite: true, terrain: 'Puncak bukit rimba dengan panorama lanskap Batang selatan dan perbukitan Dieng utara' }
        ]
      },
      {
        id: 'watu-gajah',
        name: 'Jalur Watu Gajah Wonotunggal',
        basecamp: 'Pos Wisata Alam Wonotunggal (710 mdpl)',
        distanceKm: 5.4,
        avgHoursAscent: 3.5,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Pos 2 Savana Watu Gajah', 'Puncak Kobar'],
        waypoints: [
          { name: 'Pos Pendaftaran Watu Gajah', elevation: 710, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pos karcis wisata alam dan parkir kendaraan' },
          { name: 'Pos 1 Hutan Pinus', elevation: 940, distanceKm: 1.8, estHours: 1.0, hasWater: false, isCampsite: false, terrain: 'Hutan pinus teratur dengan jalur tanah padat' },
          { name: 'Pos 2 Batu Gajah', elevation: 1190, distanceKm: 3.5, estHours: 2.2, hasWater: true, waterNote: 'Mata air rembesan lembah', isCampsite: true, terrain: 'Formasi batu besar menyerupai gajah dengan panorama lembah' },
          { name: 'Puncak Gunung Kobar (1.375 mdpl)', elevation: 1375, distanceKm: 5.4, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Titik puncak tertinggi bukit Kobar' }
        ]
      }
    ]
  },
  {
    id: 'pojoktiga',
    name: 'Gunung Pojoktiga',
    elevation: 1346,
    location: 'Kecamatan Dayeuhluhur, Kabupaten Cilacap (Perbatasan Cilacap - Brebes - Kuningan), Jawa Tengah & Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari Tektok (4 - 5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Basecamp Komunitas Pegiat Alam Dayeuhluhur / Perhutani KPH Banyumas Barat',
    simaksiRequirements: [
      'Registrasi lapor diri di Pos Basecamp Dayeuhluhur / Pos Perhutani KPH Banyumas Barat',
      'KTP atau kartu identitas resmi lainnya',
      'Membawa perbekalan air minum yang cukup (sumber air di atas pos 2 terbatas)',
      'Sepatu trekking dengan grip tapak kuat (jalur tanah merah licin saat terkena kabut/gerimis)',
      'Wajib membawa kembali seluruh sampah logistik (Zero Waste)'
    ],
    image: '/images/mountains/pojoktiga.svg',
    description: 'Gunung berketinggian 1.346 mdpl yang memiliki keunikan geografis luar biasa sebagai titik tugu tapal batas tiga kabupaten sekaligus: Kabupaten Cilacap dan Kabupaten Brebes (Jawa Tengah), serta Kabupaten Kuningan (Jawa Barat). Terletak di kawasan perbukitan hutan lindung Dayeuhluhur, menyajikan pesona pertemuan dua kebudayaan Sunda dan Jawa, hutan pinus dan rimba tropis pegunungan, pemandangan memukau ke arah Waduk Malahayu Brebes dan lereng Gunung Ciremai di kejauhan.',
    bestSeason: 'Mei - Oktober',
    weather: {
      tempSummitMin: 15,
      tempSummitMax: 23,
      windKmh: 15,
      humidity: 80,
      rainChancePercent: 25,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Pos Rimba Pegiat Alam Dayeuhluhur Cilacap Barat',
      phone: '0878-3691-2044',
      sarLocal: 'Pos Basarnas Cilacap (0282-5509111)',
      nearestHospital: 'RSUD Majenang Cilacap (0280-621012)'
    },
    transport: {
      nearestStations: [
        'Stasiun Banjar Patroman (BJR) - 22 km ke Dayeuhluhur (Paling Dekat & Cepat)',
        'Stasiun Sidareja (SDR) - 38 km via Cipari'
      ],
      nearestTerminals: [
        'Terminal Majenang Cilacap',
        'Terminal Kota Banjar Patroman'
      ],
      options: [
        {
          name: 'Rute Stasiun Banjar Patroman -> Dayeuhluhur -> Basecamp Datar',
          nearestCity: 'Kota Banjar / Majenang',
          startingHub: 'Stasiun Banjar (BJR) / Terminal Banjar',
          steps: [
            {
              from: 'Stasiun Banjar Patroman',
              to: 'Kecamatan Dayeuhluhur Cilacap',
              vehicle: 'Angkutan Antar-Kota Pedesaan Banjar - Dayeuhluhur',
              fare: 'Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Tersedia tepat di pintu keluar stasiun dan terminal Banjar'
            },
            {
              from: 'Pusat Dayeuhluhur',
              to: 'Basecamp Desa Datar / Cijeruk (Titik Start)',
              vehicle: 'Ojek Lokal Dayeuhluhur',
              fare: 'Rp 20.000 / orang',
              duration: '25 menit',
              notes: 'Melewati perkampungan berhawa sejuk dan perkebunan karet/pinus'
            }
          ],
          totalEstFare: 'Rp 35.000 / orang (sekali jalan)',
          totalEstTime: '±1.0 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Avanza Banjar',
            fare: 'Rp 200.000 - Rp 250.000 / rombongan',
            capacity: '6 - 7 orang',
            notes: 'Layanan antar jemput praktis langsung dari Stasiun Banjar ke basecamp pendakian'
          },
          ojekOption: {
            fare: 'Rp 25.000 / orang (sekali jalan)',
            notes: 'Ojek siap antar dari pertigaan batas provinsi Jawa Barat - Jawa Tengah ke basecamp'
          },
          tips: 'Lokasi Basecamp dekat dengan perbatasan Jawa Barat dan Jawa Tengah. Mayoritas masyarakat setempat berbahasa Sunda khas Dayeuhluhur yang ramah.'
        }
      ]
    },
    trails: [
      {
        id: 'dayeuhluhur-datar',
        name: 'Jalur Desa Datar (Dayeuhluhur, Cilacap)',
        basecamp: 'Desa Datar, Dayeuhluhur, Cilacap (550 mdpl)',
        distanceKm: 5.8,
        avgHoursAscent: 3.5,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Pos 2 Hutan Pinus Perhutani', 'Pos 3 Tapak Batas Lembah', 'Plataran Tugu Tiga Wilayah'],
        waypoints: [
          { name: 'Basecamp Desa Datar', elevation: 550, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Rumah warga ramah pendaki, tempat parkir, dan musala' },
          { name: 'Pos 1 Batas Kebun Rakyat', elevation: 780, distanceKm: 1.6, estHours: 0.9, hasWater: true, waterNote: 'Mata air pipa kebun', isCampsite: false, terrain: 'Jalan tanah melintasi kebun kopi dan kapulaga warga' },
          { name: 'Pos 2 Hutan Pinus Perhutani', elevation: 1020, distanceKm: 3.2, estHours: 1.9, hasWater: true, waterNote: 'Mata air rembesan lembah jurang (ambil sebelum lanjut)', isCampsite: true, terrain: 'Kawasan tegakan pohon pinus berhawa sejuk dan lantai tanah datar' },
          { name: 'Pos 3 Punggungan Rimba Pojok', elevation: 1210, distanceKm: 4.6, estHours: 2.8, hasWater: false, isCampsite: true, terrain: 'Jalur menanjak punggungan dengan vegetasi hutan basah rapat' },
          { name: 'Puncak Tugu Tiga Wilayah (1.346 mdpl)', elevation: 1346, distanceKm: 5.8, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Puncak unik dengan tugu monumen batas tiga kabupaten (Cilacap, Brebes, Kuningan) dan view panorama 360°' }
        ]
      },
      {
        id: 'salem-brebes',
        name: 'Jalur Salem (Brebes Barat)',
        basecamp: 'Desa Bentar, Salem, Brebes (620 mdpl)',
        distanceKm: 6.5,
        avgHoursAscent: 4.0,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Pos 2 Kali Gung', 'Puncak Pojoktiga'],
        waypoints: [
          { name: 'Basecamp Salem', elevation: 620, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pos lapor pendaki di pemukiman Salem' },
          { name: 'Pos 1 Hutan Rakyat', elevation: 850, distanceKm: 2.0, estHours: 1.1, hasWater: false, isCampsite: false, terrain: 'Jalan setapak tanah di sela hutan bambu dan semak' },
          { name: 'Pos 2 Sumber Air Kali Gung', elevation: 1080, distanceKm: 3.8, estHours: 2.2, hasWater: true, waterNote: 'Mata air jernih bebatuan', isCampsite: true, terrain: 'Lembah teduh dengan persediaan air alami pegunungan' },
          { name: 'Pos 3 Sabana Batas', elevation: 1250, distanceKm: 5.2, estHours: 3.1, hasWater: false, isCampsite: true, terrain: 'Punggungan terbuka dengan hembusan angin sejuk' },
          { name: 'Puncak Gunung Pojoktiga (1.346 mdpl)', elevation: 1346, distanceKm: 6.5, estHours: 4.0, hasWater: false, isCampsite: true, terrain: 'Titik tugu triangulasi batas provinsi Jawa Tengah dan Jawa Barat' }
        ]
      }
    ]
  },
  {
    id: 'penanggungan',
    name: 'Gunung Penanggungan',
    elevation: 1653,
    location: 'Kecamatan Trawas, Kabupaten Mojokerto & Kabupaten Pasuruan, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari Tektok (3 - 5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi Langsung On-site di Basecamp Tamiajeng / Kedungudi / Jolotundo (Tiket Masuk & Asuransi)',
    simaksiRequirements: [
      'Pendaftaran dan registrasi identitas (KTP/SIM/Kartu Pelajar) di pos basecamp',
      'Membayar tiket masuk simaksi dan asuransi pendakian',
      'Membawa persediaan air minum minimal 2 - 3 liter per orang (tidak ada sumber air di atas Pos 3)',
      'Sepatu trekking dengan daya cengkeram kuat (jalur puncak berbatu dan pasir kerikil curam)',
      'Wajib membawa turun seluruh sampah logistik (Zero Waste System)'
    ],
    image: '/images/mountains/penanggungan.jpg',
    description: 'Gunung berapi strato tidur berketinggian 1.653 mdpl yang legendaris di Jawa Timur. Memiliki bentuk kerucut sempurna sehingga dijuluki "Miniatur Gunung Semeru". Dianggap suci oleh masyarakat kuno sejak era Kerajaan Kahuripan hingga Majapahit dengan puncak tertingginya bernama Puncak Pawitra. Di sekujur lerengnya tersimpan puluhan situs purbakala berupa candi berundak, petirtaan, dan altar pemujaan yang unik.',
    bestSeason: 'April - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 14,
      tempSummitMax: 22,
      windKmh: 20,
      humidity: 75,
      rainChancePercent: 20,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Pendakian Tamiajeng Trawas Mojokerto',
      phone: '0812-3298-4451',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±28 km ke Basecamp Tamiajeng Trawas',
        'Stasiun Surabaya Gubeng (SGU) / Stasiun Wonokromo (WO) - ±55 km via Pandaan / Prigen'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Purabaya (Bungurasih) Surabaya',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Mojosari -> Trawas (Tamiajeng)',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR) / Terminal Mojokerto',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Terminal Kertajaya / Klenteng Mojosari',
              vehicle: 'Angkutan Kota (Angkot Kuning / Lyn)',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Tersedia dari depan stasiun menuju terminal atau perempatan Mojosari'
            },
            {
              from: 'Mojosari',
              to: 'Desa Tamiajeng Trawas (Basecamp)',
              vehicle: 'Angkutan Pedesaan (Colt L300) / Ojek Pangkalan',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '35 menit',
              notes: 'Melewati perkebunan dan hawa sejuk kaki perbukitan Trawas'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 35.000 / orang',
          totalEstTime: '±1.2 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Mobil Pribadi',
            fare: 'Rp 150.000 - Rp 200.000 / rombongan',
            capacity: '6 - 7 orang',
            notes: 'Antar jemput langsung dari Stasiun Mojokerto ke Basecamp Tamiajeng'
          },
          ojekOption: {
            fare: 'Rp 35.000 / orang (sekali jalan)',
            notes: 'Ojek dari Mojosari langsung ke pintu Basecamp Tamiajeng'
          },
          tips: 'Jalur Tamiajeng adalah rute paling populer dengan fasilitas basecamp terlengkap, warung makan, parkir luas, dan musala 24 jam.'
        },
        {
          name: 'Rute Surabaya (Terminal Purabaya) -> Pandaan -> Trawas',
          nearestCity: 'Surabaya / Pandaan',
          startingHub: 'Terminal Purabaya (Bungurasih) Surabaya',
          steps: [
            {
              from: 'Terminal Purabaya Bungurasih',
              to: 'Terminal Pandaan Pasuruan',
              vehicle: 'Bus Antar-Kota (Jurusan Malang / Blitar / Jember)',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '45 menit',
              notes: 'Pemberhentian di Terminal Pandaan / Patung Sapi Pandaan'
            },
            {
              from: 'Pandaan / Gempol',
              to: 'Basecamp Tamiajeng / Kedungudi Trawas',
              vehicle: 'Angkot Pedesaan / Carter Pick-up / Ojek',
              fare: 'Rp 20.000 - Rp 35.000 / orang',
              duration: '30 menit',
              notes: 'Akses aspal mulus menyusuri jalan lingkar Trawas'
            }
          ],
          totalEstFare: 'Rp 35.000 - Rp 55.000 / orang',
          totalEstTime: '±1.5 jam',
          tips: 'Rute ini sangat praktis bagi pendaki dari arah Surabaya, Sidoarjo, Madura, dan sekitarnya.'
        }
      ]
    },
    trails: [
      {
        id: 'tamiajeng',
        name: 'Jalur Tamiajeng (Rute Utama & Terfavorit)',
        basecamp: 'Dusun Tamiajeng, Desa Tamiajeng, Trawas, Mojokerto (650 mdpl)',
        distanceKm: 3.8,
        avgHoursAscent: 3.0,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 3 Camp Area', 'Pos 4 Bayangan (Kandang Kuda / Puncak Bayangan)', 'Plataran Puncak Pawitra'],
        waypoints: [
          { name: 'Basecamp Tamiajeng', elevation: 650, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Fasilitas basecamp lengkap, musala, kamar mandi, warung 24 jam' },
          { name: 'Pos 1 Batas Hutan', elevation: 820, distanceKm: 0.9, estHours: 0.5, hasWater: true, waterNote: 'Warung & kran air pipa', isCampsite: false, terrain: 'Jalan setapak beton dan tanah padat melintasi kebun penduduk' },
          { name: 'Pos 2 Pondokan Hutan Pinus', elevation: 1040, distanceKm: 1.8, estHours: 1.1, hasWater: true, waterNote: 'Warung warga di musim ramai', isCampsite: true, terrain: 'Tegakan pohon pinus sejuk dan tempat duduk peristirahatan' },
          { name: 'Pos 3 Tanjakan Asmara', elevation: 1250, distanceKm: 2.6, estHours: 1.8, hasWater: false, isCampsite: true, terrain: 'Tanjakan tanah dan akar pohon yang mulai menanjak tajam' },
          { name: 'Pos 4 Puncak Bayangan (Camp Area)', elevation: 1450, distanceKm: 3.2, estHours: 2.3, hasWater: false, isCampsite: true, terrain: 'Lahan sabana datar terbuka tempat mendirikan tenda favorit dengan view megah Gunung Arjuno-Welirang' },
          { name: 'Puncak Pawitra (1.653 mdpl)', elevation: 1653, distanceKm: 3.8, estHours: 3.0, hasWater: false, isCampsite: false, terrain: 'Tanjakan kerucut batu pasir curam menyerupai Mahameru dengan view panorama 360°' }
        ]
      },
      {
        id: 'kedungudi',
        name: 'Jalur Kedungudi (Rute Situs Candi Majapahit)',
        basecamp: 'Desa Kedungudi, Trawas, Mojokerto (680 mdpl)',
        distanceKm: 4.5,
        avgHoursAscent: 3.5,
        difficulty: 'Menengah',
        waterAvailability: 'Musiman',
        popularCamps: ['Candi Lurah', 'Puncak Bayangan'],
        waypoints: [
          { name: 'Basecamp Kedungudi', elevation: 680, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pos pendakian ramah warga di lereng timur laut' },
          { name: 'Pos 1 Candi Carik', elevation: 920, distanceKm: 1.2, estHours: 0.8, hasWater: false, isCampsite: false, terrain: 'Jalan setapak hutan dengan situs candi peninggalan era Majapahit' },
          { name: 'Pos 2 Candi Lurah & Candi Siwa', elevation: 1150, distanceKm: 2.3, estHours: 1.6, hasWater: true, waterNote: 'Rembesan mata air tebing candi', isCampsite: true, terrain: 'Area terbuka bersejarah di bawah naungan pohon rindang' },
          { name: 'Pos 3 Candi Guru', elevation: 1330, distanceKm: 3.3, estHours: 2.4, hasWater: false, isCampsite: false, terrain: 'Situs peribadatan kuno menghadap ke arah lembah' },
          { name: 'Puncak Bayangan Pertemuan Jalur', elevation: 1450, distanceKm: 4.0, estHours: 2.9, hasWater: false, isCampsite: true, terrain: 'Titik temu dengan jalur Tamiajeng' },
          { name: 'Puncak Pawitra (1.653 mdpl)', elevation: 1653, distanceKm: 4.5, estHours: 3.5, hasWater: false, isCampsite: false, terrain: 'Puncak kerucut berbatu dan berpasir dengan view spektakuler' }
        ]
      },
      {
        id: 'jolotundo',
        name: 'Jalur Petirtaan Candi Jolotundo',
        basecamp: 'Kawasan Wisata Candi Jolotundo, Trawas (525 mdpl)',
        distanceKm: 5.2,
        avgHoursAscent: 4.0,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Candi Putri', 'Candi Sinta', 'Puncak Bayangan'],
        waypoints: [
          { name: 'Basecamp Candi Jolotundo', elevation: 525, distanceKm: 0, estHours: 0, hasWater: true, waterNote: 'Sumber air suci Petirtaan Jolotundo dengan kualitas air terbaik di dunia', isCampsite: false, terrain: 'Situs cagar budaya kolam pemandian batu kuno Raja Udayana abad ke-10 Masehi' },
          { name: 'Situs Candi Putri', elevation: 850, distanceKm: 1.8, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Jalur hutan rindang melewati teras candi kuno' },
          { name: 'Situs Candi Pura & Candi Sinta', elevation: 1120, distanceKm: 3.1, estHours: 2.1, hasWater: true, waterNote: 'Sumber rembesan lembah', isCampsite: true, terrain: 'Area perkemahan spiritual di antara reruntuhan candi' },
          { name: 'Puncak Bayangan', elevation: 1450, distanceKm: 4.5, estHours: 3.3, hasWater: false, isCampsite: true, terrain: 'Sabana terbuka' },
          { name: 'Puncak Pawitra (1.653 mdpl)', elevation: 1653, distanceKm: 5.2, estHours: 4.0, hasWater: false, isCampsite: false, terrain: 'Puncak utama Gunung Penanggungan' }
        ]
      }
    ]
  },
  {
    id: 'bekel',
    name: 'Bukit Bekel',
    elevation: 1238,
    location: 'Kecamatan Trawas, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (2 - 3.5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Jolotundo / Dusun Genting, Trawas, Mojokerto',
    simaksiRequirements: [
      'Identitas asli (KTP/SIM/Kartu Pelajar)',
      'Tiket masuk kawasan cagar budaya Petirtaan Jolotundo & simaksi pendakian',
      'Air minum minimal 1.5 - 2 liter per orang',
      'Sepatu trekking atau sandal gunung standar outdoor',
      'Dilarang merusak atau melakukan vandalisme pada situs cagar budaya candi purbakala',
      'Wajib membawa turun seluruh sampah logistik'
    ],
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'Gunung Bekel (1.238 mdpl) adalah anak gunung sekaligus bukit penjaga arah barat laut Gunung Penanggungan di Trawas, Mojokerto. Gunung ini terkenal sebagai jalur arkeologi paling eksotis di Pulau Jawa karena di sepanjang lereng dan punggungannya tersimpan puluhan situs purbakala era Majapahit seperti Candi Kendalisodo yang menempel spektakuler di tebing karang, Candi Naga I, Candi Kama, dan Candi Kerajaan. Puncak Bekel menyajikan panorama menatap langsung ke kerucut Puncak Pawitra dan hamparan perbukitan Trawas.',
    bestSeason: 'Sepanjang Tahun (Optimal April - Oktober)',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 25,
      windKmh: 16,
      humidity: 72,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Candi Jolotundo & Relawan Bekel Trawas',
      phone: '0813-3129-8744',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±28 km ke Basecamp Jolotundo Trawas',
        'Stasiun Surabaya Gubeng (SGU) - ±55 km via Pandaan / Prigen'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Purabaya (Bungurasih) Surabaya',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Mojosari -> Jolotundo Trawas',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Terminal Kertajaya / Mojosari',
              vehicle: 'Angkutan Kota (Angkot Lyn)',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Tersedia dari depan stasiun'
            },
            {
              from: 'Mojosari',
              to: 'Basecamp Jolotundo (Desa Seloliman Trawas)',
              vehicle: 'Angkutan Pedesaan / Ojek Pangkalan',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '35 menit',
              notes: 'Menyusuri jalan aspal pedesaan berhawa sejuk lereng Penanggungan'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 35.000 / orang',
          totalEstTime: '±1.2 jam',
          carterOption: {
            vehicle: 'Mobil Carter Pick-up / Mobil Pribadi',
            fare: 'Rp 150.000 - Rp 200.000 / rombongan',
            capacity: '6 - 7 orang',
            notes: 'Langsung dari Stasiun Mojokerto ke gerbang Wisata Candi Jolotundo'
          },
          ojekOption: {
            fare: 'Rp 35.000 / orang',
            notes: 'Ojek dari pertigaan Klenteng Mojosari'
          },
          tips: 'Kunjungi Petirtaan Jolotundo di kaki gunung sebelum atau sesudah mendaki untuk menikmati segarnya air suci purbakala terbaik di dunia.'
        }
      ]
    },
    trails: [
      {
        id: 'bekel-jolotundo',
        name: 'Jalur Candi Jolotundo (Rute Situs Arkeologi Kendalisodo)',
        basecamp: 'Kawasan Wisata Candi Jolotundo, Desa Seloliman, Trawas (525 mdpl)',
        distanceKm: 3.2,
        avgHoursAscent: 2.5,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Candi Putri', 'Plataran Candi Kendalisodo', 'Puncak Bekel'],
        waypoints: [
          { name: 'Basecamp Petirtaan Jolotundo', elevation: 525, distanceKm: 0, estHours: 0, hasWater: true, waterNote: 'Sumber air murni melimpah di kolam petirtaan', isCampsite: false, terrain: 'Kompleks candi pemandian kuno Raja Udayana abad ke-10' },
          { name: 'Pos 1 Candi Bayi & Candi Putri', elevation: 780, distanceKm: 1.1, estHours: 0.7, hasWater: false, isCampsite: false, terrain: 'Jalan setapak tanah padat melintasi hutan bambu dan pinus' },
          { name: 'Pos 2 Situs Candi Kendalisodo', elevation: 1040, distanceKm: 2.1, estHours: 1.6, hasWater: true, waterNote: 'Rembesan tebing di musim hujan', isCampsite: true, terrain: 'Altar pertapaan batu berelief Panji bertengger di tebing batu andesit curam' },
          { name: 'Pos 3 Candi Naga & Candi Kama', elevation: 1150, distanceKm: 2.7, estHours: 2.0, hasWater: false, isCampsite: true, terrain: 'Punggungan bukit dengan vegetasi cantigi dan semak subalpin' },
          { name: 'Puncak Gunung Bekel (1.238 mdpl)', elevation: 1238, distanceKm: 3.2, estHours: 2.5, hasWater: false, isCampsite: true, terrain: 'Puncak lapang dengan pemandangan terbuka menghadap langsung kerucut Puncak Pawitra' }
        ]
      },
      {
        id: 'bekel-genting',
        name: 'Jalur Dusun Genting (Rute Tektok Cepat)',
        basecamp: 'Dusun Genting, Trawas, Mojokerto (620 mdpl)',
        distanceKm: 2.6,
        avgHoursAscent: 2.0,
        difficulty: 'Pemula',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Puncak Bekel'],
        waypoints: [
          { name: 'Basecamp Genting', elevation: 620, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman warga ramah dan area parkir' },
          { name: 'Pos 1 Hutan Pinus', elevation: 850, distanceKm: 0.9, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan setapak perkebunan dan tegakan pinus sejuk' },
          { name: 'Pos 2 Punggung Bukit', elevation: 1080, distanceKm: 1.8, estHours: 1.3, hasWater: false, isCampsite: true, terrain: 'Tanjakan tanah bertangga alami' },
          { name: 'Puncak Gunung Bekel (1.238 mdpl)', elevation: 1238, distanceKm: 2.6, estHours: 2.0, hasWater: false, isCampsite: true, terrain: 'Puncak panorama 360 derajat Trawas dan Penanggungan' }
        ]
      }
    ]
  },
  {
    id: 'sarah-kelopo',
    name: 'Bukit Sarahklopo',
    elevation: 1235,
    location: 'Desa Kedungudi & Tamiajeng, Kecamatan Trawas, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (2 - 3 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Kedungudi / Tamiajeng, Trawas, Mojokerto',
    simaksiRequirements: [
      'KTP / Kartu Identitas',
      'Tiket simaksi pos Kedungudi atau Tamiajeng',
      'Air minum minimal 1.5 liter per orang',
      'Sepatu trekking atau sandal outdoor berprofil sol baik',
      'Menjaga kebersihan dan membawa turun seluruh sampah'
    ],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Sarah Kelopo (1.235 mdpl), sering disebut Bukit Sarahklopo, adalah salah satu dari delapan bukit mandala penjaga Gunung Penanggungan di sisi tenggara. Memiliki jalur pendakian asri yang teduh, menyusuri hutan pinus, vegetasi cantigi, dan jalur lintas situs candi purbakala via Kedungudi. Bukit ini menjadi destinasi favorit pendaki pemula, komunitas camp santai, dan pelari gunung (trail runner) karena lintasannya yang ramah dengkul serta pemandangan menakjubkan ke arah Gunung Arjuno, Welirang, dan kerucut Puncak Pawitra.',
    bestSeason: 'April - November',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 24,
      windKmh: 18,
      humidity: 72,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Kedungudi & Tamiajeng Trawas',
      phone: '0812-3298-4451',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±28 km ke Kedungudi Trawas',
        'Stasiun Surabaya Gubeng (SGU) - ±54 km via Pandaan'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Mojosari -> Kedungudi Trawas',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Mojosari',
              vehicle: 'Angkot Lyn',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Menuju perempatan Mojosari'
            },
            {
              from: 'Mojosari',
              to: 'Basecamp Kedungudi Trawas',
              vehicle: 'Angkutan Desa / Ojek',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '30 menit',
              notes: 'Jalanan aspal menanjak halus ke lereng Penanggungan'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 35.000 / orang',
          totalEstTime: '±1.1 jam',
          tips: 'Bisa disambungkan dengan pendakian lintas puncak ke Puncak Bayangan dan Pawitra.'
        }
      ]
    },
    trails: [
      {
        id: 'sarah-kedungudi',
        name: 'Jalur Kedungudi (Rute Hutan Pinus & Candi)',
        basecamp: 'Desa Kedungudi, Trawas, Mojokerto (680 mdpl)',
        distanceKm: 3.0,
        avgHoursAscent: 2.0,
        difficulty: 'Pemula',
        waterAvailability: 'Musiman',
        popularCamps: ['Camp Sabana Sarah Kelopo', 'Puncak Sarah Kelopo'],
        waypoints: [
          { name: 'Basecamp Kedungudi', elevation: 680, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pos perizinan simaksi dan warung logistik' },
          { name: 'Pos 1 Persimpangan Candi Carik', elevation: 890, distanceKm: 1.0, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan setapak hutan pinus dan kebun warga' },
          { name: 'Pos 2 Punggungan Pinus', elevation: 1070, distanceKm: 2.1, estHours: 1.3, hasWater: true, waterNote: 'Mata air rembesan musiman', isCampsite: true, terrain: 'Area teduh nyaman beristirahat' },
          { name: 'Puncak Bukit Sarah Kelopo (1.235 mdpl)', elevation: 1235, distanceKm: 3.0, estHours: 2.0, hasWater: false, isCampsite: true, terrain: 'Sabana rumput terbuka dengan pemandangan megah ke Arjuno-Welirang' }
        ]
      }
    ]
  },
  {
    id: 'watu-jengger',
    name: 'Bukit Watu Jengger',
    elevation: 1100,
    location: 'Dusun Nawangan, Desa Tawangrejo, Kecamatan Jatirejo, Kabupaten Mojokerto, Jawa Timur (Kawasan Tahura R. Soerjo)',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1.5 - 2.5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Nawangan / Tiket Masuk Kawasan Hutan Tahura R. Soerjo',
    simaksiRequirements: [
      'Pendaftaran identitas di pos tiket Basecamp Nawangan',
      'Membayar tiket retribusi Tahura Raden Soerjo',
      'Sepatu trekking antiselip (jalur punggungan bebatuan dan tanah kerikil)',
      'Air minum mandiri minimal 1.5 liter (tidak ada mata air di atas Pos 2)',
      'Waspada saat melintasi jalur punggungan tipis (ridge walk) yang diapit jurang kanan-kiri',
      'Dilarang membuang sampah sembarangan'
    ],
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Watu Jengger (1.100 mdpl) adalah destinasi pendakian tektok dan camp pemula paling ikonik di barat Mojokerto, bagian dari gugusan Pegunungan Anjasmoro di bawah naungan Tahura Raden Soerjo. Dinamakan Watu Jengger karena morfologi puncaknya berupa barisan batuan memanjang bergelombang menyerupai jengger ayam atau punggung naga. Pendaki dimanjakan dengan pemandangan punggungan hijau berkabut, lembah curam mirip miniatur Gunung Piramid, serta pemandangan gagah Gunung Welirang dan Arjuno di ufuk timur.',
    bestSeason: 'Mei - Oktober (Disarankan pagi hari untuk sunrise lautan awan)',
    weather: {
      tempSummitMin: 17,
      tempSummitMax: 26,
      windKmh: 16,
      humidity: 74,
      rainChancePercent: 15,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Nawangan Tahura R. Soerjo Jatirejo',
      phone: '0857-3312-9801',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / BPBD Kab. Mojokerto (0321-322999)',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020) / Puskesmas Jatirejo'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±24 km ke Basecamp Nawangan Jatirejo',
        'Stasiun Jombang (JG) - ±32 km via Mojoagung'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Mojoagung Jombang'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Dlanggu -> Jatirejo (Nawangan)',
          nearestCity: 'Mojokerto / Jatirejo',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Pasar Dinoyo / Jatirejo',
              vehicle: 'Angkutan Kota / Bus Mini Mojokerto-Jatirejo',
              fare: 'Rp 10.000 - Rp 15.000 / orang',
              duration: '35 menit',
              notes: 'Melewati persawahan subur Mojokerto selatan'
            },
            {
              from: 'Jatirejo',
              to: 'Basecamp Dusun Nawangan Desa Tawangrejo',
              vehicle: 'Ojek Pangkalan / Carter Pick-up',
              fare: 'Rp 15.000 - Rp 25.000 / orang',
              duration: '25 menit',
              notes: 'Jalan aspal mulus dan cor pedesaan hingga basecamp'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 40.000 / orang',
          totalEstTime: '±1.0 jam',
          carterOption: {
            vehicle: 'Carter Mobil Pick-up / Mobil Pribadi',
            fare: 'Rp 130.000 - Rp 180.000 / rombongan',
            capacity: '6 - 7 orang',
            notes: 'Langsung dari Stasiun Mojokerto ke Basecamp Nawangan'
          },
          tips: 'Punggungan Watu Jengger sangat fotogenik saat matahari terbit ketika kabut putih mengambang di sela jurang hijau.'
        }
      ]
    },
    trails: [
      {
        id: 'watu-jengger-nawangan',
        name: 'Jalur Nawangan (Rute Punggung Naga Resmi)',
        basecamp: 'Dusun Nawangan, Desa Tawangrejo, Jatirejo, Mojokerto (550 mdpl)',
        distanceKm: 2.7,
        avgHoursAscent: 1.8,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 2 Camp Area', 'Plataran Puncak Jengger'],
        waypoints: [
          { name: 'Basecamp Nawangan', elevation: 550, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Fasilitas basecamp lengkap: musala, toilet, warung makan, parkir luas' },
          { name: 'Pos 1 Hutan Bambu & Pinus', elevation: 720, distanceKm: 0.9, estHours: 0.5, hasWater: true, waterNote: 'Warung warga dan aliran pipa air', isCampsite: false, terrain: 'Jalan setapak tanah padat melintasi kebun kopi dan hutan bambu' },
          { name: 'Pos 2 Lembah Anjasmoro (Camp Area)', elevation: 910, distanceKm: 1.8, estHours: 1.1, hasWater: false, isCampsite: true, terrain: 'Lahan tanah datar di bawah rindang pepohonan pinus, lokasi favorit pasang tenda' },
          { name: 'Punggung Naga Watu Jengger', elevation: 1040, distanceKm: 2.3, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Jalur punggungan bukit sempit berbatu dengan pagar tali pengaman dan jurang curam di kedua sisi' },
          { name: 'Puncak Bukit Watu Jengger (1.100 mdpl)', elevation: 1100, distanceKm: 2.7, estHours: 1.8, hasWater: false, isCampsite: true, terrain: 'Puncak batuan andesit berjejer dengan pemandangan 360 derajat ke Pegunungan Anjasmoro dan Welirang' }
        ]
      }
    ]
  },
  {
    id: 'bukit-cendono',
    name: 'Puncak Bukit Cendono',
    elevation: 1131,
    location: 'Dusun Kemiri, Desa Kemiri, Kecamatan Pacet, Kabupaten Mojokerto, Jawa Timur (Kawasan Tahura R. Soerjo)',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (2 - 3 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Dusun Kemiri Pacet / Online Tahura R. Soerjo',
    simaksiRequirements: [
      'KTP / Kartu Identitas Resmi',
      'Membayar tiket masuk kawasan konservasi Tahura Raden Soerjo',
      'Peralatan standar outdoor dan jaket penahan angin (angin puncak cukup kencang)',
      'Air minum mandiri minimal 1.5 - 2 liter per orang',
      'Dilarang menyalakan api unggun sembarangan di area savana',
      'Wajib membawa kantong sampah dan membawa turun seluruh sampah ke basecamp'
    ],
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Cendono (1.131 mdpl) yang berada di lereng Pegunungan Anjasmoro-Welirang, Pacet, Mojokerto adalah salah satu jalur pendakian paling diminati di Jawa Timur. Menawarkan lanskap memukau yang sangat variatif: hutan pinus nan sejuk, lorong hutan lumut mini yang magis dan lembap, padang ilalang hijau bergelombang, serta sabana terbuka di Puncak Cendono yang berhadapan langsung dengan dinding perkasa Gunung Welirang. Sangat cocok bagi pendaki pemula, keluarga, maupun penggiat tektok santai.',
    bestSeason: 'Sepanjang Tahun (Paling indah cuaca cerah April - Oktober)',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 24,
      windKmh: 18,
      humidity: 76,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Bukit Cendono Dusun Kemiri Pacet',
      phone: '0822-4511-8970',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RS Sumber Glagah Pacet (0321-690137) / Puskesmas Pacet'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±32 km ke Basecamp Kemiri Pacet',
        'Stasiun Surabaya Gubeng (SGU) - ±60 km via Krian / Mojosari'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Purabaya Surabaya'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Terminal Kertajaya -> Pacet (Kemiri)',
          nearestCity: 'Mojokerto / Pacet',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Terminal Kertajaya / Pandan Pacet',
              vehicle: 'Bus Mini / Angkutan Kota Jurusan Pacet',
              fare: 'Rp 15.000 / orang',
              duration: '40 menit',
              notes: 'Melewati wisata alam pemandian air panas Pacet'
            },
            {
              from: 'Pacet / Pasar Pandan',
              to: 'Basecamp Dusun Kemiri Desa Kemiri',
              vehicle: 'Ojek Wisata / Carter Pick-up',
              fare: 'Rp 15.000 - Rp 20.000 / orang',
              duration: '15 menit',
              notes: 'Akses aspal mulus di kelilingi perkebunan sayur dan pemandangan Welirang'
            }
          ],
          totalEstFare: 'Rp 30.000 - Rp 35.000 / orang',
          totalEstTime: '±1.2 jam',
          tips: 'Sehabis turun mendaki Bukit Cendono, Anda dapat singgah berendam di pemandian air panas Padusan Pacet atau menikmati kuliner jagung bakar khas Pacet.'
        }
      ]
    },
    trails: [
      {
        id: 'cendono-kemiri',
        name: 'Jalur Dusun Kemiri (Rute Hutan Lumut & Sabana Welirang)',
        basecamp: 'Dusun Kemiri, Desa Kemiri, Pacet, Mojokerto (620 mdpl)',
        distanceKm: 3.4,
        avgHoursAscent: 2.2,
        difficulty: 'Pemula',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 2 Camp Area', 'Pos 3 Hutan Lumut', 'Plataran Puncak Cendono'],
        waypoints: [
          { name: 'Basecamp Kemiri', elevation: 620, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Fasilitas basecamp ramah warga: musala, warung makan, toilet, area parkir' },
          { name: 'Pos 1 Hutan Pinus', elevation: 790, distanceKm: 1.1, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan setapak tanah padat melintasi perkebunan dan deretan pohon pinus menjulang' },
          { name: 'Pos 2 Sumber Air (Camp 1)', elevation: 940, distanceKm: 2.1, estHours: 1.3, hasWater: true, waterNote: 'Sumber mata air jernih pipa alami', isCampsite: true, terrain: 'Lahan tanah datar teduh di samping aliran air' },
          { name: 'Pos 3 Hutan Lumut Mini', elevation: 1040, distanceKm: 2.8, estHours: 1.8, hasWater: false, isCampsite: true, terrain: 'Lorong pepohonan eksotis berbalut lumut hijau tebal yang asri dan sejuk' },
          { name: 'Puncak Bukit Cendono (1.131 mdpl)', elevation: 1131, distanceKm: 3.4, estHours: 2.2, hasWater: false, isCampsite: true, terrain: 'Padang sabana luas dengan view megah Gunung Welirang dan sunrise memukau' }
        ]
      }
    ]
  },
  {
    id: 'gajahmungkur',
    name: 'Bukit Gajahmungkur',
    elevation: 1087,
    location: 'Kecamatan Ngoro & Trawas, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (2 - 3 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Dusun Genting / Manduro & Jolotundo Trawas, Mojokerto',
    simaksiRequirements: [
      'Identitas asli (KTP/SIM/Kartu Pelajar)',
      'Tiket simaksi pos pendakian Gajahmungkur',
      'Air minum minimal 1.5 liter per orang',
      'Sepatu trekking atau sandal gunung standar outdoor',
      'Dilarang merusak atau melakukan vandalisme pada situs purbakala Candi Gajahmungkur',
      'Wajib membawa turun seluruh sampah logistik'
    ],
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Gajahmungkur (1.087 mdpl) adalah bukit anak Gunung Penanggungan di sisi utara yang sarat jejak sejarah peradaban Majapahit. Bukit ini terkenal berkat keberadaan situs Candi Gajahmungkur berpundak megah berlatar pemandangan terbuka menghadap ke utara ke arah dataran Mojokerto, Pasuruan, dan pesisir Sidoarjo. Puncak bukit menyuguhkan panorama eksotis menatap kerucut Puncak Pawitra dari sudut utara.',
    bestSeason: 'Sepanjang Tahun (Optimal April - November)',
    weather: {
      tempSummitMin: 18,
      tempSummitMax: 26,
      windKmh: 14,
      humidity: 74,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Candi Gajahmungkur & Relawan Pawitra',
      phone: '0812-3211-9485',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±30 km ke Basecamp Trawas / Manduro',
        'Stasiun Surabaya Gubeng (SGU) - ±52 km via Porong / Ngoro'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Purabaya (Bungurasih) Surabaya',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Mojosari -> Basecamp Gajahmungkur',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Mojosari / Ngoro',
              vehicle: 'Angkutan Kota / Bus Mini',
              fare: 'Rp 10.000 / orang',
              duration: '35 menit',
              notes: 'Tersedia rutin setiap 15 menit'
            },
            {
              from: 'Mojosari / Pasar Ngoro',
              to: 'Basecamp Dusun Genting / Manduro',
              vehicle: 'Ojek Pangkalan / Carter Pick-up',
              fare: 'Rp 15.000 - Rp 25.000',
              duration: '20 menit',
              notes: 'Jalanan pedesaan aspal mulus menanjak santai'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 35.000 / orang',
          totalEstTime: '±1 jam',
          tips: 'Bawa trekking pole untuk memudahkan melintasi anak tangga bebatuan purbakala saat mendekati area candi.'
        }
      ]
    },
    trails: [
      {
        id: 'gajahmungkur-genting',
        name: 'Jalur Candi Gajahmungkur via Dusun Genting / Manduro',
        basecamp: 'Dusun Genting, Trawas / Manduro Manggung Gajah (510 mdpl)',
        distanceKm: 3.2,
        avgHoursAscent: 2.0,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Plataran Candi Gajahmungkur', 'Puncak Bukit Gajahmungkur'],
        waypoints: [
          { name: 'Basecamp Genting / Manduro', elevation: 510, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Area registrasi, musala, warung makan lokal, dan lahan parkir warga' },
          { name: 'Pos 1 Gerbang Hutan Jati & Pinus', elevation: 690, distanceKm: 1.1, estHours: 0.7, hasWater: false, isCampsite: false, terrain: 'Jalan tanah teduh diapit pepohonan jati dan pinus rimbun' },
          { name: 'Pos 2 Kawasan Candi Gajahmungkur', elevation: 890, distanceKm: 2.2, estHours: 1.3, hasWater: false, isCampsite: true, terrain: 'Kompleks candi punden berundak purbakala Majapahit dengan terasering datar luas' },
          { name: 'Puncak Bukit Gajahmungkur (1.087 mdpl)', elevation: 1087, distanceKm: 3.2, estHours: 2.0, hasWater: false, isCampsite: true, terrain: 'Puncak terbuka berumput hijau dengan panorama lembah Ngoro, Pasuruan, dan Puncak Penanggungan' }
        ]
      }
    ]
  },
  {
    id: 'kemuncup',
    name: 'Bukit Kemuncup',
    elevation: 1227,
    location: 'Kecamatan Trawas, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (2 - 3.5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Kedungudi / Jolotundo, Trawas, Mojokerto',
    simaksiRequirements: [
      'KTP / Kartu Identitas',
      'Tiket simaksi resmi jalur Pawitra',
      'Air minum minimal 1.5 - 2 liter per orang',
      'Sepatu atau sandal gunung berdaya cengkeram prima',
      'Wajib membawa kantong sampah dan membawa turun seluruh sampah'
    ],
    image: 'https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Kemuncup (1.227 mdpl) merupakan salah satu dari puncak bukit mandala suci pelindung Gunung Penanggungan. Terletak di antara punggungan Bukit Bekel dan Puncak Pawitra, bukit ini menawarkan suasana hening, rimbunnya vegetasi cantigi dan pinus, serta lintasan situs pertapaan kuno era klasik Majapahit. Jalur tektoknya yang sejuk sangat cocok untuk pendaki yang mencari ketenangan dan pemandangan luas.',
    bestSeason: 'Sepanjang Tahun (Optimal April - Oktober)',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 24,
      windKmh: 15,
      humidity: 76,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Bersama Relawan Pawitra Kedungudi & Jolotundo',
      phone: '0813-3129-8744',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±28 km',
        'Stasiun Surabaya Gubeng (SGU) - ±55 km'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto ke Basecamp Kedungudi Trawas',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Terminal Kertajaya / Mojosari',
              vehicle: 'Angkutan Kota Lyn Mojokerto',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Tersedia di pintu keluar stasiun'
            },
            {
              from: 'Mojosari',
              to: 'Basecamp Kedungudi Trawas',
              vehicle: 'Angkutan Pedesaan / Ojek Wisata',
              fare: 'Rp 15.000 - Rp 25.000',
              duration: '25 menit',
              notes: 'Menikmati udara sejuk pegunungan Trawas'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 35.000 / orang',
          totalEstTime: '±1 jam',
          tips: 'Gunakan jalur Kedungudi jika ingin mendaki santai sembari menikmati deretan candi purbakala di punggungan Pawitra.'
        }
      ]
    },
    trails: [
      {
        id: 'kemuncup-kedungudi',
        name: 'Jalur Punggung Kemuncup via Kedungudi',
        basecamp: 'Dusun Kedungudi, Desa Kedungudi, Trawas (550 mdpl)',
        distanceKm: 3.5,
        avgHoursAscent: 2.2,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Camp Lembah Pinus', 'Plataran Puncak Kemuncup'],
        waypoints: [
          { name: 'Basecamp Kedungudi', elevation: 550, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Basecamp terpadu, toilet, musala, dan warung perbekalan' },
          { name: 'Pos 1 Gerbang Pinus Kedungudi', elevation: 760, distanceKm: 1.2, estHours: 0.7, hasWater: false, isCampsite: false, terrain: 'Jalur tanah padat dengan naungan pohon pinus sejuk' },
          { name: 'Pos 2 Persimpangan Candi & Jalur Lembah', elevation: 980, distanceKm: 2.3, estHours: 1.4, hasWater: false, isCampsite: true, terrain: 'Area datar perlintasan situs cagar budaya purbakala' },
          { name: 'Puncak Bukit Kemuncup (1.227 mdpl)', elevation: 1227, distanceKm: 3.5, estHours: 2.2, hasWater: false, isCampsite: true, terrain: 'Punggung sabana terbuka dengan view spektakuler Gunung Arjuno, Welirang, dan Puncak Pawitra' }
        ]
      }
    ]
  },
  {
    id: 'wagir',
    name: 'Bukit Wagir',
    elevation: 1100,
    location: 'Kecamatan Trawas & Gondang, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1.5 - 2.5 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Pos Pendakian Dusun Wagir / Trawas, Mojokerto',
    simaksiRequirements: [
      'Identitas diri (KTP/Kartu Pelajar)',
      'Tiket retribusi kebersihan & simaksi pos lokal',
      'Air minum minimal 1.5 liter',
      'Sepatu trekking atau sandal outdoor bertapak tebal',
      'Menjaga kesopanan dan kebersihan lingkungan lereng pegunungan'
    ],
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Wagir (1.100 mdpl) adalah bukit berpanorama asri di lereng barat daya gugusan Penanggungan. Menyajikan lintasan hiking yang teduh dinaungi hutan bambu alami, kebun kopi pegunungan, dan hutan pinus. Puncak bukit memiliki dataran berumput lapang yang menghadap panorama megah dinding utara Gunung Welirang dan Arjuno serta hamparan persawahan terasering Trawas.',
    bestSeason: 'Sepanjang Tahun (Optimal April - November)',
    weather: {
      tempSummitMin: 17,
      tempSummitMax: 25,
      windKmh: 14,
      humidity: 75,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Pendakian Dusun Wagir Trawas',
      phone: '0857-4822-1983',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RS Sumberglagah Pacet (0321-690137)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±32 km',
        'Stasiun Surabaya Gubeng (SGU) - ±58 km'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Mojosari'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Dlanggu / Pacet -> Trawas Wagir',
          nearestCity: 'Mojokerto / Pacet',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Terminal Kertajaya',
              vehicle: 'Angkot Kota',
              fare: 'Rp 8.000 / orang',
              duration: '20 menit',
              notes: 'Tersedia di area depan stasiun'
            },
            {
              from: 'Terminal Kertajaya',
              to: 'Basecamp Dusun Wagir Trawas',
              vehicle: 'Bus Mini Pacet / Ojek Motor',
              fare: 'Rp 20.000 - Rp 25.000',
              duration: '35 menit',
              notes: 'Rute melewati panorama pedesaan Trawas yang sejuk'
            }
          ],
          totalEstFare: 'Rp 28.000 - Rp 33.000 / orang',
          totalEstTime: '±1 jam',
          tips: 'Rute Wagir sangat ramah lutut, ideal untuk latihan pemanasan fisik dan trail running pemula.'
        }
      ]
    },
    trails: [
      {
        id: 'wagir-trawas',
        name: 'Jalur Dusun Wagir - Puncak Panorama',
        basecamp: 'Dusun Wagir, Trawas, Mojokerto (580 mdpl)',
        distanceKm: 2.8,
        avgHoursAscent: 1.8,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos 2 Hutan Bambu', 'Puncak Bukit Wagir'],
        waypoints: [
          { name: 'Basecamp Dusun Wagir', elevation: 580, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Area pemukiman warga ramah, musala, toilet, dan kedai kopi' },
          { name: 'Pos 1 Lorong Hutan Bambu', elevation: 750, distanceKm: 1.0, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan setapak sejuk tertutup rindangnya kanopi rumpun bambu' },
          { name: 'Pos 2 Sumber Alami (Camp)', elevation: 920, distanceKm: 1.9, estHours: 1.2, hasWater: true, waterNote: 'Mata air pipa warga', isCampsite: true, terrain: 'Lahan tanah datar teduh diapit vegetasi pinus' },
          { name: 'Puncak Bukit Wagir (1.100 mdpl)', elevation: 1100, distanceKm: 2.8, estHours: 1.8, hasWater: false, isCampsite: true, terrain: 'Puncak lapang berumput hijau dengan panorama Gunung Welirang dan puncak Pawitra' }
        ]
      }
    ]
  },
  {
    id: 'bukit-semar',
    name: 'Bukit Semar',
    elevation: 1000,
    location: 'Dusun Dilem, Desa Dilem, Kecamatan Gondang, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1 - 1.5 Jam) / 2 Hari 1 Malam Sunrise Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Tiket Masuk & Simaksi Basecamp Wisata Alam Bukit Semar Dilem Gondang, Mojokerto',
    simaksiRequirements: [
      'Identitas asli (KTP/Kartu Pelajar)',
      'Tiket wisata alam & camping resmi basecamp',
      'Air minum minimal 1 liter per orang',
      'Peralatan camping standar jika berniat bermalam (tenda double layer)',
      'Dilarang membuat api unggun sembarangan di padang sabana',
      'Wajib membawa turun kembali sampah logistik'
    ],
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Semar (1.000 mdpl) adalah destinasi pendakian tektok dan sunrise camping favorit di Desa Dilem, Gondang, Mojokerto Selatan pada deretan perbukitan kaki Gunung Anjasmoro. Terkenal dengan hamparan sabana rumput hijau terbuka, udara sejuk pegunungan, serta panorama matahari terbit spektakuler yang menatap langsung siluet Gunung Penanggungan dan Welirang. Waktu pendakiannya yang hanya sekitar 1 jam sangat ramah pemula, lansia aktif, dan keluarga.',
    bestSeason: 'Sepanjang Tahun (Optimal Mei - Oktober untuk Sunrise & Milky Way)',
    weather: {
      tempSummitMin: 18,
      tempSummitMax: 26,
      windKmh: 12,
      humidity: 72,
      rainChancePercent: 15,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Basecamp Wisata Alam Bukit Semar Dilem Gondang',
      phone: '0821-4198-2301',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan PMI Mojokerto',
      nearestHospital: 'Puskesmas Gondang / RSUD Prof. Dr. Soekandar Mojosari'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±24 km ke Dilem Gondang',
        'Stasiun Surabaya Gubeng (SGU) - ±60 km'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto - ±22 km',
        'Sub Terminal Dlanggu Mojokerto'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Dlanggu -> Basecamp Dilem Gondang',
          nearestCity: 'Mojokerto / Dlanggu',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Pasar Dlanggu / Gondang',
              vehicle: 'Angkutan Pedesaan (Lyn Dlanggu)',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Tersedia dari Terminal Kertajaya atau Pasar Tanjung'
            },
            {
              from: 'Pasar Gondang',
              to: 'Basecamp Bukit Semar Dusun Dilem',
              vehicle: 'Ojek Warga Lokal / Kendaraan Pribadi',
              fare: 'Rp 15.000 / orang',
              duration: '15 menit',
              notes: 'Jalanan aspal desa mulus dan petunjuk arah sangat jelas'
            }
          ],
          totalEstFare: 'Rp 25.000 / orang',
          totalEstTime: '±45 menit',
          tips: 'Paling elok tiba di basecamp pukul 04:30 subuh untuk tektok pagi menyongsong lautan awan dan sunrise keemasan.'
        }
      ]
    },
    trails: [
      {
        id: 'semar-dilem',
        name: 'Jalur Resmi Wisata Dusun Dilem',
        basecamp: 'Dusun Dilem, Desa Dilem, Gondang, Mojokerto (680 mdpl)',
        distanceKm: 1.8,
        avgHoursAscent: 1.0,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Sabana Camp Bukit Semar', 'Plataran Sunset Puncak'],
        waypoints: [
          { name: 'Basecamp Bukit Semar Dilem', elevation: 680, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Basecamp modern: loket tiket, warung kuliner, toilet bersih, dan parkir luas' },
          { name: 'Pos 1 Pohon Randu & Kebun Kopi', elevation: 790, distanceKm: 0.6, estHours: 0.3, hasWater: false, isCampsite: false, terrain: 'Jalan tanah tertata rapi melintasi kebun kopi robusta warga' },
          { name: 'Pos 2 Gerbang Sabana Ilalang', elevation: 910, distanceKm: 1.2, estHours: 0.6, hasWater: false, isCampsite: true, terrain: 'Punggung bukit terbuka dengan semilir angin sejuk' },
          { name: 'Puncak Bukit Semar (1.000 mdpl)', elevation: 1000, distanceKm: 1.8, estHours: 1.0, hasWater: false, isCampsite: true, terrain: 'Padang rumput datar luas dengan spot foto kayu, panorama 360 derajat Penanggungan dan Welirang' }
        ]
      }
    ]
  },
  {
    id: 'bende',
    name: 'Bukit Bende',
    elevation: 1015,
    location: 'Desa Seloliman, Kecamatan Trawas, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1.5 - 2 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Kawasan Wisata Jolotundo Seloliman, Trawas, Mojokerto',
    simaksiRequirements: [
      'Kartu Identitas (KTP/SIM/Pelajar)',
      'Tiket simaksi pos pendakian situs Pawitra',
      'Air minum minimal 1.5 liter',
      'Sepatu trekking atau sandal outdoor bertapak karet',
      'Menghormati situs sejarah purbakala dan dilarang mencorat-coret bebatuan candi',
      'Wajib membawa turun sampah kembali'
    ],
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Bende (1.015 mdpl) adalah bukit bersejarah anak Pawitra di sisi barat laut yang dinamai dari keberadaan formasi batu gong/bende purbakala tempat upacara spiritual pertapaan resi Majapahit kuno. Jalurnya melewati hutan homogen pinus yang sejuk dan asri, situs arkeologi batu gamelan, serta puncak bertanah lapang yang menghadap ke arah lembah hijau Seloliman dan puncak utama Penanggungan.',
    bestSeason: 'Sepanjang Tahun (Optimal April - November)',
    weather: {
      tempSummitMin: 18,
      tempSummitMax: 26,
      windKmh: 13,
      humidity: 73,
      rainChancePercent: 20,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Seloliman & Petirtaan Jolotundo Trawas',
      phone: '0813-3129-8744',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / Relawan Welirang Komuniti',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari (0321-591020)'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±28 km',
        'Stasiun Surabaya Gubeng (SGU) - ±54 km'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Pandaan Pasuruan'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Mojosari -> Seloliman Trawas',
          nearestCity: 'Mojokerto / Mojosari',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Pasar Mojosari',
              vehicle: 'Angkutan Kota Lyn Mojokerto',
              fare: 'Rp 10.000 / orang',
              duration: '30 menit',
              notes: 'Tersedia di depan pintu keluar stasiun'
            },
            {
              from: 'Mojosari',
              to: 'Basecamp Seloliman Jolotundo',
              vehicle: 'Angkutan Pedesaan / Ojek Wisata',
              fare: 'Rp 15.000 - Rp 20.000',
              duration: '20 menit',
              notes: 'Jalanan pedesaan aspal mulus berhawa sejuk'
            }
          ],
          totalEstFare: 'Rp 25.000 - Rp 30.000 / orang',
          totalEstTime: '±50 menit',
          tips: 'Kombinasikan pendakian Bukit Bende dengan ziarah sejarah air suci Petirtaan Candi Jolotundo.'
        }
      ]
    },
    trails: [
      {
        id: 'bende-seloliman',
        name: 'Jalur Situs Batu Bende via Jolotundo / Seloliman',
        basecamp: 'Desa Seloliman, Trawas, Mojokerto (520 mdpl)',
        distanceKm: 2.5,
        avgHoursAscent: 1.5,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Plataran Hutan Pinus', 'Puncak Bukit Bende'],
        waypoints: [
          { name: 'Basecamp Seloliman', elevation: 520, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pusat informasi sejarah, musala, warung kuliner tradisional, dan parkir teduh' },
          { name: 'Pos 1 Hutan Pinus Bende', elevation: 710, distanceKm: 1.0, estHours: 0.6, hasWater: false, isCampsite: false, terrain: 'Jalan setapak bertanah empuk di bawah deretan pinus rindang' },
          { name: 'Pos 2 Situs Batu Gong Bende', elevation: 880, distanceKm: 1.8, estHours: 1.1, hasWater: false, isCampsite: true, terrain: 'Formasi batuan purbakala alami bertuah dengan aura sejarah kental' },
          { name: 'Puncak Bukit Bende (1.015 mdpl)', elevation: 1015, distanceKm: 2.5, estHours: 1.5, hasWater: false, isCampsite: true, terrain: 'Puncak berpanorama terbuka menatap dinding kerucut Pawitra dan lembah Trawas' }
        ]
      }
    ]
  },
  {
    id: 'jambe',
    name: 'Bukit Jambe',
    elevation: 980,
    location: 'Kawasan Penyangga Pawitra, Kecamatan Trawas & Dlanggu, Kabupaten Mojokerto, Jawa Timur',
    island: 'Pulau Jawa',
    difficulty: 'Pemula',
    recommendedDays: '1 Hari Tektok (1 - 2 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Wisata Alam Bukit Jambe, Trawas, Mojokerto',
    simaksiRequirements: [
      'Kartu Identitas (KTP/SIM/Pelajar)',
      'Tiket retribusi simaksi wisata alam',
      'Air minum minimal 1.5 liter',
      'Sepatu trekking atau sandal gunung standar outdoor',
      'Menjaga kebersihan dan tidak membuang sampah sembarangan'
    ],
    image: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1200&q=80',
    description: 'Bukit Jambe (980 mdpl) adalah bukit berpanorama asri di perbatasan Trawas dan Dlanggu yang menghadirkan pengalaman hiking santai di antara kebun kopi robusta, deretan rumpun bambu, dan bukit sabana terbuka. Dari puncaknya terhampar lanskap pemandangan 360 derajat ke arah Gunung Welirang, Penanggungan, serta petak-petak persawahan terasering hijau yang sangat menawan.',
    bestSeason: 'Sepanjang Tahun (Optimal April - November)',
    weather: {
      tempSummitMin: 19,
      tempSummitMax: 27,
      windKmh: 12,
      humidity: 74,
      rainChancePercent: 18,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Wisata Alam Bukit Jambe',
      phone: '0812-4911-3048',
      sarLocal: 'Basarnas Kantor SAR Surabaya (031-8671607) / PMI Mojokerto',
      nearestHospital: 'RSUD Prof. Dr. Soekandar Mojosari / Puskesmas Trawas'
    },
    transport: {
      nearestStations: [
        'Stasiun Mojokerto (MR) - ±26 km',
        'Stasiun Surabaya Gubeng (SGU) - ±56 km'
      ],
      nearestTerminals: [
        'Terminal Kertajaya Mojokerto',
        'Terminal Mojosari'
      ],
      options: [
        {
          name: 'Rute Stasiun Mojokerto -> Dlanggu / Trawas -> Bukit Jambe',
          nearestCity: 'Mojokerto / Dlanggu',
          startingHub: 'Stasiun Mojokerto (MR)',
          steps: [
            {
              from: 'Stasiun Mojokerto',
              to: 'Pasar Dlanggu',
              vehicle: 'Angkutan Lyn Pedesaan',
              fare: 'Rp 10.000 / orang',
              duration: '25 menit',
              notes: 'Tersedia di jalan raya depan stasiun'
            },
            {
              from: 'Pasar Dlanggu',
              to: 'Basecamp Bukit Jambe',
              vehicle: 'Ojek Motor Wisata',
              fare: 'Rp 15.000 / orang',
              duration: '15 menit',
              notes: 'Akses jalan pedesaan lancar beraspal'
            }
          ],
          totalEstFare: 'Rp 25.000 / orang',
          totalEstTime: '±40 menit',
          tips: 'Sangat cocok untuk pendakian tektok santai sore menikmati sunset keemasan di atas lembah persawahan.'
        }
      ]
    },
    trails: [
      {
        id: 'jambe-trawas',
        name: 'Jalur Panorama Perkebunan Bukit Jambe',
        basecamp: 'Pintu Masuk Wisata Bukit Jambe (520 mdpl)',
        distanceKm: 2.2,
        avgHoursAscent: 1.2,
        difficulty: 'Pemula',
        waterAvailability: 'Terbatas',
        popularCamps: ['Plataran Sabana Kopi', 'Puncak Bukit Jambe'],
        waypoints: [
          { name: 'Basecamp Bukit Jambe', elevation: 520, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Gerbang wisata, musala, warung kuliner kopi, dan area parkir motor/mobil' },
          { name: 'Pos 1 Kebun Kopi Robusta', elevation: 680, distanceKm: 0.9, estHours: 0.5, hasWater: false, isCampsite: false, terrain: 'Jalan setapak bertanah padat teduh di bawah pepohonan kopi' },
          { name: 'Pos 2 Punggung Ilalang Sabana', elevation: 840, distanceKm: 1.6, estHours: 0.9, hasWater: false, isCampsite: true, terrain: 'Padang rumput terbuka dengan angin sepoi-sepoi dan spot foto lembah' },
          { name: 'Puncak Bukit Jambe (980 mdpl)', elevation: 980, distanceKm: 2.2, estHours: 1.2, hasWater: false, isCampsite: true, terrain: 'Puncak luas berumput dengan pemandangan 360 derajat ke Gunung Penanggungan dan Welirang' }
        ]
      }
    ]
  },
  {
    id: 'marapi-sumbar',
    name: 'Gunung Marapi (Sumatera Barat)',
    elevation: 2891,
    location: 'Kabupaten Agam & Tanah Datar, Sumatera Barat',
    island: 'Pulau Sumatera',
    difficulty: 'Mahir',
    recommendedDays: '1 Hari Tektok (6 - 8 Jam) / Jalur Ditutup Total',
    statusJalur: 'Ditutup',
    pvmbgLevel: 'Level II (Waspada)',
    simaksiPortal: 'BKSDA Sumatera Barat - Seluruh Jalur Pendakian DITUTUP TOTAL',
    simaksiRequirements: [
      'Pemberitahuan Resmi BKSDA Sumatera Barat: Seluruh jalur pendakian Gunung Marapi (Koto Baru, Batupalano, Pariangan) DITUTUP TOTAL demi keselamatan jiwa',
      'Rekomendasi Resmi PVMBG/Badan Geologi: Status Level II (Waspada) - Dilarang keras beraktivitas atau mendekati kawah dalam radius 3 km dari Kawah Verbeek',
      'Waspada potensi erupsi mendadak, lontaran batu pijar vulkanik, abu lebat, dan potensi lahar dingin di sungai-sungai berhulu dari puncak saat curah hujan tinggi',
      'Aparat gabungan dan BKSDA menjaga pos gerbang masuk pendakian'
    ],
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    description: 'Gunung api strato paling aktif di Sumatera Barat (2.891 mdpl) yang menjulang megah di antara Kota Bukittinggi dan Padang Panjang. Memiliki pesona kawah luas Kawah Verbeek dan cadas bebatuan vulkanik terbuka. Seluruh jalur pendakian ditutup total oleh BKSDA Sumatera Barat dan PVMBG (Status Level II Waspada) untuk mitigasi bahaya erupsi eksplosif dan lontaran batu pijar.',
    bestSeason: 'Jalur Saat Ini Ditutup Total untuk Pendakian',
    weather: {
      tempSummitMin: 8,
      tempSummitMax: 19,
      windKmh: 35,
      humidity: 80,
      rainChancePercent: 30,
      hypothermiaRisk: 'Tinggi'
    },
    emergencyContact: {
      basecampName: 'Posko Penjagaan BKSDA Resort Marapi & BPBD Agam',
      phone: '0752-8100123',
      sarLocal: 'Basarnas Kantor SAR Padang (0751-482833) / PMI Bukittinggi',
      nearestHospital: 'RSUD Dr. Achmad Mochtar Bukittinggi (0752-21720)'
    },
    transport: {
      nearestStations: [
        'Bandara Internasional Minangkabau (BIM) Padang Pariaman - ±75 km',
        'Stasiun Padang Panjang (Non-Aktif Reguler) / Stasiun Padang - ±80 km'
      ],
      nearestTerminals: [
        'Terminal Aur Kuning Bukittinggi - ±14 km',
        'Terminal Bukit Surungan Padang Panjang - ±12 km'
      ],
      options: [
        {
          name: 'Rute Padang / BIM -> Koto Baru (Pos Kaki Marapi)',
          nearestCity: 'Kota Bukittinggi / Padang Panjang',
          startingHub: 'Bandara Internasional Minangkabau (BIM) Padang',
          steps: [
            {
              from: 'Bandara BIM / Kota Padang',
              to: 'Pasar Koto Baru',
              vehicle: 'Bus AKDP / Travel Padang - Bukittinggi',
              fare: 'Rp 35.000 - Rp 50.000',
              duration: '2 jam',
              notes: 'Turun tepat di Simpang Pasar Koto Baru'
            },
            {
              from: 'Simpang Koto Baru',
              to: 'Pos BKSDA / Gerbang Jalur Pendakian',
              vehicle: 'Ojek Motor Warga',
              fare: 'Rp 15.000 / orang',
              duration: '15 menit',
              notes: 'Pos BKSDA dijaga ketat petugas (jalur ditutup)'
            }
          ],
          totalEstFare: 'Rp 50.000 - Rp 65.000 / orang',
          totalEstTime: '±2.5 jam',
          tips: 'Patuhi larangan pendakian BKSDA. Anda tetap dapat menikmati pesona megah Gunung Marapi dari kejauhan di kawasan wisata Jam Gadang Bukittinggi atau Ngarai Sianok.'
        }
      ]
    },
    trails: [
      {
        id: 'marapi-koto-baru',
        name: 'Jalur Koto Baru (Status Jalur: DITUTUP TOTAL)',
        basecamp: 'Desa Koto Baru, Agam (1.300 mdpl)',
        distanceKm: 6.8,
        avgHoursAscent: 4.5,
        difficulty: 'Mahir',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos Pesanggrahan', 'Tugu Abel Cadas Marapi'],
        waypoints: [
          { name: 'Pos BKSDA Koto Baru (Jalur Ditutup)', elevation: 1300, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pintu gerbang pos jaga resmi BKSDA Sumbar' },
          { name: 'Pos Pesanggrahan Tower', elevation: 1550, distanceKm: 2.1, estHours: 1.2, hasWater: true, waterNote: 'Mata air pipa bambu', isCampsite: false, terrain: 'Jalan tanah perkebunan tebu dan kol warga' },
          { name: 'Pintu Angin / Batas Hutan', elevation: 2100, distanceKm: 4.2, estHours: 2.8, hasWater: false, isCampsite: true, terrain: 'Vegetasi hutan lumut dan akar terjal' },
          { name: 'Kawasan Cadas Marapi (Tugu Abel)', elevation: 2600, distanceKm: 5.8, estHours: 4.0, hasWater: false, isCampsite: true, terrain: 'Hamparan bebatuan vulkanik terbuka zona rawan lontaran gas' },
          { name: 'Puncak Merpati & Kaldera Verbeek (2.891 mdpl)', elevation: 2891, distanceKm: 6.8, estHours: 4.5, hasWater: false, isCampsite: false, terrain: 'Bibir kawah aktif Verbeek (Dilarang didekati radius 3 km)' }
        ]
      }
    ]
  },
  {
    id: 'lewotobi-lakilaki',
    name: 'Gunung Lewotobi Laki-laki',
    elevation: 1584,
    location: 'Kecamatan Wulanggitang & Ilebura, Kabupaten Flores Timur, Nusa Tenggara Timur (NTT)',
    island: 'NTB/NTT',
    difficulty: 'Ekstrem',
    recommendedDays: 'Jalur Ditutup Total (Zona Evakuasi Awas)',
    statusJalur: 'Ditutup',
    pvmbgLevel: 'Level IV (Awas)',
    simaksiPortal: 'PVMBG Badan Geologi & BPBD Flores Timur - ZONA AWAS EVAKUASI DITUTUP',
    simaksiRequirements: [
      'Pemberitahuan Darurat Bencana: Status PVMBG Tingkat Tertinggi LEVEL IV (AWAS) Erupsi Eksplosif',
      'Radius bahaya 7 km dari pusat erupsi kawah, dan sektoral 9 km ke arah Barat Daya - Barat Laut',
      'Seluruh aktivitas pendakian dan pariwisata DITUTUP TOTAL, pemukiman dalam zona bahaya telah dievakuasi ke posko pengungsian',
      'Waspada hujan abu vulkanik lebat, lontaran batu pijar berukuran besar, dan banjir lahar hujan di sungai-sungai berhulu puncak',
      'Masyarakat diimbau selalu menggunakan masker respirator jika berada di luar ruangan'
    ],
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'Gunung api kembar aktif di Flores Timur, Nusa Tenggara Timur (1.584 mdpl) berpasangan dengan Lewotobi Perempuan. Mengalami erupsi eksplosif berskala besar disertai lontaran material pijar, awan panas guguran, dan sebaran kolom abu ribuan meter ke atmosfer. Ditetapkan oleh PVMBG Badan Geologi dalam status tertinggi Level IV (AWAS). Seluruh jalur pendakian dan aktivitas manusia di radius 7-9 km ditutup dan dievakuasi total.',
    bestSeason: 'Jalur Ditutup Total (Zona Evakuasi Bencana)',
    weather: {
      tempSummitMin: 18,
      tempSummitMax: 28,
      windKmh: 45,
      humidity: 85,
      rainChancePercent: 35,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Pos Pengamatan Gunungapi Lewotobi Laki-laki (Desa Pululera) / BPBD Flores Timur',
      phone: '0812-3987-4421',
      sarLocal: 'Basarnas Kantor SAR Maumere (0382-2426115) / BPBD NTT',
      nearestHospital: 'RSUD dr. Hendrikus Fernandez Larantuka / RS Kewapante Maumere'
    },
    transport: {
      nearestStations: [
        'Bandara Frans Seda Maumere (MOF) - ±80 km ke barat',
        'Bandara Gewayantana Larantuka (LKA) - ±65 km ke timur'
      ],
      nearestTerminals: [
        'Terminal Lokaria Maumere',
        'Terminal Lamawalang Larantuka'
      ],
      options: [
        {
          name: 'Rute Maumere -> Trans Flores -> Wulanggitang Flores Timur',
          nearestCity: 'Maumere / Larantuka',
          startingHub: 'Bandara Frans Seda Maumere (MOF)',
          steps: [
            {
              from: 'Kota Maumere',
              to: 'Perbatasan Sikka - Flores Timur',
              vehicle: 'Travel / Bus Antar Kota Trans Flores',
              fare: 'Rp 60.000 / orang',
              duration: '1.5 jam',
              notes: 'Jalanan Trans Flores beraspal melintasi perbukitan'
            },
            {
              from: 'Kecamatan Wulanggitang',
              to: 'Posko Pengungsian & Pemantauan BPBD',
              vehicle: 'Kendaraan Taktis BPBD / Evakuasi',
              fare: 'Gratis (Fasilitas Tanggap Bencana)',
              duration: '20 menit',
              notes: 'Wilayah steril dibatasi perimeter aparat gabungan'
            }
          ],
          totalEstFare: 'Rp 60.000 / orang',
          totalEstTime: '±2 jam',
          tips: 'Patuhi seluruh instruksi BPBD dan PVMBG. Jangan mendekati zona merah radius 7-9 km demi keselamatan jiwa.'
        }
      ]
    },
    trails: [
      {
        id: 'lewotobi-wulanggitang',
        name: 'Jalur Wulanggitang (Status Jalur: DITUTUP TOTAL EVAKUASI)',
        basecamp: 'Kecamatan Wulanggitang, Flores Timur (350 mdpl)',
        distanceKm: 5.2,
        avgHoursAscent: 3.5,
        difficulty: 'Ekstrem',
        waterAvailability: 'Tidak Ada',
        popularCamps: ['Zona Bahaya - Tidak Boleh Camping'],
        waypoints: [
          { name: 'Posko Barikade BPBD Wulanggitang (Ditutup)', elevation: 350, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Perimeter aman zona evakuasi darurat' },
          { name: 'Hutan Lereng Bawah (Zona Merah)', elevation: 750, distanceKm: 2.1, estHours: 1.5, hasWater: false, isCampsite: false, terrain: 'Vegetasi hutan terdampak abu vulkanik lebat' },
          { name: 'Punggung Vulkanik Kawah Aktif Lewotobi (1.584 mdpl)', elevation: 1584, distanceKm: 5.2, estHours: 3.5, hasWater: false, isCampsite: false, terrain: 'Pusat erupsi kawah aktif (Dilarang keras didekati - Level IV Awas)' }
        ]
      }
    ]
  },
  {
    id: 'sanggabuana',
    name: 'Gunung Sanggabuana',
    elevation: 1291,
    location: 'Kecamatan Tegalwaru (Mekarmulya), Kabupaten Karawang - Perbatasan Purwakarta, Cianjur & Bogor, Jawa Barat',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '1 Hari Tektok (6 - 8 Jam) / 2 Hari 1 Malam Camp',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi On-site Basecamp Mekarmulya / Curug Cikoleangkak (Perhutani & LMDH Sanggabuana)',
    simaksiRequirements: [
      'Kartu Identitas Asli (KTP/SIM/Kartu Pelajar) ditinggal/didata di pos Basecamp Mekarmulya',
      'Membayar tiket retribusi resmi Perhutani / Wisata Alam Sanggabuana',
      'Wajib menjaga etika budaya lokal di kawasan situs makam keramat/petilasan puncak',
      'Membawa sepatu outdoor grip kuat (tanah liat merah & bebatuan akar licin saat lembap)',
      'Dilarang membuang sampah atau mengganggu satwa liar endemik (macan tutul/owa jawa/elang)'
    ],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    description: 'Atap tertinggi di Kabupaten Karawang (1.291 mdpl) yang terletak di persimpangan empat kabupaten (Karawang, Purwakarta, Cianjur, dan Bogor). Gunung non-vulkanik bersejarah ini menawarkan hutan hujan tropis lebat berkanopi raksasa, sumber mata air jernih legendaris Pancuran Mas, air terjun Curug Cikoleangkak, situs sejarah petilasan kuno Kerajaan Pajajaran-Majapahit, serta habitat alami satwa langka Jawa Barat.',
    bestSeason: 'April - Oktober (Musim Kemarau jalur tidak terlalu licin)',
    weather: {
      tempSummitMin: 16,
      tempSummitMax: 24,
      windKmh: 16,
      humidity: 82,
      rainChancePercent: 25,
      hypothermiaRisk: 'Rendah'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Desa Mekarmulya / LMDH Sanggabuana Karawang',
      phone: '0813-8842-1291',
      sarLocal: 'Basarnas Bandung / SAR Karawang (0267-402022) / Sanggabuana Conservation',
      nearestHospital: 'RSUD Karawang / Puskesmas Loji Tegalwaru'
    },
    transport: {
      nearestStations: [
        'Stasiun Karawang (KWG) - ±38 km',
        'Stasiun Purwakarta (PWK) - ±32 km',
        'Stasiun Cikarang (CKR) - ±52 km'
      ],
      nearestTerminals: [
        'Terminal Klari Karawang - ±36 km',
        'Terminal Tanjungpura Karawang',
        'Terminal Ciganea Purwakarta'
      ],
      options: [
        {
          name: 'Rute Jakarta / Karawang -> Pasar Loji -> Basecamp Mekarmulya',
          nearestCity: 'Karawang / Pasar Loji',
          startingHub: 'Stasiun Karawang / Terminal Klari / Exit Tol Karawang Barat',
          steps: [
            {
              from: 'Stasiun Karawang / Terminal Klari',
              to: 'Pasar Loji (Tegalwaru)',
              vehicle: 'Angkutan Umum / Elf Jurusan Loji - Pangkalan',
              fare: 'Rp 20.000 - Rp 25.000 / orang',
              duration: '1 jam 15 menit',
              notes: 'Melintasi kawasan Badami, Pangkalan, hingga Pasar Loji'
            },
            {
              from: 'Pasar Loji',
              to: 'Basecamp Mekarmulya / Gerbang Curug Cikoleangkak',
              vehicle: 'Ojek Motor Lokal / Pickup Carter',
              fare: 'Rp 25.000 - Rp 35.000 / orang',
              duration: '25 menit',
              notes: 'Jalanan menanjak beraspal dan beton desa kaki gunung'
            }
          ],
          totalEstFare: 'Rp 45.000 - Rp 60.000 / orang',
          totalEstTime: '±1 jam 40 menit',
          tips: 'Bila membawa kendaraan pribadi dari Tol Karawang Barat atau Exit Tol Cikarang Pusat via Deltamas, arahkan GPS ke Pasar Loji - Desa Mekarmulya.'
        }
      ]
    },
    trails: [
      {
        id: 'sanggabuana-mekarmulya',
        name: 'Jalur Mekarmulya / Pancuran Mas (Karawang)',
        basecamp: 'Desa Mekarmulya, Kec. Tegalwaru, Karawang (280 mdpl)',
        distanceKm: 6.2,
        avgHoursAscent: 3.5,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos Pancuran Mas', 'Area Camp Puncak Sanggabuana'],
        waypoints: [
          { name: 'Basecamp Mekarmulya', elevation: 280, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pos pendaftaran Perhutani, warung makan lengkap, musala, dan penitipan kendaraan' },
          { name: 'Pos 1 Kebun & Curug Cikoleangkak', elevation: 480, distanceKm: 1.8, estHours: 0.9, hasWater: true, waterNote: 'Aliran sungai dan warung kecil', isCampsite: false, terrain: 'Jalan tanah setapak berbatu di bawah kebun bambu dan pohon besar' },
          { name: 'Pos 2 Pancuran Mas', elevation: 740, distanceKm: 3.3, estHours: 1.8, hasWater: true, waterNote: 'Mata air jernih abadi Pancuran Mas & warung istirahat', isCampsite: true, terrain: 'Area sejuk teduh dengan mata air alami yang dikeramatkan serta saung singgah' },
          { name: 'Pos 3 Tanjakan Akar & Batu Cadas', elevation: 1030, distanceKm: 4.9, estHours: 2.7, hasWater: false, isCampsite: false, terrain: 'Tanjakan hutan tropis rapat penuh akar pohon besar dan tanjakan curam 50 derajat' },
          { name: 'Puncak Gunung Sanggabuana (1.291 mdpl)', elevation: 1291, distanceKm: 6.2, estHours: 3.5, hasWater: false, isCampsite: true, terrain: 'Puncak berhutan tropis rindang dengan area ziarah petilasan sejarah dan celah view perbukitan Jabar' }
        ]
      },
      {
        id: 'sanggabuana-tajur',
        name: 'Jalur Kampung Tajur / Sukasari (Purwakarta)',
        basecamp: 'Kampung Tajur, Sukasari, Purwakarta (310 mdpl)',
        distanceKm: 6.8,
        avgHoursAscent: 4.0,
        difficulty: 'Menengah',
        waterAvailability: 'Terbatas',
        popularCamps: ['Pos Sendang Sanggabuana', 'Puncak Kuta Sanggabuana'],
        waypoints: [
          { name: 'Basecamp Kampung Tajur', elevation: 310, distanceKm: 0, estHours: 0, hasWater: true, isCampsite: false, terrain: 'Pemukiman warga tepi hutan kawasan Sukasari dengan akses view Waduk Jatiluhur' },
          { name: 'Pos 1 Hutan Bambu & Kopi', elevation: 560, distanceKm: 2.2, estHours: 1.2, hasWater: false, isCampsite: false, terrain: 'Trek hutan bambu dan ladang rakyat berundak' },
          { name: 'Pos 2 Sendang Mata Air', elevation: 830, distanceKm: 4.1, estHours: 2.3, hasWater: true, waterNote: 'Sendang mata air hutan musiman', isCampsite: true, terrain: 'Punggungan rimba lebat dan lembab' },
          { name: 'Puncak Sanggabuana (1.291 mdpl)', elevation: 1291, distanceKm: 6.8, estHours: 4.0, hasWater: false, isCampsite: true, terrain: 'Puncak utama pertemuan jalur Karawang, Purwakarta, dan Cianjur' }
        ]
      }
    ]
  }
];




