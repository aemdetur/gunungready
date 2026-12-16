import React, { useMemo, useRef, useState } from 'react';
import {
  Archive,
  Award,
  BookOpen,
  CheckCircle2,
  Database,
  Download,
  FileJson,
  HelpCircle,
  History,
  Mountain as MountainIcon,
  Music,
  Palette,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Upload,
  Users,
  X,
  Zap,
  AlertTriangle
} from 'lucide-react';
import { BackupModuleKey, useData } from './DataContext';
import { getRestorePointInfo } from '../utils/syncManager';
import { getVisitorBackupData } from '../utils/visitorTracker';
import { getVisitorFeedbackList } from '../utils/visitorFeedbackStorage';
import { getCustomPlaylistItems } from '../utils/audioStorageHelper';

interface AdminBackupManagerProps {
  onShowToast: (msg: string) => void;
  onOpenSyncModal: () => void;
  onRequestFactoryReset: () => void;
  adminModifiedCount: number;
  newCodebaseItemsCount: number;
}

interface ModuleMeta {
  key: BackupModuleKey;
  label: string;
  description: string;
  accentClass: string;
  iconBgClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BACKUP_MODULES: ModuleMeta[] = [
  {
    key: 'mountains',
    label: 'Database Gunung Utama',
    description: 'Jalur, elevasi, status PVMBG, kontak basecamp, angkutan umum & foto kustom',
    accentClass: 'text-emerald-300',
    iconBgClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    icon: MountainIcon
  },
  {
    key: 'tektok',
    label: 'Jalur Tektok 1-Day',
    description: 'Data pendakian 1 hari, jarak PP, elevasi naik, batas waktu balik & foto',
    accentClass: 'text-amber-300',
    iconBgClass: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
    icon: Zap
  },
  {
    key: 'eshop',
    label: 'eShop Gear, Kategori & Brand',
    description: 'Seluruh produk katalog afiliasi, harga, diskon, galeri gambar, kategori & brand',
    accentClass: 'text-teal-300',
    iconBgClass: 'bg-teal-500/15 border-teal-500/30 text-teal-400',
    icon: ShoppingBag
  },
  {
    key: 'blog',
    label: 'Blog & Post Berita',
    description: 'Artikel berita gunung, liputan dampak/kebakaran, gambar sampul & status pilihan',
    accentClass: 'text-purple-300',
    iconBgClass: 'bg-purple-500/15 border-purple-500/30 text-purple-400',
    icon: BookOpen
  },
  {
    key: 'visitor',
    label: 'Visitor, Log & Buku Tamu',
    description: 'Statistik total/harian kunjungan, riwayat log IP/kota pengunjung & ulasan buku tamu',
    accentClass: 'text-sky-300',
    iconBgClass: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
    icon: Users
  },
  {
    key: 'gear',
    label: 'Ransel & Alat (Gear Packer)',
    description: 'Katalog perlengkapan standar gunung, berat gram, kategori & status wajib',
    accentClass: 'text-cyan-300',
    iconBgClass: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400',
    icon: Scale
  },
  {
    key: 'questions',
    label: 'Bank Soal Audit Kesiapan',
    description: 'Daftar pertanyaan, deskripsi, pilihan jawaban & bobot poin evaluasi',
    accentClass: 'text-indigo-300',
    iconBgClass: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400',
    icon: HelpCircle
  },
  {
    key: 'sponsors',
    label: 'Sponsor & Mitra Pendukung',
    description: 'Logo mitra, tautan resmi, urutan tampil & status aktif di beranda',
    accentClass: 'text-yellow-300',
    iconBgClass: 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400',
    icon: Award
  },
  {
    key: 'media',
    label: 'Slider Hero & Backsound',
    description: 'Slide foto beranda, pengaturan transisi, konfigurasi musik & playlist kustom',
    accentClass: 'text-rose-300',
    iconBgClass: 'bg-rose-500/15 border-rose-500/30 text-rose-400',
    icon: Music
  },
  {
    key: 'settings',
    label: 'Tema, Logo, Sosmed & Fitur AI',
    description: 'Warna/font tema, logo & efek safe-color, akun sosmed, bahasa & status fitur AI',
    accentClass: 'text-orange-300',
    iconBgClass: 'bg-orange-500/15 border-orange-500/30 text-orange-400',
    icon: Palette
  }
];

interface ParsedImportPreview {
  fileName: string;
  rawJson: string;
  app: string;
  version: string;
  exportedAt: string | null;
  availableModules: Record<BackupModuleKey, { present: boolean; summary: string }>;
}

function downloadJsonFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function formatDateId(iso: string | number | null | undefined): string {
  if (!iso) return 'Tidak diketahui';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return 'Tidak diketahui';
  }
}

export const AdminBackupManager: React.FC<AdminBackupManagerProps> = ({
  onShowToast,
  onOpenSyncModal,
  onRequestFactoryReset,
  adminModifiedCount,
  newCodebaseItemsCount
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
    exportAllData,
    importBackupWithReport,
    createRestorePoint,
    rollbackRestorePoint
  } = useData();

  const [selectedExportModules, setSelectedExportModules] = useState<BackupModuleKey[]>(
    BACKUP_MODULES.map((m) => m.key)
  );
  const [importPreview, setImportPreview] = useState<ParsedImportPreview | null>(null);
  const [selectedImportModules, setSelectedImportModules] = useState<BackupModuleKey[]>([]);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [importTargetHint, setImportTargetHint] = useState<BackupModuleKey | null>(null);
  const [restorePointMeta, setRestorePointMeta] = useState(() => getRestorePointInfo());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visitorSnapshot = useMemo(() => getVisitorBackupData(), []);
  const feedbackSnapshot = useMemo(() => getVisitorFeedbackList(), []);
  const playlistSnapshot = useMemo(() => getCustomPlaylistItems(), []);

  const moduleCounts: Record<BackupModuleKey, string> = {
    mountains: `${mountains.length} gunung`,
    tektok: `${tektokMountains.length} jalur`,
    eshop: `${eshopItems.length} produk · ${eshopCategories.length} kat · ${eshopBrands.length} brand`,
    blog: `${blogPosts.length} artikel`,
    visitor: `${visitorSnapshot.logs.length} log · ${feedbackSnapshot.length} ulasan`,
    gear: `${gearItems.length} item`,
    questions: `${readinessQuestions.length} soal`,
    sponsors: `${sponsors.length} mitra`,
    media: `${heroSliderConfig.slides.length} slide · ${playlistSnapshot.length} lagu`,
    settings: 'Tema, logo, sosmed & AI'
  };

  const toggleExportModule = (key: BackupModuleKey) => {
    setSelectedExportModules((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleImportModule = (key: BackupModuleKey) => {
    setSelectedImportModules((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleExportFull = () => {
    const jsonStr = exportAllData();
    const dateTag = new Date().toISOString().slice(0, 10);
    downloadJsonFile(jsonStr, `gunungready-FULL-backup-${dateTag}.json`);
    onShowToast('Cadangan penuh seluruh fitur (Gunung, Tektok, eShop, Blog, Visitor & Pengaturan) berhasil diunduh!');
  };

  const handleExportSelected = () => {
    if (selectedExportModules.length === 0) {
      onShowToast('Pilih minimal 1 fitur untuk dicadangkan.');
      return;
    }
    const jsonStr = exportAllData(selectedExportModules);
    const dateTag = new Date().toISOString().slice(0, 10);
    const suffix =
      selectedExportModules.length === BACKUP_MODULES.length
        ? 'FULL'
        : selectedExportModules.slice(0, 3).join('-');
    downloadJsonFile(jsonStr, `gunungready-backup-${suffix}-${dateTag}.json`);
    onShowToast(`${selectedExportModules.length} fitur berhasil diekspor ke file JSON!`);
  };

  const handleExportSingleModule = (key: BackupModuleKey, label: string) => {
    const jsonStr = exportAllData([key]);
    const dateTag = new Date().toISOString().slice(0, 10);
    downloadJsonFile(jsonStr, `gunungready-${key}-${dateTag}.json`);
    onShowToast(`Cadangan "${label}" berhasil diunduh!`);
  };

  const triggerFilePicker = (targetHint: BackupModuleKey | null = null) => {
    setImportTargetHint(targetHint);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target?.result as string;
      if (!content) {
        onShowToast('File JSON kosong atau gagal dibaca.');
        return;
      }
      try {
        const parsed = JSON.parse(content);
        const data = parsed?.data || parsed;
        if (!data || typeof data !== 'object') {
          onShowToast('Format file backup JSON tidak dikenali.');
          return;
        }

        const availableModules: Record<BackupModuleKey, { present: boolean; summary: string }> = {
          mountains: {
            present: Array.isArray(data.mountains),
            summary: Array.isArray(data.mountains) ? `${data.mountains.length} gunung` : '-'
          },
          tektok: {
            present: Array.isArray(data.tektokMountains),
            summary: Array.isArray(data.tektokMountains) ? `${data.tektokMountains.length} jalur` : '-'
          },
          eshop: {
            present:
              Array.isArray(data.eshopItems) ||
              Array.isArray(data.eshopCategories) ||
              Array.isArray(data.eshopBrands),
            summary: Array.isArray(data.eshopItems)
              ? `${data.eshopItems.length} produk`
              : Array.isArray(data.eshopCategories)
              ? `${data.eshopCategories.length} kategori`
              : '-'
          },
          blog: {
            present: Array.isArray(data.blogPosts),
            summary: Array.isArray(data.blogPosts) ? `${data.blogPosts.length} artikel` : '-'
          },
          visitor: {
            present: Boolean(data.visitorAnalytics || Array.isArray(data.visitorFeedback)),
            summary: `${Array.isArray(data.visitorAnalytics?.logs) ? data.visitorAnalytics.logs.length : 0} log · ${Array.isArray(data.visitorFeedback) ? data.visitorFeedback.length : 0} ulasan`
          },
          gear: {
            present: Array.isArray(data.gearItems),
            summary: Array.isArray(data.gearItems) ? `${data.gearItems.length} item` : '-'
          },
          questions: {
            present: Array.isArray(data.readinessQuestions),
            summary: Array.isArray(data.readinessQuestions) ? `${data.readinessQuestions.length} soal` : '-'
          },
          sponsors: {
            present: Array.isArray(data.sponsors),
            summary: Array.isArray(data.sponsors) ? `${data.sponsors.length} mitra` : '-'
          },
          media: {
            present: Boolean(data.heroSliderConfig || data.backsoundConfig || Array.isArray(data.customPlaylist)),
            summary: `${Array.isArray(data.heroSliderConfig?.slides) ? data.heroSliderConfig.slides.length : 0} slide · ${Array.isArray(data.customPlaylist) ? data.customPlaylist.length : 0} lagu`
          },
          settings: {
            present: Boolean(data.themeConfig || data.logoConfig || data.socialMediaConfig || data.featureRegistry),
            summary: [
              data.themeConfig ? 'Tema' : '',
              data.logoConfig ? 'Logo' : '',
              data.socialMediaConfig ? 'Sosmed' : '',
              data.featureRegistry ? 'Fitur AI' : ''
            ]
              .filter(Boolean)
              .join(', ') || '-'
          }
        };

        const detectedKeys = BACKUP_MODULES.map((m) => m.key).filter(
          (k) => availableModules[k].present
        );

        if (detectedKeys.length === 0) {
          onShowToast('File JSON tidak berisi data modul GunungReady yang valid.');
          return;
        }

        const initialSelected =
          importTargetHint && detectedKeys.includes(importTargetHint)
            ? [importTargetHint]
            : detectedKeys;

        setImportPreview({
          fileName: file.name,
          rawJson: content,
          app: typeof parsed?.app === 'string' ? parsed.app : 'GunungReady',
          version: typeof parsed?.version === 'string' ? parsed.version : 'Lama',
          exportedAt: typeof parsed?.exportedAt === 'string' ? parsed.exportedAt : null,
          availableModules
        });
        setSelectedImportModules(initialSelected);
      } catch {
        onShowToast('Gagal memproses file JSON. Pastikan file tidak rusak.');
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (!importPreview) return;
    if (selectedImportModules.length === 0) {
      onShowToast('Pilih minimal 1 fitur untuk dipulihkan.');
      return;
    }

    const result = importBackupWithReport(importPreview.rawJson, {
      mode: importMode,
      modules: selectedImportModules
    });

    if (result.success) {
      setRestorePointMeta(getRestorePointInfo());
      const modeLabel = importMode === 'merge' ? 'Digabung pintar' : 'Diganti penuh';
      onShowToast(
        `Pemulihan berhasil (${modeLabel}): ${result.restoredModules.join(', ') || 'selesai'}.`
      );
      setImportPreview(null);
      setImportTargetHint(null);
    } else {
      onShowToast(result.error || 'Gagal memulihkan data.');
    }
  };

  const handleSaveQuickSnapshot = () => {
    const ok = createRestorePoint();
    if (ok) {
      setRestorePointMeta(getRestorePointInfo());
      onShowToast('Restore Point lokal berhasil disimpan! Aman sebelum update di AI Studio.');
    } else {
      onShowToast('Gagal menyimpan Restore Point lokal (penyimpanan browser penuh).');
    }
  };

  const handleRollbackSnapshot = () => {
    const ok = rollbackRestorePoint();
    if (ok) {
      onShowToast('Berhasil kembali ke Restore Point lokal terakhir!');
    } else {
      onShowToast('Belum ada Restore Point lokal yang tersimpan.');
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Hidden shared file input for full & single-module imports */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-black text-white font-brand flex items-center gap-2">
            <Archive className="h-5 w-5 text-blue-400 shrink-0" />
            <span>Pencadangan & Pemulihan Lengkap (All-in-One)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Ekspor dan impor seluruh fitur aplikasi (Gunung, Tektok, eShop, Blog, Visitor, Buku Tamu & Pengaturan) sebagai pengaman jika terjadi perubahan di AI Studio.
          </p>
        </div>

        <button
          onClick={handleExportFull}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-extrabold text-xs font-brand uppercase tracking-wider shadow-lg cursor-pointer shrink-0 transition-transform hover:scale-[1.02] active:scale-95"
        >
          <Download className="h-4 w-4" />
          <span>Unduh Full Backup JSON</span>
        </button>
      </div>

      {/* Anti-Overwrite Banner */}
      <div className="rounded-2xl border border-sky-500/40 bg-gradient-to-r from-sky-950/40 via-indigo-950/30 to-slate-900/90 p-4 sm:p-5 space-y-4 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 shrink-0">
            <ShieldCheck className="h-6 w-6 stroke-[2.2]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-extrabold text-white text-sm sm:text-base font-brand">
                Siap Hadapi Perubahan AI Studio (Anti-Overwrite)
              </h4>
              <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-300">
                v4.0 Full Coverage
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Unduh file JSON sebelum melakukan perubahan besar atau republish di AI Studio. Saat memulihkan, Anda bisa memilih mode{' '}
              <strong className="text-emerald-300">Gabung Pintar (Merge)</strong> agar fitur baru dari AI Studio tetap aman tanpa kehilangan data lama.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Item Kustom Dilindungi</span>
            <span className="font-bold text-emerald-400 font-mono text-sm">
              {adminModifiedCount} Item Aman
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Item Baru dari Republish</span>
            <span className="font-bold text-sky-400 font-mono text-sm">
              +{newCodebaseItemsCount} Tersedia
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 text-[11px] block">Restore Point Lokal</span>
            <span className="font-bold text-purple-300 font-mono text-xs sm:text-sm truncate block">
              {restorePointMeta.exists ? (restorePointMeta.date || 'Tersimpan') : 'Belum dibuat'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSaveQuickSnapshot}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600/80 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer transition-colors"
            >
              <History className="h-3.5 w-3.5" />
              <span>Simpan Restore Point</span>
            </button>
            {restorePointMeta.exists && (
              <button
                onClick={handleRollbackSnapshot}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-purple-200 font-bold text-xs cursor-pointer transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Rollback Terakhir</span>
              </button>
            )}
          </div>

          <button
            onClick={onOpenSyncModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs cursor-pointer transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Buka Smart Sync</span>
          </button>
        </div>
      </div>

      {/* Primary Master Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-blue-500/30 bg-slate-900/90 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="h-10 w-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Download className="h-5 w-5" />
            </div>
            <h4 className="font-extrabold text-white text-sm sm:text-base font-brand">
              Ekspor Pilihan / Semua Fitur (JSON)
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pilih fitur yang ingin dicadangkan di bawah ini ({selectedExportModules.length}/{BACKUP_MODULES.length} aktif), lalu unduh ke komputer atau HP Anda.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleExportSelected}
              className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <FileJson className="h-4 w-4 shrink-0" />
              <span>Ekspor {selectedExportModules.length} Fitur Terpilih</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Upload className="h-5 w-5" />
            </div>
            <h4 className="font-extrabold text-white text-sm sm:text-base font-brand">
              Impor & Pulihkan dari File JSON
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mendukung file backup penuh maupun backup satuan (misal hanya Blog, eShop, atau Visitor). Pratinjau isi file akan muncul sebelum data diterapkan.
            </p>
          </div>
          <button
            onClick={() => triggerFilePicker(null)}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Upload className="h-4 w-4 shrink-0" />
            <span>Pilih File Backup JSON...</span>
          </button>
        </div>
      </div>

      {/* Import Preview Panel */}
      {importPreview && (
        <div className="rounded-2xl border-2 border-emerald-500/60 bg-slate-900 p-4 sm:p-5 space-y-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                <h4 className="font-extrabold text-white text-sm sm:text-base font-brand">
                  Pratinjau File Backup Sebelum Pulihkan
                </h4>
              </div>
              <p className="text-xs text-slate-400 mt-1 break-all">
                File: <strong className="text-slate-200">{importPreview.fileName}</strong> · Versi:{' '}
                <strong className="text-emerald-300">{importPreview.version}</strong> · Tanggal:{' '}
                <strong className="text-slate-200">{formatDateId(importPreview.exportedAt)}</strong>
              </p>
            </div>
            <button
              onClick={() => setImportPreview(null)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer shrink-0"
              aria-label="Tutup pratinjau"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setImportMode('merge')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                importMode === 'merge'
                  ? 'border-emerald-400 bg-emerald-950/50 text-white'
                  : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Gabung Pintar (Disarankan)</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Data backup ditambahkan/diperbarui berdasarkan ID. Item baru hasil update AI Studio tetap aman.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setImportMode('replace')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                importMode === 'replace'
                  ? 'border-amber-400 bg-amber-950/40 text-white'
                  : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-amber-400" />
                <span>Ganti Penuh (Replace)</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Isi fitur yang dipilih akan diganti persis sesuai file backup (Restore Point otomatis dibuat dulu).
              </p>
            </button>
          </div>

          {/* Detected Modules Checklist */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-300">
              Pilih fitur dari file yang akan dipulihkan ({selectedImportModules.length} dipilih):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {BACKUP_MODULES.filter((m) => importPreview.availableModules[m.key].present).map(
                (mod) => {
                  const Icon = mod.icon;
                  const checked = selectedImportModules.includes(mod.key);
                  return (
                    <label
                      key={mod.key}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'border-emerald-500/60 bg-emerald-950/30'
                          : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleImportModule(mod.key)}
                        className="mt-0.5 accent-emerald-500 cursor-pointer"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${mod.accentClass}`} />
                          <span className="truncate">{mod.label}</span>
                        </div>
                        <div className="text-[11px] font-mono text-emerald-300/90 mt-0.5">
                          {importPreview.availableModules[mod.key].summary}
                        </div>
                      </div>
                    </label>
                  );
                }
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              onClick={() => setImportPreview(null)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
            >
              Batal
            </button>
            <button
              onClick={handleConfirmImport}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs cursor-pointer shadow-lg inline-flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Terapkan Pemulihan ({selectedImportModules.length} Fitur)</span>
            </button>
          </div>
        </div>
      )}

      {/* Per-Module Backup & Restore Grid */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-white font-brand flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-400" />
              <span>Cadangan & Pemulihan Per Fitur</span>
            </h4>
            <p className="text-xs text-slate-400">
              Centang untuk ekspor gabungan pilihan, atau gunakan tombol cepat Ekspor/Impor pada masing-masing fitur.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedExportModules(BACKUP_MODULES.map((m) => m.key))}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[11px] font-bold cursor-pointer"
            >
              Pilih Semua
            </button>
            <button
              onClick={() => setSelectedExportModules([])}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-[11px] font-bold cursor-pointer"
            >
              Kosongkan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {BACKUP_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isChecked = selectedExportModules.includes(mod.key);
            return (
              <div
                key={mod.key}
                className={`rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                  isChecked
                    ? 'border-blue-500/40 bg-slate-900/95'
                    : 'border-slate-800 bg-slate-900/60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleExportModule(mod.key)}
                    aria-label={`Pilih ${mod.label}`}
                    className="mt-1 accent-blue-500 cursor-pointer shrink-0"
                  />
                  <div
                    className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 ${mod.iconBgClass}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h5 className="text-sm font-extrabold text-white font-brand">
                        {mod.label}
                      </h5>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 ${mod.accentClass}`}>
                        {moduleCounts[mod.key]}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => handleExportSingleModule(mod.key, mod.label)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-blue-600/80 text-slate-200 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Ekspor</span>
                  </button>
                  <button
                    onClick={() => triggerFilePicker(mod.key)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600/80 text-emerald-300 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Impor</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Factory Reset Box */}
      <div className="rounded-2xl border border-rose-900/50 bg-rose-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Reset Seluruh Database ke Standar Pabrik</span>
          </div>
          <p className="text-xs text-slate-400 max-w-xl">
            Tindakan ini akan mengembalikan gunung, daftar tektok, checklist gear, soal audit, blog, eShop, dan pengaturan ke versi bawaan awal sistem. Sebaiknya unduh Full Backup JSON terlebih dahulu.
          </p>
        </div>
        <button
          onClick={onRequestFactoryReset}
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs whitespace-nowrap cursor-pointer shadow-md shrink-0"
        >
          Reset ke Default Pabrik
        </button>
      </div>
    </div>
  );
};
