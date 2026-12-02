export interface ReadinessQuestion {
  id: string;
  category: 'fisik' | 'gear' | 'pengetahuan' | 'logistik';
  categoryLabel: string;
  question: string;
  description: string;
  options: {
    label: string;
    points: number; // 0 - 25
    feedback: string;
  }[];
}

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  // Kategori: Fisik & Kardio
  {
    id: 'f1',
    category: 'fisik',
    categoryLabel: 'Kebugaran & Fisik',
    question: 'Berapa intensitas latihan kardio atau olahraga Anda dalam 4 minggu terakhir?',
    description: 'Elevasi gunung Indonesia membutuhkan kapasitas paru-paru dan stamina otot betis/paha yang terlatih.',
    options: [
      {
        label: 'Rutin 3-4x seminggu (Jogging 5-10km, renang, atau latihan beban/tangga)',
        points: 25,
        feedback: 'Kapasitas aerobik dan daya tahan otot Anda dalam kondisi prima untuk jalur bertaraf mahir.'
      },
      {
        label: '1-2x seminggu (Olahraga santai atau jalan cepat minimal 30 menit)',
        points: 17,
        feedback: 'Cukup untuk gunung berstatus pemula hingga sedang, namun siapkan interval istirahat teratur.'
      },
      {
        label: 'Jarang berolahraga (Kurang dari 1x seminggu)',
        points: 8,
        feedback: 'Berisiko tinggi mengalami kram otot parah, nafas pendek, dan kelelahan ekstrem di ketinggian.'
      },
      {
        label: 'Sama sekali tidak pernah olahraga dalam sebulan terakhir',
        points: 2,
        feedback: 'Sangat rawan cidera dan kolaps di jalur curam. Lakukan latihan minimal 2 minggu sebelum berangkat!'
      }
    ]
  },
  {
    id: 'f2',
    category: 'fisik',
    categoryLabel: 'Kebugaran & Fisik',
    question: 'Pernahkah Anda mencoba latihan simulasi beban ransel (Rucking / naik tangga dengan tas carrier)?',
    description: 'Membawa beban 10-18 kg di tanjakan tanah terjal memerlukan adaptasi postur punggung dan lutut.',
    options: [
      {
        label: 'Pernah dan terbiasa membawa carrier >12 kg selama jalan kaki/naik tangga >1 jam',
        points: 25,
        feedback: 'Otot punggung dan pinggang Anda sudah terbiasa dengan distribusi beban carrier.'
      },
      {
        label: 'Pernah membawa backpack seberat 5-8 kg saat beraktivitas',
        points: 16,
        feedback: 'Cukup adaptif untuk porter/trip ringan, tetapi jangan paksakan membawa beban berlebih.'
      },
      {
        label: 'Belum pernah, ini pengalaman pertama membawa carrier bermuatan penuh',
        points: 6,
        feedback: 'Harap sesuaikan beban tas ransel agar tidak melebihi 20% dari berat badan tubuh Anda.'
      }
    ]
  },

  // Kategori: Gear & Perlengkapan Proteksi
  {
    id: 'g1',
    category: 'gear',
    categoryLabel: 'Perlengkapan & Thermal Layer',
    question: 'Bagaimana kesiapan sistem pakaian berlapis (Layering System) Anda untuk suhu 0°C - 5°C?',
    description: 'Hipotermia adalah pembunuh nomor satu di gunung Indonesia akibat pakaian katun basah dan ketiadaan isolator angin.',
    options: [
      {
        label: 'Lengkap 3-Layer: Base layer quick-dry (sintetis/merino), Mid layer (polar fleece/down jacket), dan Outer hardshell waterproof & windproof',
        points: 25,
        feedback: 'Standar emas mountaineering internasional! Tubuh terlindung dari basah keringat, hujan, dan terpaan angin badai.'
      },
      {
        label: 'Ada jaket parasut tebal dan sweater rajut/hoodie katun biasa',
        points: 14,
        feedback: 'Hati-hati: katun mengunci keringat dan menjadi dingin membeku jika basah. Segera lengkapi dengan jaket tahan air khusus outdoor.'
      },
      {
        label: 'Hanya jaket kasual harian atau jaket motor jeans',
        points: 4,
        feedback: 'Sangat berbahaya! Suhu dini hari di puncak bisa drop hingga minus derajat. Wajib sewa atau beli jaket gunung teknikal.'
      }
    ]
  },
  {
    id: 'g2',
    category: 'gear',
    categoryLabel: 'Perlengkapan & Thermal Layer',
    question: 'Bagaimana spesifikasi sleeping bag (SB) dan alas tidur (matras) yang Anda bawa?',
    description: 'Konduksi suhu dingin tanah savana/camp area dapat menyerap 50% panas tubuh saat terlelap tidur.',
    options: [
      {
        label: 'Sleeping bag dengan comfort rating 0°C - 5°C (bulu angsa / dacron tebal) + matras aluminium foil / inflatable ber-R-value',
        points: 25,
        feedback: 'Proteksi tidur optimal. Anda dapat memulihkan energi tanpa resiko kedinginan di tengah malam.'
      },
      {
        label: 'Sleeping bag dacron tipis biasa + matras spon hitam standar',
        points: 15,
        feedback: 'Tambahkan pakaian hangat berlapis dan kenakan kupluk + kaos kaki kering cadangan saat tidur.'
      },
      {
        label: 'Hanya membawa selimut tipis atau tidak bawa matras',
        points: 2,
        feedback: 'Fatal! Anda beresiko tinggi terkena hipotermia saat tidur. Matras dan SB adalah alat penyelamat nyawa.'
      }
    ]
  },

  // Kategori: Pengetahuan, Jalur & P3K
  {
    id: 'p1',
    category: 'pengetahuan',
    categoryLabel: 'Pengetahuan & Keselamatan',
    question: 'Sejauh mana pemahaman Anda mengenai gejala Hipotermia dan penanganan pertamanya?',
    description: 'Menggigil hebat, bicara melantur, koordinasi motorik hilang adalah tanda darurat stadium awal.',
    options: [
      {
        label: 'Paham penuh: Ganti baju basah seketika, bungkus Burrito wrap dengan survival blanket + SB, beri minuman manis hangat, jangan gosok keras',
        points: 25,
        feedback: 'Pengetahuan medis gunung Anda tepat dan sesuai SOP penyelamatan Wilderness First Aid.'
      },
      {
        label: 'Tahu prinsip dasar: tahu kalau kedinginan harus segera masuk tenda dan pakai jaket tebal',
        points: 16,
        feedback: 'Baik, pelajari juga protokol Burrito wrap dan hindari memberikan kopi hitam pekat/alkohol saat korban menggigil.'
      },
      {
        label: 'Belum paham, hanya tahu kalau kedinginan biasanya dibiarkan saja atau disuruh terus jalan',
        points: 5,
        feedback: 'Waspada: memaksa orang yang sudah hipotermia stadium 2 terus berjalan dapat memicu gagal jantung aritmia.'
      }
    ]
  },
  {
    id: 'p2',
    category: 'pengetahuan',
    categoryLabel: 'Pengetahuan & Keselamatan',
    question: 'Bagaimana kesiapan navigasi dan rencana darurat Anda jika terpisah dari rombongan (Tersesat)?',
    description: 'Kondisi kabut tebal di gunung sering kali mengaburkan orientasi punggungan dan jalur tikus.',
    options: [
      {
        label: 'Membawa GPX offline di HP + powerbank cadangan, kompas bidik fisik, peluit sinyal SOS, dan paham prinsip S-T-O-P',
        points: 25,
        feedback: 'Kemampuan navigasi redundan Anda sangat siap menghadapi medan berkabut pekat sekalipun.'
      },
      {
        label: 'Mengandalkan peta offline di Google Maps / AllTrails di ponsel saja tanpa kompas fisik',
        points: 15,
        feedback: 'Cukup baik, pastikan baterai ponsel hemat dan selalu simpan powerbank di saku dalam agar tidak drop karena suhu beku.'
      },
      {
        label: 'Hanya mengikuti teman di depan tanpa tahu arah atau peta sama sekali',
        points: 4,
        feedback: 'Sangat rentan! Jika Anda tertinggal di belakang atau cuaca badai tiba, Anda tidak memiliki panduan jalan pulang.'
      }
    ]
  },

  // Kategori: Logistik & Manajemen Tim
  {
    id: 'l1',
    category: 'logistik',
    categoryLabel: 'Logistik & Manajemen Air',
    question: 'Bagaimana perhitungan suplai air minum dan cadangan darurat tim Anda?',
    description: 'Dehidrasi di elevasi tinggi melipatgandakan peluang terserang sakit gunung akut (AMS) dan hipotermia.',
    options: [
      {
        label: 'Dihitung presisi: Minimal 3-4 liter/hari per orang (hidrasi jalan + masak) + filter air/steripen + cadangan darurat 1 liter utuh',
        points: 25,
        feedback: 'Manajemen hidrasi sangat matang dan terukur untuk segala durasi rute.'
      },
      {
        label: 'Membawa 2-3 botol air 1.5L dari basecamp dan berencana isi ulang di pos mata air terdekat',
        points: 17,
        feedback: 'Pastikan sumber air pos yang dituju tidak kering pada musim kemarau saat pendakian berlangsung.'
      },
      {
        label: 'Hanya membawa 1 botol air 600ml untuk menghemat berat carrier',
        points: 3,
        feedback: 'Sangat berbahaya! Kebutuhan cairan tubuh di tanjakan terjal bisa mencapai 500-750ml per jam.'
      }
    ]
  },
  {
    id: 'l2',
    category: 'logistik',
    categoryLabel: 'Logistik & Manajemen Tim',
    question: 'Bagaimana status perizinan resmi (SIMAKSI), asuransi, dan pembagian peran di rombongan tim?',
    description: 'Ekspedisi aman berawal dari legalitas pos penjagaan dan kejelasan komando rombongan.',
    options: [
      {
        label: 'SIMAKSI online resmi sudah disetujui, ada surat keterangan dokter, peran tim jelas (Leader di depan, Sweeper di belakang, Medic)',
        points: 25,
        feedback: 'Organisasi ekspedisi kelas profesional dengan SOP keselamatan pendakian modern.'
      },
      {
        label: 'Daftar di basecamp saat tiba, rombongan jalan bersama santai tanpa pembagian peran khusus',
        points: 15,
        feedback: 'Tetapkan setidaknya 1 orang sweeper berpengalaman yang wajib jalan paling belakang agar tidak ada anggota tertinggal.'
      },
      {
        label: 'Berniat lewat jalur ilegal / tidak resmi untuk menghindari tiket atau kuota penuh',
        points: 0,
        feedback: 'DILARANG KERAS! Jalur ilegal tidak terpantau tim SAR, tidak tercover asuransi jika terjadi kecelakaan fatal.'
      }
    ]
  }
];

export interface AuditResult {
  totalScore: number;
  grade: 'A' | 'B' | 'C' | 'D';
  status: string;
  summary: string;
  categoryScores: {
    category: string;
    label: string;
    score: number;
    maxScore: number;
    percentage: number;
  }[];
  criticalAlerts: string[];
  recommendations: string[];
}

export function calculateReadiness(
  answers: Record<string, number>,
  questionsList: ReadinessQuestion[] = READINESS_QUESTIONS
): AuditResult {
  let totalScore = 0;
  const categoryScoresMap: Record<string, { label: string; score: number; maxScore: number }> = {
    fisik: { label: 'Kebugaran Fisik', score: 0, maxScore: 0 },
    gear: { label: 'Perlengkapan & Thermal Layer', score: 0, maxScore: 0 },
    pengetahuan: { label: 'Pengetahuan & P3K', score: 0, maxScore: 0 },
    logistik: { label: 'Logistik, Air & Tim', score: 0, maxScore: 0 }
  };

  const criticalAlerts: string[] = [];
  const recommendations: string[] = [];

  questionsList.forEach(q => {
    const selectedPoints = answers[q.id] ?? 0;
    totalScore += selectedPoints;
    const maxPointsForQuestion = q.options?.reduce((m, opt) => Math.max(m, opt.points), 0) || 25;
    if (categoryScoresMap[q.category]) {
      categoryScoresMap[q.category].score += selectedPoints;
      categoryScoresMap[q.category].maxScore += maxPointsForQuestion;
    }

    // Specific critical triggers
    if (q.id === 'g1' && selectedPoints <= 4) {
      criticalAlerts.push('Perlindungan dingin Anda di bawah standar aman. Jangan mendaki puncak tanpa jaket windproof & thermal isolator!');
    }
    if (q.id === 'l1' && selectedPoints <= 5) {
      criticalAlerts.push('Alokasi air terlalu minim. Dehidrasi di gunung memicu AMS dan hipotermia mendadak.');
    }
    if (q.id === 'l2' && selectedPoints === 0) {
      criticalAlerts.push('Jangan pernah menggunakan jalur pendakian ilegal tanpa izin resmi pengelola taman nasional.');
    }
  });

  const categoryScores = Object.entries(categoryScoresMap).map(([category, data]) => ({
    category,
    label: data.label,
    score: data.score,
    maxScore: data.maxScore || 50,
    percentage: data.maxScore > 0 ? Math.round((data.score / data.maxScore) * 100) : 0
  }));

  let grade: 'A' | 'B' | 'C' | 'D' = 'D';
  let status = '';
  let summary = '';

  if (totalScore >= 165) {
    grade = 'A';
    status = 'Siap Ekspedisi Mahir (Sangat Matang)';
    summary = 'Anda memiliki kesiapan fisik teruji, gear mountaineering protektif, dan pemahaman darurat yang sangat baik. Siap untuk gunung berketinggian >3.000 mdpl seperti Rinjani, Semeru, atau Kerinci.';
  } else if (totalScore >= 130) {
    grade = 'B';
    status = 'Siap Jalur Menengah (Cukup Siap)';
    summary = 'Kesiapan Anda sudah memadai untuk jalur gunung kelas menengah (Prau, Merbabu, Gede). Cukup sempurnakan manajemen air dan perlengkapan cadangan.';
  } else if (totalScore >= 90) {
    grade = 'C';
    status = 'Perlu Penyempurnaan (Waspada)';
    summary = 'Masih ada beberapa celah keselamatan pada gear atau stamina Anda. Disarankan mendaki gunung pemula dengan pendampingan pendaki berpengalaman/guide resmi.';
  } else {
    grade = 'D';
    status = 'Belum Siap Mendaki (Resiko Tinggi)';
    summary = 'Tingkat resiko Anda sangat tinggi terhadap cidera, hipotermia, dan dehidrasi. Lakukan persiapan fisik minimal 2 minggu dan lengkapi gear standar keselamatan sebelum memulai pendakian.';
  }

  // Generate recommendations
  if (categoryScoresMap.fisik.score < 30) {
    recommendations.push('Mulai latihan kardio interval: Jogging 3-5 km 3x seminggu dan latihan naik-turun tangga dengan beban 5-8 kg.');
  }
  if (categoryScoresMap.gear.score < 35) {
    recommendations.push('Lengkapi sistem pakaian 3-layer (hindari katun murni) dan pastikan sleeping bag Anda memiliki rating suhu nyaman di bawah 10°C.');
  }
  if (categoryScoresMap.pengetahuan.score < 35) {
    recommendations.push('Unduh peta topografi/GPX offline sebelum sinyal hilang di basecamp dan hafalkan protokol penanganan hipotermia (Burrito Wrap).');
  }
  if (categoryScoresMap.logistik.score < 35) {
    recommendations.push('Hitung kebutuhan air minimal 3-4 Liter per hari dan tunjuk minimal 1 orang sweeper berpengalaman yang selalu berjalan di paling belakang tim.');
  }

  return {
    totalScore,
    grade,
    status,
    summary,
    categoryScores,
    criticalAlerts,
    recommendations
  };
}
