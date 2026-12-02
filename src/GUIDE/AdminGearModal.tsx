import React, { useState } from 'react';
import { GearItem } from '../data/gearData';
import { X, Check, Scale, ShieldCheck, Users } from 'lucide-react';

interface AdminGearModalProps {
  item: GearItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: GearItem) => void;
}

export const AdminGearModal: React.FC<AdminGearModalProps> = ({
  item,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const isEdit = !!item;

  const [formData, setFormData] = useState<GearItem>(() => {
    if (item) return JSON.parse(JSON.stringify(item));
    return {
      id: `gear-${Date.now()}`,
      name: '',
      category: 'shelter',
      categoryLabel: 'Shelter & Tempat Tidur',
      weightGrams: 500,
      isEssential: true,
      isTeamGear: false,
      tip: ''
    };
  });

  const categoryLabels: Record<GearItem['category'], string> = {
    shelter: 'Shelter & Tempat Tidur',
    clothing: 'Pakaian & Sistem Layering',
    cooking: 'Memasak & Konsumsi',
    navigation: 'Navigasi & Pencahayaan',
    firstaid: 'P3K & Perlengkapan Darurat',
    hygiene: 'Higienitas & Kebersihan'
  };

  const handleCategoryChange = (cat: GearItem['category']) => {
    setFormData({
      ...formData,
      category: cat,
      categoryLabel: categoryLabels[cat]
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white font-brand">
                {isEdit ? 'Edit Item Ransel' : 'Tambah Perlengkapan Ransel'}
              </h3>
              <p className="text-xs text-slate-400">
                Kalkulator beban gram dan checklist standar keselamatan
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Nama Perlengkapan</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Contoh: Jaket Hardshell Waterproof"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-semibold focus:border-teal-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Kategori</label>
              <select
                value={formData.category}
                onChange={e => handleCategoryChange(e.target.value as any)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-teal-500"
              >
                <option value="shelter">Shelter & Tidur</option>
                <option value="clothing">Pakaian & Layering</option>
                <option value="cooking">Masak & Konsumsi</option>
                <option value="navigation">Navigasi & Cahaya</option>
                <option value="firstaid">P3K & Darurat</option>
                <option value="hygiene">Kebersihan & Sanitasi</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Berat (gram)</label>
              <input
                type="number"
                required
                min={1}
                value={formData.weightGrams}
                onChange={e => setFormData({ ...formData, weightGrams: Number(e.target.value) })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono focus:border-teal-500"
              />
            </div>
          </div>

          <div className="pt-2 grid grid-cols-2 gap-3">
            <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-800 bg-slate-950/70 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={formData.isEssential}
                onChange={e => setFormData({ ...formData, isEssential: e.target.checked })}
                className="h-4 w-4 rounded accent-emerald-500"
              />
              <span className="text-xs font-bold text-emerald-300">Wajib (Essential)</span>
            </label>

            <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-800 bg-slate-950/70 cursor-pointer hover:border-slate-700">
              <input
                type="checkbox"
                checked={formData.isTeamGear}
                onChange={e => setFormData({ ...formData, isTeamGear: e.target.checked })}
                className="h-4 w-4 rounded accent-teal-500"
              />
              <span className="text-xs font-bold text-teal-300">Beban Kelompok</span>
            </label>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Tip Pemilihan / Catatan Teknis</label>
            <textarea
              rows={2}
              value={formData.tip || ''}
              onChange={e => setFormData({ ...formData, tip: e.target.value })}
              placeholder="Contoh: Pilih material seam-sealed tahan air min 3000mm..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold text-xs cursor-pointer text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <Check className="h-4 w-4 stroke-[3]" />
              <span>Simpan Item</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
