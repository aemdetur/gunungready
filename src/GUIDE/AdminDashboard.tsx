import React, { useState, useEffect } from 'react';
import { useData, getCustomPhoto, saveCustomPhoto } from './DataContext';
import { Mountain } from '../data/mountains';
import { TektokMountain } from '../data/tektokMountains';
import { GearItem } from '../data/gearData';
import { ReadinessQuestion } from '../data/readinessQuestions';
import { Sponsor } from '../data/sponsors';
import { BlogPost } from '../data/blogPosts';
import { AdminMountainModal, MountainModalTab } from './AdminMountainModal';
import { AdminTektokModal } from './AdminTektokModal';
import { AdminGearModal } from './AdminGearModal';
import { AdminQuestionModal } from './AdminQuestionModal';
import { AdminSponsorModal } from './AdminSponsorModal';
import { AdminBlogModal } from './AdminBlogModal';
import { AdminEShopModal } from './AdminEShopModal';
import { AdminBacksoundManager } from './AdminBacksoundManager';
import { AdminSliderManager } from './AdminSliderManager';
import { AdminVisitorAnalytics } from './AdminVisitorAnalytics';
import { AdminSmartSyncModal } from './AdminSmartSyncModal';
import { auditSyncDifferences } from '../utils/syncManager';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import { MountainCardImage } from '../components/MountainCardImage';
import { EShopImageSlider } from '../components/EShopImageSlider';
import { HeroSliderSettingsModal } from '../components/HeroSliderSettingsModal';
import { Pagination } from '../components/Pagination';
import { EShopItem } from '../data/eshopData';
import {
  Mountain as MountainIcon,
  Zap,
  Scale,
  HelpCircle,
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Search,
  Download,
  Upload,
  RotateCcw,
  LogOut,
  ExternalLink,
  Shield,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Layers,
  Database,
  ArrowRight,
  Camera,
  Music,
  BarChart3,
  Bus,
  TrendingUp,
  Award,
  Sparkles,
  ShoppingBag,
  Tag,
  Sliders,
  X,
  Palette,
  Share2,
  Image as ImageIcon,
  Bot
} from 'lucide-react';
import { AdminThemeManager } from './AdminThemeManager';
import { AdminSocialMediaManager } from './AdminSocialMediaManager';
import { AdminLogoManager } from './AdminLogoManager';
import { AdminAIManager } from './AdminAIManager';
import {
  getSocialMediaConfig,
  SOCIAL_MEDIA_UPDATED_EVENT,
  normalizeSocialUrl,
  isSafeSocialHref
} from '../utils/socialMediaStorage';

interface AdminDashboardProps {
  onLogout: () => void;
  onGoToPublic: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onLogout,
  onGoToPublic
}) => {
  const {
    mountains,
    addMountain,
    updateMountain,
    deleteMountain,
    resetMountains,

    tektokMountains,
    addTektok,
    updateTektok,
    deleteTektok,
    resetTektok,

    gearItems,
    addGearItem,
    updateGearItem,
    deleteGearItem,
    resetGear,

    readinessQuestions,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    resetQuestions,

    backsoundConfig,

    sponsors,
    addSponsor,
    updateSponsor,
    deleteSponsor,
    resetSponsors,

    blogPosts,
    addBlogPost,
    updateBlogPost,
    deleteBlogPost,
    resetBlogPosts,

    eshopItems,
    addEShopItem,
    updateEShopItem,
    deleteEShopItem,
    resetEShopItems,

    eshopCategories,
    addEShopCategory,
    deleteEShopCategory,
    resetEShopCategories,

    eshopBrands,
    addEShopBrand,
    deleteEShopBrand,
    resetEShopBrands,

    heroSliderConfig,

    exportAllData,
    importAllData,
    resetAllToDefault
  } = useData();

  const [activeTab, setActiveTab] = useState<'mountains' | 'tektok' | 'gear' | 'questions' | 'backsound' | 'analytics' | 'backup' | 'sponsors' | 'blog' | 'eshop' | 'slider' | 'theme' | 'social' | 'logo' | 'ai'>('mountains');
  const [searchQuery, setSearchQuery] = useState('');
  const [adminPage, setAdminPage] = useState(1);
  const [adminPageSize, setAdminPageSize] = useState(9);
  const [isHeroSliderModalOpen, setIsHeroSliderModalOpen] = useState(false);

  useEffect(() => {
    setAdminPage(1);
  }, [activeTab, searchQuery]);

  const countActiveSocials = () =>
    getSocialMediaConfig().items.filter(
      (item) => item.enabled && isSafeSocialHref(normalizeSocialUrl(item.url || item.handle, item.platform))
    ).length;

  const [activeSocialCount, setActiveSocialCount] = useState<number>(countActiveSocials);

  useEffect(() => {
    const syncSocialCount = () => setActiveSocialCount(countActiveSocials());
    window.addEventListener(SOCIAL_MEDIA_UPDATED_EVENT, syncSocialCount);
    window.addEventListener('storage', syncSocialCount);
    return () => {
      window.removeEventListener(SOCIAL_MEDIA_UPDATED_EVENT, syncSocialCount);
      window.removeEventListener('storage', syncSocialCount);
    };
  }, []);

  // Mountain Modals
  const [editingMountain, setEditingMountain] = useState<Mountain | null>(null);
  const [isMountainModalOpen, setIsMountainModalOpen] = useState(false);
  const [mountainModalTab, setMountainModalTab] = useState<MountainModalTab>('info');

  const handleOpenMountainModal = (mountain: Mountain | null, tab: MountainModalTab = 'info') => {
    setEditingMountain(mountain);
    setMountainModalTab(tab);
    setIsMountainModalOpen(true);
  };

  // Tektok Modals
  const [editingTektok, setEditingTektok] = useState<TektokMountain | null>(null);
  const [isTektokModalOpen, setIsTektokModalOpen] = useState(false);

  // Gear Modals
  const [editingGear, setEditingGear] = useState<GearItem | null>(null);
  const [isGearModalOpen, setIsGearModalOpen] = useState(false);

  // Question Modals
  const [editingQuestion, setEditingQuestion] = useState<ReadinessQuestion | null>(null);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);

  // Sponsor Modals
  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null);
  const [isSponsorModalOpen, setIsSponsorModalOpen] = useState(false);

  const handleOpenSponsorModal = (sponsor: Sponsor | null = null) => {
    setEditingSponsor(sponsor);
    setIsSponsorModalOpen(true);
  };

  // Blog / Post Berita Modals
  const [editingBlogPost, setEditingBlogPost] = useState<BlogPost | null>(null);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);

  // eShop Gear Modals
  const [editingEShopItem, setEditingEShopItem] = useState<EShopItem | null>(null);
  const [isEShopModalOpen, setIsEShopModalOpen] = useState(false);

  const handleOpenEShopModal = (item: EShopItem | null = null) => {
    setEditingEShopItem(item);
    setIsEShopModalOpen(true);
  };

  const handleSaveEShopItem = (item: EShopItem) => {
    if (editingEShopItem) {
      updateEShopItem(item.id, item);
      showToast(`Produk "${item.name}" berhasil diperbarui!`);
    } else {
      addEShopItem(item);
      showToast(`Produk baru "${item.name}" berhasil ditambahkan ke eShop!`);
    }
    setIsEShopModalOpen(false);
  };

  // eShop Brand & Category Management Dialog States
  const [isBrandManagerOpen, setIsBrandManagerOpen] = useState(false);
  const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false);
  const [adminNewBrandInput, setAdminNewBrandInput] = useState('');
  const [adminNewCategoryInput, setAdminNewCategoryInput] = useState('');

  // Smart Sync Modal (Anti-Overwrite on Republish)
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  // New Feature Slot Modal (User Requirement)
  const [isNewFeatureModalOpen, setIsNewFeatureModalOpen] = useState(false);

  const handleOpenBlogModal = (post: BlogPost | null = null) => {
    setEditingBlogPost(post);
    setIsBlogModalOpen(true);
  };

  const handleSaveBlogPost = (post: BlogPost) => {
    if (editingBlogPost) {
      updateBlogPost(post.id, post);
      showToast(`Berita "${post.title}" berhasil diperbarui!`);
    } else {
      addBlogPost(post);
      showToast(`Berita baru berhasil diterbitkan ke blog!`);
    }
    setIsBlogModalOpen(false);
  };

  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'mountain' | 'tektok' | 'gear' | 'question' | 'sponsor' | 'blog' | 'eshop' | 'reset-all';
    id?: string;
    name?: string;
  } | null>(null);

  // Toast / notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // --- Handlers ---
  const handleSaveMountain = (m: Mountain) => {
    if (editingMountain) {
      updateMountain(m.id, m);
      showToast(`Data ${m.name} berhasil diperbarui!`);
    } else {
      addMountain(m);
      showToast(`Gunung ${m.name} berhasil ditambahkan!`);
    }
  };

  const handleSaveTektok = (t: TektokMountain) => {
    if (editingTektok) {
      updateTektok(t.id, t);
      showToast(`Data Tektok ${t.name} berhasil diperbarui!`);
    } else {
      addTektok(t);
      showToast(`Gunung Tektok ${t.name} berhasil ditambahkan!`);
    }
  };

  const handleSaveGear = (g: GearItem) => {
    if (editingGear) {
      updateGearItem(g.id, g);
      showToast(`Item ${g.name} berhasil diperbarui!`);
    } else {
      addGearItem(g);
      showToast(`Item ${g.name} berhasil ditambahkan!`);
    }
  };

  const handleSaveQuestion = (q: ReadinessQuestion) => {
    if (editingQuestion) {
      updateQuestion(q.id, q);
      showToast(`Soal audit berhasil diperbarui!`);
    } else {
      addQuestion(q);
      showToast(`Soal audit baru berhasil ditambahkan!`);
    }
  };

  const handleSaveSponsor = (s: Sponsor) => {
    if (editingSponsor) {
      updateSponsor(s.id, s);
      showToast(`Data sponsor ${s.name} berhasil diperbarui!`);
    } else {
      addSponsor(s);
      showToast(`Sponsor ${s.name} berhasil ditambahkan!`);
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'mountain' && deleteTarget.id) {
      deleteMountain(deleteTarget.id);
      showToast(`Gunung ${deleteTarget.name} dihapus.`);
    } else if (deleteTarget.type === 'tektok' && deleteTarget.id) {
      deleteTektok(deleteTarget.id);
      showToast(`Tektok ${deleteTarget.name} dihapus.`);
    } else if (deleteTarget.type === 'gear' && deleteTarget.id) {
      deleteGearItem(deleteTarget.id);
      showToast(`Item ${deleteTarget.name} dihapus.`);
    } else if (deleteTarget.type === 'question' && deleteTarget.id) {
      deleteQuestion(deleteTarget.id);
      showToast(`Soal audit dihapus.`);
    } else if (deleteTarget.type === 'sponsor' && deleteTarget.id) {
      deleteSponsor(deleteTarget.id);
      showToast(`Sponsor ${deleteTarget.name} dihapus.`);
    } else if (deleteTarget.type === 'blog' && deleteTarget.id) {
      deleteBlogPost(deleteTarget.id);
      showToast(`Berita "${deleteTarget.name}" berhasil dihapus.`);
    } else if (deleteTarget.type === 'eshop' && deleteTarget.id) {
      deleteEShopItem(deleteTarget.id);
      showToast(`Produk "${deleteTarget.name}" berhasil dihapus dari eShop.`);
    } else if (deleteTarget.type === 'reset-all') {
      resetAllToDefault();
      showToast(`Semua data berhasil di-reset ke standar pabrik.`);
    }
    setDeleteTarget(null);
  };

  const handleExportJson = () => {
    const jsonStr = exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gunungready-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Snapshot database JSON berhasil diunduh!');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      const content = evt.target?.result as string;
      if (content) {
        const success = importAllData(content);
        if (success) {
          showToast('Data snapshot berhasil dipulihkan!');
        } else {
          showToast('Gagal memproses file JSON!');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDirectMountainImageUpload = async (mId: string, mName: string, file: File) => {
    if (!isImageFile(file)) {
      showToast('Berkas harus berupa file gambar (JPG, PNG, WebP, GIF, SVG, AVIF, HEIC, dll).');
      return;
    }
    try {
      showToast(`Mengoptimasi & mengompres foto untuk ${mName}...`);
      const dataUrl = await resizeImageFileToBase64(file, 720, 480, 0.72);
      saveCustomPhoto(mId, dataUrl);
      updateMountain(mId, { image: dataUrl });
      showToast(`Foto ${mName} berhasil dikompres & disimpan di database!`);
    } catch (err: any) {
      showToast(`Gagal: ${err.message || 'Gagal memproses gambar.'}`);
    }
  };

  const handleDirectTektokImageUpload = async (tId: string, tName: string, file: File) => {
    if (!isImageFile(file)) {
      showToast('Berkas harus berupa file gambar (JPG, PNG, WebP, GIF, SVG, AVIF, HEIC, dll).');
      return;
    }
    try {
      showToast(`Mengoptimasi & mengompres foto untuk ${tName}...`);
      const dataUrl = await resizeImageFileToBase64(file, 720, 480, 0.72);
      saveCustomPhoto(tId, dataUrl);
      updateTektok(tId, { image: dataUrl });
      showToast(`Foto ${tName} berhasil dikompres & disimpan di database!`);
    } catch (err: any) {
      showToast(`Gagal: ${err.message || 'Gagal memproses gambar.'}`);
    }
  };

  const handleDirectSponsorLogoUpload = async (sId: string, sName: string, file: File) => {
    if (!isImageFile(file)) {
      showToast('Berkas harus berupa file gambar (PNG, SVG, JPG, WebP, dll).');
      return;
    }
    try {
      showToast(`Mengoptimasi logo ${sName}...`);
      const dataUrl = await resizeImageFileToBase64(file, 400, 200, 0.85);
      updateSponsor(sId, { logo: dataUrl });
      showToast(`Logo ${sName} berhasil diganti & disimpan di database!`);
    } catch (err: any) {
      showToast(`Gagal: ${err.message || 'Gagal memproses gambar.'}`);
    }
  };

  // Filtered Lists
  const filteredMountains = mountains.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.island.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTektok = tektokMountains.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGear = gearItems.filter(g =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredQuestions = readinessQuestions.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSponsors = sponsors.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.category && s.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredBlogPosts = blogPosts.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.mountainName && p.mountainName.toLowerCase().includes(searchQuery.toLowerCase())) ||
    p.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEShopItems = eshopItems.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.typeDetail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.jacketType && item.jacketType.toLowerCase().includes(searchQuery.toLowerCase())) ||
    item.specs.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getSafePage = (totalItems: number) => {
    const totalPages = Math.max(1, Math.ceil(totalItems / adminPageSize));
    return Math.min(Math.max(1, adminPage), totalPages);
  };

  const paginateItems = <T,>(items: T[]): T[] => {
    const safePage = getSafePage(items.length);
    const start = (safePage - 1) * adminPageSize;
    return items.slice(start, start + adminPageSize);
  };

  const paginatedMountains = paginateItems(filteredMountains);
  const paginatedTektok = paginateItems(filteredTektok);
  const paginatedGear = paginateItems(filteredGear);
  const safeQuestionsPage = getSafePage(filteredQuestions.length);
  const paginatedQuestions = paginateItems(filteredQuestions);
  const paginatedBlogPosts = paginateItems(filteredBlogPosts);
  const paginatedEShopItems = paginateItems(filteredEShopItems);

  // Smart Sync differences audit (Anti-Overwrite on Republish)
  const syncAudit = auditSyncDifferences({
    mountains,
    tektokMountains,
    gearItems,
    readinessQuestions,
    sponsors,
    blogPosts,
    eshopItems,
    eshopCategories,
    eshopBrands,
    backsoundConfig
  });
  const newCodebaseItemsCount = syncAudit.totalNewItems;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl bg-emerald-500 text-slate-950 px-4 py-3 text-xs font-bold shadow-2xl shadow-emerald-950 animate-bounce">
          <CheckCircle2 className="h-4 w-4 stroke-[3]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Logo & Portal Badge */}
          <div className="flex items-center justify-between md:justify-start gap-2.5 sm:gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
                <MountainIcon className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-extrabold text-white text-sm sm:text-base tracking-tight font-brand">
                    GunungReady
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-[9px] sm:text-[10px] font-mono font-bold text-emerald-300">
                    GUIDE ADMIN
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                  Master CRUD & Database Operasional Gunung
                </p>
              </div>
            </div>

            {/* Mobile user badge & Logout quick action */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                onClick={onLogout}
                className="flex items-center gap-1 rounded-xl border border-rose-500/40 bg-rose-950/60 hover:bg-rose-900/60 px-2.5 py-1 text-xs font-bold text-rose-300 transition-colors cursor-pointer"
                title="Keluar dari Admin"
              >
                <LogOut className="h-3 w-3 text-rose-400" />
                <span>Keluar</span>
              </button>
            </div>
          </div>

          {/* Right Action Buttons - Horizontally scrollable on mobile without cutting off */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none no-scrollbar -mx-1 px-1">
            {/* Global Simpan Perubahan Button */}
            <button
              onClick={() => {
                showToast('Seluruh data katalog, tema, audio, dan konfigurasi admin berhasil disimpan!');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-400/80 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap"
              title="Simpan Seluruh Data & Pengaturan Admin ke Penyimpanan Browser"
            >
              <CheckCircle2 className="h-3.5 w-3.5 stroke-[3] shrink-0" />
              <span>Simpan Perubahan</span>
            </button>

            {/* Smart Sync & Anti-Overwrite Button */}
            <button
              onClick={() => setIsSyncModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-sky-500/40 bg-sky-950/60 hover:bg-sky-900/60 text-sky-300 text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-105 shrink-0 whitespace-nowrap"
              title="Singkronkan Perubahan Kodebase Baru Tanpa Menimpa Data Kustom Admin"
            >
              <RefreshCw className="h-3.5 w-3.5 text-sky-400 shrink-0" />
              <span className="hidden sm:inline">Singkronkan</span>
              <span className="sm:hidden">Singkron</span>
              {newCodebaseItemsCount > 0 ? (
                <span className="ml-0.5 sm:ml-1 px-1.5 py-0.2 rounded-full bg-sky-500 text-slate-950 text-[10px] font-black animate-pulse">
                  +{newCodebaseItemsCount}
                </span>
              ) : (
                <span className="ml-0.5 sm:ml-1 px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                  Up-to-date
                </span>
              )}
            </button>

            <button
              onClick={() => { setActiveTab('analytics'); setSearchQuery(''); }}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-105 shrink-0 whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'border-emerald-400 bg-emerald-600 text-white'
                  : 'border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300'
              }`}
              title="Buka Grafik & Analisis Pengunjung Aplikasi"
            >
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Grafik</span>
            </button>

            <button
              onClick={() => { setActiveTab('backsound'); setSearchQuery(''); }}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer shadow-sm hover:scale-105 shrink-0 whitespace-nowrap ${
                activeTab === 'backsound'
                  ? 'border-rose-400 bg-rose-600 text-white'
                  : 'border-rose-500/40 bg-rose-950/60 hover:bg-rose-900/60 text-rose-300'
              }`}
              title="Upload atau Ganti Lagu Backsound Aplikasi"
            >
              <Music className="h-3.5 w-3.5 text-rose-400 shrink-0 animate-pulse" />
              <span>Backsound</span>
            </button>

            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 font-mono shrink-0">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>adminguide</span>
            </div>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800/80 hover:bg-slate-800 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              title="Buka Beranda Publik Aplikasi di Tab Baru"
            >
              <ExternalLink className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">Lihat Publik</span>
              <span className="sm:hidden">Publik</span>
            </a>

            <button
              onClick={onLogout}
              className="hidden md:flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-950/60 hover:bg-rose-900/60 px-3 py-1.5 text-xs font-bold text-rose-300 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5 text-rose-400 shrink-0" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-8 space-y-5 sm:space-y-6">
        {/* Quick Backsound Banner */}
        <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-r from-rose-950/40 via-purple-950/25 to-slate-900/90 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0 mt-0.5 sm:mt-0">
              <Music className="h-5 w-5 animate-pulse" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="text-xs font-black text-white font-brand tracking-wide uppercase">
                  Fitur Backsound Aplikasi
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  backsoundConfig.isEnabled
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {backsoundConfig.isEnabled ? '● Aktif' : '○ Nonaktif'}
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-black/50 px-2 py-0.5 rounded-full border border-white/10 truncate">
                  {backsoundConfig.sourceType === 'uploaded_audio' ? '📁 MP3 Upload' : backsoundConfig.sourceType === 'youtube' ? '📺 YouTube' : '🌐 URL Web'}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium truncate mt-1">
                Lagu: <strong className="text-rose-300 font-semibold">{backsoundConfig.title || 'Lagu Default'}</strong>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => { setActiveTab('backsound'); setSearchQuery(''); }}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 text-white font-black text-xs font-brand uppercase tracking-wider shadow-md transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <Music className="h-3.5 w-3.5" />
              <span>Kelola Backsound</span>
            </button>
          </div>
        </div>

        {/* Metric Cards Banner - 9 Balanced Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9 gap-2.5 sm:gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4 relative overflow-hidden min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Gunung Utama</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{mountains.length}</span>
              <span className="text-[10px] sm:text-xs text-emerald-400 font-semibold truncate">
                ({mountains.filter(m => m.statusJalur === 'Buka Normal' && m.pvmbgLevel !== 'DITUTUP' && m.pvmbgLevel !== 'Level IV (Awas)' && m.pvmbgLevel !== 'Level III (Siaga)').length} Buka)
              </span>
            </div>
            <MountainIcon className="absolute right-2 bottom-1 h-8 w-8 text-emerald-500/10 pointer-events-none" />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4 relative overflow-hidden min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Tektok 1-Day</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{tektokMountains.length}</span>
              <span className="text-[10px] sm:text-xs text-amber-400 font-semibold">Jalur</span>
            </div>
            <Zap className="absolute right-2 bottom-1 h-8 w-8 text-amber-500/10 pointer-events-none" />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4 relative overflow-hidden min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Item Ransel</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{gearItems.length}</span>
              <span className="text-[10px] sm:text-xs text-teal-400 font-semibold">
                ({gearItems.filter(g => g.isEssential).length} Wajib)
              </span>
            </div>
            <Scale className="absolute right-2 bottom-1 h-8 w-8 text-teal-500/10 pointer-events-none" />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 sm:p-4 relative overflow-hidden min-w-0">
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Soal Audit</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{readinessQuestions.length}</span>
              <span className="text-[10px] sm:text-xs text-purple-400 font-semibold">Audit</span>
            </div>
            <HelpCircle className="absolute right-2 bottom-1 h-8 w-8 text-purple-500/10 pointer-events-none" />
          </div>

          <button
            onClick={() => { setActiveTab('sponsors'); setSearchQuery(''); }}
            className={`rounded-2xl border text-left p-3 sm:p-4 relative overflow-hidden transition-all cursor-pointer min-w-0 ${
              activeTab === 'sponsors'
                ? 'border-amber-500 bg-amber-950/40 ring-1 ring-amber-500/40'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="truncate">Sponsor</span>
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono">
                {sponsors.length}
              </span>
              <span className="text-[10px] text-amber-300 font-bold truncate">
                ({sponsors.filter(s => s.isActive).length} Tayang)
              </span>
            </div>
            <Award className="absolute right-2 bottom-1 h-8 w-8 text-amber-500/10 pointer-events-none" />
          </button>

          <button
            onClick={() => { setActiveTab('blog'); setSearchQuery(''); }}
            className={`rounded-2xl border text-left p-3 sm:p-4 relative overflow-hidden transition-all cursor-pointer min-w-0 ${
              activeTab === 'blog'
                ? 'border-purple-500 bg-purple-950/40 ring-1 ring-purple-500/40'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="truncate">Berita / Blog</span>
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shrink-0" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-purple-400 font-mono">
                {blogPosts.length}
              </span>
              <span className="text-[10px] text-purple-300 font-bold">
                Artikel
              </span>
            </div>
            <BookOpen className="absolute right-2 bottom-1 h-8 w-8 text-purple-500/10 pointer-events-none" />
          </button>

          <button
            onClick={() => { setActiveTab('backsound'); setSearchQuery(''); }}
            className={`rounded-2xl border text-left p-3 sm:p-4 relative overflow-hidden transition-all cursor-pointer min-w-0 ${
              activeTab === 'backsound'
                ? 'border-rose-500 bg-rose-950/40 ring-1 ring-rose-500/40'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="truncate">Backsound</span>
              <span className={`w-2 h-2 rounded-full shrink-0 ${backsoundConfig.isEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`} />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-black text-white font-brand truncate max-w-[90px]">
                {backsoundConfig.title.split(' - ')[0] || 'Lagu Aktif'}
              </span>
              <span className="text-[10px] text-rose-400 font-bold">
                {backsoundConfig.isEnabled ? 'Aktif' : 'Mati'}
              </span>
            </div>
            <Music className="absolute right-2 bottom-1 h-8 w-8 text-rose-500/10 pointer-events-none" />
          </button>

          <button
            onClick={() => { setActiveTab('analytics'); setSearchQuery(''); }}
            className={`rounded-2xl border text-left p-3 sm:p-4 relative overflow-hidden transition-all cursor-pointer min-w-0 ${
              activeTab === 'analytics'
                ? 'border-emerald-500 bg-emerald-950/40 ring-1 ring-emerald-500/40'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="truncate">Pengunjung</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                24.8K+
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">
                Live
              </span>
            </div>
            <BarChart3 className="absolute right-2 bottom-1 h-8 w-8 text-emerald-500/10 pointer-events-none" />
          </button>

          <button
            onClick={() => { setActiveTab('slider'); setSearchQuery(''); }}
            className={`rounded-2xl border text-left p-3 sm:p-4 relative overflow-hidden transition-all cursor-pointer min-w-0 ${
              activeTab === 'slider'
                ? 'border-teal-500 bg-teal-950/40 ring-1 ring-teal-500/40'
                : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
            }`}
          >
            <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <span className="truncate">Slider Hero</span>
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse shrink-0" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-black text-teal-400 font-mono">
                {heroSliderConfig.slides.filter(s => s.isActive).length}
              </span>
              <span className="text-[10px] text-teal-300 font-bold truncate">
                Foto
              </span>
            </div>
            <Sliders className="absolute right-2 bottom-1 h-8 w-8 text-teal-500/10 pointer-events-none" />
          </button>
        </div>

        {/* Navigation Section: Divided into 2 clean, spacious tiers */}
        <div className="space-y-3 border-b border-slate-800 pb-4">
          {/* BARIS 1: Menu Master Data & Konten Utama */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              <span className="flex items-center gap-1.5 text-slate-400 font-mono">
                <Layers className="h-3.5 w-3.5 text-emerald-400" />
                <span>Katalog Data & Konten Utama</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
                Baris 1
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pb-1">
              <button
                onClick={() => { setActiveTab('mountains'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'mountains'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <MountainIcon className="h-4 w-4 shrink-0" />
                <span>Gunung Utama ({mountains.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('tektok'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'tektok'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Zap className="h-4 w-4 shrink-0" />
                <span>Tektok 1-Day ({tektokMountains.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('gear'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'gear'
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Scale className="h-4 w-4 shrink-0" />
                <span>Ransel & Alat ({gearItems.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('questions'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'questions'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <HelpCircle className="h-4 w-4 shrink-0" />
                <span>Soal Audit ({readinessQuestions.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('sponsors'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'sponsors'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Award className="h-4 w-4 shrink-0" />
                <span>Sponsor & Mitra ({sponsors.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('blog'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'blog'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>Post Berita / Blog ({blogPosts.length})</span>
              </button>

              <button
                onClick={() => { setActiveTab('backsound'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  activeTab === 'backsound'
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Music className="h-4 w-4 shrink-0" />
                <span>Lagu Backsound</span>
              </button>
            </div>
          </div>

          {/* BARIS 2 (BAGIAN BAWAH): Menu Grafik Pengunjung, Sistem Database & Ruang Fitur Baru */}
          <div className="pt-2 border-t border-slate-800/60 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
              <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
                <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Pemantauan Analitik, Sistem & Ruang Fitur Baru</span>
              </span>
              <span className="text-[10px] text-emerald-400/80 font-mono hidden sm:inline">
                Baris 2 (Bawah)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pb-1">
              {/* Menu Grafik Pengunjung - Dipindahkan ke baris bawah sesuai permintaan user, tidak akan terpotong */}
              <button
                onClick={() => { setActiveTab('analytics'); setSearchQuery(''); }}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'analytics'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-400 text-white shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-500/30'
                    : 'bg-slate-900 border-slate-700 text-emerald-300 hover:text-white hover:bg-emerald-950/50 hover:border-emerald-500/50'
                }`}
                title="Buka Menu Grafik Pengunjung Live"
              >
                <BarChart3 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Grafik Pengunjung</span>
                <span className="flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-mono font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  Live Realtime
                </span>
              </button>

              {/* Menu Backup Database / JSON */}
              <button
                onClick={() => { setActiveTab('backup'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'backup'
                    ? 'bg-blue-600 border-blue-400 text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Database className="h-4 w-4 shrink-0 text-blue-400" />
                <span>Backup & Restore / JSON</span>
              </button>

              {/* Smart Sync Shortcut */}
              <button
                onClick={() => setIsSyncModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border border-sky-500/30 bg-sky-950/40 hover:bg-sky-900/50 text-sky-300 hover:text-white shadow-xs"
                title="Buka Panel Sinkronisasi Anti-Overwrite"
              >
                <RefreshCw className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>Smart Sync Pembaruan</span>
                {newCodebaseItemsCount > 0 ? (
                  <span className="px-1.5 py-0.2 rounded-full bg-sky-500 text-slate-950 text-[10px] font-black animate-pulse">
                    +{newCodebaseItemsCount}
                  </span>
                ) : (
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                    Aman
                  </span>
                )}
              </button>

              {/* Menu eShop Gear (Afiliasi Brand) - Di Baris 2 Pemantauan agar tidak memotong baris atas */}
              <button
                onClick={() => { setActiveTab('eshop'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'eshop'
                    ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 border-emerald-400 text-white shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-slate-900 border-emerald-500/40 text-emerald-300 hover:text-white hover:bg-emerald-950/60'
                }`}
                title="Kelola Produk eShop Gear Outdoor & Afiliasi Toko Resmi"
              >
                <ShoppingBag className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>eShop Gear ({eshopItems.length})</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                  Aktif
                </span>
              </button>

              {/* Menu Pengaturan Slider Hero FrontEnd */}
              <button
                onClick={() => { setActiveTab('slider'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'slider'
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 border-teal-400 text-white shadow-lg shadow-teal-950/60 ring-2 ring-teal-500/30'
                    : 'bg-slate-900 border-teal-500/40 text-teal-300 hover:text-white hover:bg-teal-950/60'
                }`}
                title="Buka Pengaturan Slider Hero FrontEnd (Kecepatan, Upload Foto dari PC, Animasi, Ukuran, Teks)"
              >
                <Sliders className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                <span>Pengaturan Slider Hero</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-teal-500/20 text-teal-300 font-mono font-bold">
                  {heroSliderConfig.slides.filter(s => s.isActive).length} Slide
                </span>
              </button>

              {/* Menu Pengaturan Tema Aplikasi */}
              <button
                onClick={() => { setActiveTab('theme'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'theme'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-400 text-white shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-500/30'
                    : 'bg-slate-900 border-emerald-500/40 text-emerald-300 hover:text-white hover:bg-emerald-950/60'
                }`}
                title="Buka Pengaturan Tema & Font Aplikasi (Warna Kustom, Preset Gunung, Tipografi)"
              >
                <Palette className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>Pengaturan Tema</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                  Warna & Font
                </span>
              </button>

              {/* Menu Pengaturan Akun Sosial Media Aplikasi */}
              <button
                onClick={() => { setActiveTab('social'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'social'
                    ? 'bg-gradient-to-r from-sky-600 to-teal-600 border-sky-400 text-white shadow-lg shadow-sky-950/60 ring-2 ring-sky-500/30'
                    : 'bg-slate-900 border-sky-500/40 text-sky-300 hover:text-white hover:bg-sky-950/60'
                }`}
                title="Kelola Akun Sosial Media Resmi Aplikasi (Facebook, Instagram, TikTok, X, YouTube, dll) untuk ditampilkan di Footer"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>Pengaturan Sosmed</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 font-mono font-bold">
                  {activeSocialCount} Aktif
                </span>
              </button>

              {/* Menu Pengaturan Logo, Efek & Keamanan Warna */}
              <button
                onClick={() => { setActiveTab('logo'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'logo'
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 border-amber-400 text-white shadow-lg shadow-amber-950/60 ring-2 ring-amber-500/30'
                    : 'bg-slate-900 border-amber-500/40 text-amber-300 hover:text-white hover:bg-amber-950/60'
                }`}
                title="Ubah Logo Aplikasi, Efek Visual & Pengaturan Warna Aman di Semua Background"
              >
                <ImageIcon className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>Pengaturan Logo &amp; Efek</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                  Safe Color
                </span>
              </button>

              {/* Menu AI Pengatur, Penambah & Pengurang Fitur */}
              <button
                onClick={() => { setActiveTab('ai'); setSearchQuery(''); }}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                  activeTab === 'ai'
                    ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-emerald-600 border-purple-400 text-white shadow-lg shadow-purple-950/60 ring-2 ring-purple-500/30'
                    : 'bg-slate-900 border-purple-500/45 text-purple-200 hover:text-white hover:bg-purple-950/60'
                }`}
                title="AI Studio Admin — Tambah Fitur Baru, Kurangi/Sembunyikan Fitur, atau Ubah Pengaturan Aplikasi dengan Perintah AI"
              >
                <Bot className="h-3.5 w-3.5 shrink-0 text-purple-400" />
                <span>AI Pengatur Fitur</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/25 text-purple-200 font-mono font-bold">
                  AI
                </span>
              </button>

              {/* Ruang Fitur Baru (Slot Ekstensi Masa Depan) */}
              <button
                onClick={() => setIsNewFeatureModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border-2 border-dashed border-purple-500/40 bg-purple-950/20 hover:bg-purple-950/50 hover:border-purple-400 text-purple-300 hover:text-purple-100 group shadow-xs"
                title="Klik untuk melihat ruang alokasi fitur baru yang siap digunakan"
              >
                <Plus className="h-3.5 w-3.5 text-purple-400 group-hover:scale-125 transition-transform shrink-0" />
                <span>+ Ruang Fitur Baru (Tersedia)</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-mono">
                  Siap Pakai
                </span>
              </button>
            </div>
          </div>
        </div>

        <div id="admin-list-top" />

        {/* TAB 1: MOUNTAINS CRUD */}
        {activeTab === 'mountains' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-black text-white font-brand">Manajemen Gunung Utama</h3>
                <p className="text-xs text-slate-400">
                  Data pembukaan jalur, elevasi, PVMBG, kontak basecamp, angkutan umum, dan rute
                </p>
              </div>

              {/* Action Toolbar: Fully responsive for mobile and desktop */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari data gunung..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleOpenMountainModal(null, 'info')}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 px-3.5 py-2 text-xs font-black text-slate-950 font-brand uppercase tracking-wider shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Tambah Gunung</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedMountains.map(m => (
                <div
                  key={m.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-colors"
                >
                  {/* Hidden direct file input for this mountain card */}
                  <input
                    id={`mountain-card-upload-${m.id}`}
                    type="file"
                    accept={IMAGE_INPUT_ACCEPT}
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) handleDirectMountainImageUpload(m.id, m.name, file);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />

                  <div>
                    {/* Header Image */}
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:h-36 w-full overflow-hidden bg-slate-950 group">
                      <MountainCardImage
                        src={m.image}
                        mountainId={m.id}
                        alt={m.name}
                        mountainName={m.name}
                        elevation={m.elevation}
                        aspectRatioClass="h-full w-full"
                        className="h-full w-full object-cover filter brightness-90 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5 pointer-events-none">
                        <div className="flex items-center gap-1.5 min-w-0 pointer-events-auto">
                        {m.pvmbgLevel === 'Level IV (Awas)' ? (
                          <span
                            title="Status PVMBG Level IV (AWAS): Jalur pendakian ditutup total dan evakuasi zona bahaya"
                            className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border bg-rose-950 text-rose-300 border-rose-500 shadow-sm flex items-center gap-1 animate-pulse"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-ping" />
                            Ditutup (Level IV AWAS)
                          </span>
                        ) : m.pvmbgLevel === 'DITUTUP' ? (
                          <span
                            title="Status PVMBG DITUTUP: Pendakian resmi ditutup total"
                            className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border bg-rose-950/95 text-rose-300 border-rose-500 shadow-sm flex items-center gap-1"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                            Ditutup (PVMBG DITUTUP)
                          </span>
                        ) : (
                          <select
                            value={m.statusJalur}
                            onChange={e => {
                              updateMountain(m.id, { statusJalur: e.target.value as any });
                              showToast(`Status ${m.name} diubah menjadi ${e.target.value}`);
                            }}
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${
                              m.statusJalur === 'Buka Normal'
                                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/50'
                                : m.statusJalur === 'Waspada Cuaca'
                                ? 'bg-amber-950/90 text-amber-300 border-amber-500/50'
                                : m.statusJalur === 'Kuota Terbatas'
                                ? 'bg-purple-950/90 text-purple-300 border-purple-500/50'
                                : 'bg-rose-950/90 text-rose-300 border-rose-500/50'
                            }`}
                          >
                            <option value="Buka Normal">Buka Normal</option>
                            <option value="Waspada Cuaca">Waspada Cuaca</option>
                            <option value="Kuota Terbatas">Kuota Terbatas</option>
                            <option value="Tutup Musiman">Tutup Musiman</option>
                            <option value="Ditutup">Ditutup</option>
                          </select>
                        )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0 pointer-events-auto">
                          <button
                            type="button"
                            onClick={() => document.getElementById(`mountain-card-upload-${m.id}`)?.click()}
                            title="Upload / Ganti Foto Gunung Langsung"
                            className="flex items-center gap-1 font-mono text-[10px] font-bold text-slate-200 hover:text-white bg-black/75 hover:bg-emerald-600 backdrop-blur-xs px-2 py-1 rounded-full border border-white/20 transition-all cursor-pointer shadow-sm hover:scale-105"
                          >
                            <Camera className="h-2.5 w-2.5 text-emerald-300" />
                            <span className="hidden sm:inline">Ganti Foto</span>
                          </button>
                          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-amber-300 bg-black/70 backdrop-blur-xs px-2 py-0.5 rounded-full border border-white/10">
                            {m.elevation} mdpl
                          </span>
                        </div>
                      </div>

                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                        <div className="font-extrabold text-sm truncate font-brand drop-shadow-md">
                          {m.name}
                        </div>
                        <div className="text-[10px] text-slate-300 truncate drop-shadow-xs">
                          {m.location}
                        </div>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-slate-400 text-[11px]">
                        <span>Wilayah: <strong className="text-slate-200">{m.island}</strong></span>
                        <span>
                          Level:{' '}
                          <strong
                            className={
                              m.pvmbgLevel === 'Level IV (Awas)'
                                ? 'text-rose-400 font-extrabold'
                                : m.pvmbgLevel === 'Level III (Siaga)'
                                ? 'text-orange-400 font-bold'
                                : m.pvmbgLevel === 'Level II (Waspada)'
                                ? 'text-amber-300 font-bold'
                                : m.pvmbgLevel === 'DITUTUP'
                                ? 'text-rose-400 font-bold'
                                : 'text-emerald-400'
                            }
                          >
                            {m.pvmbgLevel === 'DITUTUP' ? 'DITUTUP' : m.pvmbgLevel.replace('Level ', 'Lv ')}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-slate-400 text-[11px]">
                        <span>Kesulitan: <strong className="text-slate-200">{m.difficulty}</strong></span>
                        <span>Jalur: <strong className="text-slate-200">{m.trails.length} rute</strong></span>
                      </div>

                      {/* Rute & Tarif and Profil Jalur Quick Badges */}
                      <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-slate-800 text-[11px]">
                        <div className="bg-slate-950/80 p-1.5 rounded-lg border border-amber-500/20 flex flex-col justify-between">
                          <span className="text-amber-400 font-bold flex items-center gap-1 text-[10px] uppercase">
                            <Bus className="h-3 w-3" /> Rute & Tarif
                          </span>
                          <span className="text-slate-300 font-mono text-[10px] truncate block mt-0.5" title={m.transport?.options?.[0]?.totalEstFare || 'Tersedia'}>
                            {m.transport?.options?.[0]?.totalEstFare || `${m.transport?.options?.length || 0} Opsi`}
                          </span>
                        </div>

                        <div className="bg-slate-950/80 p-1.5 rounded-lg border border-cyan-500/20 flex flex-col justify-between">
                          <span className="text-cyan-400 font-bold flex items-center gap-1 text-[10px] uppercase">
                            <TrendingUp className="h-3 w-3" /> Profil Jalur
                          </span>
                          <span className="text-slate-300 font-mono text-[10px] truncate block mt-0.5">
                            {m.trails?.reduce((acc, t) => acc + (t.waypoints?.length || 0), 0) || 0} pos elevasi
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed pt-1 border-t border-slate-800/80">
                        {m.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="p-3 bg-slate-950/70 border-t border-slate-800 flex flex-col gap-2">
                    {/* Dedicated Edit Buttons for Rute & Tarif and Profil Jalur */}
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenMountainModal(m, 'transport')}
                        className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/40 text-[11px] font-bold text-amber-300 cursor-pointer transition-all hover:scale-[1.02]"
                        title="Edit rute angkutan umum, langkah transit, dan tarif ongkos"
                      >
                        <Bus className="h-3.5 w-3.5" />
                        <span>Rute & Tarif</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenMountainModal(m, 'trails')}
                        className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/40 text-[11px] font-bold text-cyan-300 cursor-pointer transition-all hover:scale-[1.02]"
                        title="Edit profil jalur pendakian, pos-pos, ketinggian mdpl, dan mata air"
                      >
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>Profil Jalur</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
                      <button
                        type="button"
                        onClick={() => document.getElementById(`mountain-card-upload-${m.id}`)?.click()}
                        title="Upload gambar baru dari komputer / HP untuk mengganti foto gunung yang belum sesuai"
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-950/80 border border-slate-700 hover:border-emerald-500/50 text-[11px] font-bold text-emerald-300 cursor-pointer transition-all hover:scale-105"
                      >
                        <Upload className="h-3 w-3" />
                        <span>Upload Gambar</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenMountainModal(m, 'info')}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 cursor-pointer transition-colors"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => setDeleteTarget({ type: 'mountain', id: m.id, name: m.name })}
                          className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-xs font-semibold text-rose-300 cursor-pointer transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Pagination
              theme="dark"
              currentPage={getSafePage(filteredMountains.length)}
              totalItems={filteredMountains.length}
              pageSize={adminPageSize}
              onPageChange={setAdminPage}
              pageSizeOptions={[6, 9, 15, 30]}
              onPageSizeChange={setAdminPageSize}
              itemLabel="gunung"
              scrollTargetId="admin-list-top"
            />
          </div>
        )}

        {/* TAB 2: TEKTOK CRUD */}
        {activeTab === 'tektok' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white font-brand">Manajemen Gunung Tektok 1-Day</h3>
                <p className="text-xs text-slate-400">
                  Daftar gunung pendakian tanpa camping (pace, elevasi naik, jarak PP, dan batas putar balik)
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari tektok..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => { setEditingTektok(null); setIsTektokModalOpen(true); }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 px-3.5 py-2 text-xs font-black text-slate-950 font-brand uppercase tracking-wider shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Tambah Tektok</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedTektok.map(t => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-colors"
                >
                  {/* Hidden direct file input for this tektok card */}
                  <input
                    id={`tektok-card-upload-${t.id}`}
                    type="file"
                    accept={IMAGE_INPUT_ACCEPT}
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) handleDirectTektokImageUpload(t.id, t.name, file);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />

                  <div>
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:h-32 w-full bg-slate-950 overflow-hidden group">
                      <MountainCardImage
                        src={t.image}
                        mountainId={t.id}
                        alt={t.name}
                        mountainName={t.name}
                        elevation={t.elevation}
                        aspectRatioClass="h-full w-full"
                        className="h-full w-full object-cover filter brightness-90 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-1.5 pointer-events-none">
                        <div className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded font-mono shrink-0 pointer-events-auto">
                          {t.roundTripDistanceKm} KM PP
                        </div>
                        <div className="flex items-center gap-1 shrink-0 pointer-events-auto">
                          <button
                            type="button"
                            onClick={() => document.getElementById(`tektok-card-upload-${t.id}`)?.click()}
                            title="Upload / Ganti Foto Tektok Langsung"
                            className="flex items-center gap-1 font-mono text-[10px] font-bold text-slate-200 hover:text-white bg-black/75 hover:bg-amber-600 px-2 py-1 rounded-full border border-white/20 transition-all cursor-pointer shadow-sm hover:scale-105"
                          >
                            <Camera className="h-2.5 w-2.5 text-amber-300" />
                            <span className="hidden sm:inline">Ganti Foto</span>
                          </button>
                          <span className="text-amber-300 font-mono text-[10px] sm:text-[11px] font-bold bg-black/70 px-2 py-0.5 rounded-full">
                            {t.elevation} mdpl
                          </span>
                        </div>
                      </div>
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                        <div className="font-extrabold text-sm truncate font-brand">{t.name}</div>
                        <div className="text-[10px] text-slate-300 truncate">{t.city}</div>
                      </div>
                    </div>

                    <div className="p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-slate-400 text-[11px]">
                        <span>Waktu Tempuh: <strong className="text-slate-200">±{t.avgTimeRoundTripHours} Jam</strong></span>
                        <span>Elevasi Naik: <strong className="text-slate-200">+{t.elevationGainMeters} m</strong></span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400 text-[11px]">
                        <span>Cutoff Balik: <strong className="text-amber-400">{t.turnaroundTime}</strong></span>
                        <span>Tiket: <strong className="text-slate-200">{t.ticketPriceEst.split(' (')[0]}</strong></span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {t.highlights.slice(0, 3).map((h, i) => (
                          <span key={i} className="text-[10px] text-slate-300 bg-slate-800 px-1.5 py-0.5 rounded">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950/70 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => document.getElementById(`tektok-card-upload-${t.id}`)?.click()}
                      title="Upload foto baru dari perangkat untuk jalur tektok ini"
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-950/80 border border-slate-700 hover:border-amber-500/50 text-[11px] font-bold text-amber-300 cursor-pointer transition-all hover:scale-105"
                    >
                      <Upload className="h-3 w-3" />
                      <span>Upload Gambar</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => { setEditingTektok(t); setIsTektokModalOpen(true); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ type: 'tektok', id: t.id, name: t.name })}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-xs font-semibold text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Pagination
              theme="dark"
              currentPage={getSafePage(filteredTektok.length)}
              totalItems={filteredTektok.length}
              pageSize={adminPageSize}
              onPageChange={setAdminPage}
              pageSizeOptions={[6, 9, 15, 30]}
              onPageSizeChange={setAdminPageSize}
              itemLabel="jalur tektok"
              scrollTargetId="admin-list-top"
            />
          </div>
        )}

        {/* TAB 3: GEAR CRUD */}
        {activeTab === 'gear' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white font-brand">Manajemen Item Ransel & Beban</h3>
                <p className="text-xs text-slate-400">
                  Katalog perlengkapan standar gunung, berat dalam gram, dan klasifikasi wajib
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari item ransel..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-teal-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => { setEditingGear(null); setIsGearModalOpen(true); }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 px-3.5 py-2 text-xs font-black text-slate-950 font-brand uppercase tracking-wider shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Tambah Item</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden">
              <div className="overflow-x-auto w-full">
                <table className="w-full min-w-[620px] text-left text-xs">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 font-mono text-[11px] uppercase">
                    <tr>
                      <th className="p-3.5">Nama Perlengkapan</th>
                      <th className="p-3.5">Kategori</th>
                      <th className="p-3.5 text-right">Berat (Gram)</th>
                      <th className="p-3.5 text-center">Status Wajib</th>
                      <th className="p-3.5 text-center">Beban Kelompok</th>
                      <th className="p-3.5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {paginatedGear.map(g => (
                      <tr key={g.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3.5 font-semibold text-white">
                          <div>{g.name}</div>
                          {g.tip && <div className="text-[11px] text-slate-400 line-clamp-1">{g.tip}</div>}
                        </td>
                        <td className="p-3.5 text-slate-300">
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[11px]">
                            {g.categoryLabel}
                          </span>
                        </td>
                        <td className="p-3.5 text-right font-mono font-bold text-amber-300">
                          {g.weightGrams.toLocaleString()} g
                        </td>
                        <td className="p-3.5 text-center">
                          {g.isEssential ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                              Wajib
                            </span>
                          ) : (
                            <span className="text-slate-500 text-[11px]">Opsional</span>
                          )}
                        </td>
                        <td className="p-3.5 text-center">
                          {g.isTeamGear ? (
                            <span className="px-2 py-0.5 rounded-full bg-teal-950 text-teal-300 border border-teal-500/40 text-[10px] font-bold">
                              Tim
                            </span>
                          ) : (
                            <span className="text-slate-500 text-[11px]">Pribadi</span>
                          )}
                        </td>
                        <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            onClick={() => { setEditingGear(g); setIsGearModalOpen(true); }}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setDeleteTarget({ type: 'gear', id: g.id, name: g.name })}
                            className="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 cursor-pointer"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination
              theme="dark"
              currentPage={getSafePage(filteredGear.length)}
              totalItems={filteredGear.length}
              pageSize={adminPageSize}
              onPageChange={setAdminPage}
              pageSizeOptions={[6, 9, 15, 30]}
              onPageSizeChange={setAdminPageSize}
              itemLabel="perlengkapan"
              scrollTargetId="admin-list-top"
            />
          </div>
        )}

        {/* TAB 4: QUESTIONS CRUD */}
        {activeTab === 'questions' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white font-brand">Bank Soal Audit Kesiapan</h3>
                <p className="text-xs text-slate-400">
                  Kuesioner penentu skor kelayakan kardio fisik, perlengkapan, dan mitigasi risiko
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari soal audit..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => { setEditingQuestion(null); setIsQuestionModalOpen(true); }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 px-3.5 py-2 text-xs font-black text-white font-brand uppercase tracking-wider shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Tambah Soal</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {paginatedQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3 hover:border-slate-700"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="h-6 w-6 rounded-lg bg-purple-950 text-purple-300 border border-purple-500/40 flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                        {(safeQuestionsPage - 1) * adminPageSize + idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                            {q.categoryLabel}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">ID: {q.id}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mt-1">
                          {q.question}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {q.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
                      <button
                        onClick={() => { setEditingQuestion(q); setIsQuestionModalOpen(true); }}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-purple-300 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteTarget({ type: 'question', id: q.id, name: q.question })}
                        className="px-2.5 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/30 text-xs font-semibold text-rose-300 cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
                    {q.options.map((opt, i) => (
                      <div key={i} className="p-2 rounded-xl bg-slate-950/60 border border-slate-800 text-xs flex items-start justify-between gap-2">
                        <span className="text-slate-300 text-[11px] leading-tight line-clamp-2">
                          {opt.label}
                        </span>
                        <span className="font-mono font-bold text-amber-300 bg-amber-950/80 px-1.5 py-0.5 rounded text-[10px] shrink-0">
                          {opt.points} Pts
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Pagination
              theme="dark"
              currentPage={safeQuestionsPage}
              totalItems={filteredQuestions.length}
              pageSize={adminPageSize}
              onPageChange={setAdminPage}
              pageSizeOptions={[6, 9, 15, 30]}
              onPageSizeChange={setAdminPageSize}
              itemLabel="soal audit"
              scrollTargetId="admin-list-top"
            />
          </div>
        )}

        {/* TAB 5: BACKUP & RESTORE */}
        {activeTab === 'backup' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h3 className="text-lg font-black text-white font-brand">Cadangan & Pemulihan Database</h3>
              <p className="text-xs text-slate-400">
                Ekspor data dalam format JSON untuk backup lokal, atau impor data snapshot kapan saja.
              </p>
            </div>

            {/* Smart Sync & Anti-Overwrite Banner (User Requirement) */}
            <div className="rounded-2xl border border-sky-500/40 bg-gradient-to-r from-sky-950/40 via-indigo-950/30 to-slate-900/90 p-5 space-y-4 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 shrink-0">
                    <ShieldCheck className="h-6 w-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-white text-base font-brand">
                        Singkronisasi Pintar Anti-Overwrite (Republish Aman)
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-300">
                        Aktif Melindungi Data
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Menjaga 100% data, foto kustom, berita blog, status buka-tutup jalur, dan pengaturan yang telah Anda ubah di Admin agar <strong>TIDAK PERNAH TERTIMPA</strong> saat pengembang melakukan develop ulang kode atau republish aplikasi.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[11px] block">Item Dilindungi Admin</span>
                  <span className="font-bold text-emerald-400 font-mono text-sm">
                    {syncAudit.adminModifiedCounts.total} Item Aman
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[11px] block">Item Baru dari Republish</span>
                  <span className="font-bold text-sky-400 font-mono text-sm">
                    +{syncAudit.totalNewItems} Tersedia
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[11px] block">Keamanan Snapshot</span>
                  <span className="font-bold text-purple-400 font-mono text-sm">
                    Auto Restore Point
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                <p className="text-[11px] text-slate-400 font-mono">
                  Sistem otomatis mengaudit perbedaan antara kode baru dan data lokal Anda.
                </p>
                <button
                  onClick={() => setIsSyncModalOpen(true)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-black text-xs font-brand uppercase tracking-wider shadow-lg transition-all cursor-pointer hover:scale-105 active:scale-95 shrink-0"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Buka Panel Singkronisasi Pintar</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Export Box */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
                <div className="h-10 w-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <Download className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-white text-sm">Unduh Snapshot Database (JSON)</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Simpan seluruh data gunung, rute tektok, katalog ransel, dan soal audit ke dalam satu file JSON lokal.
                </p>
                <button
                  onClick={handleExportJson}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Download className="h-4 w-4" />
                  <span>Ekspor Data ke JSON</span>
                </button>
              </div>

              {/* Import Box */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Upload className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-white text-sm">Pulihkan dari File JSON</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Unggah file cadangan JSON sebelumnya untuk memperbarui seluruh database aplikasi secara instan.
                </p>
                <label className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer border border-slate-700">
                  <Upload className="h-4 w-4" />
                  <span>Pilih File Backup JSON</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Factory Reset Box */}
            <div className="rounded-2xl border border-rose-900/50 bg-rose-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Reset Seluruh Database ke Standar Pabrik</span>
                </div>
                <p className="text-xs text-slate-400 max-w-xl">
                  Tindakan ini akan mengembalikan seluruh 32 gunung, daftar tektok, checklist gear, dan soal audit ke versi bawaan awal sistem.
                </p>
              </div>
              <button
                onClick={() => setDeleteTarget({ type: 'reset-all', name: 'Seluruh Database' })}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs whitespace-nowrap cursor-pointer shadow-md shrink-0"
              >
                Reset ke Default Pabrik
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: BACKSOUND MUSIC */}
        {activeTab === 'backsound' && (
          <AdminBacksoundManager onShowToast={showToast} />
        )}

        {/* TAB 6: GRAFIK & ANALISIS PENGUNJUNG APLIKASI */}
        {activeTab === 'analytics' && (
          <AdminVisitorAnalytics />
        )}

        {/* TAB: PENGATURAN SLIDER HERO FRONTEND */}
        {activeTab === 'slider' && (
          <AdminSliderManager onShowToast={showToast} />
        )}

        {/* TAB: PENGATURAN TEMA APLIKASI (DIPINDAHKAN KE DASHBOARD ADMIN) */}
        {activeTab === 'theme' && (
          <AdminThemeManager onShowToast={showToast} />
        )}

        {/* TAB: PENGATURAN AKUN SOSIAL MEDIA APLIKASI */}
        {activeTab === 'social' && (
          <AdminSocialMediaManager onShowToast={showToast} />
        )}

        {/* TAB: PENGATURAN LOGO, EFEK & PENGAMAN WARNA */}
        {activeTab === 'logo' && (
          <AdminLogoManager onShowToast={showToast} />
        )}

        {/* TAB: AI STUDIO PENGATUR, PENAMBAH & PENGURANG FITUR */}
        {activeTab === 'ai' && (
          <AdminAIManager onShowToast={showToast} />
        )}

        {/* TAB 7: SPONSORS & PARTNERS CRUD */}
        {activeTab === 'sponsors' && (
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Award className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-black text-white font-brand">
                    Manajemen Sponsor & Mitra Pendukung
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Kelola logo sponsor yang ditampilkan di frontend halaman beranda tepat di bawah kartu statistik (EIGER, AREI, Consina, dll).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-56">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari sponsor..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      resetSponsors();
                      showToast('Daftar sponsor di-reset ke mitra default bawaan.');
                    }}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer border border-slate-700 whitespace-nowrap"
                    title="Kembalikan daftar sponsor ke 4 mitra default (Eiger, Arei, Consina, Avtech)"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Bawaan</span>
                  </button>

                  <button
                    onClick={() => handleOpenSponsorModal(null)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg shadow-amber-950/40 transition-all cursor-pointer hover:scale-105 active:scale-95 whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4 stroke-[3]" />
                    <span>Tambah Sponsor</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Info / Sizing Notice Banner */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-bold text-white block">
                    Penyesuaian Ukuran Gambar Logo Otomatis
                  </span>
                  <span className="text-slate-300 text-[11px]">
                    Logo yang diunggah akan otomatis diskalakan secara proporsional (<code className="text-amber-300 font-mono">max-height 40px</code>, <code className="text-amber-300 font-mono">max-width 150px</code>, <code className="text-amber-300 font-mono">object-contain</code>) sehingga tidak gepeng atau terdistorsi saat tayang di beranda.
                  </span>
                </div>
              </div>
              <div className="text-[11px] text-emerald-400 font-mono bg-black/40 px-3 py-1.5 rounded-xl border border-white/10 shrink-0">
                {sponsors.filter(s => s.isActive).length} dari {sponsors.length} Logo Tayang
              </div>
            </div>

            {/* Sponsors Grid */}
            {filteredSponsors.length === 0 ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-slate-800 text-slate-500 flex items-center justify-center">
                  <Award className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-white">Tidak ada sponsor yang ditemukan</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  {searchQuery ? `Tidak ada sponsor dengan kata kunci "${searchQuery}".` : 'Belum ada sponsor yang terdaftar.'}
                </p>
                <button
                  onClick={() => handleOpenSponsorModal(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer hover:bg-amber-400 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Sponsor Pertama</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredSponsors.map((sponsor) => (
                  <div
                    key={sponsor.id}
                    className="group relative rounded-2xl border border-slate-800 bg-slate-900/90 hover:border-slate-700 transition-all p-4 space-y-3 shadow-md flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                            #{sponsor.order || 1}
                          </span>
                          {sponsor.category && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/40 text-amber-300">
                              {sponsor.category}
                            </span>
                          )}
                        </div>

                        {/* Status Toggle Button */}
                        <button
                          onClick={() => {
                            const newStatus = !sponsor.isActive;
                            updateSponsor(sponsor.id, { isActive: newStatus });
                            showToast(`${sponsor.name} ${newStatus ? 'ditampilkan' : 'disembunyikan'} di beranda.`);
                          }}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full cursor-pointer transition-all ${
                            sponsor.isActive
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900'
                              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-750'
                          }`}
                          title="Klik untuk mengubah status tayang di beranda"
                        >
                          {sponsor.isActive ? '● Tayang' : '○ Sembunyi'}
                        </button>
                      </div>

                      {/* Logo Display Box (Adaptive & Proportional) */}
                      <div className="h-24 w-full rounded-2xl bg-[#061811] border border-emerald-500/20 p-4 flex items-center justify-center relative overflow-hidden group/logo">
                        <img
                          src={sponsor.logo}
                          alt={sponsor.name}
                          className="h-10 sm:h-12 w-auto max-w-[140px] sm:max-w-[160px] object-contain transition-transform group-hover/logo:scale-105"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />

                        {/* Quick Replace Logo Overlay */}
                        <label className="absolute inset-0 bg-black/80 backdrop-blur-xs flex flex-col items-center justify-center gap-1 text-emerald-300 text-[11px] font-bold opacity-0 group-hover/logo:opacity-100 transition-opacity cursor-pointer">
                          <Camera className="h-5 w-5 text-emerald-400" />
                          <span>Ganti Gambar Logo</span>
                          <input
                            type="file"
                            accept="image/*,.svg"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleDirectSponsorLogoUpload(sponsor.id, sponsor.name, file);
                            }}
                          />
                        </label>
                      </div>

                      {/* Sponsor Info */}
                      <div>
                        <h4 className="font-extrabold text-white text-sm font-brand truncate" title={sponsor.name}>
                          {sponsor.name}
                        </h4>
                        {sponsor.url ? (
                          <a
                            href={sponsor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-slate-400 hover:text-emerald-400 flex items-center gap-1 mt-0.5 truncate font-mono"
                          >
                            <ExternalLink className="h-3 w-3 shrink-0" />
                            <span className="truncate">{sponsor.url.replace(/^https?:\/\//, '')}</span>
                          </a>
                        ) : (
                          <span className="text-[11px] text-slate-600 italic block mt-0.5 font-mono">
                            Tidak ada tautan
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                      <label className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors" title="Ganti Berkas Logo">
                        <Camera className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Ganti Logo</span>
                        <input
                          type="file"
                          accept="image/*,.svg"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleDirectSponsorLogoUpload(sponsor.id, sponsor.name, file);
                          }}
                        />
                      </label>

                      <button
                        onClick={() => handleOpenSponsorModal(sponsor)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
                        title="Edit Detail Sponsor"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => setDeleteTarget({ type: 'sponsor', id: sponsor.id, name: sponsor.name })}
                        className="px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs font-semibold cursor-pointer transition-colors border border-rose-900/50"
                        title="Hapus Sponsor"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: BLOG / POST BERITA (USER REQUIREMENT) */}
        {activeTab === 'blog' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white font-brand flex items-center gap-2">
                  <span>Post Berita & Warta Blog Gunung</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-purple-950 border border-purple-500/40 text-purple-300 font-mono">
                    {blogPosts.length} Berita
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Publikasikan mitos, legenda, fakta geologi, atau kabar ekspedisi lengkap dengan fitur upload gambar
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari berita / artikel..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleOpenBlogModal(null)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-purple-950/80 transition-all cursor-pointer font-brand uppercase tracking-wider hover:scale-105 active:scale-95 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Post Berita Baru</span>
                </button>
              </div>
            </div>

            {filteredBlogPosts.length === 0 ? (
              <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-slate-800 bg-slate-900/40 space-y-3">
                <BookOpen className="h-12 w-12 text-slate-600 mx-auto" />
                <h4 className="text-base font-bold text-white">Tidak ada artikel berita yang ditemukan</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  {searchQuery
                    ? `Tidak ada artikel yang cocok dengan kata kunci "${searchQuery}".`
                    : 'Belum ada berita yang diposting. Buat postingan berita pertama Anda sekarang!'}
                </p>
                <button
                  onClick={() => handleOpenBlogModal(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs cursor-pointer hover:bg-purple-500 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Post Berita Pertama</span>
                </button>
              </div>
            ) : (
              <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedBlogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="group relative rounded-2xl border border-slate-800 bg-slate-900/90 hover:border-slate-700 transition-all overflow-hidden flex flex-col justify-between shadow-md"
                  >
                    <div>
                      {/* Image Preview Thumbnail with Upload Badge */}
                      <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-slate-950">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-950/80 border border-purple-500/40 text-purple-300 backdrop-blur-md">
                              {post.categoryLabel}
                            </span>
                            {post.isFeatured && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500 text-slate-950">
                                ★ Featured
                              </span>
                            )}
                          </div>

                          {/* Read time badge */}
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/60 border border-white/10 text-slate-200 backdrop-blur-md shrink-0">
                            {post.readTimeMinutes} min read
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-2">
                        {post.mountainName && (
                          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium truncate">
                            <MountainIcon className="h-3 w-3 shrink-0" />
                            <span className="truncate">{post.mountainName}</span>
                          </div>
                        )}

                        <h4 className="font-extrabold text-white text-sm line-clamp-2 leading-snug font-brand" title={post.title}>
                          {post.title}
                        </h4>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {post.summary}
                        </p>

                        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1">
                          <span>{post.publishedAt}</span>
                          <span>Oleh: {post.author}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="p-4 pt-0">
                      <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                        <button
                          onClick={() => {
                            const newFeatured = !post.isFeatured;
                            updateBlogPost(post.id, { isFeatured: newFeatured });
                            showToast(`Status artikel utama ${newFeatured ? 'diaktifkan' : 'dinonaktifkan'}.`);
                          }}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors border ${
                            post.isFeatured
                              ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                          }`}
                          title="Ubah status artikel pilihan"
                        >
                          <span>{post.isFeatured ? '★ Pilihan' : '☆ Jadikan Pilihan'}</span>
                        </button>

                        <button
                          onClick={() => handleOpenBlogModal(post)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
                          title="Edit Berita & Gambar"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-purple-400" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => setDeleteTarget({ type: 'blog', id: post.id, name: post.title })}
                          className="p-2 rounded-xl bg-rose-950/50 hover:bg-rose-900 text-rose-300 text-xs cursor-pointer transition-colors border border-rose-900/40"
                          title="Hapus Berita"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Pagination
                theme="dark"
                currentPage={getSafePage(filteredBlogPosts.length)}
                totalItems={filteredBlogPosts.length}
                pageSize={adminPageSize}
                onPageChange={setAdminPage}
                pageSizeOptions={[6, 9, 15, 30]}
                onPageSizeChange={setAdminPageSize}
                itemLabel="artikel berita"
                scrollTargetId="admin-list-top"
              />
              </>
            )}
          </div>
        )}

        {/* TAB: eShop Gear Outdoor (Afiliasi Toko Resmi Brand) */}
        {activeTab === 'eshop' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-white font-brand flex items-center gap-2">
                  <span>Katalog eShop Gear & Afiliasi Brand</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono">
                    {eshopItems.length} Produk
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Kelola database peralatan pendakian (Backpack, Jaket, Sepatu, Tenda, Tracking Pole, Topi, Aksesoris) dengan tautan langsung ke official store brand (Arei, Consina, EIGER, TNF, NorthWest dll).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Cari barang, brand, tipe..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-8 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                      title="Hapus pencarian"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsBrandManagerOpen(true)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all cursor-pointer shrink-0"
                  title="Tambah & Kelola Brand Resmi"
                >
                  <Tag className="h-3.5 w-3.5 text-amber-400" />
                  <span>+ Brand ({eshopBrands.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCategoryManagerOpen(true)}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all cursor-pointer shrink-0"
                  title="Tambah & Kelola Kategori Peralatan"
                >
                  <Layers className="h-3.5 w-3.5 text-emerald-400" />
                  <span>+ Kategori ({eshopCategories.length})</span>
                </button>

                <button
                  onClick={() => handleOpenEShopModal(null)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-950/80 transition-all cursor-pointer font-brand uppercase tracking-wider hover:scale-105 active:scale-95 shrink-0 w-full sm:w-auto"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Tambah Produk eShop</span>
                </button>
              </div>
            </div>

            {filteredEShopItems.length === 0 ? (
              <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-slate-800 bg-slate-900/40 space-y-3">
                <ShoppingBag className="h-12 w-12 text-slate-600 mx-auto" />
                <h4 className="text-base font-bold text-white">Tidak ada produk eShop yang cocok</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  {searchQuery
                    ? `Tidak ada produk yang cocok dengan kata kunci "${searchQuery}".`
                    : 'Belum ada produk peralatan dalam katalog eShop. Tambahkan produk pertama Anda sekarang!'}
                </p>
                <button
                  onClick={() => handleOpenEShopModal(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs cursor-pointer hover:bg-emerald-500 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Produk Pertama</span>
                </button>
              </div>
            ) : (
              <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginatedEShopItems.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-2xl border border-slate-800 bg-slate-900/90 hover:border-emerald-500/50 transition-all overflow-hidden flex flex-col justify-between shadow-md"
                  >
                    <div>
                      {/* Image Preview Thumbnail with Auto-Slider */}
                      <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden bg-slate-950">
                        <EShopImageSlider
                          images={item.images && item.images.length > 0 ? item.images : [item.image]}
                          fallbackImage={item.image}
                          alt={item.name}
                          sliderConfig={item.sliderConfig}
                          aspectRatioClass="aspect-[16/10] sm:aspect-video"
                          autoSlideIntervalMs={3600}
                          showDots={true}
                          showCounter={false}
                          showCaption={true}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90 pointer-events-none z-10" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5 z-20 pointer-events-none">
                          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 backdrop-blur-md">
                              {item.brand}
                            </span>
                            {item.badge && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500 text-slate-950">
                                {item.badge}
                              </span>
                            )}
                          </div>

                          {/* Category or Jacket subtype & Discount Badge */}
                          <div className="flex items-center gap-1 shrink-0">
                            {((item.discountPercent && item.discountPercent > 0) || (item.originalPrice && item.originalPrice > item.price)) && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-600 text-white shadow-xs">
                                -{item.discountPercent || Math.round((((item.originalPrice || 0) - item.price) / (item.originalPrice || 1)) * 100)}%
                              </span>
                            )}
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/70 border border-white/10 text-slate-200 backdrop-blur-md uppercase max-w-[110px] truncate">
                              {item.jacketType || item.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-emerald-400">
                            {item.storePlatform}
                          </span>
                          <span className="text-slate-400 font-mono">
                            ★ {item.rating.toFixed(1)} ({item.reviewsCount})
                          </span>
                        </div>

                        <h4 className="font-extrabold text-white text-sm line-clamp-2 leading-snug font-brand" title={item.name}>
                          {item.name}
                        </h4>

                        <p className="text-xs text-slate-400 line-clamp-1 font-mono text-emerald-300/80">
                          {item.typeDetail}
                        </p>

                        <div className="flex items-baseline gap-2 pt-1 flex-wrap">
                          <span className="text-base font-black text-white font-mono">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price)}
                          </span>
                          {item.originalPrice && item.originalPrice > item.price && (
                            <span className="text-[11px] text-slate-500 line-through font-mono">
                              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.originalPrice)}
                            </span>
                          )}
                          {((item.discountPercent && item.discountPercent > 0) || (item.originalPrice && item.originalPrice > item.price)) && (
                            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
                              Hemat {item.discountPercent || Math.round((((item.originalPrice || 0) - item.price) / (item.originalPrice || 1)) * 100)}%
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-slate-400 line-clamp-1">
                          {item.specs[0] || item.description}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="p-4 pt-0">
                      <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                        <a
                          href={item.affiliateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 hover:text-white hover:bg-emerald-900/50"
                          title="Tes Link Toko Online Resmi"
                        >
                          <span>Buka Toko</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>

                        <button
                          onClick={() => handleOpenEShopModal(item)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
                          title="Edit Produk eShop"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => setDeleteTarget({ type: 'eshop', id: item.id, name: item.name })}
                          className="p-2 rounded-xl bg-rose-950/50 hover:bg-rose-900 text-rose-300 text-xs cursor-pointer transition-colors border border-rose-900/40"
                          title="Hapus Produk"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Pagination
                theme="dark"
                currentPage={getSafePage(filteredEShopItems.length)}
                totalItems={filteredEShopItems.length}
                pageSize={adminPageSize}
                onPageChange={setAdminPage}
                pageSizeOptions={[8, 12, 20, 40]}
                onPageSizeChange={setAdminPageSize}
                itemLabel="produk eShop"
                scrollTargetId="admin-list-top"
              />
              </>
            )}
          </div>
        )}
      </main>

      {/* CRUD Modals */}
      <AdminMountainModal
        isOpen={isMountainModalOpen}
        mountain={editingMountain}
        initialTab={mountainModalTab}
        onClose={() => setIsMountainModalOpen(false)}
        onSave={handleSaveMountain}
      />

      <AdminTektokModal
        isOpen={isTektokModalOpen}
        tektok={editingTektok}
        onClose={() => setIsTektokModalOpen(false)}
        onSave={handleSaveTektok}
      />

      <AdminGearModal
        isOpen={isGearModalOpen}
        item={editingGear}
        onClose={() => setIsGearModalOpen(false)}
        onSave={handleSaveGear}
      />

      <AdminQuestionModal
        isOpen={isQuestionModalOpen}
        question={editingQuestion}
        onClose={() => setIsQuestionModalOpen(false)}
        onSave={handleSaveQuestion}
      />

      <AdminSponsorModal
        isOpen={isSponsorModalOpen}
        sponsor={editingSponsor}
        onClose={() => setIsSponsorModalOpen(false)}
        onSave={handleSaveSponsor}
      />

      <AdminBlogModal
        isOpen={isBlogModalOpen}
        post={editingBlogPost}
        onClose={() => setIsBlogModalOpen(false)}
        onSave={handleSaveBlogPost}
      />

      {/* eShop Outdoor Gear Modal */}
      <AdminEShopModal
        isOpen={isEShopModalOpen}
        item={editingEShopItem}
        onClose={() => setIsEShopModalOpen(false)}
        onSave={handleSaveEShopItem}
      />

      {/* Brand Manager Modal */}
      {isBrandManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-left relative">
            <button
              onClick={() => setIsBrandManagerOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Tag className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Kelola Brand Resmi Outdoor</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                    {eshopBrands.length} Brand
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Daftar brand terverifikasi yang tampil pada filter eShop dan formulir produk.
                </p>
              </div>
            </div>

            {/* Input Tambah Brand Baru */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-emerald-400">
                + Tambah Brand Resmi Baru
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={adminNewBrandInput}
                  onChange={e => setAdminNewBrandInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const trimmed = adminNewBrandInput.trim();
                      if (trimmed) {
                        addEShopBrand(trimmed);
                        setAdminNewBrandInput('');
                        showToast(`Brand "${trimmed}" berhasil ditambahkan!`);
                      }
                    }
                  }}
                  placeholder="Contoh: Deuter / Salomon / Osprey"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = adminNewBrandInput.trim();
                    if (trimmed) {
                      addEShopBrand(trimmed);
                      setAdminNewBrandInput('');
                      showToast(`Brand "${trimmed}" berhasil ditambahkan!`);
                    }
                  }}
                  disabled={!adminNewBrandInput.trim()}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs cursor-pointer transition-colors shrink-0"
                >
                  Tambah
                </button>
              </div>
            </div>

            {/* Daftar Brand Tersimpan */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Daftar Brand Aktif:
              </div>
              <div className="flex flex-wrap gap-2">
                {eshopBrands.map(brand => (
                  <div
                    key={brand}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 shadow-sm"
                  >
                    <span>{brand}</span>
                    {brand !== 'Semua Brand' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Hapus brand "${brand}" dari daftar pilihan?`)) {
                            deleteEShopBrand(brand);
                            showToast(`Brand "${brand}" telah dihapus.`);
                          }
                        }}
                        className="text-slate-500 hover:text-rose-400 p-0.5 rounded cursor-pointer transition-colors"
                        title={`Hapus brand ${brand}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Kembalikan daftar brand ke standar awal?')) {
                    resetEShopBrands();
                    showToast('Daftar brand dikembalikan ke default.');
                  }
                }}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsBrandManagerOpen(false);
                  showToast('Daftar brand eShop berhasil disimpan dan diterapkan!');
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs cursor-pointer shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[3]" />
                <span>Simpan & Terapkan Brand</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Manager Modal */}
      {isCategoryManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-left relative">
            <button
              onClick={() => setIsCategoryManagerOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Kelola Kategori Peralatan eShop</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                    {eshopCategories.length} Kategori
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Daftar kategori peralatan pendakian pada tab frontend dan formulir produk.
                </p>
              </div>
            </div>

            {/* Input Tambah Kategori Baru */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-emerald-400">
                + Tambah Kategori Peralatan Baru
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={adminNewCategoryInput}
                  onChange={e => setAdminNewCategoryInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const trimmed = adminNewCategoryInput.trim();
                      if (trimmed) {
                        const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || `cat_${Date.now()}`;
                        addEShopCategory({ id: slug, label: trimmed, icon: 'ShoppingBag' });
                        setAdminNewCategoryInput('');
                        showToast(`Kategori "${trimmed}" berhasil ditambahkan!`);
                      }
                    }
                  }}
                  placeholder="Misal: Matras, Hammock & Flysheet"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = adminNewCategoryInput.trim();
                    if (trimmed) {
                      const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || `cat_${Date.now()}`;
                      addEShopCategory({ id: slug, label: trimmed, icon: 'ShoppingBag' });
                      setAdminNewCategoryInput('');
                      showToast(`Kategori "${trimmed}" berhasil ditambahkan!`);
                    }
                  }}
                  disabled={!adminNewCategoryInput.trim()}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs cursor-pointer transition-colors shrink-0"
                >
                  Tambah
                </button>
              </div>
            </div>

            {/* Daftar Kategori Tersimpan */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Daftar Kategori Aktif:
              </div>
              <div className="flex flex-col gap-2">
                {eshopCategories.map(cat => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{cat.label}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({cat.id})</span>
                    </div>
                    {cat.id !== 'all' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Hapus kategori "${cat.label}" dari katalog?`)) {
                            deleteEShopCategory(cat.id);
                            showToast(`Kategori "${cat.label}" telah dihapus.`);
                          }
                        }}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded cursor-pointer transition-colors"
                        title={`Hapus kategori ${cat.label}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (confirm('Kembalikan daftar kategori ke standar awal?')) {
                    resetEShopCategories();
                    showToast('Daftar kategori dikembalikan ke default.');
                  }
                }}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Reset Default
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCategoryManagerOpen(false);
                  showToast('Daftar kategori perlengkapan berhasil disimpan dan diterapkan!');
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs cursor-pointer shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[3]" />
                <span>Simpan & Terapkan Kategori</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smart Sync & Anti-Overwrite Modal (User Requirement) */}
      <AdminSmartSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        onSuccessToast={showToast}
      />

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 border border-slate-700 p-6 space-y-4 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Konfirmasi Penghapusan</h3>
              <p className="text-xs text-slate-400 mt-1">
                Apakah Anda yakin ingin menghapus <strong>"{deleteTarget.name}"</strong>? Perubahan ini akan langsung berdampak pada aplikasi GunungReady.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer"
              >
                Ya, Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RUANG FITUR BARU (SLOT EKSTENSI & PENGEMBANGAN) */}
      {isNewFeatureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 max-w-xl w-full shadow-2xl space-y-5 text-left relative">
            <button
              onClick={() => setIsNewFeatureModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/40">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Ruang & Slot Fitur Baru</span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Siap Digunakan
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Slot terdedikasi untuk ekspansi modul masa depan tanpa merusak tata letak dashboard.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
              Tata letak navigasi admin telah dipisahkan menjadi dua baris: Baris atas untuk katalog konten utama, dan Baris bawah khusus untuk <strong>Grafik Pengunjung</strong>, backup database, serta <strong>slot ruang fitur baru</strong>. Ini menjamin menu tidak akan lagi terpotong pada resolusi layar apa pun.
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Contoh Fitur Yang Siap Ditambahkan Kapan Saja:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/40 transition-colors">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Manajemen Porter & Guide
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Database direktori porter lokal, tarif resmi, dan kontak basecamp.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/40 transition-colors">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    Radar Cuaca BMKG / PVMBG
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Peringatan dini status vulkanik erupsi & prakiraan hujan real-time.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/40 transition-colors">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    Broadcast SIMAKSI Jalur
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Notifikasi buka/tutup jalur pendakian via WhatsApp / pengumuman banner.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-emerald-500/40 transition-colors">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-purple-400" />
                    E-Ticket & Booking Online
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Pencatatan registrasi simaksi dan kuota pendaki per hari di basecamp.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsNewFeatureModalOpen(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer shadow-lg shadow-emerald-950/60"
              >
                Tutup & Lanjutkan Kelola Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Pengaturan Slider Hero FrontEnd */}
      <HeroSliderSettingsModal
        isOpen={isHeroSliderModalOpen}
        onClose={() => setIsHeroSliderModalOpen(false)}
      />
    </div>
  );
};
