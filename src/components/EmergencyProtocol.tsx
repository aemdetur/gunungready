import React, { useState } from 'react';
import {
  ShieldAlert,
  ThermometerSnowflake,
  HeartPulse,
  Compass,
  PhoneCall,
  Volume2,
  CheckCircle,
  XCircle,
  Copy,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';
import { useData } from '../GUIDE/DataContext';

export const EmergencyProtocol: React.FC = () => {
  const { language, t, tr } = useLanguage();
  const { mountains } = useData();
  const [activeTab, setActiveTab] = useState<'hypothermia' | 'ams' | 'lost' | 'contacts'>('hypothermia');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopyPhone = async (phone: string, label: string) => {
    if (!(await copyToClipboard(phone))) return;
    setCopiedPhone(label);
    setTimeout(() => setCopiedPhone(null), 2500);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase tracking-wider">
          <span>Protokol Keselamatan Lapangan</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-teal-600">Wilderness First Aid (WFA)</span>
        </div>
        <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          SOP & Protokol Darurat Gunung
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed font-normal">
          Pedoman penanganan hipotermia, penyakit ketinggian (AMS), sinyal alpine SOS internasional, dan nomor darurat pos SAR terpadu di Indonesia.
        </p>

        {/* Tab Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('hypothermia')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold tracking-wide transition-all cursor-pointer ${
              activeTab === 'hypothermia'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <ThermometerSnowflake className="h-4 w-4" />
            <span>Hipotermia & Burrito Wrap</span>
          </button>

          <button
            onClick={() => setActiveTab('ams')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold tracking-wide transition-all cursor-pointer ${
              activeTab === 'ams'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <HeartPulse className="h-4 w-4" />
            <span>AMS (Sakit Ketinggian)</span>
          </button>

          <button
            onClick={() => setActiveTab('lost')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold tracking-wide transition-all cursor-pointer ${
              activeTab === 'lost'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Tersesat & Sinyal SOS</span>
          </button>

          <button
            onClick={() => setActiveTab('contacts')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold tracking-wide transition-all cursor-pointer ${
              activeTab === 'contacts'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            <PhoneCall className="h-4 w-4" />
            <span>Direktori SAR & Basecamp</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Hipotermia */}
      {activeTab === 'hypothermia' && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-rose-800 font-extrabold text-sm uppercase tracking-wide">
              <ShieldAlert className="h-5 w-5 text-rose-600" />
              <span>Hipotermia: Kondisi Darurat Medis Suhu Inti Tubuh &lt;35°C</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              Kombinasi pakaian basah akibat keringat/hujan, terpaan angin gunung kencang (wind chill factor), dan ketiadaan kalori memicu penurunan suhu tubuh drastis. Hipotermia dapat berakibat fatal dalam hitungan jam bila terlambat ditangani.
            </p>

            {/* Stadium Grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-2xs">
                <div className="font-bold text-amber-700 text-sm">Stadium 1 (Ringan: 35°C - 32°C)</div>
                <ul className="mt-2 space-y-1 text-slate-600">
                  <li>• Menggigil hebat tak terkontrol</li>
                  <li>• Ujung jari dan bibir membiru (sianosis)</li>
                  <li>• Masih sadar dan bisa diajak bicara</li>
                  <li>• Tindakan: Ganti pakaian basah, beri minuman hangat manis</li>
                </ul>
              </div>

              <div className="rounded-xl border border-orange-200 bg-white p-4 text-xs shadow-2xs">
                <div className="font-bold text-orange-700 text-sm">Stadium 2 (Sedang: 32°C - 28°C)</div>
                <ul className="mt-2 space-y-1 text-slate-600">
                  <li>• Menggigil mendadak berhenti</li>
                  <li>• Bicara melantur, cadel, disorientasi arah</li>
                  <li>• Gerakan motorik limbung (tersandung)</li>
                  <li>• Tindakan: Wajib segera buat bivak/tenda, Burrito Wrap</li>
                </ul>
              </div>

              <div className="rounded-xl border border-rose-200 bg-white p-4 text-xs shadow-2xs">
                <div className="font-bold text-rose-700 text-sm">Stadium 3 (Berat: &lt;28°C)</div>
                <ul className="mt-2 space-y-1 text-slate-600">
                  <li>• Penurunan kesadaran hingga koma</li>
                  <li>• Denyut nadi dan nafas sangat lemah</li>
                  <li>• Otot menjadi kaku (rigor)</li>
                  <li>• Tindakan: Evakuasi darurat SAR, jangan diguncang keras</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Burrito Wrap Visual Steps */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ThermometerSnowflake className="h-5 w-5 text-teal-600" />
              <span>Langkah Penyelamatan: Metode Burrito Wrap</span>
            </h3>
            <p className="mt-1 text-xs text-slate-500 font-normal">
              Teknik isolasi berlapis standar Wilderness Medicine untuk menghentikan pelepasan kalor tubuh.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold mb-2.5">
                  1
                </div>
                <div className="font-bold text-slate-900 text-sm">Ganti Pakaian Basah</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Buka semua pakaian basah korban seketika di dalam tenda tertutup. Ganti dengan pakaian kering berbulu (fleece) dan pakaikan kupluk wol.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold mb-2.5">
                  2
                </div>
                <div className="font-bold text-slate-900 text-sm">Isolasi Tanah Tebal</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Alasi dasar dengan minimal 2 lapis matras foil/spon untuk memutus konduksi dingin dari tanah savana.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold mb-2.5">
                  3
                </div>
                <div className="font-bold text-slate-900 text-sm">Kompres Hangat Aksila</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Isi botol dengan air hangat (bungkus kaos kaki agar tidak melepuh), letakkan di ketiak, selangkangan, dan dada korban.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-extrabold mb-2.5">
                  4
                </div>
                <div className="font-bold text-slate-900 text-sm">Bungkus Thermal Blanket</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Bungkus sleeping bag rapat-rapat menggunakan emergency thermal foil blanket dengan sisi perak menghadap ke dalam korban.
                </p>
              </div>
            </div>

            {/* Dos and Don'ts */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-4 border-t border-slate-100">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                <div className="font-bold text-emerald-900 flex items-center gap-1.5 mb-2 uppercase tracking-wide">
                  <CheckCircle className="h-4 w-4 text-emerald-700" />
                  <span>YANG HARUS DILAKUKAN (DO):</span>
                </div>
                <ul className="space-y-1 text-slate-700">
                  <li>• Masukkan korban ke dalam tenda secepat mungkin</li>
                  <li>• Berikan air manis hangat (madu / jahe / teh manis) jika korban masih sadar penuh</li>
                  <li>• Pantau pernapasan dan detak nadi secara berkala</li>
                </ul>
              </div>

              <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
                <div className="font-bold text-rose-900 flex items-center gap-1.5 mb-2 uppercase tracking-wide">
                  <XCircle className="h-4 w-4 text-rose-700" />
                  <span>LARANGAN FATAL (DON'T):</span>
                </div>
                <ul className="space-y-1 text-slate-700">
                  <li>• ❌ JANGAN berikan kopi pekat atau alkohol (vasodilatasi mempercepat hilangnya panas inti)</li>
                  <li>• ❌ JANGAN menggosok telapak tangan/kaki korban dengan kasar (bisa memicu serangan jantung aritmia)</li>
                  <li>• ❌ JANGAN memaksa korban yang menggigil parah untuk terus berjalan menembus badai</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: AMS */}
      {activeTab === 'ams' && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm uppercase tracking-wide">
              <HeartPulse className="h-5 w-5 text-emerald-700" />
              <span>Acute Mountain Sickness (AMS) & Gejala Ketinggian</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              Di atas ketinggian 2.400 mdpl, tekanan udara menurun dan molekul oksigen menjadi lebih renggang. Tubuh yang belum teraklimatisasi akan merespon dengan gejala sakit gunung akut.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="font-bold text-slate-900 text-sm">Gejala Umum AMS:</div>
                <ul className="mt-2 space-y-1.5 text-slate-600">
                  <li>• Sakit kepala berdenyut di pelipis atau belakang kepala</li>
                  <li>• Mual hebat, muntah, dan kehilangan nafsu makan sama sekali</li>
                  <li>• Kelelahan ekstrem yang tidak wajar di medan landai</li>
                  <li>• Pusing berputar saat berdiri mendadak</li>
                  <li>• Insomnia / tidak bisa tidur nyenyak di tenda</li>
                </ul>
              </div>

              <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="font-bold text-orange-900 text-sm">GOLDEN RULE KESELAMATAN GUNUNG:</div>
                  <p className="mt-2 text-orange-950 leading-relaxed font-medium">
                    "Puncak tidak akan kemana-mana. Jika gejala AMS tidak membaik dalam 6 jam atau memburuk menjadi sesak nafas (HAPE) / jalan sempoyongan (HACE), <strong className="text-rose-700">TURUN ELEVASI SECEPATNYA (Minimal 500 - 1000 meter)!</strong>"
                  </p>
                </div>
                <div className="mt-3 text-[11px] text-orange-800 font-bold uppercase tracking-wider">
                  Penurunan elevasi adalah obat paling mujarab dan instan untuk AMS.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Lost & SOS */}
      {activeTab === 'lost' && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-teal-900 font-extrabold text-sm uppercase tracking-wide">
              <Compass className="h-5 w-5 text-teal-700" />
              <span>Protokol S-T-O-P Saat Terpisah atau Tersesat di Gunung</span>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="text-2xl font-extrabold text-teal-700 mb-1">S</div>
                <div className="font-bold text-slate-900">STOP (Berhenti Seketika)</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Jangan panik dan jangan terus melangkah maju tanpa arah. Duduk dan atur napas hingga detak jantung tenang.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="text-2xl font-extrabold text-teal-700 mb-1">T</div>
                <div className="font-bold text-slate-900">THINK (Berpikir Jernih)</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Ingat tanda fisik terakhir yang Anda lewati (pos shelter, tanda pita pohon, aliran air, batu unik).
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="text-2xl font-extrabold text-teal-700 mb-1">O</div>
                <div className="font-bold text-slate-900">OBSERVE (Amati Sekitar)</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Cek sisa baterai, air, cadangan logistik, dan waktu menjelang matahari terbenam. Jangan pernah menuruni jurang air terjun!
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                <div className="text-2xl font-extrabold text-teal-700 mb-1">P</div>
                <div className="font-bold text-slate-900">PLAN (Rencana & Bivak)</div>
                <p className="mt-1 text-slate-600 leading-relaxed font-normal">
                  Jika hari mulai gelap, buat perlindungan darurat di tempat terbuka agar mudah terdeteksi helikopter atau tim SAR darat.
                </p>
              </div>
            </div>

            {/* Alpine SOS Standard */}
            <div className="mt-6 rounded-2xl border border-teal-200 bg-white p-5 shadow-2xs">
              <div className="font-extrabold text-slate-900 flex items-center gap-2">
                <Volume2 className="h-5 w-5 text-teal-700" />
                <span>Standar Internasional Sinyal Peluit Darurat (Alpine Distress Signal)</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                Tiup peluit sebanyak <strong className="text-teal-900">6 kali berturut-turut dalam 1 menit</strong> (tiup tiap 10 detik sekali). Kemudian <strong className="text-teal-900">jeda diam selama 1 menit penuh</strong> untuk mendengarkan balasan suara dari regu pencari, lalu ulangi siklus tersebut secara konsisten.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Contacts Directory */}
      {activeTab === 'contacts' && (
        <div className="mt-8 space-y-6">
          {/* National Hotlines */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 text-center shadow-xs">
              <div className="text-xs text-orange-800 font-bold uppercase tracking-wider">BASARNAS (Pencarian & Pertolongan)</div>
              <div className="text-3xl font-extrabold text-orange-950 mt-1 tabular-nums">115</div>
              <button
                onClick={() => handleCopyPhone('115', 'BASARNAS')}
                className="mt-2 text-xs font-bold text-orange-700 hover:underline cursor-pointer"
              >
                {copiedPhone === 'BASARNAS' ? 'Tersalin!' : 'Salin Nomor Panggilan'}
              </button>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 text-center shadow-xs">
              <div className="text-xs text-teal-800 font-bold uppercase tracking-wider">Panggilan Darurat Terpadu</div>
              <div className="text-3xl font-extrabold text-teal-950 mt-1 tabular-nums">112</div>
              <button
                onClick={() => handleCopyPhone('112', '112')}
                className="mt-2 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
              >
                {copiedPhone === '112' ? 'Tersalin!' : 'Salin Nomor Panggilan'}
              </button>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center shadow-xs">
              <div className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Palang Merah Indonesia (PMI)</div>
              <div className="text-3xl font-extrabold text-emerald-950 mt-1 tabular-nums">021-7992325</div>
              <button
                onClick={() => handleCopyPhone('021-7992325', 'PMI')}
                className="mt-2 text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
              >
                {copiedPhone === 'PMI' ? 'Tersalin!' : 'Salin Nomor Panggilan'}
              </button>
            </div>
          </div>

          {/* Local Basecamp & SAR List per Mountain */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-extrabold text-slate-900 mb-4">
              Direktori Pos Basecamp & SAR Lokal Gunung Indonesia
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mountains.map(mountain => (
                <div
                  key={mountain.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                    <span className="font-bold text-slate-900 text-sm">{mountain.name}</span>
                    <span className="text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full font-bold tabular-nums">{mountain.elevation} mdpl</span>
                  </div>

                  <div className="space-y-1.5 text-slate-700 font-normal">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Posko / Basecamp:</span>
                      <span className="font-semibold text-slate-900">{mountain.emergencyContact.basecampName}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Telepon Basecamp:</span>
                      <button
                        onClick={() => handleCopyPhone(mountain.emergencyContact.phone, mountain.id)}
                        className="font-bold text-orange-700 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{mountain.emergencyContact.phone}</span>
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">SAR Lokal:</span>
                      <span className="text-slate-800">{mountain.emergencyContact.sarLocal}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">RS Rujukan:</span>
                      <span className="text-slate-800">{mountain.emergencyContact.nearestHospital}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
