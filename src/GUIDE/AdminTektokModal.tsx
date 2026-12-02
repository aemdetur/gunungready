import React, { useState, useRef, useEffect } from 'react';
import { TektokMountain } from '../data/tektokMountains';
import {
  X,
  Check,
  Zap,
  Image as ImageIcon,
  Clock,
  MapPin,
  DollarSign,
  Award,
  Upload,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import { getCustomPhoto, saveCustomPhoto } from './DataContext';

interface AdminTektokModalProps {
  tektok: TektokMountain | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (tektok: TektokMountain) => void;
}

export const AdminTektokModal: React.FC<AdminTektokModalProps> = ({
  tektok,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const isEdit = !!tektok;

  const [formData, setFormData] = useState<TektokMountain>(() => {
    if (tektok) {
      const cloned = JSON.parse(JSON.stringify(tektok));
      const custom = getCustomPhoto(tektok.id);
      if (custom) cloned.image = custom;
      return cloned;
    }
    return {
      id: `tektok-${Date.now()}`,
      name: '',
      elevation: 1500,
      region: 'Jawa Barat & Banten',
      city: '',
      difficulty: 'Pemula (Mudah)',
      trailName: 'Jalur Resmi Tektok',
      roundTripDistanceKm: 5.0,
      avgTimeRoundTripHours: 3.5,
      elevationGainMeters: 450,
      recommendedStartTime: '06:00 Pagi',
      turnaroundTime: '14:00 Siang',
      waterAndWarung: 'Banyak Warung di Jalur',
      simaksiType: 'On-site Langsung di Basecamp',
      ticketPriceEst: 'Rp 15.000 / orang',
      highlights: ['Panorama Indah', 'Jalur Teduh', 'Cocok Pemula', 'Warung Jalur'],
      tektokGearTips: 'Bawa daypack 10-15L, air 1.5L, sepatu bertapak grip, dan ponco hujan.',
      description: 'Jalur pendakian tektok 1-day yang menyenangkan dan ramah untuk pemanasan.',
      image: '/images/mountains/munara.jpg'
    };
  });

  // Keep formData in sync whenever modal opens or active mountain changes
  useEffect(() => {
    if (tektok) {
      const cloned: TektokMountain = JSON.parse(JSON.stringify(tektok));
      const custom = getCustomPhoto(tektok.id);
      if (custom) cloned.image = custom;
      setFormData(cloned);
    } else {
      setFormData({
        id: `tektok-${Date.now()}`,
        name: '',
        elevation: 1500,
        region: 'Jawa Barat & Banten',
        city: '',
        difficulty: 'Pemula (Mudah)',
        trailName: 'Jalur Resmi Tektok',
        roundTripDistanceKm: 5.0,
        avgTimeRoundTripHours: 3.5,
        elevationGainMeters: 450,
        recommendedStartTime: '06:00 Pagi',
        turnaroundTime: '14:00 Siang',
        waterAndWarung: 'Banyak Warung di Jalur',
        simaksiType: 'On-site Langsung di Basecamp',
        ticketPriceEst: 'Rp 15.000 / orang',
        highlights: ['Panorama Indah', 'Jalur Teduh', 'Cocok Pemula', 'Warung Jalur'],
        tektokGearTips: 'Bawa daypack 10-15L, air 1.5L, sepatu bertapak grip, dan ponco hujan.',
        description: 'Jalur pendakian tektok 1-day yang menyenangkan dan ramah untuk pemanasan.',
        image: '/images/mountains/munara.jpg'
      });
    }
    setUploadError(null);
    setUploadSuccess(null);
  }, [tektok, isOpen]);

  const [highlightInput, setHighlightInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isImageFile(file)) {
      setUploadError('Berkas yang dipilih harus berupa file gambar (JPG, PNG, WebP, GIF, SVG, AVIF, HEIC, dll).');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setUploadError('Ukuran berkas terlalu besar (maksimal 25MB).');
      return;
    }

    try {
      setIsUploading(true);
      setUploadError(null);
      setUploadSuccess(null);
      const targetId = (tektok && tektok.id) || formData.id;
      const optimizedDataUrl = await resizeImageFileToBase64(file, 720, 480, 0.72);
      saveCustomPhoto(targetId, optimizedDataUrl);
      const updatedTektok = { ...formData, id: targetId, image: optimizedDataUrl };
      setFormData(updatedTektok);
      onSave(updatedTektok);
      setUploadSuccess(`Gambar "${file.name}" berhasil dikompres & langsung tersimpan!`);
      setTimeout(() => setUploadSuccess(null), 5000);
    } catch (err: any) {
      setUploadError(err.message || 'Gagal memproses berkas gambar.');
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleAddHighlight = () => {
    if (!highlightInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      highlights: [...prev.highlights, highlightInput.trim()]
    }));
    setHighlightInput('');
  };

  const handleRemoveHighlight = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    if (formData.image && formData.image.startsWith('data:')) {
      saveCustomPhoto(formData.id, formData.image);
    }
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white font-brand">
                {isEdit ? `Edit Tektok: ${formData.name}` : 'Tambah Gunung Tektok 1-Day'}
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Data pendakian satu hari tanpa bermalam (zero camping)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">ID Slug</label>
              <input
                type="text"
                required
                disabled={isEdit}
                value={formData.id}
                onChange={e => setFormData({ ...formData, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono disabled:opacity-50"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-300 mb-1">Nama Gunung</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Gunung Kencana"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Ketinggian (mdpl)</label>
              <input
                type="number"
                required
                value={formData.elevation}
                onChange={e => setFormData({ ...formData, elevation: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Wilayah / Region</label>
              <select
                value={formData.region}
                onChange={e => setFormData({ ...formData, region: e.target.value as any })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                <option value="Jawa Barat & Banten">Jawa Barat & Banten</option>
                <option value="Jawa Tengah & DIY">Jawa Tengah & DIY</option>
                <option value="Jawa Timur">Jawa Timur</option>
                <option value="Pulau Bali">Pulau Bali</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Kota / Kabupaten</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                placeholder="Contoh: Cisarua, Bogor"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              />
            </div>
          </div>

          {/* Section: Trail Specs */}
          <div className="pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Jarak PP (km)</label>
              <input
                type="number"
                step="0.1"
                value={formData.roundTripDistanceKm}
                onChange={e => setFormData({ ...formData, roundTripDistanceKm: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Estimasi Jam PP</label>
              <input
                type="number"
                step="0.5"
                value={formData.avgTimeRoundTripHours}
                onChange={e => setFormData({ ...formData, avgTimeRoundTripHours: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Elevasi Naik (m)</label>
              <input
                type="number"
                value={formData.elevationGainMeters}
                onChange={e => setFormData({ ...formData, elevationGainMeters: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tingkat Kesulitan</label>
              <select
                value={formData.difficulty}
                onChange={e => setFormData({ ...formData, difficulty: e.target.value as any })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-semibold"
              >
                <option value="Pemula (Mudah)">Pemula (Mudah)</option>
                <option value="Menengah (Sedang)">Menengah (Sedang)</option>
                <option value="Mahir (Tantangan)">Mahir (Tantangan)</option>
                <option value="Ekstrem (Teknikal)">Ekstrem (Teknikal)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Rekomendasi Start</label>
              <input
                type="text"
                value={formData.recommendedStartTime}
                onChange={e => setFormData({ ...formData, recommendedStartTime: e.target.value })}
                placeholder="06:00 Pagi"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Batas Putar Balik</label>
              <input
                type="text"
                value={formData.turnaroundTime}
                onChange={e => setFormData({ ...formData, turnaroundTime: e.target.value })}
                placeholder="14:00 Siang"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Warung & Air</label>
              <select
                value={formData.waterAndWarung}
                onChange={e => setFormData({ ...formData, waterAndWarung: e.target.value as any })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white"
              >
                <option value="Banyak Warung di Jalur">Banyak Warung di Jalur</option>
                <option value="Ada di Pos Tertentu">Ada di Pos Tertentu</option>
                <option value="Tidak Ada (Wajib Bawa Mandiri)">Tidak Ada (Wajib Bawa Mandiri)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Estimasi Tiket</label>
              <input
                type="text"
                value={formData.ticketPriceEst}
                onChange={e => setFormData({ ...formData, ticketPriceEst: e.target.value })}
                placeholder="Rp 15.000 / orang"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white"
              />
            </div>
          </div>

          {/* Section: Image & Description */}
          {/* Section: Gambar Tektok & Fitur Upload */}
          <div className="pt-4 border-t border-slate-800 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <label className="block text-xs font-bold text-slate-200">
                  Foto Tampilan Gunung Tektok
                </label>
                <span className="text-[11px] text-slate-400 font-mono">
                  {formData.image?.startsWith('data:') ? '✅ Foto Custom Terunggah' : '🌐 URL / Path Sistem'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  title="Klik untuk ganti foto gunung tektok"
                  className="sm:col-span-5 relative h-36 rounded-xl overflow-hidden border border-slate-700 bg-black/60 group cursor-pointer shadow-inner"
                >
                  <img
                    src={formData.image || '/images/mountains/munara.jpg'}
                    alt={formData.name || 'Preview Tektok'}
                    className="h-full w-full object-cover filter brightness-95 transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/mountains/munara.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/25 opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/70 px-2 py-0.5 rounded-full border border-amber-500/30">
                        {formData.image?.startsWith('data:') ? 'File Upload' : 'URL Image'}
                      </span>
                      <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Upload className="h-2.5 w-2.5" /> Ganti
                      </span>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white truncate font-brand drop-shadow-md">
                        {formData.name || 'Pratinjau Foto Tektok'}
                      </div>
                      <p className="text-[10px] text-slate-300">
                        Klik untuk memilih foto baru dari perangkat
                      </p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2.5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={IMAGE_INPUT_ACCEPT}
                    onChange={handleImageFileChange}
                    className="hidden"
                  />

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Upload className="h-3.5 w-3.5 text-amber-400" />
                      <span>Ganti Gambar Gunung Yang Belum Sesuai</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Mendukung semua format gambar (JPG, PNG, WebP, GIF, SVG, AVIF, HEIC, dll). Foto otomatis dikompres ringan (25-50KB) dan tersimpan.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-950/50 transition-all cursor-pointer font-brand hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                    >
                      {isUploading ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin text-slate-950" />
                          <span>Mengunggah...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 stroke-[2.5]" />
                          <span>Upload Gambar Baru</span>
                        </>
                      )}
                    </button>

                    {formData.image?.startsWith('data:') && (
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, image: tektok?.image || '/images/mountains/munara.jpg' })}
                        title="Kembalikan ke gambar asal"
                        className="px-2.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 text-xs transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>

                  {uploadSuccess && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-1.5 rounded-lg">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{uploadSuccess}</span>
                    </div>
                  )}
                  {uploadError && (
                    <div className="flex items-center gap-1.5 text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 px-2.5 py-1.5 rounded-lg">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <span>{uploadError}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* URL Input with Upload Button */}
              <div className="pt-3 border-t border-slate-800/80">
                <label className="block text-xs font-bold text-slate-200 mb-1.5">
                  URL / Tautan Gambar Gunung Tektok:
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={formData.image}
                      onChange={e => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/images/mountains/... atau https://..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white font-mono placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-amber-500/50 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all shrink-0"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Berkas</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Ketik URL eksternal atau klik <strong>Upload Berkas</strong> untuk mengganti foto gunung yang belum sesuai.
                </p>
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Deskripsi Singkat</label>
              <textarea
                rows={2}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tips Gear Khusus Tektok</label>
              <input
                type="text"
                value={formData.tektokGearTips}
                onChange={e => setFormData({ ...formData, tektokGearTips: e.target.value })}
                placeholder="Contoh: Bawa daypack 10-15L, air 1.5L..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white"
              />
            </div>
          </div>

          {/* Section: Highlights */}
          <div className="pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Keunggulan & Daya Tarik (Highlights)
            </h4>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={highlightInput}
                onChange={e => setHighlightInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddHighlight(); } }}
                placeholder="Tambah keunggulan jalur..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
              />
              <button
                type="button"
                onClick={handleAddHighlight}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                + Tambah
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {formData.highlights.map((h, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-amber-300"
                >
                  <span>{h}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveHighlight(i)}
                    className="text-rose-400 hover:text-rose-200 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-800 bg-slate-950/80 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold text-xs cursor-pointer text-center"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Check className="h-4 w-4 stroke-[3]" />
            <span>{isEdit ? 'Simpan Perubahan' : 'Tambahkan Tektok'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
