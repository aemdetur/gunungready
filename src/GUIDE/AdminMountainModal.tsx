import React, { useState, useEffect, useRef } from 'react';
import { Mountain, Trail, Waypoint, TransportOption, TransportStep } from '../data/mountains';
import {
  X,
  Check,
  AlertCircle,
  Mountain as MountainIcon,
  Image as ImageIcon,
  MapPin,
  Compass,
  Shield,
  Phone,
  CloudRain,
  Upload,
  RefreshCw,
  CheckCircle2,
  Trash2,
  Bus,
  Train,
  DollarSign,
  Clock,
  Plus,
  TrendingUp,
  Droplet,
  Tent,
  ArrowRight,
  Layers,
  Car,
  Info,
  Footprints,
  Sparkles,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import { ElevationProfile } from '../components/ElevationProfile';

export type MountainModalTab = 'info' | 'media' | 'transport' | 'trails';

interface AdminMountainModalProps {
  mountain: Mountain | null; // null if creating new
  isOpen: boolean;
  initialTab?: MountainModalTab;
  onClose: () => void;
  onSave: (mountain: Mountain) => void;
}

const ensureMountainDefaults = (mountain: Mountain | null): Mountain => {
  if (mountain) {
    const cloned: Mountain = JSON.parse(JSON.stringify(mountain));
    if (!cloned.transport) {
      cloned.transport = {
        nearestStations: [],
        nearestTerminals: [],
        options: []
      };
    }
    if (!cloned.transport.options) cloned.transport.options = [];
    if (!cloned.transport.nearestStations) cloned.transport.nearestStations = [];
    if (!cloned.transport.nearestTerminals) cloned.transport.nearestTerminals = [];
    if (!cloned.trails) cloned.trails = [];
    return cloned;
  }

  const defaultMountainId = `gunung-${Date.now()}`;
  return {
    id: defaultMountainId,
    name: '',
    elevation: 2000,
    location: '',
    island: 'Pulau Jawa',
    difficulty: 'Menengah',
    recommendedDays: '2 Hari 1 Malam',
    statusJalur: 'Buka Normal',
    pvmbgLevel: 'Level I (Normal)',
    simaksiPortal: 'Registrasi Online SIMAKSI / On-site Basecamp',
    simaksiRequirements: [
      'KTP / Identitas Asli',
      'Surat Keterangan Sehat dari Dokter',
      'Peralatan Standar Pendakian (Tenda, SB, Matras)',
      'Bawa Sampah Turun Kembali'
    ],
    image: '/images/mountains/bromo.jpg',
    description: '',
    bestSeason: 'Mei - Oktober (Musim Kemarau)',
    weather: {
      tempSummitMin: 8,
      tempSummitMax: 16,
      windKmh: 18,
      humidity: 80,
      rainChancePercent: 20,
      hypothermiaRisk: 'Sedang'
    },
    emergencyContact: {
      basecampName: 'Posko Basecamp Utama',
      phone: '+62 812-3456-7890',
      sarLocal: 'Kantor SAR & BPBD Setempat',
      nearestHospital: 'RSUD Kabupaten / Puskesmas 24 Jam'
    },
    transport: {
      nearestStations: ['Stasiun Utama Terdekat'],
      nearestTerminals: ['Terminal Bus Terdekat'],
      options: [
        {
          name: 'Rute Angkutan Umum dari Stasiun / Terminal',
          nearestCity: 'Kota Terdekat',
          startingHub: 'Stasiun / Terminal Hub',
          steps: [
            {
              from: 'Stasiun / Terminal',
              to: 'Pasar / Simpang Terdekat',
              vehicle: 'Angkutan Kota / Bus AKDP',
              fare: 'Rp 20.000',
              duration: '±45 menit',
              notes: 'Tersedia dari pagi hingga sore'
            },
            {
              from: 'Pasar / Simpang',
              to: 'Basecamp Pendakian',
              vehicle: 'Ojek Pangkalan / Carter Pickup',
              fare: 'Rp 30.000',
              duration: '±30 menit',
              notes: 'Bisa carter bareng rombongan'
            }
          ],
          totalEstFare: 'Rp 50.000 / orang',
          totalEstTime: '±1.5 jam',
          carterOption: {
            vehicle: 'Pickup L300 / Jeep 4x4',
            fare: 'Rp 400.000 / mobil PP',
            capacity: '8 - 10 orang',
            notes: 'Pemesanan langsung di pangkalan angkutan'
          },
          ojekOption: {
            fare: 'Rp 30.000 / orang',
            notes: 'Tersedia dari simpang jalan raya hingga basecamp'
          },
          tips: 'Berangkat pagi hari agar dapat jadwal angkutan umum yang lebih sering.'
        }
      ]
    },
    trails: [
      {
        id: `jalur-${Date.now()}`,
        name: 'Jalur Utama',
        basecamp: 'Basecamp Resmi',
        distanceKm: 8.5,
        avgHoursAscent: 6.5,
        difficulty: 'Menengah',
        waterAvailability: 'Melimpah',
        popularCamps: ['Pos 3 Camp Ground', 'Plataran Puncak'],
        waypoints: [
          {
            name: 'Basecamp Pendaftaran',
            elevation: 1200,
            distanceKm: 0,
            estHours: 0,
            hasWater: true,
            waterNote: 'Air keran melimpah di basecamp',
            isCampsite: false,
            terrain: 'Gerbang pendakian dan jalan aspal/kebun warga'
          },
          {
            name: 'Pos 1 Shelter',
            elevation: 1600,
            distanceKm: 2.5,
            estHours: 1.5,
            hasWater: true,
            waterNote: 'Mata air pipa jernih',
            isCampsite: false,
            terrain: 'Jalur tanah hutan pinus landai'
          },
          {
            name: 'Pos 2 Lembah Cemara',
            elevation: 1850,
            distanceKm: 5.0,
            estHours: 3.5,
            hasWater: true,
            waterNote: 'Mata air alami aliran sungai kecil',
            isCampsite: true,
            terrain: 'Hutan basah & akar pepohonan'
          },
          {
            name: 'Puncak Tertinggi',
            elevation: 2000,
            distanceKm: 8.5,
            estHours: 6.5,
            hasWater: false,
            isCampsite: false,
            terrain: 'Bebatuan terjal & punggungan terbuka'
          }
        ]
      }
    ]
  };
};

export const AdminMountainModal: React.FC<AdminMountainModalProps> = ({
  mountain,
  isOpen,
  initialTab = 'info',
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const isEdit = !!mountain;

  const [activeTab, setActiveTab] = useState<MountainModalTab>(initialTab);
  const [formData, setFormData] = useState<Mountain>(() => ensureMountainDefaults(mountain));

  // Sub-tabs for transport options and trails
  const [selectedTransportIdx, setSelectedTransportIdx] = useState(0);
  const [selectedTrailIdx, setSelectedTrailIdx] = useState(0);

  // Inputs for arrays
  const [reqInput, setReqInput] = useState('');
  const [stationInput, setStationInput] = useState('');
  const [terminalInput, setTerminalInput] = useState('');
  const [campInput, setCampInput] = useState('');

  // Image upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  // Sync when mountain or initialTab changes
  useEffect(() => {
    setFormData(ensureMountainDefaults(mountain));
    setActiveTab(initialTab);
    setSelectedTransportIdx(0);
    setSelectedTrailIdx(0);
  }, [mountain, initialTab, isOpen]);

  // Image Upload Processing
  const processImageFile = async (file: File) => {
    if (!isImageFile(file)) {
      setUploadError('Berkas yang dipilih harus berupa file gambar (JPG, PNG, WebP, GIF, SVG, AVIF, BMP, dll).');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setUploadError('Ukuran berkas terlalu besar (maksimal 25MB).');
      return;
    }
    try {
      setIsUploading(true);
      setUploadError(null);
      setUploadSuccess(null);
      // Compress and scale to card-optimized lightweight Base64 (720x480, quality 0.72)
      const optimizedDataUrl = await resizeImageFileToBase64(file, 720, 480, 0.72);
      const updatedMountain: Mountain = { ...formData, image: optimizedDataUrl };
      setFormData(updatedMountain);

      // Auto-save immediately to database if editing existing mountain
      if (mountain && mountain.id) {
        onSave(updatedMountain);
        setUploadSuccess(`Foto "${file.name}" berhasil dikompres & langsung disimpan ke database!`);
      } else {
        setUploadSuccess(`Foto "${file.name}" berhasil dikompres & siap digunakan! Klik 'Simpan' untuk menyelesaikan.`);
      }
      setTimeout(() => setUploadSuccess(null), 5000);
    } catch (err: any) {
      setUploadError(err.message || 'Gagal memproses berkas gambar.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processImageFile(file);
  };

  // --- Handlers: SIMAKSI Requirements ---
  const handleAddReq = () => {
    if (!reqInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      simaksiRequirements: [...prev.simaksiRequirements, reqInput.trim()]
    }));
    setReqInput('');
  };

  const handleRemoveReq = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      simaksiRequirements: prev.simaksiRequirements.filter((_, i) => i !== idx)
    }));
  };

  // --- Handlers: Stations & Terminals ---
  const handleAddStation = () => {
    if (!stationInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        nearestStations: [...prev.transport.nearestStations, stationInput.trim()]
      }
    }));
    setStationInput('');
  };

  const handleRemoveStation = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        nearestStations: prev.transport.nearestStations.filter((_, i) => i !== idx)
      }
    }));
  };

  const handleAddTerminal = () => {
    if (!terminalInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        nearestTerminals: [...prev.transport.nearestTerminals, terminalInput.trim()]
      }
    }));
    setTerminalInput('');
  };

  const handleRemoveTerminal = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        nearestTerminals: prev.transport.nearestTerminals.filter((_, i) => i !== idx)
      }
    }));
  };

  // --- Handlers: Transport Options ---
  const handleAddTransportOption = () => {
    const newOption: TransportOption = {
      name: `Rute Angkutan Baru ${formData.transport.options.length + 1}`,
      nearestCity: formData.location.split(',')[0] || 'Kota Terdekat',
      startingHub: 'Stasiun / Terminal Hub',
      steps: [
        {
          from: 'Titik Awal Hub',
          to: 'Basecamp Pendakian',
          vehicle: 'Angkutan Kota / Elf',
          fare: 'Rp 25.000',
          duration: '±1 Jam',
          notes: 'Tersedia rutin'
        }
      ],
      totalEstFare: 'Rp 25.000 - Rp 50.000',
      totalEstTime: '±1 - 2 Jam',
      tips: 'Disarankan konfirmasi jadwal angkutan sebelum berangkat.'
    };
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        options: [...prev.transport.options, newOption]
      }
    }));
    setSelectedTransportIdx(formData.transport.options.length);
  };

  const handleRemoveTransportOption = (idx: number) => {
    if (formData.transport.options.length <= 1) {
      alert('Minimal harus ada 1 opsi rute transportasi.');
      return;
    }
    setFormData(prev => ({
      ...prev,
      transport: {
        ...prev.transport,
        options: prev.transport.options.filter((_, i) => i !== idx)
      }
    }));
    setSelectedTransportIdx(0);
  };

  const handleUpdateCurrentOption = (updatedFields: Partial<TransportOption>) => {
    setFormData(prev => {
      const nextOptions = [...prev.transport.options];
      if (!nextOptions[selectedTransportIdx]) return prev;
      nextOptions[selectedTransportIdx] = {
        ...nextOptions[selectedTransportIdx],
        ...updatedFields
      };
      return {
        ...prev,
        transport: {
          ...prev.transport,
          options: nextOptions
        }
      };
    });
  };

  // Steps in Current Transport Option
  const handleAddStep = () => {
    const currentOpt = formData.transport.options[selectedTransportIdx];
    if (!currentOpt) return;
    const newStep: TransportStep = {
      from: 'Titik Transit Baru',
      to: 'Basecamp Pendakian',
      vehicle: 'Ojek / Angkot',
      fare: 'Rp 20.000',
      duration: '±30 Menit',
      notes: ''
    };
    handleUpdateCurrentOption({
      steps: [...currentOpt.steps, newStep]
    });
  };

  const handleUpdateStep = (stepIdx: number, fields: Partial<TransportStep>) => {
    const currentOpt = formData.transport.options[selectedTransportIdx];
    if (!currentOpt) return;
    const nextSteps = [...currentOpt.steps];
    nextSteps[stepIdx] = { ...nextSteps[stepIdx], ...fields };
    handleUpdateCurrentOption({ steps: nextSteps });
  };

  const handleRemoveStep = (stepIdx: number) => {
    const currentOpt = formData.transport.options[selectedTransportIdx];
    if (!currentOpt || currentOpt.steps.length <= 1) {
      alert('Minimal harus ada 1 langkah rute transit.');
      return;
    }
    const nextSteps = currentOpt.steps.filter((_, i) => i !== stepIdx);
    handleUpdateCurrentOption({ steps: nextSteps });
  };

  // --- Handlers: Trails (Jalur) ---
  const handleAddTrail = () => {
    const newTrail: Trail = {
      id: `jalur-${Date.now()}`,
      name: `Jalur Baru ${formData.trails.length + 1}`,
      basecamp: 'Basecamp Resmi Baru',
      distanceKm: 8.0,
      avgHoursAscent: 6.0,
      difficulty: 'Menengah',
      waterAvailability: 'Melimpah',
      popularCamps: ['Pos 3 Camp Ground'],
      waypoints: [
        {
          name: 'Basecamp Pendaftaran',
          elevation: Math.max(500, formData.elevation - 1500),
          distanceKm: 0,
          estHours: 0,
          hasWater: true,
          waterNote: 'Air keran melimpah',
          isCampsite: false,
          terrain: 'Jalan beraspal & gerbang pendakian'
        },
        {
          name: 'Pos 1 Shelter',
          elevation: Math.max(800, formData.elevation - 1000),
          distanceKm: 2.5,
          estHours: 1.5,
          hasWater: true,
          waterNote: 'Mata air pipa jernih',
          isCampsite: false,
          terrain: 'Jalur tanah hutan pinus'
        },
        {
          name: `Puncak ${formData.name || 'Utama'}`,
          elevation: formData.elevation,
          distanceKm: 8.0,
          estHours: 6.0,
          hasWater: false,
          isCampsite: false,
          terrain: 'Bebatuan terjal & punggungan terbuka'
        }
      ]
    };

    setFormData(prev => ({
      ...prev,
      trails: [...prev.trails, newTrail]
    }));
    setSelectedTrailIdx(formData.trails.length);
  };

  const handleRemoveTrail = (idx: number) => {
    if (formData.trails.length <= 1) {
      alert('Minimal harus ada 1 jalur pendakian pada gunung ini.');
      return;
    }
    setFormData(prev => ({
      ...prev,
      trails: prev.trails.filter((_, i) => i !== idx)
    }));
    setSelectedTrailIdx(0);
  };

  const handleUpdateCurrentTrail = (updatedFields: Partial<Trail>) => {
    setFormData(prev => {
      const nextTrails = [...prev.trails];
      if (!nextTrails[selectedTrailIdx]) return prev;
      nextTrails[selectedTrailIdx] = {
        ...nextTrails[selectedTrailIdx],
        ...updatedFields
      };
      return {
        ...prev,
        trails: nextTrails
      };
    });
  };

  // Popular camps tags
  const handleAddPopularCamp = () => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail || !campInput.trim()) return;
    handleUpdateCurrentTrail({
      popularCamps: [...currentTrail.popularCamps, campInput.trim()]
    });
    setCampInput('');
  };

  const handleRemovePopularCamp = (campIdx: number) => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail) return;
    handleUpdateCurrentTrail({
      popularCamps: currentTrail.popularCamps.filter((_, i) => i !== campIdx)
    });
  };

  // Waypoints (Profil Pos Jalur)
  const handleAddWaypoint = () => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail) return;
    const lastWp = currentTrail.waypoints[currentTrail.waypoints.length - 1];
    const prevElev = lastWp ? lastWp.elevation : 1000;
    const prevDist = lastWp ? lastWp.distanceKm : 0;
    const prevHours = lastWp ? lastWp.estHours : 0;

    const newWp: Waypoint = {
      name: `Pos Baru ${currentTrail.waypoints.length}`,
      elevation: Math.min(formData.elevation, prevElev + 300),
      distanceKm: parseFloat((prevDist + 1.8).toFixed(1)),
      estHours: parseFloat((prevHours + 1.2).toFixed(1)),
      hasWater: true,
      waterNote: 'Mata air pipa atau sungai kecil',
      isCampsite: true,
      terrain: 'Jalur tanah hutan pinus & akar'
    };

    handleUpdateCurrentTrail({
      waypoints: [...currentTrail.waypoints, newWp]
    });
  };

  const handleUpdateWaypoint = (wpIdx: number, fields: Partial<Waypoint>) => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail) return;
    const nextWaypoints = [...currentTrail.waypoints];
    nextWaypoints[wpIdx] = { ...nextWaypoints[wpIdx], ...fields };
    handleUpdateCurrentTrail({ waypoints: nextWaypoints });
  };

  const handleRemoveWaypoint = (wpIdx: number) => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail || currentTrail.waypoints.length <= 2) {
      alert('Minimal harus ada 2 titik pos (Basecamp dan Puncak).');
      return;
    }
    const nextWaypoints = currentTrail.waypoints.filter((_, i) => i !== wpIdx);
    handleUpdateCurrentTrail({ waypoints: nextWaypoints });
  };

  const handleMoveWaypoint = (wpIdx: number, direction: 'up' | 'down') => {
    const currentTrail = formData.trails[selectedTrailIdx];
    if (!currentTrail) return;
    const targetIdx = direction === 'up' ? wpIdx - 1 : wpIdx + 1;
    if (targetIdx < 0 || targetIdx >= currentTrail.waypoints.length) return;
    const nextWaypoints = [...currentTrail.waypoints];
    const temp = nextWaypoints[wpIdx];
    nextWaypoints[wpIdx] = nextWaypoints[targetIdx];
    nextWaypoints[targetIdx] = temp;
    handleUpdateCurrentTrail({ waypoints: nextWaypoints });
  };

  // --- Submit Handler ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Nama gunung tidak boleh kosong.');
      setActiveTab('info');
      return;
    }

    // Ensure PVMBG DITUTUP enforces statusJalur Ditutup
    const finalData: Mountain = {
      ...formData,
      ...(formData.pvmbgLevel === 'DITUTUP' || formData.pvmbgLevel === 'Level IV (Awas)' ? { statusJalur: 'Ditutup' as const } : {})
    };

    onSave(finalData);
    onClose();
  };

  const currentOption = formData.transport.options[selectedTransportIdx] || formData.transport.options[0];
  const currentTrail = formData.trails[selectedTrailIdx] || formData.trails[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 flex items-center justify-center font-black shadow-md">
              <MountainIcon className="h-5 w-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white font-brand flex items-center gap-2">
                <span>{isEdit ? `Edit: ${formData.name || 'Gunung'}` : 'Tambah Gunung Baru'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono">
                  {formData.elevation} mdpl
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Kelola Identitas, Foto, Rute & Tarif Transportasi, dan Profil Jalur Elevasi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center border-b border-slate-800 bg-slate-950/60 px-3 sm:px-6 py-2 sm:py-2.5 gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none no-scrollbar shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'info'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Shield className="h-4 w-4" />
            <span>1. Identitas & Status</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'media'
                ? 'bg-teal-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>2. Foto & Deskripsi</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('transport')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'transport'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Bus className="h-4 w-4" />
            <span>3. Rute & Tarif Transportasi</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 text-white font-mono">
              {formData.transport?.options?.length || 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('trails')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'trails'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            <span>4. Profil Jalur & Pos Elevasi</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/30 text-white font-mono">
              {formData.trails?.length || 0}
            </span>
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {/* TAB 1: IDENTITAS, STATUS, CUACA, SIMAKSI */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              {/* Section 1: Identitas Pokok */}
              <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <MountainIcon className="h-4 w-4" /> Identitas Pokok & Lokasi Administratif
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">ID Unik (Slug)</label>
                    <input
                      type="text"
                      required
                      disabled={isEdit}
                      value={formData.id}
                      onChange={e => setFormData({ ...formData, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono focus:border-emerald-500 disabled:opacity-50"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-300 mb-1">Nama Gunung</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Gunung Rinjani"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-emerald-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Ketinggian (mdpl)</label>
                    <input
                      type="number"
                      required
                      min={100}
                      max={6000}
                      value={formData.elevation}
                      onChange={e => setFormData({ ...formData, elevation: Number(e.target.value) })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Pulau / Wilayah</label>
                    <select
                      value={formData.island}
                      onChange={e => setFormData({ ...formData, island: e.target.value as Mountain['island'] })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-emerald-500"
                    >
                      <option value="Pulau Jawa">Pulau Jawa</option>
                      <option value="Pulau Sumatera">Pulau Sumatera</option>
                      <option value="Pulau Bali">Pulau Bali</option>
                      <option value="NTB/NTT">NTB/NTT</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Lokasi Administratif</label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Kabupaten / Provinsi"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Status & Parameter */}
              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Shield className="h-4 w-4" /> Status Operasional Jalur & PVMBG
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Status Jalur</label>
                    <select
                      value={formData.pvmbgLevel === 'DITUTUP' || formData.pvmbgLevel === 'Level IV (Awas)' ? 'Ditutup' : formData.statusJalur}
                      disabled={formData.pvmbgLevel === 'DITUTUP' || formData.pvmbgLevel === 'Level IV (Awas)'}
                      onChange={e => setFormData({ ...formData, statusJalur: e.target.value as any })}
                      className={`w-full rounded-xl border bg-slate-950 px-3 py-2 text-white font-semibold ${
                        formData.pvmbgLevel === 'DITUTUP' || formData.pvmbgLevel === 'Level IV (Awas)'
                          ? 'border-rose-500/80 text-rose-300 opacity-90 cursor-not-allowed'
                          : 'border-slate-700 focus:border-emerald-500'
                      }`}
                    >
                      <option value="Buka Normal">Buka Normal</option>
                      <option value="Waspada Cuaca">Waspada Cuaca</option>
                      <option value="Kuota Terbatas">Kuota Terbatas</option>
                      <option value="Tutup Musiman">Tutup Musiman</option>
                      <option value="Ditutup">Ditutup</option>
                    </select>
                    {(formData.pvmbgLevel === 'DITUTUP' || formData.pvmbgLevel === 'Level IV (Awas)') && (
                      <p className="text-[10px] text-rose-400 font-medium mt-1">
                        Terkunci otomatis ke <strong>Ditutup</strong> ({formData.pvmbgLevel === 'Level IV (Awas)' ? 'Level IV AWAS' : 'PVMBG DITUTUP'}).
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Level PVMBG</label>
                    <select
                      value={formData.pvmbgLevel}
                      onChange={e => {
                        const newLevel = e.target.value as Mountain['pvmbgLevel'];
                        setFormData({
                          ...formData,
                          pvmbgLevel: newLevel,
                          ...(newLevel === 'DITUTUP' || newLevel === 'Level IV (Awas)' ? { statusJalur: 'Ditutup' } : {})
                        });
                      }}
                      className={`w-full rounded-xl border px-3 py-2 font-semibold transition-colors ${
                        formData.pvmbgLevel === 'Level IV (Awas)' || formData.pvmbgLevel === 'DITUTUP'
                          ? 'border-rose-500 bg-rose-950/60 text-rose-300'
                          : formData.pvmbgLevel === 'Level III (Siaga)'
                          ? 'border-orange-500 bg-orange-950/60 text-orange-300'
                          : formData.pvmbgLevel === 'Level II (Waspada)'
                          ? 'border-amber-500 bg-amber-950/60 text-amber-300'
                          : 'border-slate-700 bg-slate-950 text-white focus:border-emerald-500'
                      }`}
                    >
                      <option value="Level I (Normal)">Level I (Normal)</option>
                      <option value="Level II (Waspada)">Level II (Waspada)</option>
                      <option value="Level III (Siaga)">Level III (Siaga)</option>
                      <option value="Level IV (Awas)">Level IV (Awas)</option>
                      <option value="DITUTUP">DITUTUP</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Tingkat Kesulitan</label>
                    <select
                      value={formData.difficulty}
                      onChange={e => setFormData({ ...formData, difficulty: e.target.value as any })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-emerald-500"
                    >
                      <option value="Pemula">Pemula</option>
                      <option value="Menengah">Menengah</option>
                      <option value="Mahir">Mahir</option>
                      <option value="Ekstrem">Ekstrem</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Rekomendasi Waktu</label>
                    <input
                      type="text"
                      value={formData.recommendedDays}
                      onChange={e => setFormData({ ...formData, recommendedDays: e.target.value })}
                      placeholder="Contoh: 2 Hari 1 Malam"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Cuaca & Kontak Darurat */}
              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <CloudRain className="h-4 w-4" /> Cuaca, Risiko Hipotermia & Kontak Darurat
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Suhu Min (°C)</label>
                    <input
                      type="number"
                      value={formData.weather.tempSummitMin}
                      onChange={e => setFormData({
                        ...formData,
                        weather: { ...formData.weather, tempSummitMin: Number(e.target.value) }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Suhu Max (°C)</label>
                    <input
                      type="number"
                      value={formData.weather.tempSummitMax}
                      onChange={e => setFormData({
                        ...formData,
                        weather: { ...formData.weather, tempSummitMax: Number(e.target.value) }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Angin (km/j)</label>
                    <input
                      type="number"
                      value={formData.weather.windKmh}
                      onChange={e => setFormData({
                        ...formData,
                        weather: { ...formData.weather, windKmh: Number(e.target.value) }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Hujan (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={formData.weather.rainChancePercent}
                      onChange={e => setFormData({
                        ...formData,
                        weather: { ...formData.weather, rainChancePercent: Number(e.target.value) }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Risiko Hipotermia</label>
                    <select
                      value={formData.weather.hypothermiaRisk}
                      onChange={e => setFormData({
                        ...formData,
                        weather: { ...formData.weather, hypothermiaRisk: e.target.value as any }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-1.5 text-white text-xs"
                    >
                      <option value="Rendah">Rendah</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Tinggi">Tinggi</option>
                      <option value="Sangat Tinggi">Sangat Tinggi</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Nama Posko Basecamp</label>
                    <input
                      type="text"
                      value={formData.emergencyContact.basecampName}
                      onChange={e => setFormData({
                        ...formData,
                        emergencyContact: { ...formData.emergencyContact, basecampName: e.target.value }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Nomor Telepon / WA Basecamp</label>
                    <input
                      type="text"
                      value={formData.emergencyContact.phone}
                      onChange={e => setFormData({
                        ...formData,
                        emergencyContact: { ...formData.emergencyContact, phone: e.target.value }
                      })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Syarat SIMAKSI */}
              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Portal & Syarat Registrasi SIMAKSI
                </h4>
                <div className="mb-3">
                  <label className="block text-xs font-bold text-slate-400 mb-1">Nama Portal / Aplikasi Resmi</label>
                  <input
                    type="text"
                    value={formData.simaksiPortal}
                    onChange={e => setFormData({ ...formData, simaksiPortal: e.target.value })}
                    placeholder="Contoh: Booking Online Taman Nasional / Tiket Onsite"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white"
                  />
                </div>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={reqInput}
                    onChange={e => setReqInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddReq(); } }}
                    placeholder="Tambah syarat pendakian baru..."
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddReq}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    + Tambah
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {formData.simaksiRequirements.map((r, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300"
                    >
                      <span>{r}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveReq(i)}
                        className="text-rose-400 hover:text-rose-200 cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FOTO & DESKRIPSI LITERATUR */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h4 className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" /> Foto Utama Gunung & Uraian Literatur
                </h4>
                <span className="text-[11px] font-mono text-slate-400">
                  {formData.image.startsWith('data:') ? '✅ Foto Custom Terunggah' : '🌐 URL / Path Sistem'}
                </span>
              </div>

              <div className="space-y-4">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                  onDrop={async (e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) await processImageFile(file);
                  }}
                  className={`rounded-2xl border p-4 space-y-4 transition-all ${
                    isDragging
                      ? 'border-emerald-400 bg-emerald-950/40 ring-2 ring-emerald-500/50'
                      : 'border-slate-800 bg-slate-950/80'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      title="Klik untuk ganti foto gunung"
                      className="sm:col-span-5 relative h-44 rounded-xl overflow-hidden border border-slate-700 bg-black/70 cursor-pointer group shadow-inner"
                    >
                      <img
                        src={formData.image || '/images/mountains/bromo.jpg'}
                        alt={formData.name || 'Preview Gunung'}
                        className="h-full w-full object-cover filter brightness-95 transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/mountains/bromo.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30 opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/70 px-2 py-0.5 rounded-full border border-emerald-500/30">
                            {formData.image.startsWith('data:') ? 'File Upload' : 'URL Image'}
                          </span>
                          <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Upload className="h-2.5 w-2.5" /> Ganti
                          </span>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white truncate font-brand drop-shadow-md">
                            {formData.name || 'Pratinjau Foto Gunung'}
                          </div>
                          <p className="text-[10px] text-slate-300">
                            Klik untuk memilih foto baru dari perangkat
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-7 space-y-3">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept={IMAGE_INPUT_ACCEPT}
                        onChange={handleImageFileChange}
                        className="hidden"
                      />

                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <Upload className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Ganti Gambar Gunung Yang Belum Sesuai</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Mendukung semua format gambar (JPG, PNG, WebP, GIF, SVG, AVIF, HEIC, dll). Foto otomatis dikompres menjadi ringan (25-50KB) untuk tampilan card yang cepat dan langsung tersimpan.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isUploading}
                          className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer font-brand hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                        >
                          {isUploading ? (
                            <>
                              <RefreshCw className="h-4 w-4 animate-spin text-slate-950" />
                              <span>Mengunggah Foto...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 stroke-[2.5]" />
                              <span>Upload Gambar Baru</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onSave(formData);
                            setUploadSuccess(`Foto ${formData.name || 'gunung'} berhasil disimpan permanen ke database!`);
                            setTimeout(() => setUploadSuccess(null), 4000);
                          }}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Simpan Foto Ke Database</span>
                        </button>
                      </div>

                      {uploadSuccess && (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-950/70 border border-emerald-500/50 px-3 py-1.5 rounded-xl font-medium">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{uploadSuccess}</span>
                        </div>
                      )}
                      {uploadError && (
                        <div className="flex items-center gap-1.5 text-xs text-rose-300 bg-rose-950/70 border border-rose-500/50 px-3 py-1.5 rounded-xl font-medium">
                          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                          <span>{uploadError}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800">
                    <label className="block text-xs font-bold text-slate-200 mb-1.5">
                      URL Gambar Gunung / Tautan Web:
                    </label>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                      <input
                        type="text"
                        value={formData.image}
                        onChange={e => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://... atau /images/mountains/..."
                        className="w-full rounded-xl border border-slate-700 bg-slate-900 pl-8 pr-3 py-2 text-xs text-white font-mono placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Deskripsi Literatur Gunung</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Uraian karakter jalur, pemandangan, tantangan, dan keistimewaan gunung..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-white leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EDIT RUTE & TARIF TRANSPORTASI */}
          {activeTab === 'transport' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <Bus className="h-4 w-4" /> Manajemen Rute, Angkutan Umum & Tarif Perjalanan
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Rute transit dari stasiun/terminal ke basecamp beserta estimasi biaya (tarif per orang & carter).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddTransportOption}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[3]" />
                  <span>Tambah Opsi Rute</span>
                </button>
              </div>

              {/* 1. Hub Transit: Stasiun & Terminal Terdekat */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                {/* Nearest Stations */}
                <div>
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Train className="h-3.5 w-3.5 text-emerald-400" /> Stasiun Kereta Api Terdekat
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={stationInput}
                      onChange={e => setStationInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddStation(); } }}
                      placeholder="Contoh: Stasiun Malang Kota Baru (ML)"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddStation}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs cursor-pointer"
                    >
                      + Tambah
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {formData.transport.nearestStations.map((st, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-300 font-medium"
                      >
                        <span>{st}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveStation(i)}
                          className="text-rose-400 hover:text-rose-200 cursor-pointer font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    {formData.transport.nearestStations.length === 0 && (
                      <span className="text-[11px] text-slate-500 italic">Belum ada stasiun ditambahkan.</span>
                    )}
                  </div>
                </div>

                {/* Nearest Terminals */}
                <div>
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-1.5">
                    <Bus className="h-3.5 w-3.5 text-amber-400" /> Terminal Bus & Hub Transit Terdekat
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={e => setTerminalInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddTerminal(); } }}
                      placeholder="Contoh: Terminal Arjosari / Mendolo"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddTerminal}
                      className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer"
                    >
                      + Tambah
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {formData.transport.nearestTerminals.map((tm, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-500/40 text-xs text-amber-300 font-medium"
                      >
                        <span>{tm}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTerminal(i)}
                          className="text-rose-400 hover:text-rose-200 cursor-pointer font-bold"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    {formData.transport.nearestTerminals.length === 0 && (
                      <span className="text-[11px] text-slate-500 italic">Belum ada terminal ditambahkan.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* 2. Opsi Rute Transportasi Active Selector */}
              {formData.transport.options.length > 0 && (
                <div className="space-y-4">
                  {/* Selector Tabs */}
                  <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      {formData.transport.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedTransportIdx(idx)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                            selectedTransportIdx === idx
                              ? 'bg-amber-500 text-slate-950 shadow-sm'
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <Bus className="h-3 w-3" />
                          <span>Rute {idx + 1}: {opt.name || `Pilihan ${idx + 1}`}</span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTransportOption(selectedTransportIdx)}
                      className="text-rose-400 hover:text-rose-300 text-xs font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-rose-950/40 cursor-pointer transition-colors shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus Rute Ini</span>
                    </button>
                  </div>

                  {/* Form for Current Active Option */}
                  {currentOption && (
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-4">
                      {/* Basic Route Info */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Nama Opsi Rute Perjalanan
                          </label>
                          <input
                            type="text"
                            value={currentOption.name}
                            onChange={e => handleUpdateCurrentOption({ name: e.target.value })}
                            placeholder="Contoh: Rute Kereta Api via Stasiun Malang & Carter Pickup"
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white font-semibold focus:border-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Kota Hub Terdekat
                          </label>
                          <input
                            type="text"
                            value={currentOption.nearestCity}
                            onChange={e => handleUpdateCurrentOption({ nearestCity: e.target.value })}
                            placeholder="Contoh: Malang / Lumajang"
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Titik Awal Keberangkatan (Starting Hub)
                          </label>
                          <input
                            type="text"
                            value={currentOption.startingHub}
                            onChange={e => handleUpdateCurrentOption({ startingHub: e.target.value })}
                            placeholder="Contoh: Stasiun Malang Kota Baru (ML)"
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Total Estimasi Tarif / Ongkos
                          </label>
                          <input
                            type="text"
                            value={currentOption.totalEstFare}
                            onChange={e => handleUpdateCurrentOption({ totalEstFare: e.target.value })}
                            placeholder="Contoh: Rp 120.000 - Rp 250.000 / orang"
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-amber-300 font-bold focus:border-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Total Estimasi Waktu Tempuh
                          </label>
                          <input
                            type="text"
                            value={currentOption.totalEstTime}
                            onChange={e => handleUpdateCurrentOption({ totalEstTime: e.target.value })}
                            placeholder="Contoh: ±3 - 4 Jam perjalanan"
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-amber-400"
                          />
                        </div>
                      </div>

                      {/* Tips Perjalanan */}
                      <div>
                        <label className="block text-xs font-bold text-slate-300 mb-1">
                          Tips Perjalanan & Saran Angkutan
                        </label>
                        <textarea
                          rows={2}
                          value={currentOption.tips}
                          onChange={e => handleUpdateCurrentOption({ tips: e.target.value })}
                          placeholder="Contoh: Berangkat pagi agar jadwal angkutan umum lebih sering dan tidak tertinggal carter terakhir."
                          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white"
                        />
                      </div>

                      {/* Tahapan Rute & Tarif (Steps) */}
                      <div className="pt-3 border-t border-slate-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Footprints className="h-3.5 w-3.5" /> Langkah Transit & Ongkos Tiket Tiap Kendaraan
                          </label>
                          <button
                            type="button"
                            onClick={handleAddStep}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/50 text-amber-300 text-xs font-bold cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                            <span>Tambah Langkah Transit</span>
                          </button>
                        </div>

                        <div className="space-y-2">
                          {currentOption.steps.map((step, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-3 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                            >
                              <div className="sm:col-span-1 text-[11px] font-mono font-bold text-slate-400">
                                #{sIdx + 1}
                              </div>

                              <div className="sm:col-span-3">
                                <label className="block text-[10px] text-slate-400">Dari</label>
                                <input
                                  type="text"
                                  value={step.from}
                                  onChange={e => handleUpdateStep(sIdx, { from: e.target.value })}
                                  placeholder="Dari mana..."
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                                />
                              </div>

                              <div className="sm:col-span-3">
                                <label className="block text-[10px] text-slate-400">Ke</label>
                                <input
                                  type="text"
                                  value={step.to}
                                  onChange={e => handleUpdateStep(sIdx, { to: e.target.value })}
                                  placeholder="Tujuan transit..."
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[10px] text-slate-400">Kendaraan</label>
                                <input
                                  type="text"
                                  value={step.vehicle}
                                  onChange={e => handleUpdateStep(sIdx, { vehicle: e.target.value })}
                                  placeholder="Bus / Angkot / Ojek"
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[10px] text-slate-400">Tarif (Rp)</label>
                                <input
                                  type="text"
                                  value={step.fare}
                                  onChange={e => handleUpdateStep(sIdx, { fare: e.target.value })}
                                  placeholder="Rp 25.000"
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-amber-300 font-bold"
                                />
                              </div>

                              <div className="sm:col-span-1 flex items-center justify-end">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveStep(sIdx)}
                                  className="p-1 rounded-lg text-rose-400 hover:text-white hover:bg-rose-900/40 cursor-pointer transition-colors"
                                  title="Hapus langkah transit ini"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              {/* Duration & Notes Row */}
                              <div className="sm:col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-800/60 mt-1">
                                <div>
                                  <span className="text-[10px] text-slate-400 block">Durasi Tempuh:</span>
                                  <input
                                    type="text"
                                    value={step.duration}
                                    onChange={e => handleUpdateStep(sIdx, { duration: e.target.value })}
                                    placeholder="Contoh: ±45 menit"
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-200"
                                  />
                                </div>
                                <div>
                                  <span className="text-[10px] text-slate-400 block">Catatan / Frekuensi:</span>
                                  <input
                                    type="text"
                                    value={step.notes || ''}
                                    onChange={e => handleUpdateStep(sIdx, { notes: e.target.value })}
                                    placeholder="Contoh: Berangkat tiap 20 menit"
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-200"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Carter & Ojek Additional Options */}
                      <div className="pt-3 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Carter Option */}
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                            <Car className="h-3.5 w-3.5" /> Opsi Sewa / Carter Rombongan
                          </span>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-[10px] text-slate-400 block">Jenis Mobil:</span>
                              <input
                                type="text"
                                value={currentOption.carterOption?.vehicle || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  carterOption: {
                                    vehicle: e.target.value,
                                    fare: currentOption.carterOption?.fare || 'Rp 400.000',
                                    capacity: currentOption.carterOption?.capacity || '8 - 10 orang',
                                    notes: currentOption.carterOption?.notes || ''
                                  }
                                })}
                                placeholder="Pickup L300 / Elf / Jeep"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block">Tarif Carter:</span>
                              <input
                                type="text"
                                value={currentOption.carterOption?.fare || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  carterOption: {
                                    vehicle: currentOption.carterOption?.vehicle || 'Pickup L300',
                                    fare: e.target.value,
                                    capacity: currentOption.carterOption?.capacity || '8 - 10 orang',
                                    notes: currentOption.carterOption?.notes || ''
                                  }
                                })}
                                placeholder="Rp 450.000 / mobil PP"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-amber-300 font-bold"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block">Kapasitas:</span>
                              <input
                                type="text"
                                value={currentOption.carterOption?.capacity || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  carterOption: {
                                    vehicle: currentOption.carterOption?.vehicle || 'Pickup L300',
                                    fare: currentOption.carterOption?.fare || 'Rp 400.000',
                                    capacity: e.target.value,
                                    notes: currentOption.carterOption?.notes || ''
                                  }
                                })}
                                placeholder="8 - 10 orang"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block">Catatan Carter:</span>
                              <input
                                type="text"
                                value={currentOption.carterOption?.notes || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  carterOption: {
                                    vehicle: currentOption.carterOption?.vehicle || 'Pickup L300',
                                    fare: currentOption.carterOption?.fare || 'Rp 400.000',
                                    capacity: currentOption.carterOption?.capacity || '8 - 10 orang',
                                    notes: e.target.value
                                  }
                                })}
                                placeholder="Tersedia di stasiun"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Ojek Option */}
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                          <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                            <Compass className="h-3.5 w-3.5" /> Opsi Ojek Basecamp
                          </span>
                          <div className="space-y-2 text-xs">
                            <div>
                              <span className="text-[10px] text-slate-400 block">Tarif Ojek:</span>
                              <input
                                type="text"
                                value={currentOption.ojekOption?.fare || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  ojekOption: {
                                    fare: e.target.value,
                                    notes: currentOption.ojekOption?.notes || 'Dari simpang ke basecamp'
                                  }
                                })}
                                placeholder="Contoh: Rp 30.000 / orang"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-teal-300 font-bold"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block">Catatan Ojek:</span>
                              <input
                                type="text"
                                value={currentOption.ojekOption?.notes || ''}
                                onChange={e => handleUpdateCurrentOption({
                                  ojekOption: {
                                    fare: currentOption.ojekOption?.fare || 'Rp 30.000',
                                    notes: e.target.value
                                  }
                                })}
                                placeholder="Tersedia di pangkalan simpang jalan raya"
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: EDIT PROFIL JALUR & POS ELEVASI (WAYPOINTS) */}
          {activeTab === 'trails' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" /> Manajemen Jalur Pendakian & Profil Pos Elevasi
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Data rute pendakian, nama pos, ketinggian (mdpl), jarak tempuh, sumber mata air, dan area camp.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddTrail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs cursor-pointer shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[3]" />
                  <span>Tambah Jalur Baru</span>
                </button>
              </div>

              {formData.trails.length > 0 && (
                <div className="space-y-4">
                  {/* Trail Selector Tabs */}
                  <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      {formData.trails.map((tr, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedTrailIdx(idx)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                            selectedTrailIdx === idx
                              ? 'bg-cyan-500 text-slate-950 shadow-sm'
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <TrendingUp className="h-3 w-3" />
                          <span>Jalur {idx + 1}: {tr.name}</span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTrail(selectedTrailIdx)}
                      className="text-rose-400 hover:text-rose-300 text-xs font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-rose-950/40 cursor-pointer transition-colors shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus Jalur Ini</span>
                    </button>
                  </div>

                  {currentTrail && (
                    <div className="space-y-5">
                      {/* Trail Basic Info Card */}
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Nama Jalur Pendakian
                            </label>
                            <input
                              type="text"
                              value={currentTrail.name}
                              onChange={e => handleUpdateCurrentTrail({ name: e.target.value })}
                              placeholder="Contoh: Jalur Selo (Boyolali)"
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white font-semibold focus:border-cyan-400"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Lokasi Basecamp Pendaftaran
                            </label>
                            <input
                              type="text"
                              value={currentTrail.basecamp}
                              onChange={e => handleUpdateCurrentTrail({ basecamp: e.target.value })}
                              placeholder="Contoh: Basecamp Selo, Samiran, Boyolali"
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Jarak Jalur (km)
                            </label>
                            <input
                              type="number"
                              step="0.1"
                              value={currentTrail.distanceKm}
                              onChange={e => handleUpdateCurrentTrail({ distanceKm: parseFloat(e.target.value) || 0 })}
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white font-mono focus:border-cyan-400"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Estimasi Jam Naik (jam)
                            </label>
                            <input
                              type="number"
                              step="0.5"
                              value={currentTrail.avgHoursAscent}
                              onChange={e => handleUpdateCurrentTrail({ avgHoursAscent: parseFloat(e.target.value) || 0 })}
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white font-mono focus:border-cyan-400"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Tingkat Kesulitan Jalur
                            </label>
                            <select
                              value={currentTrail.difficulty}
                              onChange={e => handleUpdateCurrentTrail({ difficulty: e.target.value as any })}
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400"
                            >
                              <option value="Pemula">Pemula</option>
                              <option value="Menengah">Menengah</option>
                              <option value="Mahir">Mahir</option>
                              <option value="Ekstrem">Ekstrem</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-300 mb-1">
                              Ketersediaan Mata Air
                            </label>
                            <select
                              value={currentTrail.waterAvailability}
                              onChange={e => handleUpdateCurrentTrail({ waterAvailability: e.target.value as any })}
                              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white focus:border-cyan-400"
                            >
                              <option value="Melimpah">Melimpah</option>
                              <option value="Musiman">Musiman</option>
                              <option value="Terbatas">Terbatas</option>
                              <option value="Tidak Ada">Tidak Ada</option>
                            </select>
                          </div>
                        </div>

                        {/* Popular Camps */}
                        <div className="pt-2 border-t border-slate-800">
                          <label className="block text-xs font-bold text-slate-300 mb-1">
                            Area / Pos Berkemah Populer
                          </label>
                          <div className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={campInput}
                              onChange={e => setCampInput(e.target.value)}
                              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddPopularCamp(); } }}
                              placeholder="Tambah area camp (contoh: Pos 3 Watu Belah, Sabana 1)..."
                              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white"
                            />
                            <button
                              type="button"
                              onClick={handleAddPopularCamp}
                              className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs cursor-pointer"
                            >
                              + Tambah Camp
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {currentTrail.popularCamps.map((camp, cIdx) => (
                              <span
                                key={cIdx}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-950/60 border border-orange-500/40 text-xs text-orange-300"
                              >
                                <Tent className="h-3 w-3" />
                                <span>{camp}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemovePopularCamp(cIdx)}
                                  className="text-rose-400 hover:text-rose-200 cursor-pointer font-bold"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Profil Pos demi Pos (Waypoints) */}
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Layers className="h-3.5 w-3.5" /> Pos-Pos & Elevasi Jalur (Basecamp s/d Puncak)
                          </label>
                          <button
                            type="button"
                            onClick={handleAddWaypoint}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/50 text-cyan-300 text-xs font-bold cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                            <span>Tambah Titik / Pos</span>
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {currentTrail.waypoints.map((wp, wpIdx) => (
                            <div
                              key={wpIdx}
                              className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="h-5 w-5 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300 text-[10px] font-mono font-bold flex items-center justify-center">
                                    {wpIdx + 1}
                                  </span>
                                  <span className="text-xs font-bold text-white">
                                    {wp.name || `Titik ${wpIdx + 1}`}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleMoveWaypoint(wpIdx, 'up')}
                                    disabled={wpIdx === 0}
                                    title="Pindahkan ke atas"
                                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                                  >
                                    <ArrowUp className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveWaypoint(wpIdx, 'down')}
                                    disabled={wpIdx === currentTrail.waypoints.length - 1}
                                    title="Pindahkan ke bawah"
                                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                                  >
                                    <ArrowDown className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveWaypoint(wpIdx)}
                                    title="Hapus pos ini"
                                    className="p-1 rounded text-rose-400 hover:text-white hover:bg-rose-900/40 cursor-pointer ml-1"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                                <div>
                                  <span className="text-[10px] text-slate-400 block">Nama Pos / Shelter:</span>
                                  <input
                                    type="text"
                                    value={wp.name}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { name: e.target.value })}
                                    placeholder="Contoh: Pos 2 Shelter"
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
                                  />
                                </div>

                                <div>
                                  <span className="text-[10px] text-slate-400 block">Ketinggian (mdpl):</span>
                                  <input
                                    type="number"
                                    value={wp.elevation}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { elevation: Number(e.target.value) || 0 })}
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-cyan-300 font-mono font-bold"
                                  />
                                </div>

                                <div>
                                  <span className="text-[10px] text-slate-400 block">Jarak Kumulatif (km):</span>
                                  <input
                                    type="number"
                                    step="0.1"
                                    value={wp.distanceKm}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { distanceKm: parseFloat(e.target.value) || 0 })}
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white font-mono"
                                  />
                                </div>

                                <div>
                                  <span className="text-[10px] text-slate-400 block">Est. Waktu (jam):</span>
                                  <input
                                    type="number"
                                    step="0.1"
                                    value={wp.estHours}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { estHours: parseFloat(e.target.value) || 0 })}
                                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white font-mono"
                                  />
                                </div>
                              </div>

                              {/* Water, Camp & Terrain */}
                              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-1 border-t border-slate-800 text-xs items-center">
                                <div className="sm:col-span-3 flex items-center gap-3">
                                  <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300">
                                    <input
                                      type="checkbox"
                                      checked={wp.hasWater}
                                      onChange={e => handleUpdateWaypoint(wpIdx, { hasWater: e.target.checked })}
                                      className="rounded border-slate-700 text-cyan-600 focus:ring-0"
                                    />
                                    <span className="flex items-center gap-1">
                                      <Droplet className="h-3 w-3 text-sky-400" /> Sumber Air
                                    </span>
                                  </label>

                                  <label className="flex items-center gap-1.5 cursor-pointer text-[11px] text-slate-300">
                                    <input
                                      type="checkbox"
                                      checked={wp.isCampsite}
                                      onChange={e => handleUpdateWaypoint(wpIdx, { isCampsite: e.target.checked })}
                                      className="rounded border-slate-700 text-orange-600 focus:ring-0"
                                    />
                                    <span className="flex items-center gap-1">
                                      <Tent className="h-3 w-3 text-orange-400" /> Area Camp
                                    </span>
                                  </label>
                                </div>

                                <div className="sm:col-span-4">
                                  <input
                                    type="text"
                                    value={wp.waterNote || ''}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { waterNote: e.target.value })}
                                    placeholder="Catatan sumber air (contoh: pipa melimpah)..."
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-300"
                                  />
                                </div>

                                <div className="sm:col-span-5">
                                  <input
                                    type="text"
                                    value={wp.terrain}
                                    onChange={e => handleUpdateWaypoint(wpIdx, { terrain: e.target.value })}
                                    placeholder="Karakter medan (contoh: hutan pinus teduh, berbatu)..."
                                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2 py-1 text-[11px] text-slate-300"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Visual Elevation Profile Preview */}
                      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> Pratinjau Grafik Elevasi Real-Time
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            Grafik langsung mengikuti perubahan pos & mdpl di atas
                          </span>
                        </div>
                        <ElevationProfile
                          waypoints={currentTrail.waypoints}
                          trailName={currentTrail.name}
                          mountainName={formData.name || 'Gunung'}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-800 bg-slate-950/90 gap-3 shrink-0">
          <div className="text-xs text-slate-400 hidden sm:flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Semua tab tersimpan sekaligus saat menekan tombol Simpan.</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold text-xs cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-transform hover:scale-105"
            >
              <Check className="h-4 w-4 stroke-[3]" />
              <span>{isEdit ? 'Simpan Perubahan' : 'Tambahkan Gunung'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
