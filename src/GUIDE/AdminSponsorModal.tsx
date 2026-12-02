import React, { useState, useEffect } from 'react';
import { Sponsor } from '../data/sponsors';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import { X, Check, Award, Upload, Image, ExternalLink, Sparkles } from 'lucide-react';

interface AdminSponsorModalProps {
  sponsor: Sponsor | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (sponsor: Sponsor) => void;
}

export const AdminSponsorModal: React.FC<AdminSponsorModalProps> = ({
  sponsor,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const isEdit = !!sponsor;

  const [formData, setFormData] = useState<Sponsor>(() => {
    if (sponsor) return JSON.parse(JSON.stringify(sponsor));
    return {
      id: `sponsor-${Date.now()}`,
      name: '',
      logo: '',
      url: '',
      category: 'Official Partner',
      isActive: true,
      order: 1
    };
  });

  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (sponsor) {
      setFormData(JSON.parse(JSON.stringify(sponsor)));
    } else {
      setFormData({
        id: `sponsor-${Date.now()}`,
        name: '',
        logo: '',
        url: '',
        category: 'Official Partner',
        isActive: true,
        order: 1
      });
    }
    setUploadError(null);
  }, [sponsor, isOpen]);

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isImageFile(file)) {
      setUploadError('Berkas harus berupa gambar (PNG transparan, SVG, JPG, WebP, dll).');
      return;
    }

    try {
      setIsUploading(true);
      setUploadError(null);
      // Resize logo to max 400x200 with 0.85 quality for sharp look and small footprint
      const dataUrl = await resizeImageFileToBase64(file, 400, 200, 0.85);
      setFormData(prev => ({ ...prev, logo: dataUrl }));
    } catch (err: any) {
      setUploadError(err.message || 'Gagal memproses gambar logo.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setUploadError('Nama sponsor / brand wajib diisi.');
      return;
    }
    if (!formData.logo.trim()) {
      setUploadError('Logo sponsor wajib diunggah atau diisi URL gambarnya.');
      return;
    }

    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white font-brand">
                {isEdit ? 'Edit Sponsor & Mitra' : 'Tambah Sponsor / Mitra Baru'}
              </h3>
              <p className="text-xs text-slate-400">
                Logo akan ditampilkan di halaman beranda bawah kartu statistik
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
          {uploadError && (
            <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs">
              {uploadError}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Nama Sponsor / Brand <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Contoh: EIGER Tropical Adventure"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-white font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Category & Order */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Kategori Kolaborasi</label>
              <select
                value={formData.category || 'Official Partner'}
                onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-medium focus:border-amber-500 focus:outline-none"
              >
                <option value="Official Partner">Official Partner</option>
                <option value="Equipment Partner">Equipment Partner</option>
                <option value="Supported By">Supported By</option>
                <option value="Community Partner">Community Partner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Nomor Urutan Tampil</label>
              <input
                type="number"
                min={1}
                max={99}
                value={formData.order || 1}
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Website Link */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Tautan Website / Toko (Opsional)
            </label>
            <div className="relative">
              <input
                type="url"
                value={formData.url || ''}
                onChange={e => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://eigeradventure.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none pl-9 font-mono text-xs"
              />
              <ExternalLink className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Pengunjung dapat mengklik logo untuk membuka link ini di tab baru.
            </p>
          </div>

          {/* Logo Upload & URL */}
          <div className="space-y-2 pt-1 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-300">
                Logo Sponsor <span className="text-rose-400">*</span>
              </label>
              <span className="text-[10px] text-emerald-400 font-mono">
                Disarankan PNG Transparan / SVG
              </span>
            </div>

            {/* Upload Button */}
            <div className="flex items-center gap-2">
              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-amber-500/50 bg-amber-950/20 hover:bg-amber-950/40 text-amber-300 text-xs font-bold cursor-pointer transition-all">
                <Upload className="h-4 w-4" />
                <span>{isUploading ? 'Mengoptimasi...' : 'Pilih Berkas Gambar Logo'}</span>
                <input
                  type="file"
                  accept={IMAGE_INPUT_ACCEPT}
                  className="hidden"
                  onChange={handleImageFileChange}
                  disabled={isUploading}
                />
              </label>
            </div>

            {/* Direct URL input fallback */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-400 whitespace-nowrap">atau URL:</span>
              <input
                type="text"
                value={formData.logo}
                onChange={e => setFormData({ ...formData, logo: e.target.value })}
                placeholder="/images/sponsors/nama-logo.svg atau https://..."
                className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white font-mono placeholder-slate-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Live Logo Preview with exact proportional fit */}
            {formData.logo && (
              <div className="mt-3 p-3 rounded-2xl bg-[#061811] border border-emerald-500/30 flex flex-col items-center justify-center gap-2">
                <span className="text-[10px] font-mono text-emerald-400/80 uppercase tracking-wider">
                  Pratinjau Tampilan di Beranda:
                </span>
                <div className="h-12 w-full max-w-[200px] flex items-center justify-center p-2 rounded-xl bg-black/40 border border-white/5">
                  <img
                    src={formData.logo}
                    alt={formData.name || 'Preview Logo'}
                    className="h-8 sm:h-10 w-auto max-w-[150px] object-contain"
                    onError={() => setUploadError('URL gambar tidak valid atau tidak dapat dimuat.')}
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  Logo akan otomatis disesuaikan secara proporsional tanpa terdistorsi.
                </span>
              </div>
            )}
          </div>

          {/* Active Status Toggle */}
          <div className="pt-2 border-t border-slate-800">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer hover:border-slate-700">
              <div>
                <div className="text-xs font-bold text-white">Status Tayang di Publik</div>
                <div className="text-[11px] text-slate-400">
                  Tampilkan logo ini pada banner sponsor di bawah kartu statistik beranda
                </div>
              </div>
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                className="h-4 w-4 rounded accent-emerald-500 cursor-pointer"
              />
            </label>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs cursor-pointer transition-colors text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-md cursor-pointer transition-all disabled:opacity-50"
            >
              <Check className="h-4 w-4 stroke-[3]" />
              <span>{isEdit ? 'Simpan Perubahan' : 'Tambahkan Sponsor'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
