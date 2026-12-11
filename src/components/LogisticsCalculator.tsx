import React, { useState } from 'react';
import {
  Utensils,
  Droplet,
  Flame,
  Users,
  Calendar,
  Share2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';

export const LogisticsCalculator: React.FC = () => {
  const { language, t, tr } = useLanguage();
  const [teamSize, setTeamSize] = useState<number>(4);
  const [durationDays, setDurationDays] = useState<number>(3); // 3 hari 2 malam
  const [trailIntensity, setTrailIntensity] = useState<'sedang' | 'berat' | 'ekstrem'>('berat');
  const [waterAvailability, setWaterAvailability] = useState<'melimpah' | 'terbatas' | 'kering'>('terbatas');
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  // Calculations
  const dailyWaterPerPersonLiters =
    trailIntensity === 'sedang' ? 3.5 : trailIntensity === 'berat' ? 4.5 : 5.0;

  const totalWaterTeamLiters = Math.round(teamSize * dailyWaterPerPersonLiters * durationDays);
  const waterCarryFromBasecampLiters =
    waterAvailability === 'melimpah'
      ? Math.round(teamSize * 3.0)
      : waterAvailability === 'terbatas'
      ? Math.round(teamSize * dailyWaterPerPersonLiters * 1.5)
      : totalWaterTeamLiters;

  const dailyCaloriesPerPerson =
    trailIntensity === 'sedang' ? 3200 : trailIntensity === 'berat' ? 3800 : 4400;

  const totalCaloriesTeam = dailyCaloriesPerPerson * teamSize * durationDays;

  const dailyBoilingLiters = teamSize * 2.2;
  const totalBoilingLiters = dailyBoilingLiters * durationDays;
  const gasCanistersNeeded = Math.max(1, Math.ceil(totalBoilingLiters / 16) + 1);

  const handleCopyLogistics = async () => {
    const text = `🥫 *GUNUNGREADY - ESTIMASI LOGISTIK & SUMBER DAYA TIM*
Rombongan: ${teamSize} Orang · Durasi: ${durationDays} Hari (${durationDays - 1} Malam)
Intensitas Jalur: ${trailIntensity.toUpperCase()} · Sumber Air Gunung: ${waterAvailability.toUpperCase()}

💧 *MANAJEMEN AIR MINUM:*
• Kebutuhan harian per pendaki: ${dailyWaterPerPersonLiters} Liter/hari
• Wajib dibawa dari basecamp: Minimal ${waterCarryFromBasecampLiters} Liter total tim
• Cadangan darurat utuh: ${teamSize * 1} Liter

🔥 *ENERGI & BAHAN BAKAR MASAK:*
• Kebutuhan kalori: ${dailyCaloriesPerPerson.toLocaleString('id-ID')} kkal / orang / hari
• Bahan bakar: Minimal ${gasCanistersNeeded} tabung gas kaleng/canister (sudah termasuk 1 tabung cadangan darurat)

🍚 *REKOMENDASI BELANJA LOGISTIK PRAKTIS:*
- Karbohidrat Kompleks: Beras/nasi instan, oatmeal, kentang kering
- Protein Tahan Lama: Abon sapi, rendang vakum, sarden kaleng, telur asin
- Fast Energy & Elektrolit: Dark chocolate, madu sachet, pisang, bubuk oralit
- Penghangat: Jahe instan, teh celup, gula merah aren

_Dihitung via GunungReady Logistics & Calorie Engine._`;

    if (!(await copyToClipboard(text))) return;
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
          <span>Manajemen Konsumsi & Kalori</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-teal-600">Hidrasi Rombongan</span>
        </div>
        <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Kalkulator Logistik, Kalori & Suplai Air
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Hindari kehabisan air dan "bonking" (kehabisan kalori glukosa otot di tengah tanjakan terjal). Hitung kebutuhan logistik riil berdasarkan jumlah personil, lama hari pendakian, dan ketersediaan mata air di jalur.
        </p>
      </div>

      {/* Inputs Matrix */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Team Size */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Users className="h-4 w-4 text-emerald-600" />
              <span>Jumlah Anggota Tim:</span>
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="12"
                value={teamSize}
                onChange={e => setTeamSize(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <span className="w-12 text-center rounded-xl border border-slate-300 bg-slate-50 py-1.5 text-base font-extrabold text-slate-900 tabular-nums">
                {teamSize}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Personil pendaki</div>
          </div>

          {/* Duration in Days */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-teal-600" />
              <span>Durasi Pendakian:</span>
            </label>
            <select
              value={durationDays}
              onChange={e => setDurationDays(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              <option value="1">1 Hari (Tek-Tok / Seharian)</option>
              <option value="2">2 Hari 1 Malam (Standar)</option>
              <option value="3">3 Hari 2 Malam (Ekspedisi Sedang)</option>
              <option value="4">4 Hari 3 Malam (Ekspedisi Panjang)</option>
            </select>
            <div className="text-[11px] text-slate-500 mt-1">{durationDays - 1} malam berkemah</div>
          </div>

          {/* Trail Intensity */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-orange-600" />
              <span>Intensitas Tanjakan:</span>
            </label>
            <select
              value={trailIntensity}
              onChange={e => setTrailIntensity(e.target.value as any)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              <option value="sedang">Sedang (Jalur bertangga/landai)</option>
              <option value="berat">Berat (Lereng curam & berbatu)</option>
              <option value="ekstrem">Ekstrem (Pasir summit / jurang)</option>
            </select>
            <div className="text-[11px] text-slate-500 mt-1">Mempengaruhi pembakaran kalori</div>
          </div>

          {/* Water Availability */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
              <Droplet className="h-4 w-4 text-sky-600" />
              <span>Sumber Air di Jalur:</span>
            </label>
            <select
              value={waterAvailability}
              onChange={e => setWaterAvailability(e.target.value as any)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              <option value="melimpah">Melimpah (Ada di Pos/Danau)</option>
              <option value="terbatas">Terbatas (Hanya 1 titik pos)</option>
              <option value="kering">Tidak Ada (Wajib pikul total)</option>
            </select>
            <div className="text-[11px] text-slate-500 mt-1">Penentu beban air dari basecamp</div>
          </div>
        </div>
      </div>

      {/* Results Dashboard Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Water Card */}
        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between text-xs text-teal-800 uppercase tracking-wider font-bold">
              <span>Alokasi Kebutuhan Air</span>
              <Droplet className="h-5 w-5 text-teal-600" />
            </div>

            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-950 tabular-nums">
                {dailyWaterPerPersonLiters}{' '}
                <span className="text-lg font-normal text-teal-700">L / org / hari</span>
              </div>
              <div className="text-xs text-teal-800 mt-1">
                Total trip tim: <strong className="text-teal-950 tabular-nums">{totalWaterTeamLiters} Liter</strong>
              </div>
            </div>

            <div className="mt-5 space-y-2 rounded-xl bg-white p-3.5 text-xs border border-teal-100 shadow-2xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Pikul dari Basecamp:</span>
                <span className="font-extrabold text-teal-800 tabular-nums">{waterCarryFromBasecampLiters} L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Hidrasi Jalan per Pendaki:</span>
                <span className="font-semibold text-slate-900 tabular-nums">±2.5 Liter</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Masak & Seduhan Malam:</span>
                <span className="font-semibold text-slate-900 tabular-nums">±1.2 Liter</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-1.5">
                <span className="text-rose-700 font-bold">Cadangan Darurat Utuh:</span>
                <span className="font-extrabold text-rose-700 tabular-nums">1.0 Liter</span>
              </div>
            </div>
          </div>

          {waterAvailability === 'kering' && (
            <div className="mt-4 rounded-xl bg-orange-100/80 border border-orange-300 p-3 text-[11px] text-orange-950 flex items-start gap-1.5">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-orange-700" />
              <span>Jalur tanpa sumber air! Setiap anggota wajib membagi beban minimal {Math.round(waterCarryFromBasecampLiters / teamSize)} Liter dari basecamp.</span>
            </div>
          )}
        </div>

        {/* Calories Card */}
        <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between text-xs text-orange-800 uppercase tracking-wider font-bold">
              <span>Target Asupan Kalori</span>
              <Flame className="h-5 w-5 text-orange-600" />
            </div>

            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-orange-950 tabular-nums">
                {dailyCaloriesPerPerson.toLocaleString('id-ID')}{' '}
                <span className="text-lg font-normal text-orange-700">kkal / hari</span>
              </div>
              <div className="text-xs text-orange-800 mt-1">
                Total energi tim: <strong className="text-orange-950 tabular-nums">{totalCaloriesTeam.toLocaleString('id-ID')} kkal</strong>
              </div>
            </div>

            {/* Macronutrient breakdown */}
            <div className="mt-5 space-y-2 rounded-xl bg-white p-3.5 text-xs border border-orange-100 shadow-2xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Karbohidrat Kompleks (60%):</span>
                <span className="font-bold text-slate-900">Nasi, Oat, Roti</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Protein Padat (20%):</span>
                <span className="font-bold text-slate-900">Abon, Rendang, Telur</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Lemak Sehat (20%):</span>
                <span className="font-bold text-slate-900">Kacang, Cokelat Hitam</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-1.5">
                <span className="text-emerald-700 font-bold">Glukosa Darurat Jalur:</span>
                <span className="font-bold text-emerald-800">Madu & Kurma</span>
              </div>
            </div>
          </div>

          <div className="mt-4 text-[11px] text-orange-900 leading-relaxed font-normal">
            💡 Pada suhu beku & elevasi tinggi, tubuh membakar kalori 30% lebih cepat hanya untuk mempertahankan suhu homeostasis organ vital.
          </div>
        </div>

        {/* Cooking Gas & Stove Card */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between text-xs text-emerald-800 uppercase tracking-wider font-bold">
              <span>Bahan Bakar & Kompor</span>
              <Utensils className="h-5 w-5 text-emerald-600" />
            </div>

            <div className="mt-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tabular-nums">
                {gasCanistersNeeded}{' '}
                <span className="text-lg font-normal text-emerald-700">Tabung Gas</span>
              </div>
              <div className="text-xs text-emerald-800 mt-1">
                Format: Canister 230g / Hi-Cook kaleng
              </div>
            </div>

            <div className="mt-5 space-y-2 rounded-xl bg-white p-3.5 text-xs border border-emerald-100 shadow-2xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Rekomendasi Kompor:</span>
                <span className="font-bold text-slate-900">Minimal 2 Unit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Rebusan Air:</span>
                <span className="font-bold text-slate-900 tabular-nums">±{Math.round(totalBoilingLiters)} Liter</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-1.5">
                <span className="text-orange-700 font-bold">Cadangan Tabung Darurat:</span>
                <span className="font-extrabold text-orange-700">1 Tabung Utuh</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={handleCopyLogistics}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer shadow-xs"
            >
              <Share2 className="h-4 w-4" />
              <span>{copiedNotification ? 'Tersalin ke Clipboard!' : 'Salin Daftar Belanja Logistik'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Practical Menu Guide */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <span>Panduan Menu Logistik Cepat Saji Gunung (Zero Ribet)</span>
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Menu yang efisien menghemat gas, tidak meninggalkan banyak limbah minyak di nesting, dan ramah lingkungan.
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="font-bold text-emerald-800 uppercase tracking-wider text-[11px]">
              Menu Sarapan & Pagi (Cepat & Hangat)
            </div>
            <ul className="mt-2 space-y-1.5 text-slate-700">
              <li>• Oatmeal instan dicampur kismis, chia seed, dan susu bubuk</li>
              <li>• Roti gandum selai kacang padat energi</li>
              <li>• Seduhan jahe merah hangat atau teh tubruk gula aren</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="font-bold text-teal-800 uppercase tracking-wider text-[11px]">
              Snack Jalan & Siang (Tanpa Nyalakan Kompor)
            </div>
            <ul className="mt-2 space-y-1.5 text-slate-700">
              <li>• Trail mix: Kacang almond, mete, kismis, cokelat batangan</li>
              <li>• Telur rebus asin dan lontong/nasi bungkus hari pertama</li>
              <li>• Madu sachet murni dikonsumsi saat nafas mulai ngos-ngosan</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="font-bold text-orange-800 uppercase tracking-wider text-[11px]">
              Makan Malam di Tenda (Pemulihan Glikogen Otot)
            </div>
            <ul className="mt-2 space-y-1.5 text-slate-700">
              <li>• Nasi putih hangat dipadu rendang sapi vakum atau abon daging</li>
              <li>• Sup kuah hangat baso sapi dan sayuran kering wortel</li>
              <li>• Cokelat panas kental sebelum masuk ke dalam sleeping bag</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
