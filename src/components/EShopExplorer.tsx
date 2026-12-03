import React, { useState, useMemo } from 'react';
import { useData } from '../GUIDE/DataContext';
import { EShopItem, EShopCategory, JacketType } from '../data/eshopData';
import { EShopImageSlider } from './EShopImageSlider';
import { Pagination } from './Pagination';
import {
  ShoppingBag,
  ExternalLink,
  Search,
  Star,
  CheckCircle2,
  ShieldCheck,
  Tag,
  SlidersHorizontal,
  X,
  Compass,
  Zap,
  Luggage,
  Shirt,
  Footprints,
  Tent,
  HardHat,
  Flame,
  ArrowRight,
  Sparkles,
  Info
} from 'lucide-react';

interface EShopExplorerProps {
  initialCategory?: EShopCategory;
}

export const EShopExplorer: React.FC<EShopExplorerProps> = ({ initialCategory = 'all' }) => {
  const { eshopItems, eshopCategories, eshopBrands } = useData();

  const [selectedCategory, setSelectedCategory] = useState<EShopCategory>(initialCategory);
  const [selectedJacketType, setSelectedJacketType] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('Semua Brand');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popular' | 'price_asc' | 'price_desc' | 'rating'>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(8);
  const [selectedItemForModal, setSelectedItemForModal] = useState<EShopItem | null>(null);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return eshopItems.filter(item => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Jacket sub-type filter
      if (selectedCategory === 'jacket' && selectedJacketType !== 'all') {
        if (item.jacketType !== selectedJacketType) return false;
      }

      // Brand filter
      if (selectedBrand !== 'Semua Brand' && item.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchBrand = item.brand.toLowerCase().includes(query);
        const matchType = item.typeDetail.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchJacket = item.jacketType?.toLowerCase().includes(query);
        const matchSpecs = item.specs.some(s => s.toLowerCase().includes(query));
        if (!matchName && !matchBrand && !matchType && !matchDesc && !matchJacket && !matchSpecs) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: popular (by order or reviews count)
      return (a.order || 99) - (b.order || 99) || (b.reviewsCount - a.reviewsCount);
    });
  }, [eshopItems, selectedCategory, selectedJacketType, selectedBrand, searchQuery, sortBy]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedJacketType, selectedBrand, searchQuery, sortBy]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, currentPage, pageSize]);

  // Format currency helper
  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const getCategoryIcon = (catId: EShopCategory) => {
    switch (catId) {
      case 'backpack': return Luggage;
      case 'jacket': return Shirt;
      case 'sepatu': return Footprints;
      case 'tenda': return Tent;
      case 'tracking_pole': return Compass;
      case 'topi': return HardHat;
      case 'accessories': return Flame;
      default: return ShoppingBag;
    }
  };

  const jacketTypesList = [
    'all',
    'Waterproof Hardshell',
    'Windproof Windbreaker',
    'Down Jacket (Bulu Angsa)',
    'Thermal Fleece',
    'Softshell All-Weather'
  ];

  return (
    <div className="w-full bg-[#05140e] text-slate-100 min-h-screen py-6 sm:py-10 px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-[#072418] to-slate-950 border border-emerald-500/30 p-6 sm:p-10 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold font-mono uppercase tracking-wider">
              <ShoppingBag className="h-3.5 w-3.5 text-emerald-400" />
              <span>GunungReady eShop & Outdoor Store Affiliate</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-brand">
              Beli Peralatan Resmi Langsung ke Brand Outdoor
            </h1>

            <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
              Koleksi perlengkapan pendakian dan camping paling dicari mulai dari <strong>Backpack / Carrier</strong>, <strong>Jaket Technical (Waterproof, Windproof & Down Jacket)</strong>, <strong>Sepatu Trekking</strong>, <strong>Tenda</strong>, hingga <strong>Tracking Pole</strong>. Setiap produk langsung terafiliasi menuju toko online resmi terverifikasi dengan jaminan harga distributor dan diskon promo asli.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span className="font-semibold">100% Official Brand Store</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5 text-amber-400">
                <Tag className="h-4 w-4" />
                <span className="font-semibold">Harga Resmi & Diskon Distributor</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5 text-sky-400">
                <CheckCircle2 className="h-4 w-4" />
                <span className="font-semibold">Spesifikasi Lengkap & Teruji</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Official Brand Quick Hub - Otomatis pindah ke bawah jika batas kanan tidak cukup */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#03130d] border border-emerald-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Akses Cepat Toko Resmi Brand Terkemuka</span>
            </span>
            <span className="text-[11px] text-slate-400 hidden sm:inline">
              Klik brand untuk memfilter produk atau kunjungi official store
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {eshopBrands.map(brand => {
              const isSelected = selectedBrand.toLowerCase() === brand.toLowerCase();
              return (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Category Filter Tabs - Otomatis pindah ke bawah jika batas kanan tidak cukup */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {eshopCategories.map(cat => {
              const Icon = getCategoryIcon(cat.id);
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all'
                ? eshopItems.length
                : eshopItems.filter(i => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedJacketType('all');
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-500/20'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-emerald-900 text-emerald-200' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sub-Filter Khusus Jaket (Detail Tipe Jaket) */}
          {selectedCategory === 'jacket' && (
            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                <span className="flex items-center gap-1.5 font-bold">
                  <Shirt className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Filter Tipe Jaket Spesifik:</span>
                </span>
                <span className="text-[11px] text-slate-400">Pilih sesuai kebutuhan medan & cuaca gunung</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {jacketTypesList.map(type => {
                  const isTypeActive = selectedJacketType === type;
                  return (
                    <button
                      key={type}
                      onClick={() => setSelectedJacketType(type)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isTypeActive
                          ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                          : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {type === 'all' ? 'Semua Tipe Jaket' : type}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 4. Search and Sort Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#03140e] border border-emerald-500/20">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari perlengkapan: Carrier, Tenda 4P, Down Jacket, Vibram, Kompor..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                aria-label="Hapus pencarian"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-xs text-slate-400 hidden sm:inline">Urutkan:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-semibold focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="popular">Paling Populer (Hard-Selling)</option>
              <option value="rating">Rating Tertinggi ★</option>
              <option value="price_asc">Harga Termurah</option>
              <option value="price_desc">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* 5. Active Filters Pills */}
        {(selectedCategory !== 'all' || selectedBrand !== 'Semua Brand' || selectedJacketType !== 'all' || searchQuery) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 text-[11px] font-mono">Filter Aktif:</span>

            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300">
                <span>Kategori: {eshopCategories.find(c => c.id === selectedCategory)?.label || selectedCategory}</span>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedJacketType('all');
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {selectedJacketType !== 'all' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950 border border-teal-500/40 text-teal-300">
                <span>Tipe: {selectedJacketType}</span>
                <button
                  onClick={() => setSelectedJacketType('all')}
                  className="hover:text-white cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {selectedBrand !== 'Semua Brand' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-200">
                <span>Brand: {selectedBrand}</span>
                <button onClick={() => setSelectedBrand('Semua Brand')} className="hover:text-white cursor-pointer">
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-200">
                <span>Pencarian: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-white cursor-pointer">
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedBrand('Semua Brand');
                setSelectedJacketType('all');
                setSearchQuery('');
              }}
              className="text-xs text-rose-400 hover:text-rose-300 underline cursor-pointer ml-1"
            >
              Reset Semua Filter
            </button>
          </div>
        )}

        {/* 6. Products Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
            <ShoppingBag className="h-12 w-12 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">Tidak ada produk yang cocok dengan pencarian</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Coba gunakan kata kunci lain atau reset filter kategori dan brand untuk melihat koleksi lengkap perlengkapan outdoor.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedBrand('Semua Brand');
                setSelectedJacketType('all');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : (
          <>
            <div id="eshop-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {paginatedItems.map(item => {
                // Calculate discount percentage if not already explicitly stated
                const discountPct = item.discountPercent || (
                  item.originalPrice && item.originalPrice > item.price
                    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                    : 0
                );

                return (
                  <div
                    key={item.id}
                    className="group rounded-2xl bg-[#091a14] border border-emerald-500/20 hover:border-emerald-500/60 transition-all duration-300 flex flex-col overflow-hidden hover:shadow-xl hover:shadow-emerald-950/40 min-w-0"
                  >
                    {/* Image & Badges Container with Auto-Slider (top-right stays free for photo counter, bottom stays free for dots & captions) */}
                    <div className="relative w-full overflow-hidden bg-slate-950">
                      <EShopImageSlider
                        images={item.images && item.images.length > 0 ? item.images : [item.image]}
                        fallbackImage={item.image}
                        alt={item.name}
                        sliderConfig={item.sliderConfig}
                        aspectRatioClass="aspect-[4/3]"
                        autoSlideIntervalMs={3500}
                        showDots={true}
                        showCounter={true}
                        showCaption={true}
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none z-10" />

                      {/* Top Left: Brand, Promo Badge & Discount Tag (never collides with top-right 1/N counter) */}
                      <div className="absolute top-2.5 left-2.5 right-16 z-20 flex flex-wrap gap-1 items-start pointer-events-none">
                        <span className="px-2 py-0.5 rounded-lg bg-black/85 backdrop-blur-md text-emerald-300 border border-emerald-500/30 text-[10.5px] font-extrabold uppercase tracking-wide">
                          {item.brand}
                        </span>
                        {discountPct > 0 && (
                          <span className="px-2 py-0.5 rounded-lg bg-gradient-to-r from-rose-600 to-red-600 text-white font-black text-[10.5px] shadow-md flex items-center gap-1 border border-rose-400/40">
                            <Tag className="h-2.5 w-2.5 shrink-0" />
                            <span>-{discountPct}%</span>
                          </span>
                        )}
                        {item.badge && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-sm">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5">
                      <div className="space-y-1.5">
                        {/* Store Platform & Rating Row (cleanly below image so slider dots/captions never clip) */}
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10.5px]">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/90 text-emerald-300 border border-emerald-500/35 font-mono font-semibold min-w-0 truncate max-w-[70%]">
                            <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                            <span className="truncate">{item.storePlatform}</span>
                          </span>

                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-amber-300 border border-amber-500/30 font-bold font-mono shrink-0">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                            <span>{item.rating.toFixed(1)}</span>
                          </span>
                        </div>

                        {/* Jacket specific category badge or category label */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 font-medium pt-0.5">
                          {item.jacketType ? (
                            <span className="text-teal-300 font-semibold flex items-center gap-1">
                              <Shirt className="h-3 w-3 shrink-0" />
                              <span>{item.jacketType}</span>
                            </span>
                          ) : (
                            <span className="text-emerald-400 font-semibold uppercase text-[10px] tracking-wider">
                              {item.category.replace('_', ' ')}
                            </span>
                          )}
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="truncate text-slate-400">{item.reviewsCount} Ulasan</span>
                        </div>

                        {/* Product Name */}
                        <h3 className="font-bold text-white text-sm line-clamp-2 group-hover:text-emerald-300 transition-colors leading-snug">
                          {item.name}
                        </h3>

                        {/* Type detail / short specs */}
                        <p className="text-[11.5px] line-clamp-1 font-mono text-emerald-300/80">
                          {item.typeDetail}
                        </p>

                        {/* Specs Snippet */}
                        <div className="pt-1 space-y-1">
                          {item.specs.slice(0, 2).map((sp, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-400">
                              <span className="text-emerald-400 shrink-0">✓</span>
                              <span className="line-clamp-1">{sp}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Price and CTA actions */}
                      <div className="pt-2 border-t border-slate-800/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-base font-black text-white font-mono">
                                {formatIDR(item.price)}
                              </span>
                              {discountPct > 0 && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono">
                                  Hemat {discountPct}%
                                </span>
                              )}
                            </div>
                            {item.originalPrice && item.originalPrice > item.price && (
                              <div className="text-[11px] text-slate-500 line-through font-mono">
                                {formatIDR(item.originalPrice)}
                              </div>
                            )}
                          </div>

                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold shrink-0 ${
                            item.inStock ? 'text-emerald-400 bg-emerald-950/80 border border-emerald-500/40' : 'text-rose-400 bg-rose-950/80 border border-rose-500/40'
                          }`}>
                            {item.inStock ? 'Ready Stock' : 'Pre-Order'}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-0.5">
                          <button
                            onClick={() => setSelectedItemForModal(item)}
                            className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700/80 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Info className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                            <span>Spek Lengkap</span>
                          </button>

                          <a
                            href={item.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold transition-all shadow-md shadow-emerald-950/60 flex items-center justify-center gap-1.5 cursor-pointer group/btn"
                            title={`Beli ${item.name} langsung di ${item.storePlatform}`}
                          >
                            <span>Beli di Toko</span>
                            <ExternalLink className="h-3 w-3 shrink-0 group-hover/btn:translate-x-0.5 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Pagination
              currentPage={currentPage}
              totalItems={filteredItems.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              pageSizeOptions={[8, 12, 16]}
              onPageSizeChange={setPageSize}
              theme="dark"
              itemLabel="produk"
              scrollTargetId="eshop-grid"
            />
          </>
        )}

        {/* 7. Quick View / Spec Modal */}
        {selectedItemForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in overflow-y-auto">
            <div className="bg-[#081a14] border border-emerald-500/40 rounded-3xl p-4 sm:p-7 max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl space-y-5 my-4 text-left relative">
              <button
                onClick={() => setSelectedItemForModal(null)}
                className="absolute top-3.5 right-3.5 z-30 p-2 text-slate-300 hover:text-white rounded-xl bg-black/40 hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Content Header */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-start">
                {/* Image Slider */}
                <div className="sm:col-span-5 rounded-2xl overflow-hidden aspect-square bg-slate-950 border border-slate-800 relative">
                  <EShopImageSlider
                    images={selectedItemForModal.images && selectedItemForModal.images.length > 0 ? selectedItemForModal.images : [selectedItemForModal.image]}
                    fallbackImage={selectedItemForModal.image}
                    alt={selectedItemForModal.name}
                    sliderConfig={selectedItemForModal.sliderConfig}
                    aspectRatioClass="aspect-square"
                    autoSlideIntervalMs={3200}
                    showDots={true}
                    showCounter={true}
                    showCaption={true}
                  />
                  {/* Modal Discount Badge */}
                  {((selectedItemForModal.discountPercent && selectedItemForModal.discountPercent > 0) || (selectedItemForModal.originalPrice && selectedItemForModal.originalPrice > selectedItemForModal.price)) && (
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-rose-600 text-white font-black text-xs shadow-md border border-rose-400/40 flex items-center gap-1 z-20 pointer-events-none">
                      <Tag className="h-3 w-3" />
                      <span>
                        Diskon {selectedItemForModal.discountPercent || Math.round((((selectedItemForModal.originalPrice || 0) - selectedItemForModal.price) / (selectedItemForModal.originalPrice || 1)) * 100)}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Main Details */}
                <div className="sm:col-span-7 space-y-2.5 sm:pr-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[11px] border border-emerald-500/40">
                      {selectedItemForModal.brand}
                    </span>
                    <span className="text-slate-400 text-xs">
                      {selectedItemForModal.storePlatform}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {selectedItemForModal.name}
                  </h2>

                  <div className="text-xs font-mono text-emerald-400 bg-emerald-950/60 p-2 rounded-xl border border-emerald-500/30">
                    {selectedItemForModal.typeDetail}
                  </div>

                  <div className="flex items-baseline gap-3 pt-1 flex-wrap">
                    <div className="text-2xl font-black text-white font-mono">
                      {formatIDR(selectedItemForModal.price)}
                    </div>
                    {selectedItemForModal.originalPrice && selectedItemForModal.originalPrice > selectedItemForModal.price && (
                      <>
                        <div className="text-xs text-slate-500 line-through font-mono">
                          {formatIDR(selectedItemForModal.originalPrice)}
                        </div>
                        <span className="px-2 py-0.5 rounded-md bg-rose-950 border border-rose-500/50 text-rose-300 font-extrabold text-xs font-mono">
                          Hemat {selectedItemForModal.discountPercent || Math.round((((selectedItemForModal.originalPrice || 0) - selectedItemForModal.price) / (selectedItemForModal.originalPrice || 1)) * 100)}% (Hemat {formatIDR(selectedItemForModal.originalPrice - selectedItemForModal.price)})
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <div className="flex items-center gap-1 text-amber-400 font-bold">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span>{selectedItemForModal.rating.toFixed(1)} / 5.0</span>
                    </div>
                    <span>·</span>
                    <span>{selectedItemForModal.reviewsCount} Ulasan Pembeli</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-3.5 rounded-2xl bg-black/40 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                {selectedItemForModal.description}
              </div>

              {/* Specifications List */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Spesifikasi Teknis Resmi:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedItemForModal.specs.map((sp, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-[11.5px]">{sp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Disclaimer */}
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-[11px] text-slate-300 flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
                <span>
                  <strong>Jaminan Afiliasi Resmi:</strong> Tombol di bawah ini akan membawa Anda langsung ke toko online resmi terverifikasi {selectedItemForModal.brand}. Transaksi dilakukan dengan aman di platform official store dengan garansi originalitas distributor.
                </span>
              </div>

              {/* Action */}
              <div className="flex flex-wrap-reverse sm:flex-nowrap items-center justify-end gap-2.5 sm:gap-3 pt-2">
                <button
                  onClick={() => setSelectedItemForModal(null)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                >
                  Tutup
                </button>
                <a
                  href={selectedItemForModal.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs shadow-lg shadow-emerald-950/70 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Beli Sekarang di {selectedItemForModal.storePlatform}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
