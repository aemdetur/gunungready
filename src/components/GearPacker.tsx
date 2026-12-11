import React, { useState, useEffect } from 'react';
import { GearItem } from '../data/gearData';
import {
  Scale,
  CheckSquare,
  Square,
  AlertTriangle,
  Plus,
  Share2,
  Trash2,
  Info,
  ShieldCheck,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Pagination } from './Pagination';
import { useData } from '../GUIDE/DataContext';
import { copyToClipboard } from '../utils/clipboard';

interface GearPackerProps {
  initialMountainName?: string;
}

export const GearPacker: React.FC<GearPackerProps> = ({ initialMountainName }) => {
  const { language, t, tr } = useLanguage();
  const { gearItems } = useData();
  const [items, setItems] = useState<GearItem[]>(gearItems);
  const [packedIds, setPackedIds] = useState<Set<string>>(
    () => new Set(gearItems.filter(i => i.isEssential).map(i => i.id))
  );

  useEffect(() => {
    setItems(gearItems);
  }, [gearItems]);
  const [bodyWeightInput, setBodyWeightInput] = useState<string>('65');
  const parsedBodyWeight = Number(bodyWeightInput);
  const userBodyWeightKg = parsedBodyWeight > 0 ? parsedBodyWeight : 65;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showOnlyTeamGear, setShowOnlyTeamGear] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  // New item modal/form state
  const [newItemName, setNewItemName] = useState('');
  const [newItemWeight, setNewItemWeight] = useState(250);
  const [newItemCategory, setNewItemCategory] = useState<GearItem['category']>('clothing');
  const [isAddingItem, setIsAddingItem] = useState(false);

  const togglePacked = (id: string) => {
    setPackedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCheckAllEssential = () => {
    const essentialIds = items.filter(i => i.isEssential).map(i => i.id);
    setPackedIds(new Set([...packedIds, ...essentialIds]));
  };

  const handleResetChecklist = () => {
    setPackedIds(new Set());
  };

  // Add custom gear
  const handleAddCustomGear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: GearItem = {
      id: `custom-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      categoryLabel:
        newItemCategory === 'shelter'
          ? 'Shelter & Tempat Tidur'
          : newItemCategory === 'clothing'
          ? 'Pakaian & Sistem Layering'
          : newItemCategory === 'cooking'
          ? 'Peralatan Masak & Makan'
          : newItemCategory === 'navigation'
          ? 'Navigasi & Penerangan'
          : newItemCategory === 'firstaid'
          ? 'P3K & Perlengkapan Darurat'
          : 'Dokumen & Kebersihan',
      weightGrams: Number(newItemWeight) || 200,
      isEssential: false,
      isTeamGear: false,
      tip: 'Gear tambahan kustom pendaki.'
    };

    setItems(prev => [newItem, ...prev]);
    setPackedIds(prev => new Set([...prev, newItem.id]));
    setNewItemName('');
    setIsAddingItem(false);
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    setPackedIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  // Calculate packed weights
  const totalPackedGrams = items
    .filter(i => packedIds.has(i.id))
    .reduce((sum, i) => sum + i.weightGrams, 0);

  const totalPackedKg = (totalPackedGrams / 1000).toFixed(2);
  const weightPercentage = userBodyWeightKg > 0 ? (totalPackedGrams / 1000 / userBodyWeightKg) * 100 : 0;

  // Weight safety status
  let packStatus = 'Ringan / Ultralight';
  let packStatusColor = 'text-emerald-700';
  let packBarColor = 'bg-emerald-600';

  if (weightPercentage > 28) {
    packStatus = 'Overload Ekstrem (Resiko Cedera Sendi/Lutut)';
    packStatusColor = 'text-rose-700';
    packBarColor = 'bg-rose-600';
  } else if (weightPercentage > 22) {
    packStatus = 'Beban Maksimum Aman (Batas Rekomendasi)';
    packStatusColor = 'text-orange-700';
    packBarColor = 'bg-orange-500';
  } else if (weightPercentage >= 15) {
    packStatus = 'Standar Aman Ekspedisi (Ideal)';
    packStatusColor = 'text-emerald-700';
    packBarColor = 'bg-emerald-600';
  }

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesTeam = !showOnlyTeamGear || item.isTeamGear;
    return matchesCategory && matchesTeam;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, showOnlyTeamGear]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedItems = filteredItems.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const categories = [
    { id: 'all', label: 'Semua Kategori' },
    { id: 'shelter', label: 'Shelter & Tidur' },
    { id: 'clothing', label: 'Pakaian & Layering' },
    { id: 'cooking', label: 'Masak & Makan' },
    { id: 'navigation', label: 'Navigasi & Lampu' },
    { id: 'firstaid', label: 'P3K & Darurat' },
    { id: 'hygiene', label: 'Dokumen & Kebersihan' }
  ];

  const handleCopyChecklist = async () => {
    const packedList = items.filter(i => packedIds.has(i.id));
    const missingEssentials = items.filter(i => i.isEssential && !packedIds.has(i.id));

    const text = `🎒 *GUNUNGREADY - CHECKLIST PERLENGKAPAN RANSEL*
Gunung Tujuan: ${initialMountainName || 'Ekspedisi Gunung Indonesia'}
Total Beban Terpacking: ${totalPackedKg} kg (${weightPercentage.toFixed(1)}% dari berat badan ${userBodyWeightKg} kg)
Status Beban: ${packStatus}

✅ *Barang yang Sudah Masuk Tas (${packedList.length} item):*
${packedList.map(i => `[x] ${i.name} (${(i.weightGrams / 1000).toFixed(2)} kg)`).join('\n')}

${missingEssentials.length > 0 ? `⚠️ *PERINGATAN: Barang Wajib Belum Masuk Tas (${missingEssentials.length} item):*\n${missingEssentials.map(i => `[ ] ❌ ${i.name}`).join('\n')}\n` : '✅ Semua perlengkapan wajib keselamatan sudah terpacking!\n'}
_Dihasilkan via GunungReady Outdoor Gear Management._`;

    const ok = await copyToClipboard(text);
    if (!ok) {
      window.alert('Gagal menyalin checklist. Silakan coba lagi.');
      return;
    }
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
          <span>Manajemen Beban Ransel</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="text-teal-600">Prinsip Ergonomi Carrier</span>
        </div>
        <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Kalkulator Beban Ransel & Checklist Gear
        </h2>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Kendalikan beban carrier ransel Anda. Standar keselamatan medis gunung menganjurkan berat isi ransel maksimal <strong>20% - 25%</strong> dari berat badan Anda demi melindungi persendian lutut dan tulang punggung di lereng curam.
        </p>
      </div>

      {/* Backpack Load Dashboard */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Input Body Weight */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Berat Badan Pendaki (kg):
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="40"
                max="130"
                inputMode="decimal"
                aria-label="Berat badan pendaki dalam kilogram"
                value={bodyWeightInput}
                onChange={e => setBodyWeightInput(e.target.value)}
                onBlur={() => setBodyWeightInput(String(userBodyWeightKg))}
                className="w-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 tabular-nums focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
              />
              <span className="text-xs font-semibold text-slate-500">kg</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 font-medium">
              Batas aman beban ransel Anda: <strong className="text-slate-900">{(userBodyWeightKg * 0.22).toFixed(1)} kg</strong>
            </p>
          </div>

          {/* Current Pack Weight Gauge */}
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
              Total Beban Ransel Terpacking
            </div>
            <div className="mt-1 flex items-baseline justify-center gap-1.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
                {totalPackedKg}
              </span>
              <span className="text-sm font-bold text-emerald-600">kg</span>
            </div>
            <div className="mt-1 flex items-center justify-center gap-1 text-xs">
              <span className="text-slate-500">Rasio:</span>
              <span className={`font-extrabold tabular-nums ${packStatusColor}`}>
                {weightPercentage.toFixed(1)}%
              </span>
              <span className="text-slate-500">dari berat badan</span>
            </div>
          </div>

          {/* Classification & Advice */}
          <div>
            <div className="text-xs text-slate-500 font-medium">Status Ergonomi:</div>
            <div className={`mt-0.5 text-base font-extrabold ${packStatusColor}`}>
              {packStatus}
            </div>
            {/* Progress Bar of Weight */}
            <div className="mt-2 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${packBarColor}`}
                style={{ width: `${Math.min(weightPercentage * 3.3, 100)}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-slate-400 tabular-nums font-semibold">
              <span>0%</span>
              <span>15% (Ultralight)</span>
              <span>25% (Batas Aman)</span>
              <span>30%+ (Overload)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl text-xs">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Team Gear Toggle & Tools */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowOnlyTeamGear(!showOnlyTeamGear)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              showOnlyTeamGear
                ? 'border-orange-300 bg-orange-50 text-orange-800'
                : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
            }`}
          >
            {showOnlyTeamGear ? 'Menampilkan Gear Tim Saja' : 'Filter: Gear Tim (Bisa Dibagi)'}
          </button>

          <button
            onClick={() => setIsAddingItem(!isAddingItem)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah Gear Kustom</span>
          </button>

          <button
            onClick={handleCopyChecklist}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer shadow-xs"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copiedNotification ? 'Tersalin!' : 'Bagikan ke WhatsApp'}</span>
          </button>
        </div>
      </div>

      {/* Add Custom Gear Form */}
      {isAddingItem && (
        <form
          onSubmit={handleAddCustomGear}
          className="mt-4 rounded-2xl border border-emerald-200 bg-white p-5 text-xs sm:text-sm shadow-xs"
        >
          <div className="font-bold text-slate-900 mb-3 text-base">Tambah Item Perlengkapan Baru</div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">Nama Peralatan:</label>
              <input
                type="text"
                placeholder="Misal: Termos Air Panas 500ml"
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Berat (Gram):</label>
              <input
                type="number"
                min="10"
                max="10000"
                value={newItemWeight}
                onChange={e => setNewItemWeight(Number(e.target.value))}
                required
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-2xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Kategori:</label>
              <select
                value={newItemCategory}
                onChange={e => setNewItemCategory(e.target.value as GearItem['category'])}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer shadow-2xs"
              >
                <option value="shelter">Shelter & Tidur</option>
                <option value="clothing">Pakaian & Layer</option>
                <option value="cooking">Masak & Makan</option>
                <option value="navigation">Navigasi</option>
                <option value="firstaid">P3K & Medis</option>
                <option value="hygiene">Dokumen & Higiene</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddingItem(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
            >
              Simpan ke Ransel
            </button>
          </div>
        </form>
      )}

      {/* Bulk actions */}
      <div id="gear-checklist" className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div>
          Menampilkan <strong className="text-slate-900">{filteredItems.length}</strong> perlengkapan (
          <strong className="text-emerald-700 font-bold">{items.filter(i => packedIds.has(i.id)).length}</strong> sudah masuk tas)
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleCheckAllEssential}
            className="text-emerald-700 font-bold hover:underline cursor-pointer"
          >
            Centang Semua Gear Wajib
          </button>
          <span>·</span>
          <button
            onClick={handleResetChecklist}
            className="text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Kosongkan Checklist
          </button>
        </div>
      </div>

      {/* Gear Item List */}
      <div className="mt-4 space-y-2">
        {paginatedItems.map(item => {
          const isPacked = packedIds.has(item.id);
          return (
            <div
              key={item.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all ${
                isPacked
                  ? 'border-emerald-200 bg-emerald-50/40 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => togglePacked(item.id)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                    isPacked
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white hover:border-emerald-500'
                  }`}
                  aria-label={`Tandai ${item.name} sudah masuk ransel`}
                >
                  <CheckSquare className="h-3.5 w-3.5" />
                </button>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      onClick={() => togglePacked(item.id)}
                      className={`text-sm font-semibold cursor-pointer ${
                        isPacked ? 'text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {item.name}
                    </span>

                    {item.isEssential && (
                      <span className="text-[10px] font-bold text-rose-800 bg-rose-100 border border-rose-200 px-2 py-0.5 rounded-full">
                        WAJIB
                      </span>
                    )}

                    {item.isTeamGear && (
                      <span className="text-[10px] font-semibold text-teal-800 bg-teal-100 border border-teal-200 px-2 py-0.5 rounded-full">
                        Gear Tim
                      </span>
                    )}
                  </div>

                  {item.tip && (
                    <p className="mt-0.5 text-xs text-slate-500 leading-relaxed font-normal">
                      💡 {item.tip}
                    </p>
                  )}
                </div>
              </div>

              {/* Weight & Category badge */}
              <div className="flex items-center justify-between sm:justify-end gap-4 text-xs shrink-0 pl-8 sm:pl-0">
                <div className="text-right">
                  <div className="font-extrabold text-slate-900 tabular-nums">
                    {(item.weightGrams / 1000).toFixed(2)} kg
                  </div>
                  <div className="text-[10px] text-slate-400 tabular-nums font-medium">
                    {item.weightGrams} gr
                  </div>
                </div>

                {item.id.startsWith('custom-') && (
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Hapus gear kustom"
                    aria-label={`Hapus ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Pagination
        currentPage={safePage}
        totalItems={filteredItems.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        pageSizeOptions={[10, 20, 40]}
        onPageSizeChange={setPageSize}
        theme="light"
        itemLabel="perlengkapan"
        scrollTargetId="gear-checklist"
      />
    </section>
  );
};
