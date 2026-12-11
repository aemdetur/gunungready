import React, { useState, useEffect } from 'react';
import { Mountain } from '../data/mountains';
import { calculateReadiness, AuditResult } from '../data/readinessQuestions';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Share2,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  Info
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';
import { useData } from '../GUIDE/DataContext';

interface ReadinessAuditProps {
  selectedMountain: Mountain | null;
  onSelectMountain: (mountain: Mountain) => void;
  onGoToGear: () => void;
}

export const ReadinessAudit: React.FC<ReadinessAuditProps> = ({
  selectedMountain,
  onSelectMountain,
  onGoToGear
}) => {
  const { language, t, tr } = useLanguage();
  const { mountains, readinessQuestions } = useData();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [targetMountain, setTargetMountain] = useState<Mountain>(
    selectedMountain || mountains[0] || {} as Mountain
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  useEffect(() => {
    if (selectedMountain) {
      setTargetMountain(selectedMountain);
    } else if (mountains.length > 0 && (!targetMountain.id || !mountains.some(m => m.id === targetMountain.id))) {
      setTargetMountain(mountains[0]);
    }
  }, [selectedMountain, mountains]);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = readinessQuestions.length;
  const isAllAnswered = answeredCount === totalQuestions;

  const handleSelectOption = (questionId: string, points: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: points }));
  };

  const auditResult: AuditResult = calculateReadiness(answers, readinessQuestions);

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
  };

  const handleCopyResult = async () => {
    const text = `🏔️ *GUNUNGREADY - HASIL AUDIT KESIAPAN PENDAKIAN*
Gunung Tujuan: ${targetMountain.name} (${targetMountain.elevation} mdpl)
Skor Kesiapan: ${Math.round((auditResult.totalScore / 200) * 100)}% (Predikat: ${auditResult.grade} - ${auditResult.status})

📊 *Rincian Kategori:*
${auditResult.categoryScores.map(c => `• ${c.label}: ${c.percentage}%`).join('\n')}

${auditResult.criticalAlerts.length > 0 ? `⚠️ *Peringatan Kritis Keselamatan:*\n${auditResult.criticalAlerts.map(a => `- ${a}`).join('\n')}\n` : ''}
💡 *Rekomendasi Tindakan:*
${auditResult.recommendations.map(r => `• ${r}`).join('\n')}

_Dihasilkan secara mandiri melalui GunungReady Platform Kesiapan Pendaki Indonesia._`;

    if (!(await copyToClipboard(text))) return;
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
          <span>Self-Assessment Keselamatan</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-teal-600">Algoritma Standar Outdoor</span>
        </div>
        <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Audit Kesiapan Pendakian Pribadi
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Uji kesiapan fisik, kelayakan gear pelindung hipotermia, pemahaman medis darurat (AMS & Hipotermia), serta perencanaan logistik Anda sebelum melangkah ke basecamp.
        </p>

        {/* Target Mountain Selector */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs text-xs sm:text-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="text-slate-700 font-bold shrink-0">
              Target Gunung yang Ingin Dituju:
            </div>
            <select
              value={targetMountain.id}
              onChange={e => {
                const found = mountains.find(m => m.id === e.target.value);
                if (found) {
                  setTargetMountain(found);
                  onSelectMountain(found);
                }
              }}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 font-semibold focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
            >
              {mountains.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.elevation} mdpl) · Tingkat: {m.difficulty} · Jalur: {m.pvmbgLevel === 'DITUTUP' ? 'Ditutup (PVMBG)' : m.statusJalur}
                </option>
              ))}
            </select>
          </div>

          {/* Mini Mountain Banner */}
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-2.5">
            <img
              src={targetMountain.image}
              alt={targetMountain.name}
              className="h-12 w-20 rounded-lg object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm">{targetMountain.name}</span>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200">
                  {targetMountain.elevation} mdpl
                </span>
                <span className="text-[11px] text-slate-500">{targetMountain.location}</span>
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                Karakter: {targetMountain.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-600 font-medium">
        <span>
          Pertanyaan Terjawab: <strong className="text-slate-900 tabular-nums">{answeredCount}</strong> dari {totalQuestions}
        </span>
        <span className="tabular-nums font-bold text-emerald-700">
          {Math.round((answeredCount / totalQuestions) * 100)}%
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
          style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question Form */}
      {!isSubmitted ? (
        <div className="mt-8 space-y-6">
          {readinessQuestions.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 transition-all shadow-xs ${
                  isAnswered
                    ? 'border-emerald-300 bg-white ring-1 ring-emerald-500/20'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 text-xs">
                  <span className="font-bold text-emerald-700 uppercase tracking-wider">
                    {q.categoryLabel}
                  </span>
                  <span className="text-slate-400 font-semibold tabular-nums">
                    No. 0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {q.question}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed font-normal">
                  {q.description}
                </p>

                {/* Options List */}
                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = answers[q.id] === opt.points;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.points)}
                        className={`flex w-full text-left items-start gap-3 rounded-xl border p-3.5 text-xs sm:text-sm transition-all cursor-pointer ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold shadow-xs'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                        </div>
                        <div className="flex-1">
                          <p>{opt.label}</p>
                          {isSelected && (
                            <p className="mt-1 text-xs text-emerald-700 font-normal">
                              💡 {opt.feedback}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              onClick={() => setIsSubmitted(true)}
              disabled={!isAllAnswered}
              className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold tracking-wide transition-all cursor-pointer ${
                isAllAnswered
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Hitung Skor Kesiapan Saya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Audit Results View */
        <div className="mt-8 space-y-6">
          {/* Main Score Banner */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
              <div>
                <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Laporan Hasil Evaluasi Kesiapan
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  {auditResult.status}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Gunung Sasaran: <strong className="text-slate-900">{targetMountain.name}</strong> ({targetMountain.elevation} mdpl) · Tingkat {targetMountain.difficulty}
                </p>
              </div>

              {/* Big Score Dial */}
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-4">
                  <div className="text-4xl font-extrabold text-emerald-900 tabular-nums">
                    {Math.round((auditResult.totalScore / 200) * 100)}
                    <span className="text-xl font-normal text-emerald-600">%</span>
                  </div>
                  <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mt-0.5">
                    Indeks Kesiapan
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
                  <div className={`text-4xl font-extrabold ${
                    auditResult.grade === 'A'
                      ? 'text-emerald-600'
                      : auditResult.grade === 'B'
                      ? 'text-teal-600'
                      : auditResult.grade === 'C'
                      ? 'text-orange-600'
                      : 'text-rose-600'
                  }`}>
                    {auditResult.grade}
                  </div>
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                    Predikat
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-700 leading-relaxed font-normal">
              {auditResult.summary}
            </p>

            {/* Target mountain specific challenge notice */}
            <div className="mt-4 rounded-xl bg-teal-50/70 p-3.5 text-xs border border-teal-200/80 flex items-start gap-2.5">
              <Info className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-teal-950">Catatan Karakteristik {targetMountain.name}:</span>
                <p className="text-teal-900 mt-0.5">
                  Suhu malam di puncak dapat mencapai {targetMountain.weather.tempSummitMin}°C dengan angin kencang hingga {targetMountain.weather.windKmh} km/h. Resiko hipotermia berkategori <strong className="text-rose-700 font-bold">{targetMountain.weather.hypothermiaRisk}</strong>.
                </p>
              </div>
            </div>

            {/* Critical Alerts */}
            {auditResult.criticalAlerts.length > 0 && (
              <div className="mt-5 space-y-2">
                {auditResult.criticalAlerts.map((alert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900 font-medium"
                  >
                    <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{alert}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Category Dimension Bars */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              {auditResult.categoryScores.map(cat => (
                <div key={cat.category} className="rounded-xl bg-slate-50 p-3 border border-slate-200/70">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-800 font-bold">{cat.label}</span>
                    <span className="font-extrabold text-emerald-700 tabular-nums">
                      {cat.percentage}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        cat.percentage >= 75
                          ? 'bg-emerald-600'
                          : cat.percentage >= 50
                          ? 'bg-teal-600'
                          : 'bg-orange-500'
                      }`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Recommendations */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
              <div className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 uppercase tracking-wide">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Rekomendasi Tindakan Wajib Sebelum Berangkat:</span>
              </div>
              <ul className="space-y-2 text-slate-700 text-xs">
                {auditResult.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors cursor-pointer shadow-2xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Ulangi Audit</span>
                </button>

                <button
                  onClick={handleCopyResult}
                  className="flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-800 transition-colors cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{copiedNotification ? 'Tersalin ke Clipboard!' : 'Salin Laporan WhatsApp'}</span>
                </button>
              </div>

              <button
                onClick={onGoToGear}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer shadow-xs"
              >
                <span>Lanjut ke Checklist Ransel & Beban</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
