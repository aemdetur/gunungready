export interface SafetyTip {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: 'hipotermia' | 'survival' | 'manajemen' | 'navigasi' | 'nutrisi' | 'gear' | 'etika' | 'cuaca';
  categoryLabel: string;
  categoryColor: string;
  practicalRule: string;
}

export const DAILY_SAFETY_TIPS: SafetyTip[] = [
  {
    id: 'tip-1',
    quote: 'Puncak hanyalah bonus, kembali ke rumah dengan selamat adalah tujuan utama.',
    author: 'Ed Viesturs',
    role: 'Pendaki 14 Puncak 8.000 mdpl Dunia',
    category: 'manajemen',
    categoryLabel: 'Manajemen Risiko',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Jangan biarkan ambisi mengorbankan keselamatan. Gunung tidak akan ke mana-mana, pastikan Anda pulang ke keluarga.'
  },
  {
    id: 'tip-2',
    quote: 'Jangan pernah gunakan pakaian berbahan katun (Cotton Kills). Katun menahan air dan keringat, mempercepat hipotermia 25 kali lebih cepat di suhu dingin.',
    author: 'Wilderness Medical Society',
    role: 'Pedoman Medis Alam Bebas Internasional',
    category: 'hipotermia',
    categoryLabel: 'Pencegahan Hipotermia',
    categoryColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    practicalRule: 'Gunakan sistem layering 3 lapis: base layer sintetis/merino wool, mid layer fleece/polar, dan outer waterproof-breathable.'
  },
  {
    id: 'tip-3',
    quote: 'Tetapkan Turnaround Time (Batas Waktu Balik) sebelum melangkah. Jika puncak belum tercapai pada jam yang ditentukan, putar balik tanpa kompromi.',
    author: 'Standar APGI & PVMBG',
    role: 'Asosiasi Pemandu Gunung Indonesia',
    category: 'manajemen',
    categoryLabel: 'Disiplin Waktu',
    categoryColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    practicalRule: 'Rata-rata jam aman batas balik puncak di Indonesia adalah pukul 11:00 - 12:00 siang sebelum kabut pekat dan badai sore tiba.'
  },
  {
    id: 'tip-4',
    quote: 'Minum sebelum haus, makan sebelum lapar, dan istirahat sejenak sebelum kelelahan total mengaburkan konsentrasi langkah kakimu.',
    author: 'Protokol Operasi Lapangan BASARNAS',
    role: 'Badan SAR Nasional Republik Indonesia',
    category: 'nutrisi',
    categoryLabel: 'Hidrasi & Energi',
    categoryColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    practicalRule: 'Konsumsi air berkala 150-200ml setiap 30-45 menit berjalan, dan selingi dengan camilan padat energi seperti kurma atau madu.'
  },
  {
    id: 'tip-5',
    quote: 'Beban ransel ideal maksimal 25% hingga 30% dari berat badan tubuh pendaki. Ransel yang overload memperbesar risiko tergelincir di jalur tebing curam.',
    author: 'UIAA Safety Commission',
    role: 'International Climbing and Mountaineering Federation',
    category: 'gear',
    categoryLabel: 'Manajemen Berat Gear',
    categoryColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    practicalRule: 'Timbang ransel sebelum berangkat. Jika berat badan Anda 60 kg, beban carrier maksimal yang disarankan adalah 15-18 kg.'
  },
  {
    id: 'tip-6',
    quote: 'Bawa peluit darurat di tali dada ranselmu. Tiupan 3 kali peluit terdengar jauh lebih kuat dan hemat energi dibanding berteriak minta tolong saat tersesat.',
    author: 'Standar Survival Hutan Rimba',
    role: 'SAR & Kesiapsiagaan Bencana',
    category: 'survival',
    categoryLabel: 'Sinyal Darurat SOS',
    categoryColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    practicalRule: 'Tiga tiupan peluit pendek berselang 1 detik adalah kode SOS universal yang mudah dikenali oleh tim pencari dan pendaki lain.'
  },
  {
    id: 'tip-7',
    quote: 'Jangan pernah memisahkan diri dari rombongan saat kabut tebal turun. Berjalanlah dengan kecepatan anggota terlemah, bukan anggota tercepat.',
    author: 'Falsafah Wanadri',
    role: 'Perhimpunan Penempuh Rimba dan Pendaki Gunung',
    category: 'etika',
    categoryLabel: 'Solidaritas Tim',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Tunjuk leader di depan dan sweeper berpengalaman di barisan paling belakang. Pantau jarak antar pendaki maksimal 3-5 meter.'
  },
  {
    id: 'tip-8',
    quote: 'Satu sleeping bag basah bisa merenggut nyawa di malam berbadai. Selalu lapisi bagian dalam ransel dengan trash bag kedap air (waterproof liner).',
    author: 'Pedoman Teknis Mountaineering Indonesia',
    role: 'Standar Perlengkapan Rimba Gunung',
    category: 'gear',
    categoryLabel: 'Waterproofing Ransel',
    categoryColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    practicalRule: 'Rain cover ransel saja tidak cukup saat hujan lebat berangin. Dry bag atau trash bag di kompartemen utama adalah pertahanan terbaik.'
  },
  {
    id: 'tip-9',
    quote: 'Mendaki gunung bukanlah tentang menaklukkan alam liar, melainkan menaklukkan ego dan ketidaksiapan diri sendiri.',
    author: 'Sir Edmund Hillary',
    role: 'Pendaki Pertama Puncak Tertinggi Dunia Mount Everest',
    category: 'etika',
    categoryLabel: 'Mentalitas Pendaki',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Alam raya selalu lebih perkasa. Hormati rambu pos perizinan, cuaca buruk, dan kondisi fisik rekan satu tim Anda.'
  },
  {
    id: 'tip-10',
    quote: 'Hipotermia datang perlahan dan mematikan penilaian sadar. Begitu mulai menggigil tak terkendali, segera ganti baju kering dan masuk ke sleeping bag.',
    author: 'Spesialis Medis Gunung Indonesia',
    role: 'Wilderness Medicine Practitioner',
    category: 'hipotermia',
    categoryLabel: 'Pertolongan Hipotermia',
    categoryColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    practicalRule: 'Beri minuman hangat manis (jangan kopi atau alkohol) dan hangatkan area dada serta ketiak dengan botol berisi air hangat.'
  },
  {
    id: 'tip-11',
    quote: 'Sebelum melangkah, selalu tinggalkan rencana rute detail, kontak rombongan, dan estimasi waktu turun kepada pihak basecamp dan keluarga di rumah.',
    author: 'Prosedur Siaga SAR Nasional',
    role: 'Regulasi Keselamatan Pendakian',
    category: 'manajemen',
    categoryLabel: 'Administrasi & Simaksi',
    categoryColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    practicalRule: 'Bila Anda terlambat melapor lebih dari 6 jam dari jadwal estimasi, keluarga dan basecamp dapat segera mengaktifkan pencarian awal.'
  },
  {
    id: 'tip-12',
    quote: 'Jangan tinggalkan apa pun selain jejak, jangan ambil apa pun selain foto, jangan bunuh apa pun selain waktu.',
    author: 'Prinsip Leave No Trace (LNT)',
    role: 'Etika Konservasi Alam Bebas Global',
    category: 'etika',
    categoryLabel: 'Kelestarian Ekosistem',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Bawa turun seluruh sampah non-organik termasuk bungkus permen dan puntung rokok. Jangan memetik bunga edelweiss atau mencoret bebatuan.'
  },
  {
    id: 'tip-13',
    quote: 'Headlamp dan baterai cadangan bukan perlengkapan opsional malam hari, melainkan barang wajib yang harus selalu berada di saku atas ransel.',
    author: 'Standar Perlengkapan Gunung',
    role: 'Perlengkapan Wajib Basecamp',
    category: 'gear',
    categoryLabel: 'Penerangan Darurat',
    categoryColor: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
    practicalRule: 'Bahkan pada pendakian tektok siang hari, keterlambatan di jalur sering memaksa pendaki berjalan dalam kegelapan total hutan rimba.'
  },
  {
    id: 'tip-14',
    quote: 'Sepatu gunung dengan sol bergerigi dalam bukan sekadar gaya, melainkan pelindung sendi pergelangan kaki dari cedera sprain di medan bebatuan dan akar licin.',
    author: 'Federasi Mountaineering & Kesehatan Kaki',
    role: 'Ergonomi Alat Outdoor',
    category: 'gear',
    categoryLabel: 'Alas Kaki Safety',
    categoryColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    practicalRule: 'Pilih sepatu berukuran 1 nomor lebih longgar daripada sepatu harian untuk memberi ruang pada jari kaki saat menuruni turunan curam.'
  },
  {
    id: 'tip-15',
    quote: 'Trekking pole mendistribusikan 15-20% beban lutut ke tubuh bagian atas saat menuruni lereng curam, mencegah cedera ligamen akut.',
    author: 'Ortopedi Olahraga Ekstrem',
    role: 'Biomekanika Pendakian',
    category: 'gear',
    categoryLabel: 'Proteksi Sendi Lutut',
    categoryColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    practicalRule: 'Atur panjang trekking pole lebih pendek saat menanjak, dan lebih panjang saat melangkah turun untuk stabilitas optimal.'
  },
  {
    id: 'tip-16',
    quote: 'Jangan pernah menyalakan kompor gas di dalam tenda yang tertutup rapat tanpa ventilasi. Bahaya keracunan karbon monoksida (CO) tidak berbau dan mematikan.',
    author: 'Panduan Berkemah PVMBG',
    role: 'Keamanan Domestik Tenda',
    category: 'survival',
    categoryLabel: 'Ventilasi & Gas Berbahaya',
    categoryColor: 'bg-red-500/20 text-red-300 border-red-500/40',
    practicalRule: 'Selalu masak di vestibule (teras tenda) dengan ritsleting flysheet terbuka sebagian agar sirkulasi oksigen tetap lancar.'
  },
  {
    id: 'tip-17',
    quote: 'Di punggungan terbuka saat badai petir tiba, segera jauhi puncak dan objek tinggi, lepas ransel berbingkai logam, dan lakukan posisi jongkok petir di atas matras.',
    author: 'Protokol Badai Petir Alpine',
    role: 'Standar Keselamatan Cuaca Ekstrem',
    category: 'cuaca',
    categoryLabel: 'Antisipasi Sambaran Petir',
    categoryColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    practicalRule: 'Jongkok dengan kedua tumit merapat dan kepala menunduk di atas isolator matras. Jaga jarak antar pendaki minimal 10 meter.'
  },
  {
    id: 'tip-18',
    quote: 'Udara dingin pegunungan yang kering menyerap cairan tubuh lewat pernapasan sama banyaknya dengan keringat. Jangan tunggu haus untuk minum.',
    author: 'Wilderness First Responder',
    role: 'Fisiologi Ketinggian',
    category: 'nutrisi',
    categoryLabel: 'Dehidrasi Suhu Dingin',
    categoryColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    practicalRule: 'Pantau warna urine Anda. Urine berwarna kuning pekat menandakan tubuh kekurangan cairan dan berisiko kram otot parah.'
  },
  {
    id: 'tip-19',
    quote: 'Jalur yang tampak seperti jalan pintas (shortcut) sering kali merupakan jalur erosi air hujan yang menyesatkan dan berujung di tebing jurang buntu.',
    author: 'Rekomendasi Pengelola Taman Nasional',
    role: 'Navigasi Jalur Resmi',
    category: 'navigasi',
    categoryLabel: 'Disiplin Jalur Resmi',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Tetap berada di jalur resmi berpita penanda. Menuruti jalan pintas merupakan penyebab 80% kasus pendaki tersesat di Indonesia.'
  },
  {
    id: 'tip-20',
    quote: 'Kesiapan fisik terbaik untuk mendaki gunung adalah latihan beban kaki dan kardio konsisten sebulan sebelumnya, bukan dipaksakan mendadak menjelang hari H.',
    author: 'Sport Physiologist & Trainer',
    role: 'Kondisioning Fisik Outdoor',
    category: 'manajemen',
    categoryLabel: 'Persiapan Fisik Pra-Naik',
    categoryColor: 'bg-lime-500/20 text-lime-300 border-lime-500/40',
    practicalRule: 'Kombinasikan jogging 3-5 km, naik-turun tangga dengan ransel berbeban 5 kg, dan latihan squat untuk memperkuat otot quadriceps dan betis.'
  },
  {
    id: 'tip-21',
    quote: 'Selalu bawa survival kit darurat: thermal blanket (emergency bivy), korek api tahan air, pisau lipat, dan peluit di saku jaket yang selalu melekat di badan.',
    author: 'Outdoor Safety Institute',
    role: 'Kesiapsiagaan Survival Rimba',
    category: 'survival',
    categoryLabel: 'Survival Kit Pokok',
    categoryColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    practicalRule: 'Emergency foil blanket yang tipis mampu memantulkan hingga 90% radiasi panas tubuh pendaki yang terjebak darurat di tempat terbuka.'
  },
  {
    id: 'tip-22',
    quote: 'Jangan pernah meremehkan gunung yang ketinggiannya rendah. Angin kencang, kabut pekat, dan jurang terjal ada di gunung mana pun tanpa memandang mdpl.',
    author: 'Komunitas Penjelajah Gunung Senior',
    role: 'Kearifan Pengalaman Lapangan',
    category: 'etika',
    categoryLabel: 'Rasa Hormat pada Alam',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Gunung dengan elevasi di bawah 2.000 mdpl seperti Penanggungan atau Bekel tetap menuntut bekal air cukup dan navigasi yang cermat.'
  },
  {
    id: 'tip-23',
    quote: 'Saat cuaca memburuk drastis, bertahan hidup di shelter darurat atau kembali turun jauh lebih mulia daripada memaksakan diri menuju puncak.',
    author: 'Prinsip Kepemimpinan Ekspedisi Gunung',
    role: 'Manajemen Keputusan Kritis',
    category: 'manajemen',
    categoryLabel: 'Kematangan Pengambilan Keputusan',
    categoryColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    practicalRule: 'Keberanian seorang pemimpin pendakian diuji dari ketegasannya untuk membatalkan summit attack demi keselamatan seluruh nyawa anggotanya.'
  },
  {
    id: 'tip-24',
    quote: 'Pahami gejala AMS (Acute Mountain Sickness): sakit kepala berdenyut, mual, dan pusing di atas 2.500 mdpl. Obat terbaik AMS hanyalah satu: segera turun.',
    author: 'Pedoman Aklimatisasi Ketinggian',
    role: 'Kesehatan Ketinggian Ekstrem',
    category: 'manajemen',
    categoryLabel: 'Penyakit Ketinggian (AMS)',
    categoryColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    practicalRule: 'Jangan biarkan pendaki yang mengalami gejala AMS melanjutkan tanjakan. Segera turunkan elevasi minimal 300-500 meter ke pos lebih rendah.'
  },
  {
    id: 'tip-25',
    quote: 'Bila Anda tersesat di rimba gunung, ingat prinsip STOP: Stop (berhenti bergerak), Think (tenangkan pikiran), Observe (amati tanda alam), Plan (buat rencana).',
    author: 'Pedoman Psikologi Survival Rimba',
    role: 'Manajemen Panik Hutan',
    category: 'survival',
    categoryLabel: 'Protokol STOP Survival',
    categoryColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    practicalRule: 'Kepanikan membuat pendaki berlari tak tentu arah dan terjatuh ke jurang. Duduklah sejenak, minum air, dan jangan berpindah dari lokasi terakhir jika ragu.'
  },
  {
    id: 'tip-26',
    quote: 'Simpan baterai handphone, powerbank, dan headlamp di dalam kantung tidur dekat dada Anda saat malam hari agar tidak lumpuh oleh suhu beku.',
    author: 'Teknik Ekspedisi Cuaca Dingin',
    role: 'Manajemen Elektronik Gunung',
    category: 'gear',
    categoryLabel: 'Proteksi Baterai Lithium',
    categoryColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    practicalRule: 'Suhu mendekati 0°C dapat menguras daya baterai lithium hingga 70% lebih cepat hanya dalam hitungan jam.'
  },
  {
    id: 'tip-27',
    quote: 'Tali prusik / webbing dan matras busa adalah alat serbaguna: bisa menjadi bidai darurat patah tulang, tandu darurat, hingga tali pengaman tebing.',
    author: 'Pertolongan Pertama Gawat Darurat (PPGD)',
    role: 'Evakuasi Lapangan Darurat',
    category: 'survival',
    categoryLabel: 'First Aid Improvisasi',
    categoryColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    practicalRule: 'Kuasai minimal 3 simpul dasar: simpul delapan, simpul pangkal, dan simpul kambing sebelum melakukan pendakian jalur teknis.'
  },
  {
    id: 'tip-28',
    quote: 'Sebelum tidur di tenda saat udara minus, lakukan gerakan pemanasan ringan dan kenakan kaus kaki tebal kering agar panas tubuh terjaga.',
    author: 'Tips Survival Suhu Dingin',
    role: 'Manajemen Tidur Gunung',
    category: 'hipotermia',
    categoryLabel: 'Kenyamanan & Kehangatan Tenda',
    categoryColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    practicalRule: 'Jangan tidur dengan pakaian basah oleh keringat. Selalu siapkan satu set baju tidur khusus yang dijamin kering 100% di dalam dry bag.'
  },
  {
    id: 'tip-29',
    quote: 'Hormati kearifan lokal, etika pos, dan pantangan warga lereng gunung. Kerendahan hati dan tutur kata santun adalah perisai terbaik setiap pendaki.',
    author: 'Falsafah Budaya Gunung Nusantara',
    role: 'Etika Sosial Pendakian',
    category: 'etika',
    categoryLabel: 'Kearifan Lokal Nusantara',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Ucapkan salam saat berpapasan dengan pendaki lain atau warga lokal pengangkut belerang/sayur. Ramah dan saling menghargai adalah jiwa rimba.'
  },
  {
    id: 'tip-30',
    quote: 'Gunung akan selalu berdiri megah di sana untuk minggu depan, bulan depan, dan tahun depan. Pastikan Anda juga masih bernapas untuk mendakinya kembali.',
    author: 'Pepatah Legenda Pendaki Nusantara',
    role: 'Kredo Abadi Keselamatan Gunung',
    category: 'etika',
    categoryLabel: 'Kredo Abadi',
    categoryColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    practicalRule: 'Jadikan setiap langkah pendakian sebagai perjalanan pembelajaran dan kedewasaan, bukan pertaruhan nyawa tanpa kalkulasi.'
  }
];

/**
 * Returns deterministic daily tip for today based on calendar day-of-year
 */
export function getDailySafetyTip(date: Date = new Date()): { tip: SafetyTip; index: number; total: number; dayOfYear: number } {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  
  // Deterministic index for the day
  const index = Math.abs(dayOfYear) % DAILY_SAFETY_TIPS.length;
  
  return {
    tip: DAILY_SAFETY_TIPS[index],
    index,
    total: DAILY_SAFETY_TIPS.length,
    dayOfYear
  };
}
