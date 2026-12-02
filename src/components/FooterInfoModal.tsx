import React, { useState, useEffect } from 'react';
import {
  X,
  HelpCircle,
  FileText,
  Info,
  ChevronDown,
  Search,
  ShieldAlert,
  Compass,
  CheckCircle2,
  ExternalLink,
  Flame,
  Award,
  Users,
  Mountain as MountainIcon,
  BookOpen,
  Home,
  Mail
} from 'lucide-react';
import { GunungReadyLogo } from './GunungReadyLogo';

export type FooterInfoTab = 'faq' | 'tos' | 'about';

interface FooterInfoModalProps {
  isOpen: boolean;
  initialTab?: FooterInfoTab;
  onClose: () => void;
  onNavigateTab?: (tab: 'explore' | 'tektok' | 'audit' | 'gear' | 'logistics' | 'emergency' | 'planner') => void;
}

interface FAQItem {
  id: string;
  category: 'SIMAKSI & Registrasi' | 'Tektok & Jalur' | 'Carrier & Logistik' | 'Keselamatan & Darurat' | 'Aplikasi & Offline';
  question: string;
  answer: string;
  tags: string[];
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'SIMAKSI & Registrasi',
    question: 'Apa itu SIMAKSI dan mengapa wajib sebelum mendaki?',
    answer: 'SIMAKSI (Surat Izin Masuk Kawasan Konservasi) adalah izin resmi yang diterbitkan oleh Balai Taman Nasional atau Balai Konservasi Sumber Daya Alam (BKSDA) / Perhutani. Izin ini bertujuan untuk mendata jumlah pendaki demi kuota daya dukung lingkungan (carrying capacity), asuransi jiwa resmi, dan keselamatan evakuasi jika terjadi kondisi darurat.',
    tags: ['simaksi', 'izin', 'taman nasional', 'asuransi']
  },
  {
    id: 'faq-2',
    category: 'SIMAKSI & Registrasi',
    question: 'Bagaimana cara booking SIMAKSI online di gunung-gunung Indonesia?',
    answer: 'Sebagian besar gunung populer kini mewajibkan booking online H-30 hingga H-2 sebelum pendakian: Taman Nasional Gunung Rinjani via aplikasi eRinjani, Gunung Gede Pangrango via situs booking.gedepangrango.org, Semeru via bromotenggersemeru.org, dan Merbabu via sipentol.tngunungmerbabu.org. Di GunungReady, Anda dapat menemukan tautan langsung portal resmi pada setiap halaman detail gunung.',
    tags: ['booking', 'online', 'rinjani', 'gede', 'merbabu', 'semeru']
  },
  {
    id: 'faq-3',
    category: 'Tektok & Jalur',
    question: 'Apa itu pendakian Tektok dan apa bedanya dengan mendaki reguler/kemping?',
    answer: 'Pendakian "Tektok" (1-Day Hike) adalah pendakian naik dan turun kembali ke basecamp dalam kurun waktu satu hari tanpa menginap atau mendirikan tenda di gunung (durasi total 2 hingga 12 jam). Pendaki tektok hanya membawa ransel daypack kecil (10-20 Liter) berisi air, camilan kalori, jaket windproof, dan headlamp, berbeda dengan kemping konvensional yang membawa carrier besar (45-75 Liter) bermuatan tenda dan logistik berton-ton.',
    tags: ['tektok', '1-day hike', 'pemanasan', 'daypack']
  },
  {
    id: 'faq-4',
    category: 'Tektok & Jalur',
    question: 'Gunung apa saja yang cocok untuk pemula yang baru pertama kali mencoba tektok?',
    answer: 'Kategori gunung tektok pemula & pemanasan memiliki karakteristik ketinggian di bawah 2.000 mdpl dengan durasi total naik-turun berkisar antara 2 hingga 5 jam serta jalur yang jelas dan relatif landai. Contoh terbaik di Pulau Jawa: Gunung Munara (390 mdpl, ±2 jam), Gunung Batu Jonggol (875 mdpl, ±2 jam), Gunung Andong (1.726 mdpl, ±2.5 jam), Gunung Kencana (1.803 mdpl, ±3 jam), dan Bukit Nglanggeran (700 mdpl, ±2 jam). Anda dapat memfilternya langsung di menu "Gunung Tektok Jawa" dengan kategori "Pemula & Pemanasan".',
    tags: ['pemula', 'pemanasan', 'munara', 'andong', 'kencana', 'batu jonggol', '2000 mdpl']
  },
  {
    id: 'faq-5',
    category: 'Carrier & Logistik',
    question: 'Berapa beban ransel carrier maksimal yang aman bagi tulang punggung?',
    answer: 'Berdasarkan standar fisiologi beban ortopedi pegunungan, beban total ransel idealnya TIDAK MELEBIHI 20% – 25% dari berat badan pendaki. Sebagai contoh: pendaki dengan berat badan 60 kg sebaiknya membawa carrier maksimal 12 kg hingga 15 kg. Membawa beban di atas 30% berisiko fatal memicu cedera lutut (runner\'s knee), sakit pinggang (LBP), dan kelelahan ekstrem yang mengundang hipotermia.',
    tags: ['carrier', 'beban', 'berat badan', 'kalkulator ransel', 'ortopedi']
  },
  {
    id: 'faq-6',
    category: 'Carrier & Logistik',
    question: 'Berapa estimasi kebutuhan air minum per orang per hari saat mendaki?',
    answer: 'Kebutuhan standar adalah 2,5 hingga 3,5 liter air per orang per 24 jam untuk aktivitas pendakian tropis di Indonesia (1,5 - 2 liter untuk konsumsi hidrasi di jalur, dan 1,5 liter untuk memasak serta seduhan hangat). Jika mendaki gunung dengan jalur kering tanpa sumber mata air (seperti Sindoro atau Sumbing via Bowongso), wajib membawa suplai penuh dari basecamp.',
    tags: ['air', 'hidrasi', 'logistik', 'sumber mata air']
  },
  {
    id: 'faq-7',
    category: 'Keselamatan & Darurat',
    question: 'Apa gejala awal Hipotermia dan tindakan penyelamatan pertama yang benar?',
    answer: 'Gejala awal (Mild): Menggigil hebat tak terkendali, bicara meracau/cadel, dan koordinasi tangan kaku. Tindakan pertolongan pertama: 1) Segera cari perlindungan dari terpaan angin dan hujan (masuk tenda). 2) Lepaskan seluruh pakaian basah dan ganti dengan pakaian kering, thermal layer, dan jaket bulu angsa (down jacket). 3) Bungkus tubuh dengan emergency thermal blanket dan masukkan ke dalam sleeping bag beralaskan matras tebal. 4) Berikan minuman manis hangat tinggi kalori jika korban sadar. JANGAN memberi alkohol atau memijat keras kulit korban.',
    tags: ['hipotermia', 'emergency', 'pertolongan pertama', 'sop', 'thermal']
  },
  {
    id: 'faq-8',
    category: 'Keselamatan & Darurat',
    question: 'Kapan pendaki wajib melakukan Hard Cut-Off Time (Putar Balik)?',
    answer: 'Hard Cut-Off Time adalah batas jam mutlak di mana pendaki WAJIB putar balik menuju basecamp meskipun puncak sudah terlihat dekat. Untuk tektok pagi, batas putar balik umumnya pukul 11:30 - 13:00 WIB agar terhindar dari badai kabut tebal sore dan kegelapan malam tanpa perbekalan cukup. Ingat doktrin abadi: "Puncak hanyalah bonus, pulang ke rumah dengan selamat adalah tujuan sesungguhnya."',
    tags: ['cut-off', 'putar balik', 'disiplin', 'turnaround time']
  },
  {
    id: 'faq-9',
    category: 'Aplikasi & Offline',
    question: 'Apakah aplikasi GunungReady bisa digunakan tanpa sinyal internet di gunung?',
    answer: 'Ya! GunungReady dibangun sebagai Progressive Web Application (PWA) modern dengan penyimpanan luring (offline cache). Begitu Anda pernah membuka aplikasi ini, seluruh database panduan gunung, peta profil elevasi, kalkulator ransel, dan panduan darurat tersimpan di perangkat Anda dan tetap bisa dibuka meski ponsel dalam mode pesawat (Airplane Mode) di tengah hutan.',
    tags: ['offline', 'pwa', 'sinyal', 'mode pesawat', 'cache']
  },
  {
    id: 'faq-10',
    category: 'Aplikasi & Offline',
    question: 'Bagaimana cara menambahkan atau memperbarui data gunung dan kontak basecamp?',
    answer: 'Data GunungReady terus diverifikasi oleh komunitas pendaki dan pengelola basecamp. Jika Anda adalah pengurus basecamp, relawan ranger, atau pemandu gunung resmi, Anda dapat mengakses menu GUIDE Admin untuk mengajukan revisi jalur, pembaruan nomor SAR, atau penyesuaian tarif tiket masuk terkini.',
    tags: ['admin', 'guide', 'kontribusi', 'komunitas', 'revisi']
  }
];

export const FooterInfoModal: React.FC<FooterInfoModalProps> = ({
  isOpen,
  initialTab = 'faq',
  onClose,
  onNavigateTab
}) => {
  const [activeTab, setActiveTab] = useState<FooterInfoTab>(initialTab);
  const [faqSearch, setFaqSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      item.answer.toLowerCase().includes(faqSearch.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(faqSearch.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories = [
    'all',
    'SIMAKSI & Registrasi',
    'Tektok & Jalur',
    'Carrier & Logistik',
    'Keselamatan & Darurat',
    'Aplikasi & Offline'
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 via-white to-emerald-50/40">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              {activeTab === 'faq' ? (
                <HelpCircle className="h-5 w-5" />
              ) : activeTab === 'tos' ? (
                <FileText className="h-5 w-5" />
              ) : (
                <Info className="h-5 w-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Pusat Informasi Legal & Panduan
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-mono font-semibold">
                  v2.6 Terverifikasi
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {activeTab === 'faq'
                  ? 'F.A.Q — Pertanyaan Sering Diajukan'
                  : activeTab === 'tos'
                  ? 'Syarat & Ketentuan Layanan (TOS) & Disclaimer'
                  : 'Tentang Platform GunungReady (About)'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Tutup Jendela"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center border-b border-slate-200 bg-slate-100/80 px-5 py-2.5 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'faq'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>F.A.Q (Tanya Jawab)</span>
            <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-white font-mono">
              10
            </span>
          </button>

          <button
            onClick={() => setActiveTab('tos')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'tos'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Syarat & Ketentuan (TOS)</span>
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'about'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <Info className="h-4 w-4" />
            <span>Tentang GunungReady (About)</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* TAB 1: FAQ */}
          {activeTab === 'faq' && (
            <div className="space-y-5">
              {/* Search and Category Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    placeholder="Cari pertanyaan seputar SIMAKSI, tektok, beban carrier, SOP darurat..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
                  />
                  {faqSearch && (
                    <button
                      onClick={() => setFaqSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs cursor-pointer"
                  >
                    <option value="all">Semua Kategori Pertanyaan</option>
                    {categories.filter((c) => c !== 'all').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* FAQ Accordion List */}
              <div className="space-y-3">
                {filteredFaqs.length === 0 ? (
                  <div className="text-center py-10 rounded-2xl border border-dashed border-slate-200 bg-slate-50">
                    <HelpCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm font-bold text-slate-700">Pertanyaan tidak ditemukan</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Coba cari dengan kata kunci lain seperti "tektok", "ransel", atau "air".
                    </p>
                  </div>
                ) : (
                  filteredFaqs.map((faq) => {
                    const isExpanded = expandedFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className={`rounded-xl border transition-all ${
                          isExpanded
                            ? 'border-emerald-300 bg-emerald-50/20 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <button
                          onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                          className="w-full flex items-start justify-between p-4 text-left gap-3 cursor-pointer"
                          aria-expanded={isExpanded}
                        >
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                              {faq.category}
                            </span>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                              {faq.question}
                            </h4>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 mt-1 ${
                              isExpanded ? 'rotate-180 text-emerald-600' : ''
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                            <p>{faq.answer}</p>
                            <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] text-slate-400 font-medium">Kata kunci:</span>
                              {faq.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 2: TOS (Terms of Service) */}
          {activeTab === 'tos' && (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div className="rounded-2xl border border-amber-300 bg-amber-50/60 p-4 sm:p-5 flex items-start gap-3.5">
                <ShieldAlert className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-bold text-amber-950 text-sm sm:text-base">
                    Peringatan Risiko & Disclaimer Keselamatan (Self-Reliance)
                  </h4>
                  <p className="text-xs text-amber-900 leading-relaxed">
                    Aktivitas pendakian gunung dan penjelajahan alam bebas mengandung risiko inheren bahaya fisik, perubahan cuaca ekstrem mendadak, hipotermia, dehidrasi, tanah longsor, dan gas beracun. Seluruh data estimasi waktu, profil elevasi, dan koordinat yang tercantum pada GunungReady disediakan semata-mata sebagai referensi edukatif dan perencanaan awal.
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-800 text-[11px]">
                    1
                  </span>
                  Tanggung Jawab Pribadi & Kesiapan Fisik
                </h4>
                <p>
                  Setiap pendaki memegang tanggung jawab mutlak atas keputusan naik, istirahat, maupun putar balik (*turnaround decision*). Pengguna GunungReady diwajibkan melakukan latihan fisik kardio bertahap minimal 2-4 minggu sebelum ekspedisi, serta memastikan rekan satu tim tidak memiliki riwayat medis fatal yang tidak terkontrol.
                </p>
              </div>

              {/* Section 2 */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-800 text-[11px]">
                    2
                  </span>
                  Kepatuhan Regulasi Konservasi & SIMAKSI
                </h4>
                <p>
                  Pengguna wajib mematuhi seluruh peraturan yang dikeluarkan oleh Balai Taman Nasional, BKSDA, dan Perhutani. Dilarang keras mendaki melalui jalur ilegal (*illegal trail*), memotong jalur switchback yang memicu erosi, membawa flare / kembang api, atau membuat api unggun sembarangan di area savana kering.
                </p>
              </div>

              {/* Section 3 */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-800 text-[11px]">
                    3
                  </span>
                  Kebijakan Bebas Sampah (Zero Waste & Leave No Trace)
                </h4>
                <p>
                  Setiap pendaki berkewajiban membawa kembali turun 100% dari seluruh sampah plastik, botol air, puntung rokok, bungkus makanan, dan baterai bekas yang dibawa naik. Gunung bukan tempat pembuangan sampah.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-800 text-[11px]">
                    4
                  </span>
                  Kebijakan Privasi & Transparansi IP Pengunjung
                </h4>
                <p>
                  Informasi penghitung kunjungan (*visitor count*) dan data IP/geolokasi yang ditampilkan pada footer aplikasi ini diproses semata-mata di tingkat sisi peramban (*client-side*) untuk keperluan estimasi regional pengguna dan statistik lalu lintas anonim. GunungReady tidak menjual, mendistribusikan, atau menyalahgunakan data pribadi Anda untuk kepentingan periklanan pihak ketiga.
                </p>
              </div>

              {/* Section 5 */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-800 text-[11px]">
                    5
                  </span>
                  Batasan Kewajiban Pengembang
                </h4>
                <p className="text-slate-500 text-xs">
                  Pengembang, kontributor komunitas, dan inisiator GunungReady tidak bertanggung jawab atas kerugian materiil, kecelakaan fisik, atau kehilangan barang yang dialami pendaki di alam bebas. Selalu persiapkan perlengkapan standar darurat (emergency thermal blanket, jas hujan, headlamp cadangan, peluit SAR, dan P3K).
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: ABOUT */}
          {activeTab === 'about' && (
            <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {/* Hero Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-950 p-6 text-white shadow-md relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                  <div className="shrink-0 flex items-center justify-center">
                    <GunungReadyLogo variant="badge" size="md" theme="dark" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                      <span>🏔️ Inisiatif Terbuka Komunitas Pegiat Alam Indonesia</span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      GunungReady: Platform Manajemen Kesiapan & Keselamatan Pendakian
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Misi utama GunungReady adalah menghentikan insiden pendaki tersesat, hipotermia fatal, dan cedera fisik akibat ransel kelebihan beban melalui edukasi berbasis data, panduan tektok terukur, dan transparansi portal SIMAKSI resmi.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                    Audit Kesiapan Fisik
                  </h5>
                  <p className="text-xs text-slate-500">
                    Kuis interaktif berbasis skor kesiapan kardiovaskular dan kelengkapan 10 esensial ransel.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white font-bold">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                    Modul Tektok 1-Day Terlengkap
                  </h5>
                  <p className="text-xs text-slate-500">
                    Katalog khusus gunung & bukit tektok Se-Pulau Jawa & Bali lengkap dengan kalkulator pace dan batas jam putar balik.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white font-bold">
                    <Users className="h-4 w-4" />
                  </div>
                  <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                    Integritas & Kontribusi Terbuka
                  </h5>
                  <p className="text-xs text-slate-500">
                    Didukung sistem GUIDE Admin untuk pembaruan rute, kontak SAR lokal, dan kebijakan taman nasional secara real-time.
                  </p>
                </div>
              </div>

              {/* Version & Technical Highlights */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Spesifikasi Teknis & Lisensi
                </h5>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Versi Rilis</span>
                    <strong className="text-slate-800">v2.6.4 (2026 Production)</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Arsitektur</span>
                    <strong className="text-slate-800">React + Vite + TypeScript</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Akses Luring</span>
                    <strong className="text-emerald-700">PWA & LocalStorage Cache</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Backsound System</span>
                    <strong className="text-slate-800">IndexedDB Audio Engine</strong>
                  </div>
                </div>
              </div>

              {/* Profil Informasi Pembuat Aplikasi GUNUNG READY */}
              <div className="rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50/90 via-teal-50/40 to-white p-5 shadow-sm space-y-3.5">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
                      <Home className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-800 block">
                        Profil Informasi Pembuat Aplikasi
                      </span>
                      <h5 className="font-extrabold text-slate-900 text-sm sm:text-base">
                        GUNUNG READY
                      </h5>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono border border-emerald-300">
                    Kreator Resmi
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  Informasi resmi pengembang dan inisiator platform <strong>GUNUNG READY</strong>:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {/* Pembuat Aplikasi: ND KREATIVA */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-emerald-200 shadow-2xs hover:border-emerald-400 transition-colors">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Home className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                        Pembuat Aplikasi
                      </span>
                      <strong className="text-slate-900 font-extrabold text-sm sm:text-base">
                        ND KREATIVA
                      </strong>
                    </div>
                  </div>

                  {/* Email Resmi: natadigitalkreativa@gmail.com */}
                  <a
                    href="mailto:natadigitalkreativa@gmail.com"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-teal-200 shadow-2xs hover:border-teal-400 hover:bg-teal-50/50 transition-all group cursor-pointer"
                    title="Kirim email ke ND KREATIVA"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider">
                        Email Kontak Resmi
                      </span>
                      <span className="text-slate-800 font-bold text-xs sm:text-sm truncate block group-hover:text-teal-900">
                        Email : <span className="underline decoration-teal-400/60 font-mono">natadigitalkreativa@gmail.com</span>
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Team Note */}
              <div className="text-center p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-slate-600 italic">
                  "Mencapai puncak adalah bonus, pulang ke rumah dengan selamat adalah tujuan utama."
                </p>
                <div className="mt-2 text-[11px] font-semibold text-slate-400">
                  Salam Lestari — ND KREATIVA & Tim Komunitas Pegiat Alam GunungReady
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 bg-slate-50 text-xs">
          <div className="text-slate-500 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>GunungReady Safety Platform © {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold transition-colors cursor-pointer text-xs"
            >
              Tutup Panduan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
