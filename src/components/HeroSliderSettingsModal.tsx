import React, { useState, useRef, useMemo } from 'react';
import {
  X,
  Sliders,
  Upload,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Check,
  Eye,
  Image as ImageIcon,
  Clock,
  Sparkles,
  Maximize2,
  Layers,
  Type,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Move,
  Film,
  Compass
} from 'lucide-react';
import { useData } from '../GUIDE/DataContext';
import {
  HeroSliderConfig,
  HeroSlideItem,
  SliderAnimationType,
  SliderHeightOption,
  DEFAULT_HERO_SLIDER_CONFIG
} from '../data/heroSliderData';
import { resizeImageFileToBase64, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';

interface HeroSliderSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast?: (msg: string) => void;
}

export const HeroSliderSettingsModal: React.FC<HeroSliderSettingsModalProps> = ({
  isOpen,
  onClose,
  onShowToast
}) => {
  const {
    heroSliderConfig,
    updateHeroSliderConfig,
    resetHeroSliderConfig,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    reorderHeroSlides,
    mountains
  } = useData();

  const [activeTab, setActiveTab] = useState<'speed_anim' | 'slides_manage' | 'text_info' | 'preview'>('speed_anim');
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [previewSlideIdx, setPreviewSlideIdx] = useState(0);

  // File inputs
  const newSlideFileInputRef = useRef<HTMLInputElement>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);
  const [replacingTargetSlideId, setReplacingTargetSlideId] = useState<string | null>(null);

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    if (onShowToast) {
      onShowToast(msg);
    }
  };

  // Upload new image from local PC to create a new slide
  const handleUploadNewImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const base64 = await resizeImageFileToBase64(file, 1600, 900, 0.85);

      const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      const capitalizedTitle = fileNameWithoutExt.charAt(0).toUpperCase() + fileNameWithoutExt.slice(1);

      const newSlide: HeroSlideItem = {
        id: `custom-slide-${Date.now()}`,
        name: capitalizedTitle || 'Panorama Gunung Baru',
        image: base64,
        subtitle: 'Foto Unggahan dari PC Lokal',
        description: 'Informasi jalur dan pemandangan alam pegunungan Indonesia.',
        badge: 'Foto Eksklusif',
        badgeColor: 'bg-emerald-500/80 text-white',
        actionText: 'Jelajahi SIMAKSI',
        actionType: 'explore',
        isActive: true,
        order: heroSliderConfig.slides.length + 1
      };

      addHeroSlide(newSlide);
      setEditingSlideId(newSlide.id);
      setActiveTab('slides_manage');
      showNotification(`Gambar "${file.name}" berhasil diunggah dari PC dan ditambahkan ke slider!`);
    } catch (err: any) {
      console.error(err);
      showNotification(`Gagal mengunggah gambar: ${err?.message || 'Format tidak didukung'}`);
    } finally {
      setIsUploading(false);
      if (newSlideFileInputRef.current) newSlideFileInputRef.current.value = '';
    }
  };

  // Replace existing slide image with local PC file
  const handleReplaceImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !replacingTargetSlideId) return;

    try {
      setIsUploading(true);
      const base64 = await resizeImageFileToBase64(file, 1600, 900, 0.85);
      updateHeroSlide(replacingTargetSlideId, { image: base64 });
      showNotification(`Foto slide berhasil diganti dengan berkas PC "${file.name}"!`);
    } catch (err: any) {
      console.error(err);
      showNotification(`Gagal mengganti gambar: ${err?.message || 'Error proses'}`);
    } finally {
      setIsUploading(false);
      setReplacingTargetSlideId(null);
      if (replaceFileInputRef.current) replaceFileInputRef.current.value = '';
    }
  };

  // Trigger file dialog to replace a specific slide
  const triggerReplaceSlideImage = (slideId: string) => {
    setReplacingTargetSlideId(slideId);
    replaceFileInputRef.current?.click();
  };

  // Move slide up or down
  const handleMoveSlide = (index: number, direction: 'up' | 'down') => {
    const slides = [...heroSliderConfig.slides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= slides.length) return;

    const temp = slides[index];
    slides[index] = slides[targetIndex];
    slides[targetIndex] = temp;

    // re-assign orders
    slides.forEach((s, idx) => {
      s.order = idx + 1;
    });

    reorderHeroSlides(slides);
  };

  // Add slide from database mountain
  const handleAddFromMountain = (mountainId: string) => {
    const m = mountains.find(item => item.id === mountainId);
    if (!m) return;

    const newSlide: HeroSlideItem = {
      id: `${m.id}-${Date.now()}`,
      mountainId: m.id,
      name: `${m.name} ${m.elevation} mdpl`,
      image: m.image,
      subtitle: `${m.location} • Status: ${m.statusJalur}`,
      description: m.description ? m.description.slice(0, 140) + '...' : `Puncak megah di ${m.location}.`,
      badge: m.statusJalur === 'Buka Normal' ? 'Jalur Buka Normal' : m.statusJalur,
      badgeColor: m.statusJalur === 'Buka Normal' ? 'bg-emerald-500/80 text-white' : 'bg-amber-500/80 text-slate-950 font-black',
      actionText: 'Jelajahi Jalur & SIMAKSI',
      actionType: 'explore',
      isActive: true,
      order: heroSliderConfig.slides.length + 1
    };

    addHeroSlide(newSlide);
    showNotification(`Gunung ${m.name} ditambahkan ke slider!`);
  };

  const activeSlides = heroSliderConfig.slides.filter(s => s.isActive);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Hidden File Inputs */}
      <input
        type="file"
        ref={newSlideFileInputRef}
        onChange={handleUploadNewImage}
        accept={IMAGE_INPUT_ACCEPT}
        className="hidden"
      />
      <input
        type="file"
        ref={replaceFileInputRef}
        onChange={handleReplaceImage}
        accept={IMAGE_INPUT_ACCEPT}
        className="hidden"
      />

      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-[#061811] border border-emerald-500/40 shadow-2xl shadow-black/90 overflow-hidden text-white">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-emerald-900/60 bg-[#04120d]">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-2.5 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-300">
              <Sliders className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-xl font-black text-white font-brand">
                  Pengaturan Slider FrontEnd
                </h2>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono font-bold px-2 py-0.5 rounded-full">
                  Hero Utama
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Atur kecepatan, upload foto dari PC, animasi peralihan, ukuran, dan teks informasi slider.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (window.confirm('Kembalikan seluruh pengaturan slider hero ke setelan awal default?')) {
                  resetHeroSliderConfig();
                  showNotification('Pengaturan slider berhasil dikembalikan ke default!');
                }
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              title="Reset ke setelan pabrik default"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Default</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Tutup Modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="flex items-center gap-2 px-5 sm:px-7 py-2.5 border-b border-emerald-900/50 bg-[#030f0a] overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('speed_anim')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'speed_anim'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>1. Kecepatan, Animasi & Ukuran</span>
          </button>

          <button
            onClick={() => setActiveTab('slides_manage')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'slides_manage'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>2. Kelola Foto & Upload PC</span>
            <span className="text-[10px] bg-black/40 px-1.5 py-0.2 rounded-md font-mono text-emerald-300">
              {heroSliderConfig.slides.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('text_info')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'text_info'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            <span>3. Teks Informasi & Layout</span>
          </button>

          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'preview'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>4. Pratinjau Langsung (Live Preview)</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* ======================================================== */}
          {/* TAB 1: KECEPATAN SLIDER, JENIS ANIMASI, & UKURAN GAMBAR */}
          {/* ======================================================== */}
          {activeTab === 'speed_anim' && (
            <div className="space-y-6">
              {/* 1. Kecepatan Slider (Speed) */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-emerald-400" />
                    <div>
                      <h3 className="text-sm font-bold text-white font-brand">
                        Kecepatan Rotasi Slider (Autoplay Speed)
                      </h3>
                      <p className="text-xs text-slate-400">
                        Durasi waktu jeda otomatis sebelum slide berganti ke foto berikutnya.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-emerald-300 font-mono">
                      {heroSliderConfig.autoplaySpeed}
                    </span>
                    <span className="text-xs text-slate-400">detik / slide</span>
                  </div>
                </div>

                {/* Slider Input */}
                <div className="space-y-2">
                  <input
                    type="range"
                    min="2"
                    max="12"
                    step="0.5"
                    value={heroSliderConfig.autoplaySpeed}
                    onChange={(e) => updateHeroSliderConfig({ autoplaySpeed: parseFloat(e.target.value) })}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-emerald-950/60 rounded-lg"
                  />
                  {/* Preset Buttons */}
                  <div className="flex items-center gap-2 pt-1 flex-wrap">
                    <span className="text-[11px] text-slate-400 font-medium">Pilihan Cepat:</span>
                    {[2, 3, 4.5, 6, 8, 10].map((sec) => (
                      <button
                        key={sec}
                        onClick={() => updateHeroSliderConfig({ autoplaySpeed: sec })}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                          heroSliderConfig.autoplaySpeed === sec
                            ? 'bg-emerald-500 text-slate-950 shadow-xs'
                            : 'bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900 border border-emerald-500/30'
                        }`}
                      >
                        {sec}s {sec === 4.5 ? '(Default)' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Autoplay & Pause on Hover toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-emerald-900/40">
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#04140d] border border-white/5 cursor-pointer hover:border-emerald-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.isAutoplay}
                      onChange={(e) => updateHeroSliderConfig({ isAutoplay: e.target.checked })}
                      className="rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Autoplay Berjalan Otomatis</div>
                      <div className="text-[11px] text-slate-400">Slider berputar sendiri tanpa harus diklik</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#04140d] border border-white/5 cursor-pointer hover:border-emerald-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.pauseOnHover}
                      onChange={(e) => updateHeroSliderConfig({ pauseOnHover: e.target.checked })}
                      className="rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Jeda Saat Kursor di Atas Foto</div>
                      <div className="text-[11px] text-slate-400">Pause saat pengunjung sedang melihat detail</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* 2. Jenis Animasi Peralihan (Transition Animation) */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Film className="h-5 w-5 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-brand">
                      Jenis Animasi Peralihan (Transition Effect)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Pilih efek gerak saat slide berganti dari satu foto gunung ke foto berikutnya.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'fade' as SliderAnimationType,
                      title: 'Memudar Halus (Crossfade)',
                      desc: 'Peralihan lembut klasik, nyaman di mata tanpa getaran mendadak.',
                      badge: 'Populer'
                    },
                    {
                      id: 'slide' as SliderAnimationType,
                      title: 'Geser Horizontal (Slide)',
                      desc: 'Perpindahan horizontal menyamping dinamis kiri ke kanan.',
                      badge: 'Dinamis'
                    },
                    {
                      id: 'ken-burns' as SliderAnimationType,
                      title: 'Ken Burns Sinematik',
                      desc: 'Zoom dan panning perlahan layaknya film dokumenter National Geographic.',
                      badge: 'Sinematik'
                    },
                    {
                      id: 'zoom' as SliderAnimationType,
                      title: 'Zoom In & Fade',
                      desc: 'Pembesaran perspektif halus dari dalam menuju keluar.',
                      badge: 'Elegan'
                    },
                    {
                      id: 'blur-fade' as SliderAnimationType,
                      title: 'Blur Dissolve Modern',
                      desc: 'Efek pembubaran fokus kabur dengan resolusi tajam.',
                      badge: 'Modern'
                    }
                  ].map((anim) => {
                    const isSelected = heroSliderConfig.animationType === anim.id;
                    return (
                      <button
                        key={anim.id}
                        type="button"
                        onClick={() => updateHeroSliderConfig({ animationType: anim.id })}
                        className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer relative ${
                          isSelected
                            ? 'bg-emerald-950/80 border-emerald-400 ring-2 ring-emerald-500/40 shadow-lg'
                            : 'bg-[#04140d] border-white/5 hover:border-emerald-500/30 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white flex items-center gap-1.5">
                            {anim.title}
                          </span>
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                            {anim.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {anim.desc}
                        </p>
                        {isSelected && (
                          <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Ukuran Gambar yang Digunakan untuk Slider (Slider Height & Aspect Ratio) */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Maximize2 className="h-5 w-5 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-brand">
                      Ukuran & Rasio Tampilan Slider (Slider Size & Height)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Sesuaikan tinggi kontainer slider agar serasi dengan resolusi layar dan estetika website.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      id: 'compact' as SliderHeightOption,
                      title: 'Ringkas (Compact)',
                      heightLabel: '320px - 440px',
                      desc: 'Hemat ruang layar, menu status di bawah langsung terlihat.'
                    },
                    {
                      id: 'standard' as SliderHeightOption,
                      title: 'Standar Panorama (16:9)',
                      heightLabel: '440px - 540px',
                      desc: 'Default optimal seimbang untuk desktop dan tablet.'
                    },
                    {
                      id: 'cinematic' as SliderHeightOption,
                      title: 'Sinematik Megah',
                      heightLabel: '540px - 660px',
                      desc: 'Tampilan megah memukau dengan visual lanskap penuh.'
                    },
                    {
                      id: 'ultrawide' as SliderHeightOption,
                      title: 'Ultra-Wide (21:9)',
                      heightLabel: 'Rasio Bioskop 21:9',
                      desc: 'Format panorama ekstra lebar menyerupai layar bioskop.'
                    }
                  ].map((size) => {
                    const isSelected = heroSliderConfig.sliderHeight === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => updateHeroSliderConfig({ sliderHeight: size.id })}
                        className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-950/80 border-emerald-400 ring-2 ring-emerald-500/40 shadow-lg'
                            : 'bg-[#04140d] border-white/5 hover:border-emerald-500/30 text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-bold text-white mb-0.5">{size.title}</div>
                        <div className="text-[10px] font-mono text-emerald-400 mb-1.5 font-bold">
                          {size.heightLabel}
                        </div>
                        <p className="text-[10.5px] text-slate-400 leading-relaxed">
                          {size.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Mode Fit Gambar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-emerald-900/40">
                  <div className="text-xs text-slate-300">
                    <span className="font-bold text-white">Mode Penyesuaian Foto (Object Fit):</span>
                    <span className="text-slate-400 block sm:inline sm:ml-1">
                      Pilih bagaimana gambar mengisi bidang slider
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateHeroSliderConfig({ objectFit: 'cover' })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        heroSliderConfig.objectFit === 'cover'
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-emerald-950/60 text-slate-400 hover:text-white border border-emerald-500/30'
                      }`}
                    >
                      Cover (Penuh Tanpa Celah)
                    </button>
                    <button
                      onClick={() => updateHeroSliderConfig({ objectFit: 'contain' })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        heroSliderConfig.objectFit === 'contain'
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-emerald-950/60 text-slate-400 hover:text-white border border-emerald-500/30'
                      }`}
                    >
                      Contain (Proporsional Utuh)
                    </button>
                  </div>
                </div>

                {/* Jumlah Maksimal Gambar yang Ditampilkan */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-emerald-900/40">
                  <div>
                    <div className="text-xs font-bold text-white">Jumlah Maksimal Slide di Rotasi</div>
                    <div className="text-[11px] text-slate-400">
                      Batasi berapa foto aktif yang berputar di slider depan ({activeSlides.length} slide aktif saat ini)
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max={Math.max(1, heroSliderConfig.slides.length)}
                      value={heroSliderConfig.maxSlidesToShow || 7}
                      onChange={(e) => updateHeroSliderConfig({ maxSlidesToShow: parseInt(e.target.value, 10) })}
                      className="accent-emerald-500 cursor-pointer h-2 bg-emerald-950/60 rounded-lg w-32"
                    />
                    <span className="font-mono font-bold text-emerald-300 text-sm min-w-[50px] text-right">
                      {heroSliderConfig.maxSlidesToShow || 7} Slide
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: KELOLA SLIDE & UPLOAD GAMBAR DARI LOKAL PC */}
          {/* ======================================================== */}
          {activeTab === 'slides_manage' && (
            <div className="space-y-6">
              {/* Action Bar: Upload from PC & Pick from Database */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-[#041f14] to-emerald-950/80 border border-emerald-500/35 shadow-lg">
                <div>
                  <h3 className="text-sm font-black text-white font-brand">
                    Upload & Kelola Koleksi Foto Slider
                  </h3>
                  <p className="text-xs text-slate-300">
                    Unggah foto resolusi tinggi langsung dari memori komputer lokal Anda (JPG, PNG, WebP)
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => newSlideFileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg hover:scale-105 transition-all cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>{isUploading ? 'Memproses...' : 'Upload Gambar dari PC'}</span>
                  </button>
                </div>
              </div>

              {/* Quick Add from Database Dropdown */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-slate-300 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-emerald-400" />
                  <span>Atau pilih gunung dari database untuk dijadikan slide baru:</span>
                </span>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleAddFromMountain(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  defaultValue=""
                  className="rounded-xl bg-[#04140d] border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400 cursor-pointer"
                >
                  <option value="" disabled>+ Pilih Gunung dari Database...</option>
                  {mountains.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.elevation} mdpl) - {m.location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Slide List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span>Daftar Slide ({heroSliderConfig.slides.length} item)</span>
                  <span>Gunakan tombol panah untuk mengatur urutan rotasi</span>
                </div>

                {heroSliderConfig.slides.map((slide, idx) => {
                  const isEditing = editingSlideId === slide.id;
                  return (
                    <div
                      key={slide.id}
                      className={`rounded-2xl border transition-all ${
                        isEditing
                          ? 'bg-[#052115] border-emerald-400 shadow-xl'
                          : slide.isActive
                          ? 'bg-[#04140d]/90 border-emerald-500/30'
                          : 'bg-black/40 border-white/5 opacity-60'
                      } p-4`}
                    >
                      {/* Slide Row Summary */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {/* Slide Order Badge */}
                          <span className="h-7 w-7 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-emerald-400 shrink-0">
                            #{idx + 1}
                          </span>

                          {/* Thumbnail */}
                          <div className="relative h-14 w-24 rounded-xl overflow-hidden border border-emerald-500/30 shrink-0 bg-black">
                            <img
                              src={slide.image}
                              alt={slide.name}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = '/images/mountains/bromo.jpg';
                              }}
                            />
                            {slide.image.startsWith('data:') && (
                              <span className="absolute bottom-0 right-0 text-[8px] bg-emerald-600 px-1 text-white font-mono font-bold">
                                PC
                              </span>
                            )}
                          </div>

                          {/* Info */}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs sm:text-sm font-bold text-white truncate font-brand">
                                {slide.name}
                              </h4>
                              {slide.badge && (
                                <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${slide.badgeColor || 'bg-emerald-950 text-emerald-300'}`}>
                                  {slide.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 truncate max-w-sm">
                              {slide.subtitle || slide.description || 'Tanpa teks tambahan'}
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                          {/* Toggle Active */}
                          <button
                            type="button"
                            onClick={() => updateHeroSlide(slide.id, { isActive: !slide.isActive })}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              slide.isActive
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-black/40 text-slate-500 border border-white/10'
                            }`}
                            title={slide.isActive ? 'Slide aktif di slider' : 'Slide dinonaktifkan'}
                          >
                            {slide.isActive ? 'Aktif' : 'Nonaktif'}
                          </button>

                          {/* Ganti Gambar dari PC */}
                          <button
                            type="button"
                            onClick={() => triggerReplaceSlideImage(slide.id)}
                            className="p-1.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 hover:text-white transition-all cursor-pointer"
                            title="Ganti gambar ini dengan foto dari PC lokal"
                          >
                            <Upload className="h-4 w-4" />
                          </button>

                          {/* Toggle Detail Edit Form */}
                          <button
                            type="button"
                            onClick={() => setEditingSlideId(isEditing ? null : slide.id)}
                            className="px-2.5 py-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
                          >
                            {isEditing ? 'Tutup Edit' : 'Edit Teks'}
                          </button>

                          {/* Move Up */}
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveSlide(idx, 'up')}
                            className="p-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                            title="Geser ke atas"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>

                          {/* Move Down */}
                          <button
                            type="button"
                            disabled={idx === heroSliderConfig.slides.length - 1}
                            onClick={() => handleMoveSlide(idx, 'down')}
                            className="p-1.5 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                            title="Geser ke bawah"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => {
                              if (heroSliderConfig.slides.length <= 1) {
                                alert('Minimal harus ada 1 slide pada slider!');
                                return;
                              }
                              if (window.confirm(`Hapus slide "${slide.name}" dari slider?`)) {
                                deleteHeroSlide(slide.id);
                                showNotification(`Slide "${slide.name}" telah dihapus.`);
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 hover:text-white transition-colors cursor-pointer"
                            title="Hapus slide"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Detail Edit Panel */}
                      {isEditing && (
                        <div className="mt-4 pt-4 border-t border-emerald-900/50 grid grid-cols-1 md:grid-cols-2 gap-3.5 animate-in fade-in duration-150">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Judul Slide / Nama Gunung:
                            </label>
                            <input
                              type="text"
                              value={slide.name}
                              onChange={(e) => updateHeroSlide(slide.id, { name: e.target.value })}
                              placeholder="Misal: Gunung Penanggungan 1.653 mdpl"
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Subtitle / Tagline:
                            </label>
                            <input
                              type="text"
                              value={slide.subtitle || ''}
                              onChange={(e) => updateHeroSlide(slide.id, { subtitle: e.target.value })}
                              placeholder="Misal: Puncak Pawitra • 100+ Candi Purbakala"
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Deskripsi / Info Jalur & Keindahan:
                            </label>
                            <textarea
                              rows={2}
                              value={slide.description || ''}
                              onChange={(e) => updateHeroSlide(slide.id, { description: e.target.value })}
                              placeholder="Tuliskan gambaran singkat keindahan atau informasi penting jalur pendakian..."
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Badge Status / Label:
                            </label>
                            <input
                              type="text"
                              value={slide.badge || ''}
                              onChange={(e) => updateHeroSlide(slide.id, { badge: e.target.value })}
                              placeholder="Misal: Jalur Buka Normal, SIMAKSI Aktif, dll."
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Teks Tombol Aksi (CTA Button):
                            </label>
                            <input
                              type="text"
                              value={slide.actionText || ''}
                              onChange={(e) => updateHeroSlide(slide.id, { actionText: e.target.value })}
                              placeholder="Misal: Jelajahi Jalur & SIMAKSI"
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Tipe Aksi Tombol:
                            </label>
                            <select
                              value={slide.actionType || 'explore'}
                              onChange={(e) => updateHeroSlide(slide.id, { actionType: e.target.value as any })}
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            >
                              <option value="explore">Buka Menu Jelajah / Info SIMAKSI</option>
                              <option value="audit">Buka Audit Kesiapan Fisik & Gear</option>
                              <option value="none">Sembunyikan Tombol Aksi</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-300 mb-1">
                              Ganti URL Gambar (Opsional):
                            </label>
                            <input
                              type="text"
                              value={slide.image.startsWith('data:') ? '[Gambar Hasil Upload PC]' : slide.image}
                              onChange={(e) => {
                                if (!e.target.value.startsWith('[Gambar')) {
                                  updateHeroSlide(slide.id, { image: e.target.value });
                                }
                              }}
                              placeholder="/images/mountains/kerinci.jpg atau URL web"
                              className="w-full rounded-xl bg-black/60 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-emerald-400"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: TEKS INFORMASI PADA SLIDER */}
          {/* ======================================================== */}
          {activeTab === 'text_info' && (
            <div className="space-y-6">
              {/* Master Toggle Teks */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Type className="h-5 w-5 text-emerald-400" />
                    <div>
                      <h3 className="text-sm font-bold text-white font-brand">
                        Tampilkan Teks Informasi pada Slider
                      </h3>
                      <p className="text-xs text-slate-400">
                        Aktifkan overlay nama gunung, status jalur, ketinggian, dan tombol aksi langsung di atas foto.
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.showTextOverlay}
                      onChange={(e) => updateHeroSliderConfig({ showTextOverlay: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-emerald-950 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                {heroSliderConfig.showTextOverlay && (
                  <div className="pt-4 border-t border-emerald-900/40 space-y-5 animate-in fade-in duration-150">
                    {/* Posisi Teks */}
                    <div>
                      <label className="block text-xs font-bold text-white mb-2">
                        Posisi Penempatan Teks:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { id: 'bottom-left', label: 'Kiri Bawah', desc: 'Klasik & Mudah Dibaca' },
                          { id: 'center', label: 'Tengah Layar', desc: 'Sentral & Dramatis' },
                          { id: 'bottom-center', label: 'Tengah Bawah', desc: 'Simetris Seimbang' },
                          { id: 'top-left', label: 'Kiri Atas', desc: 'Modern Minimalis' }
                        ].map((pos) => (
                          <button
                            key={pos.id}
                            type="button"
                            onClick={() => updateHeroSliderConfig({ textPosition: pos.id as any })}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              heroSliderConfig.textPosition === pos.id
                                ? 'bg-emerald-950/80 border-emerald-400 ring-1 ring-emerald-400 text-white shadow-md'
                                : 'bg-[#04140d] border-white/5 text-slate-300 hover:border-emerald-500/30'
                            }`}
                          >
                            <div className="text-xs font-bold">{pos.label}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5">{pos.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Gaya Latar Belakang Teks */}
                    <div>
                      <label className="block text-xs font-bold text-white mb-2">
                        Gaya Latar Belakang Teks:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          {
                            id: 'dark-gradient',
                            label: 'Gradasi Bayangan Alami',
                            desc: 'Menyatu halus dengan foto tanpa batas kaku.'
                          },
                          {
                            id: 'glass-card',
                            label: 'Kartu Kaca Frosted Glass',
                            desc: 'Kotak semi-transparan dengan efek blur mewah.'
                          },
                          {
                            id: 'minimal-glow',
                            label: 'Teks Bercahaya Minimalis',
                            desc: 'Teks bersih dengan drop-shadow bercahaya elegan.'
                          }
                        ].map((style) => (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => updateHeroSliderConfig({ textStyle: style.id as any })}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                              heroSliderConfig.textStyle === style.id
                                ? 'bg-emerald-950/80 border-emerald-400 ring-1 ring-emerald-400 text-white shadow-md'
                                : 'bg-[#04140d] border-white/5 text-slate-300 hover:border-emerald-500/30'
                            }`}
                          >
                            <div className="text-xs font-bold">{style.label}</div>
                            <div className="text-[10.5px] text-slate-400 mt-1 leading-relaxed">
                              {style.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Elemen Kontrol UI Slider (Panah, Titik Indikator, Progress Bar) */}
              <div className="rounded-2xl bg-black/40 border border-emerald-500/25 p-5 space-y-4">
                <h3 className="text-sm font-bold text-white font-brand">
                  Elemen Kontrol Navigasi Slider
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#04140d] border border-white/5 cursor-pointer hover:border-emerald-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.showArrows}
                      onChange={(e) => updateHeroSliderConfig({ showArrows: e.target.checked })}
                      className="rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Tombol Panah Kiri/Kanan</div>
                      <div className="text-[10px] text-slate-400">Navigasi manual foto</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#04140d] border border-white/5 cursor-pointer hover:border-emerald-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.showIndicators}
                      onChange={(e) => updateHeroSliderConfig({ showIndicators: e.target.checked })}
                      className="rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Titik Indikator Slide</div>
                      <div className="text-[10px] text-slate-400">Pill bawah penanda posisi</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#04140d] border border-white/5 cursor-pointer hover:border-emerald-500/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={heroSliderConfig.showProgressBar}
                      onChange={(e) => updateHeroSliderConfig({ showProgressBar: e.target.checked })}
                      className="rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Progress Bar Timer</div>
                      <div className="text-[10px] text-slate-400">Animasi garis hitung mundur</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: PRATINJAU LANGSUNG (LIVE PREVIEW) */}
          {/* ======================================================== */}
          {activeTab === 'preview' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Pratinjau tampilan slider dengan konfigurasi aktif saat ini:</span>
                <span className="font-mono text-emerald-300">
                  Slide {previewSlideIdx + 1} dari {activeSlides.length || 1}
                </span>
              </div>

              {/* Mini Interactive Preview Container */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-emerald-500/40 bg-black shadow-2xl h-[320px] sm:h-[400px]">
                {activeSlides.map((slide, idx) => {
                  const isActive = idx === previewSlideIdx;
                  return (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        isActive ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-95 pointer-events-none'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.name}
                        className={`h-full w-full ${heroSliderConfig.objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${
                          heroSliderConfig.animationType === 'ken-burns' && isActive ? 'animate-ken-burns' : ''
                        }`}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = '/images/mountains/bromo.jpg';
                        }}
                      />
                      {/* Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

                      {/* Text Overlay Preview */}
                      {heroSliderConfig.showTextOverlay && (
                        <div
                          className={`absolute ${
                            heroSliderConfig.textPosition === 'center'
                              ? 'inset-0 flex flex-col justify-center items-center text-center p-6'
                              : heroSliderConfig.textPosition === 'bottom-center'
                              ? 'bottom-6 left-0 right-0 flex flex-col items-center text-center px-6'
                              : heroSliderConfig.textPosition === 'top-left'
                              ? 'top-6 left-6 max-w-lg text-left'
                              : 'bottom-6 left-6 sm:left-8 max-w-lg text-left'
                          }`}
                        >
                          <div
                            className={`${
                              heroSliderConfig.textStyle === 'glass-card'
                                ? 'p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-emerald-500/30 shadow-xl'
                                : heroSliderConfig.textStyle === 'minimal-glow'
                                ? 'p-2 text-white drop-shadow-[0_2px_8px_rgba(16,185,129,0.5)]'
                                : 'p-2 drop-shadow-md'
                            }`}
                          >
                            {slide.badge && (
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider mb-2 ${slide.badgeColor || 'bg-emerald-500 text-slate-950 font-black'}`}>
                                {slide.badge}
                              </span>
                            )}
                            <h3 className="text-lg sm:text-2xl font-black text-white font-brand">
                              {slide.name}
                            </h3>
                            {slide.subtitle && (
                              <p className="text-xs text-emerald-300 font-semibold mt-0.5">
                                {slide.subtitle}
                              </p>
                            )}
                            {slide.description && (
                              <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                                {slide.description}
                              </p>
                            )}
                            {slide.actionText && (
                              <div className="mt-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-md">
                                  <span>{slide.actionText}</span>
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Preview Navigation */}
                <button
                  type="button"
                  onClick={() => setPreviewSlideIdx((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewSlideIdx((prev) => (prev + 1) % activeSlides.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  →
                </button>
              </div>

              {/* Config Summary */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-emerald-500/20 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-emerald-400 font-bold">Ringkasan Konfigurasi: </span>
                  <span>Kecepatan: {heroSliderConfig.autoplaySpeed}s • Animasi: {heroSliderConfig.animationType} • Ukuran: {heroSliderConfig.sliderHeight} • Slide Aktif: {activeSlides.length}</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                  Otomatis Tersimpan
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Modal */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-t border-emerald-900/60 bg-[#04120d]">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Perubahan otomatis tersimpan ke penyimpanan browser lokal (localStorage).</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider font-brand transition-all hover:scale-105 cursor-pointer shadow-md shadow-emerald-950/60"
          >
            Selesai & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
