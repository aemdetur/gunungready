import React, { useState, useEffect, useRef } from 'react';
import { EShopItem, EShopCategory, JacketType, EShopSliderConfig } from '../data/eshopData';
import { useData } from './DataContext';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import { EShopImageSlider } from '../components/EShopImageSlider';
import {
  X,
  Check,
  ShoppingBag,
  Upload,
  Image,
  ExternalLink,
  Sparkles,
  Tag,
  Layers,
  Star,
  Plus,
  Trash2,
  RefreshCw,
  Sliders,
  SlidersHorizontal,
  Link as LinkIcon,
  Eye,
  Type,
  Clock,
  Maximize2
} from 'lucide-react';

interface AdminEShopModalProps {
  item: EShopItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: EShopItem) => void;
}

export const AdminEShopModal: React.FC<AdminEShopModalProps> = ({
  item,
  isOpen,
  onClose,
  onSave
}) => {
  const { eshopCategories, addEShopCategory, eshopBrands, addEShopBrand } = useData();

  if (!isOpen) return null;

  const isEdit = !!item;

  const [formData, setFormData] = useState<EShopItem>(() => {
    if (item) {
      const copy = JSON.parse(JSON.stringify(item));
      if (!copy.images || copy.images.length === 0) {
        copy.images = copy.image ? [copy.image] : [];
      }
      return copy;
    }
    return {
      id: `eshop-${Date.now()}`,
      name: '',
      brand: 'Arei Outdoorgear',
      category: 'backpack',
      typeDetail: '',
      price: 0,
      originalPrice: 0,
      discountPercent: 0,
      rating: 4.8,
      reviewsCount: 50,
      image: '',
      images: [],
      sliderConfig: {
        speedSeconds: 3,
        aspectRatio: '4/3',
        captions: []
      },
      badge: '',
      description: '',
      specs: [],
      affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
      storePlatform: 'Shopee Official',
      inStock: true
    };
  });

  const [specsText, setSpecsText] = useState<string>('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [newImageUrlInput, setNewImageUrlInput] = useState('');

  // States for adding custom brand & category inline
  const [showAddBrandInline, setShowAddBrandInline] = useState(false);
  const [newBrandInput, setNewBrandInput] = useState('');
  const [showAddCategoryInline, setShowAddCategoryInline] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  // Feature: Replace Image State
  const replaceFileInputRef = useRef<HTMLInputElement>(null);
  const [replaceTargetIndex, setReplaceTargetIndex] = useState<number | null>(null);
  const [replaceTargetMode, setReplaceTargetMode] = useState<'file' | 'url' | null>(null);
  const [replaceUrlValue, setReplaceUrlValue] = useState<string>('');
  const [replaceFeedback, setReplaceFeedback] = useState<string | null>(null);

  // Tab for Slider Configuration drawer
  const [isSliderSettingsExpanded, setIsSliderSettingsExpanded] = useState<boolean>(true);

  useEffect(() => {
    if (item) {
      const copy = JSON.parse(JSON.stringify(item));
      if (!copy.images || copy.images.length === 0) {
        copy.images = copy.image ? [copy.image] : [];
      }
      if (!copy.sliderConfig) {
        copy.sliderConfig = {
          speedSeconds: 3,
          aspectRatio: '4/3',
          captions: []
        };
      }
      setFormData(copy);
      setSpecsText((item.specs || []).join('\n'));
    } else {
      setFormData({
        id: `eshop-${Date.now()}`,
        name: '',
        brand: 'Arei Outdoorgear',
        category: 'backpack',
        typeDetail: '',
        price: 0,
        originalPrice: 0,
        discountPercent: 0,
        rating: 4.8,
        reviewsCount: 50,
        image: '',
        images: [],
        sliderConfig: {
          speedSeconds: 3,
          aspectRatio: '4/3',
          captions: []
        },
        badge: '',
        description: '',
        specs: [],
        affiliateUrl: 'https://shopee.co.id/areioutdoorgear.id',
        storePlatform: 'Shopee Official',
        inStock: true
      });
      setSpecsText('');
    }
    setUploadError(null);
    setReplaceTargetIndex(null);
    setReplaceTargetMode(null);
    setReplaceUrlValue('');
  }, [item, isOpen]);

  // Multiple photos upload
  const handleMultipleImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setIsUploading(true);
      setUploadError(null);
      const newBase64List: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (isImageFile(file)) {
          const base64 = await resizeImageFileToBase64(file, 800, 800, 0.85);
          newBase64List.push(base64);
        }
      }

      if (newBase64List.length > 0) {
        setFormData(prev => {
          const currentList = prev.images || (prev.image ? [prev.image] : []);
          const updated = [...currentList, ...newBase64List];
          return {
            ...prev,
            images: updated,
            image: updated[0] || prev.image
          };
        });
      } else {
        setUploadError('Tidak ada file gambar valid yang dipilih.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Gagal memproses gambar');
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleAddImageUrl = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newImageUrlInput.trim();
    if (!trimmed) return;
    setFormData(prev => {
      const currentList = prev.images || (prev.image ? [prev.image] : []);
      const updated = [...currentList, trimmed];
      return {
        ...prev,
        images: updated,
        image: updated[0] || prev.image
      };
    });
    setNewImageUrlInput('');
  };

  const handleSetPrimaryImage = (index: number) => {
    setFormData(prev => {
      const list = [...(prev.images || [])];
      if (index <= 0 || index >= list.length) return prev;
      const [selected] = list.splice(index, 1);
      list.unshift(selected);

      // Reorder captions if present
      const captions = [...(prev.sliderConfig?.captions || [])];
      if (captions.length > index) {
        const [cSelected] = captions.splice(index, 1);
        captions.unshift(cSelected);
      }

      return {
        ...prev,
        images: list,
        image: list[0] || '',
        sliderConfig: {
          ...prev.sliderConfig,
          captions
        }
      };
    });
  };

  const handleDeleteImage = (index: number) => {
    setFormData(prev => {
      const list = [...(prev.images || [])];
      list.splice(index, 1);

      // Remove caption for this slot
      const captions = [...(prev.sliderConfig?.captions || [])];
      if (captions.length > index) {
        captions.splice(index, 1);
      }

      return {
        ...prev,
        images: list,
        image: list[0] || '',
        sliderConfig: {
          ...prev.sliderConfig,
          captions
        }
      };
    });
    if (replaceTargetIndex === index) {
      setReplaceTargetIndex(null);
      setReplaceTargetMode(null);
    }
  };

  // --- FEATURE 1: Mengganti Gambar (Replace Image) Handlers ---
  const handleTriggerReplaceFile = (index: number) => {
    setReplaceTargetIndex(index);
    setReplaceTargetMode('file');
    if (replaceFileInputRef.current) {
      replaceFileInputRef.current.click();
    }
  };

  const handleReplaceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || replaceTargetIndex === null) return;

    try {
      setIsUploading(true);
      setUploadError(null);
      if (isImageFile(file)) {
        const base64 = await resizeImageFileToBase64(file, 800, 800, 0.85);
        setFormData(prev => {
          const list = [...(prev.images || [])];
          list[replaceTargetIndex] = base64;
          return {
            ...prev,
            images: list,
            image: replaceTargetIndex === 0 ? base64 : (prev.image || list[0])
          };
        });
        setReplaceFeedback(`Foto #${replaceTargetIndex + 1} berhasil diganti dari file lokal!`);
        setTimeout(() => setReplaceFeedback(null), 3000);
      } else {
        setUploadError('File bukan gambar yang didukung.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Gagal mengganti gambar');
    } finally {
      setIsUploading(false);
      setReplaceTargetIndex(null);
      setReplaceTargetMode(null);
      if (e.target) e.target.value = '';
    }
  };

  const handleTriggerReplaceUrl = (index: number) => {
    setReplaceTargetIndex(index);
    setReplaceTargetMode('url');
    setReplaceUrlValue(formData.images?.[index] || '');
  };

  const handleConfirmReplaceUrl = () => {
    if (replaceTargetIndex === null) return;
    const trimmed = replaceUrlValue.trim();
    if (!trimmed) {
      alert('Link URL foto pengganti tidak boleh kosong.');
      return;
    }

    setFormData(prev => {
      const list = [...(prev.images || [])];
      list[replaceTargetIndex] = trimmed;
      return {
        ...prev,
        images: list,
        image: replaceTargetIndex === 0 ? trimmed : (prev.image || list[0])
      };
    });

    setReplaceFeedback(`Foto #${replaceTargetIndex + 1} berhasil diperbarui dengan URL baru!`);
    setTimeout(() => setReplaceFeedback(null), 3000);
    setReplaceTargetIndex(null);
    setReplaceTargetMode(null);
    setReplaceUrlValue('');
  };

  // --- FEATURE 2: Pengaturan Slider Handlers ---
  const handleUpdateSliderConfig = (partial: Partial<EShopSliderConfig>) => {
    setFormData(prev => ({
      ...prev,
      sliderConfig: {
        ...prev.sliderConfig,
        ...partial
      }
    }));
  };

  const handleUpdateSlideCaption = (index: number, caption: string) => {
    setFormData(prev => {
      const currentCaptions = [...(prev.sliderConfig?.captions || [])];
      currentCaptions[index] = caption;
      return {
        ...prev,
        sliderConfig: {
          ...prev.sliderConfig,
          captions: currentCaptions
        }
      };
    });
  };

  const captionSuggestions = [
    'Tampak Depan',
    'Tampak Samping & Backsystem',
    'Detail Bahan Waterproof',
    'Kompartemen Luas & Laptop Sleeve',
    'Sudah Termasuk Raincover',
    'Bantalan Busa Pundak Tebal',
    'Saat Dipakai Pendaki di Lapangan'
  ];

  const handleSaveNewBrand = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newBrandInput.trim();
    if (!trimmed) return;
    addEShopBrand(trimmed);
    setFormData(prev => ({ ...prev, brand: trimmed }));
    setNewBrandInput('');
    setShowAddBrandInline(false);
  };

  const handleSaveNewCategory = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newCategoryInput.trim();
    if (!trimmed) return;
    const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || `cat_${Date.now()}`;
    addEShopCategory({ id: slug, label: trimmed, icon: 'ShoppingBag' });
    setFormData(prev => ({ ...prev, category: slug }));
    setNewCategoryInput('');
    setShowAddCategoryInline(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Nama produk wajib diisi.');
      return;
    }
    if (!formData.affiliateUrl.trim()) {
      alert('Link afiliasi / URL toko online resmi wajib diisi.');
      return;
    }

    const parsedSpecs = specsText
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const price = Number(formData.price) || 0;
    const origPrice = Number(formData.originalPrice) || 0;
    let discount = 0;
    if (origPrice > price && price > 0) {
      discount = Math.round(((origPrice - price) / origPrice) * 100);
    }

    const currentImages = (formData.images && formData.images.length > 0)
      ? formData.images
      : (formData.image ? [formData.image] : []);

    const payload: EShopItem = {
      ...formData,
      image: currentImages[0] || formData.image,
      images: currentImages,
      sliderConfig: {
        speedSeconds: formData.sliderConfig?.speedSeconds || 3,
        maxImages: formData.sliderConfig?.maxImages,
        aspectRatio: formData.sliderConfig?.aspectRatio || '4/3',
        captions: formData.sliderConfig?.captions || []
      },
      price,
      originalPrice: origPrice > price ? origPrice : undefined,
      discountPercent: discount > 0 ? discount : undefined,
      rating: Number(formData.rating) || 4.8,
      reviewsCount: Number(formData.reviewsCount) || 1,
      specs: parsedSpecs
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      {/* Hidden file input for Replace Image */}
      <input
        type="file"
        ref={replaceFileInputRef}
        accept={IMAGE_INPUT_ACCEPT}
        onChange={handleReplaceFileChange}
        className="hidden"
      />

      <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 sm:p-6 max-w-3xl w-full shadow-2xl space-y-5 my-6 text-left max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white font-brand">
                  {isEdit ? 'Edit Produk eShop Gear' : 'Tambah Produk eShop Baru'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                  Afiliasi Toko Resmi
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Kelola foto produk, ganti gambar, atur kecepatan slider & teks keterangan untuk tampilan frontend eShop.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Row 1: Nama Produk & Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Nama Produk & Model <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Arei Carrier Toba 60+5L"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-300">
                  Brand Resmi <span className="text-rose-400">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddBrandInline(!showAddBrandInline);
                    if (!showAddBrandInline) setNewBrandInput('');
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer px-2 py-0.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30"
                  title="Tambah Brand Resmi Baru"
                >
                  <Plus className="h-3 w-3" />
                  <span>{showAddBrandInline ? 'Batal' : '+ Tambah Brand'}</span>
                </button>
              </div>

              {showAddBrandInline && (
                <div className="mb-2 p-2.5 rounded-xl bg-slate-950/95 border border-emerald-500/40 space-y-2 animate-in fade-in duration-150 shadow-lg">
                  <div className="text-[11px] text-slate-400 flex items-center justify-between font-medium">
                    <span>Ketik nama brand resmi baru:</span>
                    <button
                      type="button"
                      onClick={() => setShowAddBrandInline(false)}
                      className="text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newBrandInput}
                      onChange={e => setNewBrandInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveNewBrand();
                        }
                      }}
                      placeholder="Contoh: Deuter, Salomon, Osprey..."
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={handleSaveNewBrand}
                      disabled={!newBrandInput.trim()}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="relative">
                <select
                  value={formData.brand}
                  onChange={e => {
                    if (e.target.value === '__NEW_BRAND__') {
                      setShowAddBrandInline(true);
                    } else {
                      setFormData({ ...formData, brand: e.target.value });
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                >
                  {eshopBrands
                    .filter(b => b !== 'Semua Brand')
                    .map(b => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  {formData.brand && !eshopBrands.includes(formData.brand) && (
                    <option value={formData.brand}>{formData.brand} (Tersimpan)</option>
                  )}
                  <option value="__NEW_BRAND__" className="text-emerald-400 font-bold">
                    + Tambah Brand Baru Lainnya...
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 2: Kategori & Sub-tipe Jaket */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-300">
                  Kategori Peralatan <span className="text-rose-400">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddCategoryInline(!showAddCategoryInline);
                    if (!showAddCategoryInline) setNewCategoryInput('');
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer px-2 py-0.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30"
                  title="Tambah Kategori Baru ke Katalog"
                >
                  <Plus className="h-3 w-3" />
                  <span>{showAddCategoryInline ? 'Batal' : '+ Tambah Kategori'}</span>
                </button>
              </div>

              {showAddCategoryInline && (
                <div className="mb-2 p-2.5 rounded-xl bg-slate-950/95 border border-emerald-500/40 space-y-2 animate-in fade-in duration-150 shadow-lg">
                  <div className="text-[11px] text-slate-400 flex items-center justify-between font-medium">
                    <span>Ketik nama kategori baru:</span>
                    <button
                      type="button"
                      onClick={() => setShowAddCategoryInline(false)}
                      className="text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newCategoryInput}
                      onChange={e => setNewCategoryInput(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveNewCategory();
                        }
                      }}
                      placeholder="Contoh: Matras, Hammock & Flysheet"
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={handleSaveNewCategory}
                      disabled={!newCategoryInput.trim()}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </div>
              )}

              <select
                value={formData.category}
                onChange={e => {
                  if (e.target.value === '__NEW_CATEGORY__') {
                    setShowAddCategoryInline(true);
                  } else {
                    const cat = e.target.value;
                    setFormData({
                      ...formData,
                      category: cat,
                      jacketType: cat === 'jacket' ? (formData.jacketType || 'Waterproof Hardshell') : undefined
                    });
                  }
                }}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
              >
                {eshopCategories
                  .filter(c => c.id !== 'all')
                  .map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                {formData.category && !eshopCategories.some(c => c.id === formData.category) && (
                  <option value={formData.category}>{formData.category} (Tersimpan)</option>
                )}
                <option value="__NEW_CATEGORY__" className="text-emerald-400 font-bold">
                  + Tambah Kategori Baru Lainnya...
                </option>
              </select>
            </div>

            {formData.category === 'jacket' ? (
              <div>
                <label className="block font-semibold text-emerald-400 mb-1">
                  Detail Tipe Jaket <span className="text-rose-400">*</span>
                </label>
                <select
                  value={formData.jacketType || 'Waterproof Hardshell'}
                  onChange={e => setFormData({ ...formData, jacketType: e.target.value as JacketType })}
                  className="w-full px-3 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-white focus:outline-none focus:border-emerald-400"
                >
                  <option value="Waterproof Hardshell">Waterproof Hardshell (Anti-Hujan Badai Seam Sealed)</option>
                  <option value="Windproof Windbreaker">Windproof Windbreaker (Anti-Angin Sabana/Puncak)</option>
                  <option value="Down Jacket (Bulu Angsa)">Down Jacket (Bulu Angsa 700FP Suhu Minus)</option>
                  <option value="Thermal Fleece">Thermal Fleece (Midlayer Hangat)</option>
                  <option value="Softshell All-Weather">Softshell All-Weather (Lentur & Bernapas)</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Tipe / Spesifikasi Utama
                </label>
                <input
                  type="text"
                  value={formData.typeDetail}
                  onChange={e => setFormData({ ...formData, typeDetail: e.target.value })}
                  placeholder="Misal: Kapasitas 60+5L Torso Adjustable"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}
          </div>

          {/* Row 3: Harga & Diskon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Harga Jual (Rp) <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                required
                min={0}
                value={formData.price || ''}
                onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                placeholder="685000"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Harga Asli Coret (Rp, Opsional)
              </label>
              <input
                type="number"
                min={0}
                value={formData.originalPrice || ''}
                onChange={e => setFormData({ ...formData, originalPrice: Number(e.target.value) || undefined })}
                placeholder="750000"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Badge Promosi (Opsional)
              </label>
              <input
                type="text"
                value={formData.badge || ''}
                onChange={e => setFormData({ ...formData, badge: e.target.value })}
                placeholder="Contoh: Best Seller / Diskon 15%"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Row 4: Link Afiliasi & Toko Platform */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-emerald-300 mb-1">
                Link Afiliasi / URL Toko Resmi <span className="text-rose-400">*</span>
              </label>
              <input
                type="url"
                required
                value={formData.affiliateUrl}
                onChange={e => setFormData({ ...formData, affiliateUrl: e.target.value })}
                placeholder="https://shopee.co.id/areioutdoorgear.id atau official web"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-500/50 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block font-semibold text-emerald-300 mb-1">
                Platform Toko
              </label>
              <select
                value={formData.storePlatform}
                onChange={e => setFormData({ ...formData, storePlatform: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-500/50 text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="Shopee Official">Shopee Official</option>
                <option value="Tokopedia Official">Tokopedia Official</option>
                <option value="Brand Official Store">Brand Official Store</option>
                <option value="Lazada Mall">Lazada Mall</option>
              </select>
            </div>
          </div>

          {/* Row 5: GALERI FOTO PRODUK DENGAN FITUR GANTI GAMBAR & UPLOAD */}
          <div className="space-y-3.5 p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/35">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label className="font-bold text-emerald-300 flex items-center gap-1.5 text-xs sm:text-sm">
                  <Layers className="h-4 w-4 text-emerald-400" />
                  <span>Foto Produk & Fitur Ganti Gambar</span>
                </label>
                <p className="text-[11px] text-slate-400">
                  Tambahkan atau ganti foto produk dengan file lokal atau link URL. Foto akan otomatis dijadikan slider bergantian di frontend.
                </p>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 font-mono font-bold border border-emerald-500/30 self-start sm:self-auto shrink-0 shadow-sm">
                {(formData.images || []).length} Foto Terpasang
              </span>
            </div>

            {/* Input Tambah Foto: Unggah File (Multiple) & Tempel URL */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex gap-1.5">
                <input
                  type="text"
                  value={newImageUrlInput}
                  onChange={e => setNewImageUrlInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddImageUrl();
                    }
                  }}
                  placeholder="Tempel link URL foto baru (https://...) lalu klik Tambah"
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  disabled={!newImageUrlInput.trim()}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs cursor-pointer flex items-center gap-1 shrink-0 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah URL</span>
                </button>
              </div>

              <label className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5 shrink-0 shadow-md">
                <Upload className="h-3.5 w-3.5 text-white" />
                <span>{isUploading ? 'Mengompres...' : '+ Upload Foto Baru'}</span>
                <input
                  type="file"
                  multiple
                  accept={IMAGE_INPUT_ACCEPT}
                  onChange={handleMultipleImagesUpload}
                  className="hidden"
                  disabled={isUploading}
                />
              </label>
            </div>

            {/* Success and Error Feedback */}
            {replaceFeedback && (
              <div className="text-emerald-300 text-[11px] bg-emerald-950/70 p-2 rounded-lg border border-emerald-500/40 flex items-center gap-2 animate-in fade-in">
                <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>{replaceFeedback}</span>
              </div>
            )}
            {uploadError && (
              <div className="text-rose-400 text-[11px] bg-rose-950/40 p-2 rounded-lg border border-rose-500/30">
                {uploadError}
              </div>
            )}

            {/* In-Line URL Replacement Box (When user clicks Ganti URL on a specific slot) */}
            {replaceTargetMode === 'url' && replaceTargetIndex !== null && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/50 space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-emerald-400 animate-spin" />
                    <span>Ganti Link URL untuk Foto #{replaceTargetIndex + 1}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => { setReplaceTargetIndex(null); setReplaceTargetMode(null); }}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replaceUrlValue}
                    onChange={e => setReplaceUrlValue(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleConfirmReplaceUrl();
                      }
                    }}
                    placeholder="Tempel URL gambar baru..."
                    className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleConfirmReplaceUrl}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Simpan Penggantian</span>
                  </button>
                </div>
              </div>
            )}

            {/* Grid Thumbnail Foto-Foto Produk dengan Tombol Ganti Foto & Ganti URL */}
            {(formData.images && formData.images.length > 0) ? (
              <div className="space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-1">
                  {formData.images.map((imgSrc, idx) => {
                    const isCover = idx === 0;
                    const isCurrentlyBeingReplaced = replaceTargetIndex === idx;

                    return (
                      <div
                        key={idx}
                        className={`group relative rounded-xl overflow-hidden border bg-slate-900 shadow-sm flex flex-col justify-between transition-all ${
                          isCurrentlyBeingReplaced
                            ? 'border-sky-400 ring-2 ring-sky-400/50 scale-[1.02]'
                            : isCover
                            ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                            : 'border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {/* Aspect Container */}
                        <div className="relative aspect-square w-full overflow-hidden bg-black/60">
                          <img
                            src={imgSrc}
                            alt={`Foto ${idx + 1}`}
                            className="h-full w-full object-cover"
                            onError={(e: any) => {
                              e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

                          {/* Top Badges */}
                          <div className="absolute top-1.5 left-1.5 z-10 flex items-center gap-1">
                            {isCover ? (
                              <span className="px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[9px] font-black uppercase tracking-wider shadow">
                                ★ Cover #1
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded-md bg-black/75 text-slate-300 text-[9px] font-mono border border-white/10">
                                #{idx + 1}
                              </span>
                            )}
                          </div>

                          {/* Action Overlay */}
                          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2 z-20">
                            {/* Tombol Ganti Foto (File Upload) */}
                            <button
                              type="button"
                              onClick={() => handleTriggerReplaceFile(idx)}
                              className="w-full py-1 px-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                              title="Ganti foto ini dengan upload file dari perangkat"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Ganti File</span>
                            </button>

                            {/* Tombol Ganti URL */}
                            <button
                              type="button"
                              onClick={() => handleTriggerReplaceUrl(idx)}
                              className="w-full py-1 px-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                              title="Ganti URL link untuk foto ini"
                            >
                              <LinkIcon className="h-3 w-3" />
                              <span>Ganti URL</span>
                            </button>

                            {/* Jadikan Cover */}
                            {!isCover && (
                              <button
                                type="button"
                                onClick={() => handleSetPrimaryImage(idx)}
                                className="w-full py-1 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                                title="Jadikan Foto Utama / Cover"
                              >
                                <span>Jadikan Cover</span>
                              </button>
                            )}

                            {/* Tombol Hapus */}
                            <button
                              type="button"
                              onClick={() => handleDeleteImage(idx)}
                              className="w-full py-1 px-2 rounded-lg bg-rose-600/90 hover:bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                              title="Hapus foto ini"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Hapus</span>
                            </button>
                          </div>
                        </div>

                        {/* Bottom Tag Caption preview */}
                        <div className="px-2 py-1.5 bg-slate-950 border-t border-slate-800 text-[10px] text-slate-400 truncate">
                          {formData.sliderConfig?.captions?.[idx] ? (
                            <span className="text-emerald-300 font-medium truncate flex items-center gap-1">
                              <Tag className="h-2.5 w-2.5 shrink-0" />
                              <span className="truncate">{formData.sliderConfig.captions[idx]}</span>
                            </span>
                          ) : (
                            <span className="text-slate-500 italic">Tanpa teks slider</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>💡 Arahkan kursor ke foto mana saja untuk menemukan menu <strong>Ganti File</strong> atau <strong>Ganti URL</strong>.</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 px-3 rounded-xl border border-dashed border-slate-800 text-slate-400 text-xs space-y-1">
                <div className="font-semibold text-slate-300">Belum ada foto produk yang dimasukkan</div>
                <div className="text-[11px] text-slate-500">Pilih beberapa file gambar sekaligus melalui tombol "+ Upload Foto Baru" atau tempel link URL foto.</div>
              </div>
            )}
          </div>

          {/* Row 6: PENGATURAN SLIDER PRODUK (Kecepatan, Jumlah Gambar, Ukuran Slider, Teks Pada Slider) */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/40 space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-emerald-300 font-brand">
                    Pengaturan Slider Produk (Frontend eShop)
                  </h4>
                  <p className="text-[10.5px] text-slate-400">
                    Sesuaikan kecepatan pergantian gambar, jumlah foto aktif, rasio ukuran slider, dan keterangan teks tiap foto.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSliderSettingsExpanded(!isSliderSettingsExpanded)}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer underline"
              >
                {isSliderSettingsExpanded ? 'Sembunyikan' : 'Buka Pengaturan'}
              </button>
            </div>

            {isSliderSettingsExpanded && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* 1. Kecepatan Slider (Speed in seconds) */}
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-200 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Kecepatan Slider Berganti Otomatis</span>
                    </span>
                    <span className="font-mono text-emerald-300 font-bold">
                      {formData.sliderConfig?.speedSeconds || 3} Detik per Foto
                    </span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {[
                      { sec: 2, label: '2 Detik (Cepat)' },
                      { sec: 3, label: '3 Detik (Standar Rekomendasi)' },
                      { sec: 4, label: '4 Detik (Sedang)' },
                      { sec: 5, label: '5 Detik (Santai)' },
                      { sec: 6, label: '6 Detik (Lambat)' }
                    ].map(opt => {
                      const isSelected = (formData.sliderConfig?.speedSeconds || 3) === opt.sec;
                      return (
                        <button
                          key={opt.sec}
                          type="button"
                          onClick={() => handleUpdateSliderConfig({ speedSeconds: opt.sec })}
                          className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer text-center ${
                            isSelected
                              ? 'bg-emerald-600 border-emerald-400 text-white shadow-sm'
                              : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Jumlah Gambar yang Ditampilkan & 3. Ukuran Gambar (Aspect Ratio) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {/* Jumlah Gambar Yang Ditampilkan */}
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-200 flex items-center gap-1.5 text-xs">
                      <Layers className="h-3.5 w-3.5 text-sky-400" />
                      <span>Jumlah Gambar Ditampilkan di Slider</span>
                    </label>
                    <select
                      value={formData.sliderConfig?.maxImages || 0}
                      onChange={e => {
                        const val = Number(e.target.value);
                        handleUpdateSliderConfig({ maxImages: val === 0 ? undefined : val });
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 text-xs"
                    >
                      <option value={0}>Tampilkan Semua Foto (Default)</option>
                      <option value={2}>Maksimal 2 Foto Teratas</option>
                      <option value={3}>Maksimal 3 Foto Teratas</option>
                      <option value={4}>Maksimal 4 Foto Teratas</option>
                      <option value={5}>Maksimal 5 Foto Teratas</option>
                    </select>
                    <p className="text-[10px] text-slate-400">
                      Membatasi berapa slide foto yang berputar di katalog card depan.
                    </p>
                  </div>

                  {/* Ukuran Gambar yang Digunakan untuk Slider (Aspect Ratio) */}
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-200 flex items-center gap-1.5 text-xs">
                      <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
                      <span>Ukuran / Rasio Gambar untuk Slider</span>
                    </label>
                    <select
                      value={formData.sliderConfig?.aspectRatio || '4/3'}
                      onChange={e => handleUpdateSliderConfig({ aspectRatio: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 text-xs font-mono"
                    >
                      <option value="4/3">4:3 Klasik Katalog (Standar Rekomendasi)</option>
                      <option value="1/1">1:1 Persegi Kotak (Cocok Marketplace & Instagram)</option>
                      <option value="16/9">16:9 Lebar Sinematik (Panorama Landscape)</option>
                      <option value="3/4">3:4 Vertikal Portrait (Jaket & Carrier Ramping)</option>
                    </select>
                    <p className="text-[10px] text-slate-400">
                      Rasio proporsional bingkai slider saat ditampilkan ke pengunjung.
                    </p>
                  </div>
                </div>

                {/* 4. Bisa Menambahkan Text pada Slider (Captions per photo) */}
                <div className="space-y-2.5 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <label className="font-semibold text-slate-200 flex items-center gap-1.5 text-xs">
                      <Type className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Tambah Text / Keterangan pada Setiap Slide Foto</span>
                    </label>
                    <span className="text-[10.5px] text-slate-400">
                      Teks akan muncul sebagai label info elegan di bawah tiap slide
                    </span>
                  </div>

                  {(formData.images && formData.images.length > 0) ? (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {formData.images.map((img, idx) => {
                        const currentCap = formData.sliderConfig?.captions?.[idx] || '';
                        return (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3"
                          >
                            <img
                              src={img}
                              alt={`Foto ${idx + 1}`}
                              className="h-10 w-10 rounded-lg object-cover shrink-0 border border-slate-700"
                              onError={(e: any) => {
                                e.target.src = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=200&q=80';
                              }}
                            />
                            <div className="flex-1 min-w-0 space-y-1">
                              <div className="flex items-center justify-between text-[10px] text-slate-400">
                                <span className="font-mono font-bold text-emerald-300">
                                  Slide #{idx + 1} {idx === 0 ? '(Cover Utama)' : ''}
                                </span>
                                {currentCap && (
                                  <span className="text-emerald-400 text-[10px] font-mono">Tersimpan</span>
                                )}
                              </div>
                              <input
                                type="text"
                                value={currentCap}
                                onChange={e => handleUpdateSlideCaption(idx, e.target.value)}
                                placeholder={`Teks slide #${idx + 1} (Misal: Tampak Samping / Include Raincover)`}
                                className="w-full px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
                              />
                              {/* Quick Suggestion Chips */}
                              <div className="flex flex-wrap items-center gap-1 pt-0.5">
                                <span className="text-[9.5px] text-slate-500">Saran cepat:</span>
                                {captionSuggestions.slice(0, 4).map((chip, cIdx) => (
                                  <button
                                    key={cIdx}
                                    type="button"
                                    onClick={() => handleUpdateSlideCaption(idx, chip)}
                                    className="px-1.5 py-0.2 rounded bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 border border-slate-700 text-[9.5px] transition-colors cursor-pointer"
                                  >
                                    + {chip}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-slate-500 text-[11px] italic">
                      Masukkan foto produk terlebih dahulu untuk mengatur teks pada tiap slide.
                    </div>
                  )}
                </div>

                {/* 5. Live Interactive Preview Slider */}
                {(formData.images && formData.images.length > 0) && (
                  <div className="pt-2 border-t border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-400 flex items-center gap-1.5">
                        <Eye className="h-3.5 w-3.5" />
                        <span>Pratinjau Langsung Slider (Sesuai Pengaturan Di Atas):</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        Kecepatan: {formData.sliderConfig?.speedSeconds || 3}s • Rasio: {formData.sliderConfig?.aspectRatio || '4/3'}
                      </span>
                    </div>
                    <div className="max-w-md mx-auto rounded-2xl overflow-hidden border border-emerald-500/40 shadow-xl bg-slate-950">
                      <EShopImageSlider
                        images={formData.images}
                        fallbackImage={formData.image}
                        alt={formData.name || 'Pratinjau Produk'}
                        sliderConfig={formData.sliderConfig}
                        showDots={true}
                        showCounter={true}
                        showCaption={true}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Row 7: Deskripsi Ringkas */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">
              Deskripsi Produk
            </label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Jelaskan keunggulan produk outdoor ini bagi pendaki..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Row 8: Poin Spesifikasi Teknis */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">
              Spesifikasi Teknis (1 baris per spesifikasi)
            </label>
            <textarea
              rows={3}
              value={specsText}
              onChange={e => setSpecsText(e.target.value)}
              placeholder={'Kapasitas: 60 + 5 Liter\nMaterial: Cordura Ripstop Water Repellent\nFitur: Include Raincover & Frame Backsystem'}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 font-mono text-[11px] focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Row 9: Rating & Ketersediaan Stok */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300 select-none">
                <input
                  type="checkbox"
                  checked={formData.inStock}
                  onChange={e => setFormData({ ...formData, inStock: e.target.checked })}
                  className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500"
                />
                <span>Stok Tersedia (In Stock)</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              <span className="text-slate-400">Rating:</span>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })}
                className="w-16 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-center"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer shadow-lg shadow-emerald-950/50 flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
            >
              <Check className="h-4 w-4" />
              <span>{isEdit ? 'Simpan Perubahan' : 'Tambahkan ke eShop'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
