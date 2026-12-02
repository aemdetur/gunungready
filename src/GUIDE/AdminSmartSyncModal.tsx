import React, { useState } from 'react';
import { useData } from './DataContext';
import {
  auditSyncDifferences,
  getRestorePointInfo,
  SyncAuditResult
} from '../utils/syncManager';
import {
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Clock,
  X,
  Lock
} from 'lucide-react';

interface AdminSmartSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast: (msg: string) => void;
}

export const AdminSmartSyncModal: React.FC<AdminSmartSyncModalProps> = ({
  isOpen,
  onClose,
  onSuccessToast
}) => {
  const {
    mountains,
    tektokMountains,
    gearItems,
    readinessQuestions,
    sponsors,
    blogPosts,
    eshopItems,
    eshopCategories,
    eshopBrands,
    heroSliderConfig,
    backsoundConfig,
    syncWithCodebase,
    createRestorePoint,
    rollbackRestorePoint
  } = useData();

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmRollback, setConfirmRollback] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [syncReport, setSyncReport] = useState<{
    addedCount: number;
    updatedCount: number;
    reportMessages: string[];
  } | null>(null);

  if (!isOpen) return null;

  const currentDataset = {
    mountains,
    tektokMountains,
    gearItems,
    readinessQuestions,
    sponsors,
    blogPosts,
    eshopItems,
    eshopCategories,
    eshopBrands,
    heroSliderConfig,
    backsoundConfig
  };

  const audit: SyncAuditResult = auditSyncDifferences(currentDataset);
  const restorePointInfo = getRestorePointInfo();

  const handleExecuteSync = () => {
    setIsProcessing(true);
    setErrorMessage(null);
    try {
      const result = syncWithCodebase();
      setSyncReport(result);
      setConfirmRollback(false);
      if (result.addedCount > 0 || result.updatedCount > 0) {
        onSuccessToast(
          `Sinkronisasi sukses! ${result.addedCount} item baru digabungkan & ${result.updatedCount} struktur diselaraskan.`
        );
      } else {
        onSuccessToast('Seluruh database sudah mutakhir dan sinkron sempurna dengan sistem terbaru.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan sistem';
      setErrorMessage(`Gagal menyinkronkan: ${msg}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCreateRestorePoint = () => {
    setErrorMessage(null);
    const success = createRestorePoint();
    if (success) {
      onSuccessToast('Titik pulih (Restore Point) baru berhasil dicadangkan!');
    } else {
      setErrorMessage('Gagal membuat titik pulih cadangan karena kapasitas penyimpanan browser penuh.');
    }
  };

  const handleConfirmRollback = () => {
    setErrorMessage(null);
    const success = rollbackRestorePoint();
    if (success) {
      setConfirmRollback(false);
      onSuccessToast('Data berhasil dipulihkan ke kondisi sebelum sinkronisasi.');
      onClose();
    } else {
      setConfirmRollback(false);
      setErrorMessage('Tidak ditemukan titik pulih untuk dipulihkan.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl border border-emerald-500/40 bg-slate-900 shadow-2xl my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4.5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 flex items-center justify-center font-black shadow-md shadow-emerald-950/50 shrink-0">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-lg font-black text-white font-brand">
                  Sinkronisasi Pembaruan Sistem (Smart Sync)
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-300">
                  Anti-Overwrite
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400">
                Sinkronkan seluruh database (Gunung, Tektok, Blog, eShop, Gear, Sponsor) tanpa menimpa pengaturan admin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 max-h-[78vh] overflow-y-auto custom-scrollbar">
          {/* Error Banner */}
          {errorMessage && (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-950/40 p-3.5 flex items-start gap-2.5 text-xs text-rose-200">
              <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Key Guarantee Banner */}
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/25 p-4 flex items-start gap-3.5">
            <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-black text-emerald-300 uppercase tracking-wide font-brand">
                Garansi Keamanan Data Admin Publik
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Fitur ini menggunakan algoritma <strong className="text-white">Smart Non-Destructive Merge</strong> dengan auto-deduplikasi primary key. Semua perubahan status jalur, foto kustom, katalog eShop, sponsor, dan artikel blog yang telah diatur admin <strong className="text-emerald-300">TIDAK AKAN TERTIMPA ATAU HILANG</strong> saat republish dilakukan.
              </p>
            </div>
          </div>

          {/* Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Card 1: Data Admin Terproteksi */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Data Diatur Admin</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-1.5 py-0.5 rounded-md">
                  Aman
                </span>
              </div>
              <div className="text-2xl font-black text-white font-mono">
                {audit.adminModifiedCounts.total} Item
              </div>
              <p className="text-[11px] text-slate-400">
                Termasuk foto kustom, status jalur, eShop, sponsor, dan artikel blog yang diproteksi dari penimpaan.
              </p>
            </div>

            {/* Card 2: Data Baru dari Developer / Republish */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span>Data Baru dari Republish</span>
                </span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  audit.totalNewItems > 0
                    ? 'bg-purple-950/80 border border-purple-500/40 text-purple-300 font-bold'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {audit.totalNewItems > 0 ? `+${audit.totalNewItems} Tersedia` : 'Semua Terpasang'}
                </span>
              </div>
              <div className="text-2xl font-black text-white font-mono">
                {audit.totalNewItems} Item Baru
              </div>
              <p className="text-[11px] text-slate-400">
                {audit.totalNewItems > 0
                  ? 'Item default baru dari update develop yang siap digabungkan.'
                  : 'Seluruh data default dari codebase telah terintegrasi di aplikasi Anda.'}
              </p>
            </div>
          </div>

          {/* New Items Breakdown if any */}
          {audit.totalNewItems > 0 && (
            <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-4 space-y-2.5">
              <div className="text-xs font-black text-purple-300 uppercase tracking-wider font-brand flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span>Rincian Item Baru yang Siap Dimasukkan:</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {audit.newItemsByCategory.mountains.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Gunung: <strong className="text-emerald-400">+{audit.newItemsByCategory.mountains.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.tektok.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Tektok: <strong className="text-amber-400">+{audit.newItemsByCategory.tektok.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.blog.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Blog: <strong className="text-purple-400">+{audit.newItemsByCategory.blog.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.eshop.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    eShop: <strong className="text-sky-400">+{audit.newItemsByCategory.eshop.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.sponsors.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Sponsor: <strong className="text-cyan-400">+{audit.newItemsByCategory.sponsors.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.gear.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Alat: <strong className="text-teal-400">+{audit.newItemsByCategory.gear.length}</strong>
                  </div>
                )}
                {audit.newItemsByCategory.questions.length > 0 && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2 font-mono">
                    Soal: <strong className="text-rose-400">+{audit.newItemsByCategory.questions.length}</strong>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Sync Report if executed */}
          {syncReport && (
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-4 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-300 uppercase tracking-wider font-brand">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Hasil Sinkronisasi Berhasil:</span>
              </div>
              <p className="text-xs text-slate-300">
                Berhasil menambahkan <strong className="text-emerald-400">{syncReport.addedCount}</strong> item baru dari pembaruan codebase dan menyelaraskan <strong className="text-emerald-400">{syncReport.updatedCount}</strong> definisi sistem tanpa mengganggu pengaturan admin.
              </p>
              {syncReport.reportMessages.length > 0 && (
                <ul className="text-[11px] text-slate-400 font-mono space-y-0.5 list-disc pl-4 pt-1 max-h-24 overflow-y-auto">
                  {syncReport.reportMessages.map((msg, idx) => (
                    <li key={idx}>{msg}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Rollback & Restore Point Info */}
          <div className="p-3.5 rounded-2xl border border-slate-800 bg-slate-950/40 space-y-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span>Titik Pulih Cadangan (Restore Point):</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {restorePointInfo.exists
                    ? `Tersedia cadangan otomatis per ${restorePointInfo.date}`
                    : 'Belum ada titik pulih. Titik pulih akan dibuat otomatis saat Anda melakukan sinkronisasi.'}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCreateRestorePoint}
                  className="px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer transition-colors"
                  title="Cadangkan kondisi data saat ini"
                >
                  Cadangkan Sekarang
                </button>
                {restorePointInfo.exists && !confirmRollback && (
                  <button
                    type="button"
                    onClick={() => setConfirmRollback(true)}
                    className="px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 font-bold text-xs cursor-pointer transition-colors"
                    title="Kembalikan data ke kondisi sebelum sinkronisasi terakhir"
                  >
                    <RotateCcw className="h-3.5 w-3.5 inline mr-1" />
                    <span>Rollback</span>
                  </button>
                )}
              </div>
            </div>

            {confirmRollback && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-950/40 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="text-[11px] text-amber-200">
                  Yakin ingin memulihkan seluruh database ke titik pulih terakhir?
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmRollback(false)}
                    className="px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 font-semibold text-[11px] cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmRollback}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] cursor-pointer"
                  >
                    Ya, Pulihkan Data
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-800 bg-slate-950/60">
          <div className="text-[11px] text-slate-400 font-mono">
            {audit.lastSyncDate ? `Sinkron terakhir: ${audit.lastSyncDate}` : 'Belum pernah sinkron manual'}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Tutup
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleExecuteSync}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg shadow-emerald-950/80 transition-all cursor-pointer hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Menyinkronkan...' : 'Sinkronkan Perubahan Sekarang'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
