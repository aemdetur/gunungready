export type BlogCategory = 'karhutla' | 'mitos' | 'fakta' | 'sejarah' | 'flora_fauna' | 'tips';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  categoryLabel: string;
  mountainId?: string;
  mountainName?: string;
  summary: string;
  content: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  isFeatured?: boolean;
  viewsCount?: number;
}

export const BLOG_CATEGORIES: { id: BlogCategory; label: string; color: string; badgeBg: string }[] = [
  { id: 'karhutla', label: 'Berita Karhutla & Bencana', color: 'text-orange-400', badgeBg: 'bg-orange-950/85 text-orange-300 border-orange-500/45' },
  { id: 'mitos', label: 'Mitos & Misteri', color: 'text-purple-400', badgeBg: 'bg-purple-950/80 text-purple-300 border-purple-500/40' },
  { id: 'fakta', label: 'Fakta Menarik', color: 'text-amber-400', badgeBg: 'bg-amber-950/80 text-amber-300 border-amber-500/40' },
  { id: 'sejarah', label: 'Sejarah & Legenda', color: 'text-cyan-400', badgeBg: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40' },
  { id: 'flora_fauna', label: 'Flora & Fauna Unik', color: 'text-emerald-400', badgeBg: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40' },
  { id: 'tips', label: 'Warta & Etika Alam', color: 'text-rose-400', badgeBg: 'bg-rose-950/80 text-rose-300 border-rose-500/40' }
];

export const DEFAULT_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-karhutla-gunung-indonesia-rekap-dampak-kerugian',
    title: 'Laporan Khusus Karhutla Gunung Indonesia: Sebaran Kebakaran, Korban, Dampak Ekologis, dan Total Kerugian Miliaran Rupiah',
    slug: 'laporan-khusus-karhutla-gunung-indonesia-dampak-korban-kerugian',
    category: 'karhutla',
    categoryLabel: 'Berita Karhutla & Bencana',
    mountainId: 'gunung-bromo',
    mountainName: 'Berbagai Gunung Indonesia (Jawa, Bali & Nusa Tenggara)',
    summary: 'Rangkuman investigatif kebakaran hutan dan lahan (karhutla) di gunung-gunung favorit pendaki Indonesia — mulai Arjuno-Welirang, Lawu, Bromo, Merbabu, hingga Rinjani — beserta rincian korban, kerusakan ekosistem, krisis air warga, dan kerugian ekonomi.',
    content: `Setiap puncak musim kemarau panjang dan fenomena El Niño, kawasan hutan konservasi serta padang savana gunung-gunung di Indonesia kembali berada dalam status siaga merah **Kebakaran Hutan dan Lahan (Karhutla)**. Ironisnya, lebih dari **90% kasus kebakaran hutan gunung** dipicu oleh faktor kelalaian manusia (*anthropogenic*) seperti api unggun yang tidak dipadamkan sempurna, puntung rokok, pembakaran lahan perburuan liar, hingga penyalaan *flare* untuk konten visual.

---

### Peta Sebaran Luas Karhutla di Berbagai Gunung Utama
Berdasarkan catatan BNPB, KLHK, Balai Taman Nasional, dan Tahura pada siklus kemarau besar beberapa tahun terakhir, total lebih dari **8.000+ hektare** kawasan hutan pegunungan dan sabana Nusantara hangus terbakar:

1. **Gunung Arjuno–Welirang (Tahura Raden Soerjo, Jawa Timur):** Hangus sekitar **4.796 hektare** lintas Mojokerto, Pasuruan, Malang, dan Kota Batu.
2. **Gunung Lawu (Perbatasan Jateng–Jatim):** Lebih dari **1.900 hektare** hutan pinus, cemara gunung, dan savana terbakar pada 2023, menyusul tragedi mematikan tahun 2015.
3. **Gunung Bromo – Bukit Teletubbies (TNBTS, Jawa Timur):** Sekitar **504 hingga 989 hektare** savana Lembah Watangan ludes akibat percikan *flare* prewedding.
4. **Gunung Merbabu (TNGMb, Jawa Tengah):** Sekitar **848 hektare** kawasan hutan & padang rumput terbakar di sektor Thekelan, Wekas, dan Selo.
5. **Gunung Sumbing, Sindoro, Slamet, Ciremai, Papandayan & Rinjani:** Puluhan hingga ratusan hektare savana dan hutan sub-alpin ikut terdampak, memaksa penutupan total jalur pendakian demi keselamatan.

---

### Catatan Korban: Jiwa, Luka, dan Warga Terdampak
Dampak kemanusiaan dari kebakaran gunung tidak hanya berhenti pada angka luas lahan:
- **Korban Jiwa Pendaki:** Catatan kelam terburuk terjadi pada kebakaran **Gunung Lawu (Oktober 2015)** yang menewaskan **7 orang pendaki** dan menyebabkan **2 pendaki mengalami luka bakar berat** akibat terjebak kepungan api serta asap pekat di jalur Cemoro Sewu.
- **Petugas & Relawan Terdampak:** Ratusan personel Manggala Agni, TNI/Polri, BPBD, dan relawan pecinta alam mengalami sesak napas (ISPA), iritasi mata, dehidrasi berat, hingga cedera akibat batu longsor dari tebing terbakar selama operasi pemadaman manual di medan terjal.
- **Pengungsian Warga Lereng:** Di lereng Gunung Merbabu dan Lawu, ratusan warga dusun terdekat sempat dievakuasi sementara ketika bara api terbawa angin gunung mendekati permukiman.

---

### Rincian Kerugian Ekonomi, Infrastruktur & Ekologis
Kerugian karhutla gunung bersifat berlapis dan berlangsung hingga bertahun-tahun pascakejadian:
- **Kerugian Finansial & Wisata (Miliaran Rupiah):** Pada kasus Bromo saja, TNBTS menghitung kerugian mencapai **Rp 8,3 miliar+** (biaya *water bombing* helikopter, hilangnya PNBP tiket, dan pemulihan ekosistem). Jika digabung dengan penutupan berbulan-bulan di Arjuno, Lawu, dan Merbabu, hilangnya perputaran ekonomi ribuan sopir jip, porter, ojek basecamp, warung, dan homestay desa wisata mencapai **puluhan miliar rupiah**.
- **Kerusakan Infrastruktur Air Bersih:** Ratusan kilometer jaringan pipa paralon sumber mata air warga desa lereng (Merbabu, Bromo, Lawu) meleleh terbakar, menyebabkan krisis air bersih berkepanjangan.
- **Kerusakan Ekologis & Ancaman Banjir Bandang:** Hilangnya pepohonan penyangga (cemara gunung, cantigi, edelweiss, puspa) membuat tanah vulkanik kehilangan daya serap air. Saat musim hujan tiba, lereng gundul berubah menjadi ancaman **longsor dan banjir bandang** bagi wilayah hilir.
- **Hilangnya Habitat Satwa Endemik:** Rusa jawa, kijang, elang jawa, lutung jawa, dan berbagai serangga penyerbuk kehilangan pakan serta sarang alami.

---

### Sanksi Hukum & Komitmen Pendaki Zero-Fire
Berdasarkan **UU No. 41 Tahun 1999 tentang Kehutanan** dan **UU No. 5 Tahun 1990**, pelaku pembakaran hutan baik sengaja maupun karena kelalaian dapat diancam **pidana penjara hingga 5–15 tahun** serta denda miliaran rupiah. Pendaki wajib menaati larangan keras membuat api unggun, menyalakan petasan/flare, dan membuang puntung rokok di seluruh kawasan gunung.`,
    coverImage: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=1200&q=80',
    author: 'Desk Investigasi & Mitigasi GunungReady',
    publishedAt: '24 November 2026',
    readTimeMinutes: 7,
    tags: ['Karhutla Gunung', 'Kebakaran Hutan', 'Dampak Ekologis', 'Kerugian Karhutla', 'Keselamatan Pendaki'],
    isFeatured: true,
    viewsCount: 5240
  },
  {
    id: 'post-karhutla-gunung-lawu-tragedi-korban-dan-kerugian',
    title: 'Tragedi Kebakaran Gunung Lawu: Mengenang 7 Pendaki Gugur di Cemoro Sewu hingga Hangusnya 1.900 Hektare Hutan Lereng',
    slug: 'tragedi-kebakaran-gunung-lawu-korban-dan-kerugian',
    category: 'karhutla',
    categoryLabel: 'Berita Karhutla & Bencana',
    mountainId: 'gunung-lawu',
    mountainName: 'Gunung Lawu (Jateng / Jatim)',
    summary: 'Mengulas dua peristiwa besar karhutla Gunung Lawu: tragedi Oktober 2015 yang merenggut 7 nyawa pendaki di jalur Cemoro Sewu serta kebakaran masif 2023 yang melalap 1.900+ hektare hutan dan merusak pipa air bersih warga.',
    content: `Gunung Lawu (3.265 mdpl) di perbatasan Kabupaten Karanganyar (Jawa Tengah) serta Magetan dan Ngawi (Jawa Timur) menyimpan sejarah paling memilukan terkait kebakaran hutan pegunungan di Indonesia. Vegetasi savana alang-alang kering, semak kemlandingan, dan hutan cemara yang rapat membuat api di lereng Lawu mampu menjalar sangat cepat ketika angin kencang bertiup dari puncak.

---

### Tragedi Oktober 2015: 7 Pendaki Meninggal Dunia & 2 Luka Bakar Berat
Pada 18 Oktober 2015, kebakaran hebat melanda jalur pendakian **Cemoro Sewu** antara Pos 3 hingga Pos 4. Diduga kuat dipicu perapian/api unggun yang ditinggalkan belum padam sempurna di tengah kemarau kering, api seketika membesar didorong hembusan angin kencang gunung (*mountain wind*).

- **Korban Jiwa:** Sebanyak **7 pendaki meninggal dunia** di lokasi akibat terjebak kepungan lidah api dan menghirup asap pekat beracun di jalur sempit bertebing.
- **Korban Luka:** **2 pendaki mengalami luka bakar berat** (lebih dari 50% permukaan tubuh) dan harus menjalani evakuasi medis darurat serta perawatan intensif jangka panjang di rumah sakit.
- **Pelajaran Keselamatan:** Peristiwa ini menjadi titik balik bagi seluruh pengelola basecamp di Indonesia untuk melarang mutlak pembuatan api unggun di jalur pendakian dan memperketat pencatatan manifest pendaki (*SIMAKSI*).

---

### Karhutla Besar 2023: 1.900+ Hektare Hutan Hangus
Delapan tahun berselang, pada akhir September hingga Oktober 2023, karhutla kembali melanda lereng utara hingga barat Gunung Lawu (wilayah Ngawi, Magetan, dan Karanganyar):
- **Luas Terdampak:** Sekitar **1.900 hingga 2.000 hektare** hutan lindung, padang savana, dan kawasan lereng hangus terbakar.
- **Penutupan Total Jalur:** Seluruh jalur resmi (Cemoro Sewu, Cemoro Kandang, Candi Cetho, dan Singolangu) ditutup total selama berminggu-minggu.

---

### Dampak Infrastruktur & Kerugian Ekonomi Warga Lereng
1. **Krisis Air Bersih Pedesaan:** Puluhan titik saluran pipa air bersih swadaya milik warga Kecamatan Jogorogo, Ngrambe, Sine (Ngawi), dan Jenawi (Karanganyar) meleleh dilalap api, memaksa BPBD menyalurkan ribuan liter air bersih tangki darurat.
2. **Biaya Pemadaman Raksasa:** Operasi pemadaman darat melibatkan ratusan personel gabungan ditambah pengerahan helikopter **water bombing BNPB** yang menelan biaya operasional miliaran rupiah.
3. **Lumpuhnya Ekonomi Wisata & Basecamp:** Ratusan pengelola warung legendaris (termasuk area sekitar jalur puncak), porter, tukang ojek, dan homestay kehilangan pendapatan utama selama penutupan jalur.
4. **Pemulihan Ekosistem Jangka Panjang:** Hutan cemara gunung (*Casuarina junghuhniana*) dan cantigi yang hangus membutuhkan waktu **5 hingga 15 tahun** untuk kembali berfungsi optimal sebagai penahan erosi.`,
    coverImage: 'https://images.unsplash.com/photo-1602980085374-7e743fff3cc6?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Mitigasi & Keselamatan GunungReady',
    publishedAt: '22 November 2026',
    readTimeMinutes: 6,
    tags: ['Gunung Lawu', 'Tragedi Lawu', 'Karhutla', 'Korban Pendaki', 'Cemoro Sewu'],
    isFeatured: false,
    viewsCount: 4180
  },
  {
    id: 'post-karhutla-bromo-savana-teletubbies-kerugian-miliar',
    title: 'Kebakaran Savana Bromo (Bukit Teletubbies): Kronologi Flare Prewedding, 504–989 Hektare Ludes, dan Kerugian Rp 8,3 Miliar',
    slug: 'kebakaran-savana-bromo-teletubbies-dampak-dan-kerugian',
    category: 'karhutla',
    categoryLabel: 'Berita Karhutla & Bencana',
    mountainId: 'gunung-bromo',
    mountainName: 'Gunung Bromo – TNBTS (Jawa Timur)',
    summary: 'Hanya karena satu percikan suar (flare) foto prewedding, hamparan hijau Bukit Teletubbies Bromo berubah menjadi lautan abu. Simak rincian kerugian Rp 8,3 miliar+, dampak bagi warga Tengger, dan proses hukum pelakunya.',
    content: `Pada awal September 2023, jagat pendakian dan pariwisata Indonesia digemparkan oleh kebakaran hebat di Blok Savana Lembah Watangan — yang populer disebut **Bukit Teletubbies** — di kawasan Taman Nasional Bromo Tengger Semeru (TNBTS), Jawa Timur.

---

### Kronologi Kejadian: Kelalaian Fatal di Musim Kemarau
Kebakaran bermula pada 6 September 2023 ketika rombongan pemotretan *prewedding* menyalakan **suar asap (*flare*)** sebagai properti foto di tengah padang rumput savana yang sedang sangat kering. Satu dari lima suar gagal menyala normal dan meletupkan percikan api yang langsung menyambar ilalang kering. Tiupan angin kaldera membuat api menyebar tak terkendali hingga merembet ke perbukitan sekitar selama hampir sepekan.

---

### Korban, Dampak Sosial, dan Proses Hukum
- **Korban Jiwa:** Tidak terdapat korban jiwa meninggal dunia dalam peristiwa ini, namun sejumlah petugas pemadam dan warga sekitar sempat mengalami iritasi mata serta gangguan pernapasan akibat kabut asap tebal.
- **Ribuan Pelaku Wisata Terdampak:** Penutupan total seluruh pintu masuk wisata Bromo (Probolinggo, Pasuruan, Malang, Lumajang) selama hampir dua pekan menghentikan mata pencaharian **ribuan sopir jip wisata, penyewa kuda, pemandu lokal, pengelola homestay, dan pedagang UMKM Suku Tengger**.
- **Tersangka & Sanksi Hukum:** Kepolisian Resor Probolinggo menetapkan manajer/penanggung jawab *wedding organizer* (inisial AWEW) sebagai tersangka pelanggaran UU Kehutanan yang kemudian dijatuhi hukuman pidana penjara serta denda oleh pengadilan.

---

### Rincian Luas Terbakar & Total Kerugian Rp 8,3 Miliar+
Berdasarkan kalkulasi resmi Balai Besar TNBTS dan kementerian terkait:
1. **Luas Lahan Hangus:** Awalnya tercatat **504 hektare** dan setelah pemetaan satelit menyeluruh di dalam kawasan TNBTS mencapai kisaran **989 hektare** savana serta vegetasi semak pegunungan.
2. **Total Kerugian Finansial:** Ditaksir mencapai **Rp 8,3 miliar lebih** (sebagian kajian dampak ekonomi wisata daerah bahkan memperkirakan kerugian agregat sektor pariwisata lokal jauh lebih besar), yang terdiri dari:
   - **Biaya Operasi Pemadaman:** Pengerahan ratusan personel darat serta operasi helikopter *water bombing* BNPB menelan anggaran miliaran rupiah.
   - **Kerusakan Pipa Air Bersih Warga:** Pipa saluran air minum milik masyarakat Desa Ngadisari dan desa-desa lereng Tengger terbakar dan harus diganti total.
   - **Hilangnya PNBP & Pendapatan Daerah:** Penutupan akses wisata memutus pemasukan tiket resmi Taman Nasional dan retribusi daerah.
   - **Biaya Pemulihan Ekosistem:** Rehabilitasi padang savana, rumput malelo, serta flora pegunungan memerlukan pengawasan ketat dan waktu pemulihan bertahun-tahun.`,
    coverImage: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    author: 'Redaksi Warta Konservasi GunungReady',
    publishedAt: '20 November 2026',
    readTimeMinutes: 5,
    tags: ['Gunung Bromo', 'Bukit Teletubbies', 'TNBTS', 'Karhutla Bromo', 'Kerugian Wisata'],
    isFeatured: false,
    viewsCount: 4690
  },
  {
    id: 'post-karhutla-arjuno-welirang-tahura-raden-soerjo',
    title: 'Karhutla Gunung Arjuno–Welirang di Tahura Raden Soerjo: 4.796 Hektare Hangus, Habitat Satwa Rusak, dan Ancaman Banjir Bandang',
    slug: 'karhutla-gunung-arjuno-welirang-tahura-raden-soerjo',
    category: 'karhutla',
    categoryLabel: 'Berita Karhutla & Bencana',
    mountainId: 'gunung-arjuno',
    mountainName: 'Gunung Arjuno–Welirang (Jawa Timur)',
    summary: 'Kebakaran hutan di kawasan Tahura Raden Soerjo (Arjuno–Welirang) menjadi salah satu karhutla gunung terluas di Pulau Jawa dengan 4.796 hektare terbakar, mengancam hulu Sungai Brantas dan habitat Elang Jawa serta Rusa.',
    content: `Kawasan Taman Hutan Raya (Tahura) Raden Soerjo yang menaungi **Gunung Arjuno (3.339 mdpl)**, **Gunung Welirang (3.156 mdpl)**, serta gugusan Bukit Kemuncup hingga Pundak kerap menjadi titik paling rawan karhutla di Jawa Timur. Pada musim kemarau panjang 2023, kebakaran masif melanda kawasan ini dan menjadi salah satu yang terluas di Pulau Jawa.

---

### Skala Kebakaran: 4.796 Hektare Lintas 4 Kabupaten/Kota
Api yang semula diduga dipicu aktivitas ilegal perburuan satwa liar dan puntung api di lereng kering menjalar cepat melintasi batas administratif empat daerah: **Kabupaten Pasuruan, Kabupaten Mojokerto, Kabupaten Malang, dan Kota Batu**.
- Total luas kawasan yang hangus mencapai sekitar **4.796 hektare**, meliputi hutan cemara gunung, savana Lali Jiwo, jalur pendakian Tretes, Lawang, Purwosari, hingga kawasan hulu Sumberbrantas.
- Pemadaman berlangsung lebih dari dua minggu dengan medan tebing curam dan suhu dingin malam hari, membutuhkan pembuatan sekat bakar (*ilaran*) sepanjang puluhan kilometer serta dukungan helikopter *water bombing*.

---

### Korban & Dampak Kesehatan di Lapangan
- **Tidak Ada Korban Jiwa Meninggal**, karena seluruh jalur pendakian segera ditutup dan pendaki yang sudah berada di atas berhasil dievakuasi cepat oleh tim gabungan.
- **Petugas & Relawan Kelelahan Ekstrem:** Puluhan relawan dan petugas kehutanan mengalami gejala ISPA, mata perih, luka lecet medan terjal, serta nyaris tertimpa runtuhan pohon terbakar dan batu longsor (*rockfall*).
- **Kualitas Udara Warga Lereng:** Asap tipis dan abu sisa pembakaran sempat turun hingga permukiman warga di Prigen, Purwosari, Lawang, dan Bumiaji (Kota Batu).

---

### Kerugian Ekologis & Risiko Bencana Susulan
1. **Ancaman Banjir Bandang Hulu Brantas:** Lereng Arjuno–Welirang adalah daerah tangkapan air (*catchment area*) utama bagi Sungai Brantas dan puluhan mata air di Kota Batu serta Mojokerto. Hilangnya ribuan hektare tutupan vegetasi memperbesar aliran permukaan (*runoff*) yang rawan memicu **banjir bandang dan tanah longsor** saat puncak musim hujan.
2. **Terancamnya Satwa Dilindungi:** Habitat **Rusa Jawa (*Rusa timorensis*)**, **Kijang**, **Lutung Jawa**, **Macan Tutul Jawa**, hingga **Elang Jawa** terfragmentasi; banyak satwa terpaksa turun mendekati kebun warga untuk mencari makan dan air.
3. **Kerugian Ekonomi & Pemulihan:** Penutupan total seluruh jalur pendakian Arjuno–Welirang dan sejumlah objek wisata alam Tahura menimbulkan kerugian operasional, biaya penanaman kembali (*reboisasi*), serta hilangnya pendapatan komunitas lokal senilai **miliaran rupiah**.`,
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    author: 'Koresponden Konservasi Jawa Timur',
    publishedAt: '18 November 2026',
    readTimeMinutes: 6,
    tags: ['Gunung Arjuno', 'Gunung Welirang', 'Tahura Raden Soerjo', 'Karhutla Jatim', 'Banjir Bandang'],
    isFeatured: false,
    viewsCount: 3560
  },
  {
    id: 'post-karhutla-merbabu-slamet-sumbing-krisis-air',
    title: 'Kebakaran Hutan Gunung Merbabu, Slamet, dan Sumbing–Sindoro: Pipa Air Warga Meleleh dan Ekonomi Basecamp Terpukul',
    slug: 'karhutla-gunung-merbabu-slamet-sumbing-sindoro-dampak-kerugian',
    category: 'karhutla',
    categoryLabel: 'Berita Karhutla & Bencana',
    mountainId: 'gunung-merbabu',
    mountainName: 'Gunung Merbabu, Slamet & Sumbing–Sindoro (Jateng)',
    summary: 'Dari hangusnya 848 hektare sabana Merbabu hingga evakuasi darurat di Sumbing dan Slamet — karhutla di gunung-gunung Jawa Tengah memicu krisis air bersih warga desa lereng serta kerugian ekonomi besar bagi komunitas pendakian.',
    content: `Jawa Tengah memiliki deretan gunung favorit dengan hamparan padang sabana luas yang sangat indah saat hijau, namun berubah menjadi bahan bakar alami super kering saat kemarau panjang tiba. **Gunung Merbabu (3.145 mdpl)**, **Gunung Sumbing (3.371 mdpl)**, **Gunung Sindoro (3.153 mdpl)**, dan **Gunung Slamet (3.428 mdpl)** semuanya pernah mengalami episode karhutla serius.

---

### 1. Gunung Merbabu (TNGMb): 848 Hektare Terbakar & Warga Sempat Mengungsi
Pada akhir Oktober 2023, kebakaran melanda kawasan Taman Nasional Gunung Merbabu bermula dari wilayah Sokowolu / Tajuk (Kabupaten Semarang) lalu merembet luas ke arah **Kabupaten Boyolali dan Magelang**:
- **Luas Terdampak:** Sekitar **848 hektare** hutan konservasi dan padang savana eksotis Merbabu hangus menghitam.
- **Dampak Warga & Pengungsian:** Lebih dari **100+ warga dusun terdekat** (seperti Dusun Gedong, Desa Tajuk, Kecamatan Getasan) sempat diungsikan sementara pada malam hari saat kobaran api melaju mendekati permukiman.
- **Krisis Air Bersih:** Ratusan hingga ribuan meter pipa saluran air bersih desa-desa lereng (Getasan, Selo, Ampel, Pakis) meleleh terbakar, menyebabkan ratusan kepala keluarga kesulitan air bersih dan membutuhkan bantuan perbaikan pipa darurat.

---

### 2. Gunung Sumbing, Sindoro & Slamet: Evakuasi Pendaki & Hilangnya Vegetasi Puncak
- **Gunung Sumbing & Sindoro:** Kebakaran padang rumput dan semak cantigi di sektor Garung, Bowongso, dan Kaliangkrik pada beberapa musim kemarau memaksa **evakuasi darurat puluhan pendaki** yang sedang berkemah agar tidak terjebak asap dan api, serta penutupan total jalur pendakian selama masa pemulihan.
- **Gunung Slamet:** Titik api di lereng hutan produksi dan batas hutan lindung (sektor Pemalang, Purbalingga, Banyumas) menghanguskan puluhan hektare vegetasi penahan air di atap Jawa Tengah.

---

### Taksiran Kerugian & 6 Aturan Wajib Anti-Karhutla bagi Pendaki
Kerugian gabungan dari kerusakan jaringan air desa, biaya pengerahan tim pemadam, penutupan jalur pendakian berbulan-bulan (yang memutus pemasukan ratusan pengelola basecamp, ojek gunung, porter, dan homestay), serta hilangnya biodiversitas mencapai **ratusan juta hingga miliaran rupiah** per gunung.

Sebagai pendaki bertanggung jawab, terapkan **6 Aturan Wajib Anti-Karhutla**:
1. **Dilarang keras membuat api unggun** dalam bentuk apa pun di kawasan hutan maupun savana gunung.
2. **Jangan pernah membuang puntung rokok sembarangan** — padamkan tuntas dengan air dan bawa turun dalam wadah kedap.
3. **Dilarang menyalakan flare, smoke bomb, kembang api, atau petasan** untuk keperluan foto/konten.
4. **Gunakan kompor portable di permukaan tanah/batu bersih** jauh dari rumput kering, serta pastikan selang/tabung gas tidak bocor.
5. **Jangan membakar sampah plastik atau tisu** di area camp; seluruh sampah wajib dibawa turun (*Leave No Trace*).
6. **Segera laporkan titik asap atau api sekecil apa pun** ke petugas Basecamp, Taman Nasional, atau call center BPBD/SAR setempat.`,
    coverImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Redaksi & Relawan Jateng GunungReady',
    publishedAt: '15 November 2026',
    readTimeMinutes: 6,
    tags: ['Gunung Merbabu', 'Gunung Sumbing', 'Gunung Slamet', 'Karhutla Jateng', 'Krisis Air', 'Etika Pendakian'],
    isFeatured: false,
    viewsCount: 3120
  },
  {
    id: 'post-pasar-bubrah-merapi',
    title: 'Misteri Pasar Bubrah Merapi: Antara Legenda Kerajaan Gaib dan Fenomena Geologis Lapangan Batu',
    slug: 'misteri-pasar-bubrah-merapi',
    category: 'mitos',
    categoryLabel: 'Mitos & Misteri',
    mountainId: 'gunung-merapi',
    mountainName: 'Gunung Merapi (Yogyakarta / Jateng)',
    summary: 'Dikenal sebagai pos peristirahatan terakhir sebelum puncak Merapi, Pasar Bubrah menyimpan riwayat suara keramaian gamelan dan transaksi gaib di malam hari, bersanding dengan penjelasan ilmiah lontaran material freatik.',
    content: `Pasar Bubrah di Gunung Merapi adalah salah satu spot paling legendaris sekaligus wingit di kalangan pendaki Jawa. Terletak di ketinggian sekitar 2.600 mdpl, tempat ini merupakan pelataran berpasir luas yang dipenuhi batuan andesit berukuran raksasa hasil erupsi masa lampau.

### Legenda Pasar Bubrah Menurut Kearifan Lokal
Menurut kepercayaan masyarakat lereng Merapi, khususnya yang memegang teguh adat Keraton Yogyakarta, Pasar Bubrah bukanlah sembarang tempat singgah. Lokasi ini diyakini sebagai pusat transaksi dan berkumpulnya para abdi serta prajurit gaib penunggu Merapi di bawah pimpinan Eyang Antaboga dan Kyai Petruk.
Para pendaki generasi terdahulu kerap melaporkan mendengar alunan suara gending gamelan, dengungan keramaian layaknya pasar malam tradisional, hingga bisikan suara tawar-menawar ketika malam gulita menyelimuti pos ini. Terdapat pantangan turun-temurun bagi pendaki untuk tidak berkata kotor, tidak membuang kotoran sembarangan di sela batu, dan tidak melempar batu dengan sengaja ke arah kawah.

### Penjelasan Ilmiah Geologis
Dari sudut pandang vulkanologi dan geologi modern, hamparan batu besar berserakan di Pasar Bubrah merupakan material piroklastik dan 'bom lava' yang terlontar saat erupsi eksplosif besar Merapi di masa lalu (seperti erupsi purba dan erupsi 1872).
Adapun suara desau atau dengungan yang kerap menyerupai suara kerumunan manusia sebenarnya dipicu oleh turbulensi hembusan angin kencang berkecepatan tinggi yang memecah di celah dinding kawah dan sela-sela bebatuan runcing berongga, berpadu dengan gemuruh pelepasan gas solfatara dari kubah lava aktif yang berada persis di atasnya.

### Pesan Keselamatan untuk Pendaki Modern
Sejak erupsi dahsyat 2010 dan perubahan morfologi kubah lava baru, batas aman pendakian Merapi jalur Selo hanya diperbolehkan hingga batas tertentu sesuai rekomendasi resmi BPPTKG/PVMBG. Menghormati alam dan mitos setempat sejatinya adalah manifestasi kewaspadaan dan kerendahan hati manusia di hadapan kekuatan gunung api teraktif di dunia.`,
    coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Ekspedisi GunungReady',
    publishedAt: '24 Oktober 2026',
    readTimeMinutes: 5,
    tags: ['Pasar Bubrah', 'Gunung Merapi', 'Mitos Jawa', 'Geologi', 'Kawah'],
    isFeatured: true,
    viewsCount: 3420
  },
  {
    id: 'post-jalak-lawu-penunjuk-arah',
    title: 'Burung Jalak Lawu: Mitos Sahabat Penunjuk Jalan bagi Pendaki yang Tersesat Menuju Hargo Dumilah',
    slug: 'burung-jalak-lawu-penunjuk-arah',
    category: 'mitos',
    categoryLabel: 'Mitos & Misteri',
    mountainId: 'gunung-lawu',
    mountainName: 'Gunung Lawu (Jateng / Jatim)',
    summary: 'Kisah jelmaan abdi setia Prabu Brawijaya V yang mewujud dalam sosok burung jalak gading berbulu cokelat keemasan. Konon hadir membimbing pendaki berhati bersih yang kehilangan jejak saat kabut tebal menyergap.',
    content: `Di antara gunung-gunung di Pulau Jawa, Gunung Lawu (3.265 mdpl) memegang reputasi spiritual yang amat kental. Terletak di perbatasan Karanganyar (Jateng) dan Magetan (Jatim), Lawu dipercaya sebagai petilasan terakhir Raja Majapahit pamungkas, Prabu Brawijaya V.

### Asal-Usul Mitos Kyai Jalak
Alkisah ketika Prabu Brawijaya V moksa di puncak Lawu (Hargo Dumilah), beliau didampingi oleh dua pengikut setianya: Wangsa Menggala dan Dipa Menggala.
Karena kesetiaannya yang luar biasa, Wangsa Menggala dianugerahi gelar Kyai Jalak dan bertransformasi menjadi burung jalak gading (Turdus poliocelaphus / Jalak Lawu). Tugas sucinya adalah menjaga kelestarian alam Lawu dan memberi petunjuk arah kepada para peziarah atau pendaki yang tersesat asalkan mereka memiliki niat yang luhur dan tulus.

### Pengalaman Nyata Para Pendaki
Hingga era pendakian modern melalui jalur Cemoro Sewu, Cemoro Kandang, maupun Candi Cetho, cerita tentang perjumpaan dengan Jalak Lawu terus berulang.
Burung mungil dengan paruh kekuningan ini kerap bertengger beberapa meter di depan pendaki, melompat dari dahan ke dahan sambil berkicau pelan, lalu menoleh ke belakang seolah memastikan sang pendaki mengikutinya hingga kembali ke lintasan jalur resmi saat kabut tebal 'blind fog' turun mendadak.

### Perspektif Biologi dan Etika Satwa
Secara ornitologi, burung ini adalah Anis Gunung / Jalak Gading Lawu yang telah lama terbiasa berdampingan dengan kehadiran manusia di kawasan pos pendakian. Mereka memiliki sifat rasa ingin tahu tinggi dan peka terhadap pergerakan di vegetasi semak cantigi.
Kearifan lokal mengajarkan pendaki untuk tidak pernah mencoba menangkap, melempar, ataupun mengganggu Jalak Lawu. Keberadaannya adalah simbol harmoni antara manusia dan rimba Lawu.`,
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    author: 'Ranger Komunitas Relawan Lawu',
    publishedAt: '22 Oktober 2026',
    readTimeMinutes: 4,
    tags: ['Gunung Lawu', 'Jalak Lawu', 'Brawijaya V', 'Mitos', 'Fauna'],
    isFeatured: false,
    viewsCount: 2890
  },
  {
    id: 'post-fakta-rinjani-baru-jari',
    title: 'Fakta Menarik Rinjani: Kaldera Raksasa Segara Anak dan Gunung Baru Jari yang Masih Terus Tumbuh',
    slug: 'fakta-menarik-rinjani-baru-jari',
    category: 'fakta',
    categoryLabel: 'Fakta Menarik',
    mountainId: 'gunung-rinjani',
    mountainName: 'Gunung Rinjani (Lombok, NTB)',
    summary: 'Rinjani tidak hanya menawarkan pemandangan atap Lombok yang menakjubkan, tetapi juga menyimpan catatan erupsi purba dahsyat Gunung Samalas tahun 1257 yang sempat mengubah iklim global dunia.',
    content: `Gunung Rinjani di Pulau Lombok menjulang setinggi 3.726 mdpl, menjadikannya gunung api tertinggi kedua di Indonesia. Di balik panoramanya yang magis, terdapat serangkaian fakta ilmiah dan geologis yang mencengangkan dunia internasional.

### Jejak Letusan Dahsyat Samalas 1257
Studi geologi internasional dan analisis lapisan es di Kutub Utara memastikan bahwa pada tahun 1257 Masehi, gunung api raksasa bernama Samalas (kompleks purba Rinjani) meletus dengan kekuatan VEI-7.
Letusan ini melontarkan lebih dari 40 kilometer kubik material piroklastik ke atmosfer bumi, memicu "Tahun Tanpa Musim Panas" (Little Ice Age) di Eropa, dan meruntuhkan puncak Samalas purba hingga menyisakan kaldera raksasa selebar 6 x 8,5 kilometer yang kini terisi air menjadi Danau Segara Anak.

### Kelahiran Gunung Baru Jari: Gunung di Dalam Gunung
Di tengah kaldera Segara Anak, pada kedalaman danau sekitar 200 meter, lahirlah anak gunung api aktif yang dinamakan **Gunung Baru Jari** (artinya 'baru terbentuk' dalam bahasa Sasak).
Baru Jari pertama kali muncul di atas permukaan danau sekitar tahun 1944 dan terus menambah ketinggiannya melalui rangkaian erupsi freatomagmatik. Danau Segara Anak sendiri kaya akan mineral belerang dan memiliki sumber mata air panas alami seperti Aik Kalak yang sering digunakan pendaki untuk memulihkan otot pegal.

### Status Geopark Dunia UNESCO
Kombinasi keanekaragaman geologi kaldera kalajengking Samalas, keanekaragaman hayati Taman Nasional Rinjani, dan nilai budaya suku Sasak serta umat Hindu Lombok telah mengukuhkan kawasan Rinjani sebagai UNESCO Global Geopark sejak 2018.`,
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    author: 'Staf Edukasi Geopark Rinjani',
    publishedAt: '20 Oktober 2026',
    readTimeMinutes: 6,
    tags: ['Gunung Rinjani', 'Segara Anak', 'Gunung Baru Jari', 'Samalas 1257', 'Geologi'],
    isFeatured: true,
    viewsCount: 4150
  },
  {
    id: 'post-edelweiss-bunga-abadi',
    title: 'Fakta Ilmiah Bunga Edelweiss Jawa: Mengapa Dijuluki Bunga Abadi dan Terancam Pidana Jika Dipetik',
    slug: 'fakta-ilmiah-bunga-edelweiss-jawa',
    category: 'flora_fauna',
    categoryLabel: 'Flora & Fauna Unik',
    mountainId: 'gunung-semeru',
    mountainName: 'Gunung Semeru & Dataran Tinggi Jawa',
    summary: 'Mengenal Anaphalis javanica, tanaman perintis pegunungan dengan hormon etilen pencegah kerontokan kelopak. Pahami sanksi UU Konservasi Hayati demi kelestarian ekosistem savana sub-alpin.',
    content: `Setiap pendaki yang menapaki ketinggian di atas 2.000 mdpl di Semeru (Oro-Oro Ombo / Kalimati), Gunung Prau, Merbabu, maupun Gede Pangrango pasti terpikat oleh pesona hamparan bunga Edelweiss (Anaphalis javanica).

### Mengapa Disebut 'Bunga Abadi'?
Secara botani, sebutan 'bunga abadi' disematkan bukan karena mistis, melainkan karena bunga Edelweiss memiliki kadar hormon etilen khusus serta kelopak berserat tebal dilapisi lilin mikroskopis yang mampu bertahan bertahun-tahun tanpa membusuk atau berubah warna drastis setelah mengering.
Bunga ini mekar sempurna pada kisaran bulan April hingga Agustus ketika musim kemarau menyapa dataran tinggi Nusantara.

### Peran Kritis sebagai Tumbuhan Perintis (Pioneer Species)
Edelweiss bukanlah sekadar hiasan lereng gunung. Tanaman ini adalah pahlawan ekologi:
1. **Pencegah Erosi:** Akar serabutnya yang kuat mengikat tanah vulkanik berpasir yang gembur di lereng curam, mencegah longsoran tanah saat musim hujan tiba.
2. **Sumber Pangan Serangga Endemik:** Bunga Edelweiss memproduksi nektar yang menjadi penopang hidup ratusan spesies kupu-kupu, lebah gunung, dan kumbang endemik dataran tinggi yang tidak hidup di dataran rendah.

### Perlindungan Hukum Ketat: Dilarang Keras Memetik!
Di masa lampau, marak pendaki memetik Edelweiss sebagai simbol cinta atau cendera mata. Praktik ini kini dilarang keras berdasarkan **UU No. 5 Tahun 1990** tentang Konservasi Sumber Daya Alam Hayati dan Ekosistemnya.
Pelanggar yang tertangkap memetik atau membawa turun Edelweiss dari kawasan Taman Nasional diancam sanksi pidana denda hingga pencabutan izin mendaki (blacklist seumur hidup). Budidaya resmi oleh kelompok tani lokal Tengger kini menjadi satu-satunya jalur legal untuk memiliki suvenir bunga abadi tanpa merusak alam liar.`,
    coverImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    author: 'Ranger Konservasi Taman Nasional',
    publishedAt: '18 Oktober 2026',
    readTimeMinutes: 5,
    tags: ['Edelweiss', 'Anaphalis Javanica', 'Flora Endemik', 'Konservasi', 'Semeru'],
    isFeatured: false,
    viewsCount: 1980
  },
  {
    id: 'post-mitos-dewi-rengganis-argopuro',
    title: 'Legenda Dewi Rengganis dan Sumur Tujuh: Eksotisme Sejarah di Dataran Tinggi Hyang Argopuro',
    slug: 'legenda-dewi-rengganis-argopuro',
    category: 'sejarah',
    categoryLabel: 'Sejarah & Legenda',
    mountainId: 'gunung-argopuro',
    mountainName: 'Gunung Argopuro (Jawa Timur)',
    summary: 'Menyusuri jalur pendakian terpanjang di Pulau Jawa (40 km+) melewati puing reruntuhan keraton keputren Dewi Rengganis dan misteri Danau Taman Hidup yang anggun di tengah kabut.',
    content: `Gunung Argopuro (3.088 mdpl) yang berada di kawasan Suaka Margasatwa Dataran Tinggi Hyang terkenal memiliki jalur pendakian terpanjang di Pulau Jawa (sekitar 40-45 km antara Baderan hingga Bermi).
Di puncak tertingginya, pendaki tidak hanya disambut batu penanda triangulasi, melainkan fondasi bebatuan candi kuno yang dikenal sebagai Situs Rengganis.

### Kisah Putri Cantik Dewi Rengganis
Mitos rakyat Probolinggo dan Situbondo menyebutkan bahwa Dewi Rengganis adalah seorang putri keturunan Majapahit yang mengasingkan diri ke puncak Argopuro bersama para dayang-dayangnya.
Di puncak terpencil itulah sang putri mendirikan istana yang asri dengan taman bunga dan kolam pemandian yang kini dikenal sebagai bekas 'Sumur Tujuh'. Reruntuhan batu berundak punden megalitik di puncak membuktikan bahwa dataran tinggi ini telah menjadi tempat pemujaan sakral sejak ratusan tahun silam.

### Suasana Magis Danau Taman Hidup
Di sisi barat laut jalur turun Bermi, terhampar Danau Taman Hidup yang tenang dengan dermaga kayu lapuk menjorok ke perairan berlumut hijau.
Terdapat mitos pantangan bahwa siapa pun yang berada di sekitar danau tidak boleh membuat kegaduhan, berteriak kencang, atau bersikap sombong. Konon jika pantangan dilanggar, kabut tebal pekat disertai hujan angin tiba-tiba akan menyelimuti danau dalam hitungan menit. Keheningan dan panorama savana Cikasur di Argopuro menjadikannya salah satu rute paling syahdu di Indonesia.`,
    coverImage: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1200&q=80',
    author: 'Pemerhati Sejarah Kepurbakalaan Jawa',
    publishedAt: '15 Oktober 2026',
    readTimeMinutes: 6,
    tags: ['Argopuro', 'Dewi Rengganis', 'Taman Hidup', 'Candi Kuno', 'Savana Cikasur'],
    isFeatured: false,
    viewsCount: 2210
  },
  {
    id: 'post-fakta-gas-beracun-dieng',
    title: 'Fakta Ilmiah Kawah Aktif Dieng: Gas Beracun CO2 Tak Berbau dan Mengapa Dilarang Mendekat Saat Fajar',
    slug: 'fakta-ilmiah-kawah-aktif-dieng',
    category: 'fakta',
    categoryLabel: 'Fakta Menarik',
    mountainId: 'gunung-prau',
    mountainName: 'Kompleks Vulkanik Dataran Tinggi Dieng & Prau',
    summary: 'Mengenal ancaman gas maut tak berbau (Karbondioksida & H2S) di kawah Timbang dan Sinila. Pelajari mengapa gas ini mengendap di cekungan tanah saat cuaca dingin dan angin tenang.',
    content: `Dataran Tinggi Dieng dan punggungan Gunung Prau menyuguhkan pesona keindahan telaga warna dan golden sunrise yang spektakuler. Namun secara vulkanologi, Dieng adalah kompleks gunung api aktif raksasa dengan puluhan kawah freatik yang menyimpan potensi pelepasan gas berbahaya.

### Sejarah Tragedi Kawah Sinila 1979
Dunia vulkanologi Indonesia mencatat peristiwa kelam letusan Kawah Sinila pada 20 Februari 1979. Gas beracun Karbondioksida (CO2) dalam konsentrasi pekat terlepas bersamaan dengan gas Hidrogen Sulfida (H2S), merayap menyusuri lembah menuju Desa Kepucukan dan menewaskan 149 warga yang berusaha menyelamatkan diri.

### Sifat Fisika Gas: Lebih Berat dari Udara
Mengapa gas CO2 begitu berbahaya di kawasan pegunungan?
1. **Tidak Berwarna dan Tidak Berbau:** Pada konsentrasi mematikan, CO2 murni sulit terdeteksi oleh indra penciuman manusia biasa tanpa alat pendeteksi gas multi-sensor.
2. **Massa Jenis Tinggi:** Karbondioksida memiliki massa jenis yang lebih berat daripada udara normal (oksigen dan nitrogen).
3. **Mengendap di Cekungan:** Saat malam hingga dini hari ketika udara dingin membekukan dan tidak ada angin berhembus, gas beracun ini akan mengendap di lembah, parit, rekahan tanah, dan dasar kawah. Begitu matahari terbit dan memanaskan tanah, gas akan terangkat dan terdispersi oleh angin.

### Aturan Wajib untuk Pendaki dan Wisatawan
- Jangan pernah menuruni bibir kawah aktif (seperti Kawah Sikidang, Sileri, Candradimuka) melampaui pagar pembatas resmi.
- Hindari berkemah di cekungan tertutup atau dasar ceruk lembah yang minim ventilasi angin.
- Jika mencium bau telur busuk menyengat (tanda gas H2S) atau merasakan mata perih dan sesak nafas mendadak, segera evakuasi diri ke tempat yang **lebih tinggi** melawan arah angin.`,
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    author: 'Pakar Mitigasi Bencana Geologi',
    publishedAt: '12 Oktober 2026',
    readTimeMinutes: 5,
    tags: ['Dieng', 'Gas Beracun', 'Kawah Timbang', 'Mitigasi Bencana', 'Vulkanologi'],
    isFeatured: false,
    viewsCount: 2750
  },
  {
    id: 'post-fakta-mitos-gunung-penanggungan',
    title: 'Fakta Unik & Mitos Gunung Penanggungan: Miniatur Semeru, Ratusan Candi Majapahit, dan Kesucian Pawitra',
    slug: 'fakta-unik-mitos-gunung-penanggungan',
    category: 'mitos',
    categoryLabel: 'Mitos & Misteri',
    mountainId: 'penanggungan',
    mountainName: 'Gunung Penanggungan (Mojokerto & Pasuruan, Jawa Timur)',
    summary: 'Dikenal sebagai gunung suci sejak era Kerajaan Kahuripan dan Majapahit, Penanggungan menyimpan misteri puncak Mahameru yang tercecer, keajaiban air Petirtaan Jolotundo, dan puluhan candi berundak peninggalan leluhur.',
    content: `Gunung Penanggungan yang menjulang setinggi 1.653 mdpl di perbatasan Kabupaten Mojokerto dan Pasuruan, Jawa Timur, memegang kedudukan sangat istimewa dalam sejarah dan kosmologi spiritual Nusantara. Kendati tingginya tidak menyamai Mahameru atau Arjuno, Penanggungan justru merupakan gunung dengan konsentrasi peninggalan arkeologi purbakala terbanyak di Pulau Jawa.

### 1. Mitos Pecahan Puncak Mahameru (Pawitra)

Dalam naskah kuno **Tantu Panggelaran** abad ke-15 Masehi, termaktub legenda penciptaan pulau Jawa. Konon, Pulau Jawa pada zaman purba terombang-ambing di atas samudra raya. Untuk menstabilkannya, para dewa tertinggi (Batara Guru, Brahma, dan Wisnu) memindahkan Gunung Meru dari Jambudwipa (India) ke Jawa.

Saat dipanggul melintasi angkasa dari barat ke timur, bongkahan-bongkahan gunung berjatuhan membentuk deretan gunung di Jawa. Bagian puncak tertingginya kemudian diletakkan menjadi Gunung Semeru, sedangkan serpihan suci yang jatuh sebelum Semeru menjelma menjadi **Gunung Penanggungan**. Karena itulah puncak Penanggungan dinamakan **Puncak Pawitra** (artinya 'yang suci/murni') dan morfologinya berupa kerucut batu pasir mirip miniatur Gunung Semeru.

### 2. Dikelilingi 8 Bukit Penjaga Mata Angin

Secara geografis dan mistis, Gunung Penanggungan tidak berdiri sendiri. Puncaknya dikelilingi oleh delapan bukit atau anak gunung yang posisinya membentuk diagram mandala Hindu (Asta Dikpalaka / delapan penjaga arah mata angin):
- Bukit Bekel, Bukit Gajahmungkur, Bukit Sarahklopo, Bukit Kemuncup, Bukit Wagir, Bukit Semar, Bukit Bende, dan Bukit Jambe.

Struktur simetris ini menjadikannya replika mikrokosmos Gunung Meru abadi di bumi Jawa Timur.

### 3. Gunung dengan Lebih dari 116 Situs Candi Kuno

Tak ada gunung di Indonesia yang memiliki candi sebanyak Penanggungan. Sejak penelitian kepurbakalaan era Hindia Belanda hingga survei modern, tercatat lebih dari 116 struktur cagar budaya di lereng Penanggungan.

Sebagian besar candi dibangun di sisi barat dan barat laut (menghadap ke arah matahari tenggelam) dengan arsitektur punden berundak khas peradaban megalitikum yang dipadukan ornamen relief era Majapahit akhir (abad 14-15 Masehi). Beberapa situs paling terkenal antara lain:
- **Candi Kendalisodo:** Berada di tebing curam lereng Bukit Bekel, terkenal dengan relief Panji dan altar pertapaan hening.
- **Candi Lurah, Candi Siwa, & Candi Guru:** Berjejer di sepanjang jalur pendakian via Kedungudi.
- **Candi Jedong & Candi Belahan:** Pemandian kuno Raja Airlangga dari Kerajaan Kahuripan.

### 4. Misteri Air Petirtaan Candi Jolotundo

Di kaki barat Penanggungan berdiri **Petirtaan Jolotundo**, kompleks pemandian batu andesit bertarikh 977 Masehi yang dibangun oleh Raja Udayana untuk menyambut kelahiran putranya, Airlangga.

Mitos masyarakat setempat meyakini bahwa mandi dan meminum air Jolotundo memberikan khasiat awet muda, ketenangan jiwa, dan berkah kesehatan. Menariknya, uji laboratorium hidrologi modern pernah mengungkap fakta bahwa kandungan mineral alami serta kualitas kemurnian air Petirtaan Jolotundo menduduki peringkat terbaik kedua di dunia setelah mata air Zamzam di Mekkah!

### 5. Pantangan dan Etika bagi Para Pendaki

Mengingat status Penanggungan sebagai kawasan suci bersejarah:
- Pendaki dilarang keras merusak, memanjat altar, atau mencoret-coret relief candi kuno (vandalisme).
- Diwajibkan menjaga kesopanan bicara saat melintasi Pos 4 Puncak Bayangan dan tanjakan pasir terjal menuju Puncak Pawitra.
- Selalu bawa turun seluruh sampah bungkus logistik agar kebersihan situs warisan leluhur nusantara ini tetap terjaga asri.`,
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Riset Sejarah & Budaya GunungReady',
    publishedAt: '28 Oktober 2026',
    readTimeMinutes: 6,
    tags: ['Penanggungan', 'Puncak Pawitra', 'Candi Majapahit', 'Mitos Jawa', 'Petirtaan Jolotundo', 'Miniatur Semeru'],
    isFeatured: true,
    viewsCount: 1890
  },
  {
    id: 'post-jenis-jaket-aman-mendaki',
    title: 'Jenis Jaket yang Aman Saat Mendaki Gunung: Panduan 3-Layer System, Hardshell Waterproof, hingga Down Jacket Suhu Minus',
    slug: 'jenis-jaket-yang-aman-saat-mendaki',
    category: 'tips',
    categoryLabel: 'Warta & Etika Alam',
    summary: 'Jangan salah pilih jaket! Pelajari perbedaan fungsional Waterproof Hardshell, Windproof Windbreaker, Thermal Fleece, dan Down Jacket Bulu Angsa agar terbebas dari ancaman hipotermia dan masuk angin.',
    content: `Salah satu penyebab utama insiden hipotermia di gunung-gunung Indonesia adalah kesalahan pemilihan pakaian luaran (jaket). Banyak pendaki pemula yang mendaki hanya berbekal jaket jeans tebal, jaket hoodie katun, atau jaket parasut kasual tanpa spesifikasi outdoor. Padahal, bahan katun dan jeans mudah menyerap air hujan dan keringat, lalu menahan kelembapan dingin langsung ke permukaan kulit—menjadi kombinasi fatal saat diterpa angin kencang.

Dalam standar keselamatan pendakian modern internasional, perlindungan tubuh diatur menggunakan sistem berlapis yang dikenal sebagai **The 3-Layer System**:

---

### Layer 1: Base Layer (Pengatur Kelembapan Keringat)
Base layer adalah pakaian yang menempel langsung ke kulit. Fungsinya bukan menghangatkan, melainkan **menghisap keringat (wicking)** dari kulit dan membuangnya ke luar agar tubuh tetap kering.
- **Bahan Aman:** Polyester mikrofiber, nilon, atau wool Merino (bersifat quick-dry).
- **Pantangan Keras:** Kaos berbahan katun 100%! Katun menahan air hingga 20 kali beratnya dan membutuhkan waktu sangat lama untuk kering.

---

### Layer 2: Mid Layer / Insulasi (Pengunci Panas Tubuh)
Mid layer bertugas menahan udara hangat yang dipancarkan oleh suhu alami tubuh (terperangkap dalam serat pakaian) agar tidak lepas ke lingkungan luar.
1. **Thermal Fleece / Polar Jacket:**
   - Jaket berbahan serat polar sintetis ringan dengan sirkulasi pernapasan (breathability) sangat baik.
   - Paling ideal dipakai saat berjalan santai di pos camp malam hari atau berjalan menanjak di cuaca dingin berawan.
2. **Down Jacket (Bulu Angsa Asli / Sintetis Primaloft):**
   - Menggunakan insulasi bulu angsa dengan kerapatan tinggi (650 – 800+ Fill Power).
   - Memiliki rasio bobot-terhadap-kehangatan terbaik di dunia, sangat ringan dan dapat dikompres hingga sekecil botol minum.
   - **Wajib Digunakan:** Saat summit attack dini hari pada suhu ekstrem (di bawah 5°C di Rinjani, Semeru, Lawu, Prau) atau saat beristirahat diam di dalam tenda.
   - *Catatan:* Down jacket bulu angsa tidak tahan air hujan; jika basah kuyup, daya insulasinya hilang seketika. Oleh sebab itu, selalu lapisi dengan hardshell saat hujan.

---

### Layer 3: Outer Layer / Shell (Benteng Cuaca Ekstrem)
Lapisan terluar yang bertugas melindungi seluruh lapisan dalam dari serangan dua musuh utama pendaki: **Air Hujan** dan **Hembusan Angin Kencang (Windchill Effect)**.

1. **Waterproof Hardshell Jacket (Wajib Punya):**
   - Dilengkapi membran tahan air mikro-porus (seperti Gore-Tex, DryVent, eVent, atau PU Coating minimal 10.000 mm).
   - **Ciri Jaket Aman:** Memiliki jahitan tertutup lem anti-bocor (*fully seam-sealed/taped*), tudung kepala (*hoodie*) dengan serut elastis, pelindung resleting badai (*storm flap*), dan ventilasi ritsleting ketiak (*pit-zips*) untuk membuang hawa gerah.
   - Melindungi dari hujan badai lebat tropis tanpa membuat pakaian dalam basah kuyup.
2. **Windproof Windbreaker / Softshell:**
   - Berbahan lentur (stretch) dengan kemampuan menahan angin 100%, namun biasanya hanya berstatus *water repellent* (tahan rintik gerimis ringan).
   - Sangat nyaman dipakai saat aktif bergerak melintasi punggungan terbuka dan sabana berangin siang hari.

---

### Rekomendasi Kombinasi Jaket Sesuai Fase Pendakian
1. **Saat Treking Menanjak Siang Hari:** Base Layer Quick-Dry + Windbreaker ringan (jika berangin). Jangan memakai jaket bulu tebal saat bergerak karena keringat berlebih akan membasahi baju dari dalam.
2. **Saat Hujan di Jalur:** Base Layer + Waterproof Hardshell Jacket full seam-sealed.
3. **Saat Santai di Camp Malam Hari:** Base Layer + Fleece Midlayer + Windbreaker.
4. **Saat Summit Attack Dini Hari / Suhu Minus:** Base Layer + Fleece + Down Jacket 700FP + Hardshell Outer.`,
    coverImage: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=80',
    author: 'Instruktur Safety Pendakian GunungReady',
    publishedAt: '28 Oktober 2026',
    readTimeMinutes: 7,
    tags: ['Jaket Gunung', 'Waterproof Hardshell', 'Down Jacket', 'Layering System', 'Pencegahan Hipotermia', 'Gear Tips'],
    isFeatured: true,
    viewsCount: 2340
  },
  {
    id: 'post-model-backpack-nyaman-mendaki',
    title: 'Model Backpack yang Nyaman untuk Mendaki: Anatomi Backsystem, Ukuran Torso, dan Rahasia Distribusi Beban',
    slug: 'model-backpack-yang-nyaman-untuk-mendaki',
    category: 'tips',
    categoryLabel: 'Warta & Etika Alam',
    summary: 'Ransel carrier yang tepat bukan yang paling mahal, melainkan yang pas dengan panjang torso punggung Anda. Kenali anatomi backsystem, peran vital hipbelt panggul, dan teknik packing ergonomis.',
    content: `Pernahkah Anda mendaki gunung dan merasakan pundak seperti remuk, leher pegal kaku, atau tulang selangka lecet setelah baru berjalan 2 jam? Masalah tersebut hampir selalu berakar pada satu hal: **salah memilih model backpack atau salah menyetel distribusi beban carrier**.

Banyak pendaki mengira beban tas ransel 15–20 kg harus dipikul oleh otot bahu. Ini adalah kekeliruan fatal! Dalam biomekanika pendakian gunung, **70% hingga 80% beban total carrier harus bertumpu pada tulang panggul (pelvis)** melalui bantalan sabuk pinggang (*hip belt*), sementara tali pundak (*shoulder straps*) hanya berfungsi menahan tas agar tidak terjungkal ke belakang.

---

### Anatomi Kunci Ransel Pendakian yang Nyaman

1. **Internal Frame (Rangka Dalam Aluminium):**
   - Batang aluminium alloy ganda di bagian dalam tas yang mendistribusikan beban secara kaku dan seimbang vertikal dari atas tas langsung menuju sabuk panggul bawah.
2. **Padded Ergonomic Hip Belt (Sabuk Panggul Tebal):**
   - Komponen terpenting kenyamanan! Bantalan busa EVA tebal yang melingkari tulang pinggul atas (*iliac crest*). Jika sabuk panggul tipis atau longgar, seluruh beban akan jatuh menyiksa pundak Anda.
3. **Torso Adjustment System (Penyetel Panjang Punggung):**
   - Carrier berkualitas memiliki setelan strap punggung (ukuran S, M, L, atau sistem tangga velcro). Ini memungkinkan ransel disesuaikan tepat dengan jarak antara tulang tengkuk leher belakang (C7) ke tulang pinggul.
4. **Load Lifter Straps (Tali Penarik Beban Atas):**
   - Tali kecil bersudut 45 derajat di atas pundak. Saat ditarik, bagian atas carrier akan merapat ke punggung, mencegah carrier bergoyang atau menarik tubuh ke belakang saat menanjak terjal.

---

### Mengenal 3 Model Backsystem Populer

1. **Model Kontak Penuh Bersirkulasi Udara (Air Contact / Tropic Backsystem):**
   - *Contoh:* Arei Toba 60L, Consina Tarebbi 60L, EIGER Rhinos 60L.
   - *Karakteristik:* Menggunakan bantalan busa pori tebal dengan lorong ventilasi di tengah tulang punggung (*Air Flow Channel*).
   - *Kelebihan:* Posisi pusat gravitasi (*center of gravity*) beban sangat dekat dengan tubuh, membuat langkah kaki sangat stabil saat meniti jalur terjal atau melompati bebatuan cadas. Paling tahan banting untuk membawa logistik ekspedisi 3–5 hari.
2. **Model Jaring Suspensi Melayang (Suspended Mesh / Anti-Gravity):**
   - *Contoh:* Osprey Atmos AG, Deuter Futura Aircomfort.
   - *Karakteristik:* Terdapat celah rongga udara terbuka selebar 2–4 cm antara jaring punggung dan badan tas ransel.
   - *Kelebihan:* Sirkulasi udara 100% bebas hambatan, punggung tidak terasa gerah dan bebas dari basah keringat menumpuk. Sangat nyaman untuk iklim tropis Indonesia yang lembap.
3. **Model Ultralight Roll-Top (Frameless / Single Alloy 40–50L):**
   - *Contoh:* Naturehike Rock 60L, Gossamer Gear, Zpacks.
   - *Karakteristik:* Berat tas kosong sangat ringan (di bawah 1 kg hingga 1.2 kg) dengan penutup model gulung (*roll-top*).
   - *Kelebihan:* Ideal untuk pendaki penganut gaya *Ultralight Hiking* dengan total bobot bawaan (*total pack weight*) di bawah 10-12 kg.

---

### Tips Emas Packing Ransel: Rumus ABC (Accessible, Balanced, Compact)
Kenyamanan carrier 50% ditentukan oleh konstruksi tas, dan 50% sisanya ditentukan oleh cara Anda menyusun barang di dalamnya:
- **Bagian Dasar (Paling Bawah):** Barang ringan namun bervolume besar yang hanya dipakai saat camp (Sleeping bag, matras tiup, baju ganti cadangan).
- **Bagian Tengah Merapat ke Punggung:** Barang paling berat (Bahan makanan kaleng, beras, air minum cadangan, nesting dan gas). Menempelkan beban terberat sedekat mungkin ke tulang belakang menjaga titik keseimbangan tubuh tetap alami.
- **Bagian Luar Menjauhi Punggung:** Barang berbobot sedang (Tenda, flysheet, pakaian hangat).
- **Bagian Atas (Top Lid):** Barang darurat yang harus bisa diambil dalam hitungan detik (Jas hujan/hardshell, P3K, headlamp, camilan energi).`,
    coverImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
    author: 'Spesialis Ergonomi Perlengkapan Outdoor',
    publishedAt: '28 Oktober 2026',
    readTimeMinutes: 7,
    tags: ['Backpack Gunung', 'Carrier Nyaman', 'Backsystem Ergonomis', 'Torso Fitting', 'Packing Ransel', 'Tips Pendakian'],
    isFeatured: true,
    viewsCount: 2110
  }
];
