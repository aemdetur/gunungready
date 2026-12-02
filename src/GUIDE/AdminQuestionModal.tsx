import React, { useState } from 'react';
import { ReadinessQuestion } from '../data/readinessQuestions';
import { X, Check, HelpCircle, Award } from 'lucide-react';

interface AdminQuestionModalProps {
  question: ReadinessQuestion | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (q: ReadinessQuestion) => void;
}

export const AdminQuestionModal: React.FC<AdminQuestionModalProps> = ({
  question,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const isEdit = !!question;

  const [formData, setFormData] = useState<ReadinessQuestion>(() => {
    if (question) return JSON.parse(JSON.stringify(question));
    return {
      id: `q-${Date.now()}`,
      category: 'fisik',
      categoryLabel: 'Kebugaran & Fisik',
      question: '',
      description: '',
      options: [
        { label: 'Opsi Sangat Siap (Kondisi Prima)', points: 25, feedback: 'Kondisi prima untuk pendakian jalur berat.' },
        { label: 'Opsi Cukup Siap (Standar Memadai)', points: 18, feedback: 'Cukup aman namun perlu istirahat teratur.' },
        { label: 'Opsi Kurang Siap (Perlu Pembenahan)', points: 10, feedback: 'Berisiko kelelahan, tingkatkan persiapan.' },
        { label: 'Opsi Belum Siap (Risiko Tinggi)', points: 2, feedback: 'Sangat berisiko, tunda atau lakukan latihan.' }
      ]
    };
  });

  const categoryLabels: Record<ReadinessQuestion['category'], string> = {
    fisik: 'Kebugaran & Fisik',
    gear: 'Perlengkapan Standar',
    pengetahuan: 'Navigasi & Mental',
    logistik: 'Manajemen Logistik'
  };

  const handleCategoryChange = (cat: ReadinessQuestion['category']) => {
    setFormData({
      ...formData,
      category: cat,
      categoryLabel: categoryLabels[cat]
    });
  };

  const handleOptionChange = (idx: number, field: string, val: any) => {
    setFormData(prev => {
      const nextOptions = [...prev.options];
      nextOptions[idx] = { ...nextOptions[idx], [field]: val };
      return { ...prev, options: nextOptions };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.question.trim()) return;
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white font-brand">
                {isEdit ? 'Edit Soal Audit Kesiapan' : 'Tambah Soal Audit Kesiapan'}
              </h3>
              <p className="text-xs text-slate-400">
                Instrumen pengujian kelayakan fisik, gear, logistik, dan mental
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
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1 text-xs sm:text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">ID Soal</label>
              <input
                type="text"
                disabled={isEdit}
                value={formData.id}
                onChange={e => setFormData({ ...formData, id: e.target.value })}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Kategori Audit</label>
              <select
                value={formData.category}
                onChange={e => handleCategoryChange(e.target.value as any)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
              >
                <option value="fisik">Kebugaran & Fisik</option>
                <option value="gear">Perlengkapan Standar</option>
                <option value="logistik">Manajemen Logistik</option>
                <option value="pengetahuan">Navigasi & Mental</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Kalimat Pertanyaan</label>
            <textarea
              rows={2}
              required
              value={formData.question}
              onChange={e => setFormData({ ...formData, question: e.target.value })}
              placeholder="Tuliskan pertanyaan audit kesiapan..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Konteks / Rationale Pertanyaan</label>
            <input
              type="text"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Mengapa pertanyaan ini krusial bagi keselamatan pendakian..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white"
            />
          </div>

          {/* Options with Scores */}
          <div className="pt-3 border-t border-slate-800">
            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">
              Pilihan Jawaban & Poin Penilaian (Maks 25 poin)
            </h4>
            <div className="space-y-3">
              {formData.options.map((opt, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-slate-800 bg-slate-950/80 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-400">Pilihan #{idx + 1}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-slate-400">Poin:</span>
                      <input
                        type="number"
                        min={0}
                        max={25}
                        value={opt.points}
                        onChange={e => handleOptionChange(idx, 'points', Number(e.target.value))}
                        className="w-16 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-center font-mono font-bold text-amber-300 text-xs"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    required
                    value={opt.label}
                    onChange={e => handleOptionChange(idx, 'label', e.target.value)}
                    placeholder={`Teks pilihan jawaban #${idx + 1}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={opt.feedback}
                    onChange={e => handleOptionChange(idx, 'feedback', e.target.value)}
                    placeholder={`Umpan balik / saran evaluasi pilihan #${idx + 1}`}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1 text-[11px] text-slate-300"
                  />
                </div>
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
            className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-black text-xs font-brand uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Check className="h-4 w-4 stroke-[3]" />
            <span>Simpan Soal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
