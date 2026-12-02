import React, { useState, useRef, useEffect } from 'react';
import { useData } from './DataContext';
import {
  saveUploadedAudioFile,
  getAllUploadedAudioTracks,
  getUploadedAudioBlobById,
  deleteUploadedAudioTrack,
  setActiveBacksoundTrack,
  getAllPlaylistItems,
  addCustomPlaylistItem,
  deletePlaylistItem,
  restoreDefaultCuratedPlaylist,
  getDeletedPresetIds,
  extractYouTubeVideoId,
  normalizeMediaUrl,
  hydrateCustomPlaylistFromIDB,
  PLAYLIST_UPDATED_EVENT,
  DEFAULT_CURATED_PLAYLIST,
  StoredAudioTrackItem,
  PlaylistItem
} from '../utils/audioStorageHelper';
import {
  Music,
  Upload,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  FileAudio,
  Youtube,
  Globe,
  Sparkles,
  Info,
  RefreshCw,
  Sliders,
  Trash2,
  Plus,
  ExternalLink,
  Radio,
  Headphones,
  Check,
  Disc3
} from 'lucide-react';

interface AdminBacksoundManagerProps {
  onShowToast: (msg: string) => void;
}

export const AdminBacksoundManager: React.FC<AdminBacksoundManagerProps> = ({ onShowToast }) => {
  const { backsoundConfig, updateBacksoundConfig, resetBacksoundConfig } = useData();

  // Active navigation tab inside Backsound Manager
  const [activeTab, setActiveTab] = useState<'uploaded_list' | 'playlist' | 'direct_settings'>('uploaded_list');

  // Master controls
  const [volume, setVolume] = useState(backsoundConfig.volume ?? 0.5);
  const [isEnabled, setIsEnabled] = useState(backsoundConfig.isEnabled ?? true);

  // Uploaded audio tracks state
  const [uploadedTracks, setUploadedTracks] = useState<StoredAudioTrackItem[]>([]);
  const [isLoadingTracks, setIsLoadingTracks] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [customUploadTitle, setCustomUploadTitle] = useState('');

  // Playlist items state
  const [playlistItems, setPlaylistItems] = useState<PlaylistItem[]>(() => getAllPlaylistItems());
  const [newPlaylistTitle, setNewPlaylistTitle] = useState('');
  const [newPlaylistArtist, setNewPlaylistArtist] = useState('');
  const [newPlaylistType, setNewPlaylistType] = useState<'youtube' | 'audio_url'>('youtube');
  const [newPlaylistUrl, setNewPlaylistUrl] = useState('');
  const [playlistError, setPlaylistError] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [confirmDeletePlaylistId, setConfirmDeletePlaylistId] = useState<string | null>(null);
  const [hasDeletedPresets, setHasDeletedPresets] = useState<boolean>(() => getDeletedPresetIds().size > 0);

  // Local audio preview players (separate from main backsound)
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  // Load uploaded tracks & playlist on mount
  const refreshTracks = async () => {
    setIsLoadingTracks(true);
    try {
      const tracks = await getAllUploadedAudioTracks();
      setUploadedTracks(tracks);
    } catch (err) {
      console.warn('Failed to load uploaded tracks:', err);
    } finally {
      setIsLoadingTracks(false);
    }
  };

  const refreshPlaylist = () => {
    try {
      const items = getAllPlaylistItems();
      setPlaylistItems(items);
      setHasDeletedPresets(getDeletedPresetIds().size > 0);
    } catch {}
  };

  useEffect(() => {
    refreshTracks();
    refreshPlaylist();

    // Hydrate from IndexedDB backup in case localStorage was full
    hydrateCustomPlaylistFromIDB().then(() => {
      refreshPlaylist();
    });

    const handlePlaylistSync = () => refreshPlaylist();
    window.addEventListener(PLAYLIST_UPDATED_EVENT, handlePlaylistSync);

    return () => {
      window.removeEventListener(PLAYLIST_UPDATED_EVENT, handlePlaylistSync);
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current = null;
      }
    };
  }, []);

  // Sync volume & isEnabled with backsoundConfig
  useEffect(() => {
    setVolume(backsoundConfig.volume ?? 0.5);
    setIsEnabled(backsoundConfig.isEnabled ?? true);
  }, [backsoundConfig]);

  // Stop preview player when changing tabs
  const stopPreviewAudio = () => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current.src = '';
      previewAudioRef.current = null;
    }
    setPlayingTrackId(null);
  };

  // Preview Play/Pause for an uploaded file
  const handleTogglePreviewUpload = async (track: StoredAudioTrackItem) => {
    if (playingTrackId === track.id) {
      stopPreviewAudio();
      return;
    }

    stopPreviewAudio();

    try {
      const fileData = await getUploadedAudioBlobById(track.id);
      if (!fileData || !fileData.blob) {
        onShowToast('Berkas audio tidak ditemukan di penyimpanan browser.');
        return;
      }

      const blobUrl = URL.createObjectURL(fileData.blob);
      const audio = new Audio(blobUrl);
      audio.volume = volume;
      previewAudioRef.current = audio;

      audio.onended = () => {
        setPlayingTrackId(null);
        URL.revokeObjectURL(blobUrl);
      };

      await audio.play();
      setPlayingTrackId(track.id);
    } catch (err) {
      onShowToast('Gagal memutar pratinjau audio.');
      setPlayingTrackId(null);
    }
  };

  // Preview Play/Pause for a playlist audio URL
  const handleTogglePreviewUrl = async (item: PlaylistItem) => {
    if (playingTrackId === item.id) {
      stopPreviewAudio();
      return;
    }

    stopPreviewAudio();

    if (item.type === 'youtube') {
      onShowToast('Link YouTube dapat langsung digunakan sebagai backsound.');
      return;
    }

    try {
      const audio = new Audio(item.url);
      audio.volume = volume;
      previewAudioRef.current = audio;

      audio.onended = () => {
        setPlayingTrackId(null);
      };

      await audio.play();
      setPlayingTrackId(item.id);
    } catch (err) {
      onShowToast('Gagal memutar audio dari URL tersebut.');
      setPlayingTrackId(null);
    }
  };

  // Action: Set Uploaded Audio as Active Backsound
  const handleUseUploadedAsBacksound = async (track: StoredAudioTrackItem) => {
    stopPreviewAudio();
    try {
      await setActiveBacksoundTrack(track.id);
      updateBacksoundConfig({
        sourceType: 'uploaded_audio',
        activeTrackId: track.id,
        title: track.title || track.name,
        uploadedFileName: track.name,
        uploadedFileSize: track.size,
        uploadedAt: track.updatedAt,
        isEnabled: true
      });
      onShowToast(`Lagu "${track.title || track.name}" berhasil dijadikan backsound aktif!`);
    } catch (err) {
      onShowToast('Gagal mengaktifkan lagu backsound.');
    }
  };

  // Action: Set Playlist Item as Active Backsound
  const handleUsePlaylistAsBacksound = (item: PlaylistItem) => {
    stopPreviewAudio();
    if (item.type === 'youtube') {
      const ytId = extractYouTubeVideoId(item.url);
      if (!ytId) {
        onShowToast('Format link YouTube tidak valid.');
        return;
      }
      updateBacksoundConfig({
        sourceType: 'youtube',
        youtubeUrl: item.url,
        activeTrackId: item.id,
        title: item.title,
        isEnabled: true
      });
      onShowToast(`Lagu "${item.title}" (YouTube) berhasil dijadikan backsound aktif!`);
    } else {
      updateBacksoundConfig({
        sourceType: 'audio_url',
        audioUrl: item.url,
        activeTrackId: item.id,
        title: item.title,
        isEnabled: true
      });
      onShowToast(`Lagu "${item.title}" berhasil dijadikan backsound aktif!`);
    }
  };

  // Action: Delete Uploaded Audio
  const handleDeleteUploadedTrack = async (track: StoredAudioTrackItem) => {
    if (!window.confirm(`Hapus file audio "${track.title || track.name}" dari aplikasi?`)) {
      return;
    }

    if (playingTrackId === track.id) {
      stopPreviewAudio();
    }

    try {
      await deleteUploadedAudioTrack(track.id);
      await refreshTracks();

      // If deleted track was the active one, fallback to default
      if (backsoundConfig.activeTrackId === track.id || backsoundConfig.uploadedFileName === track.name) {
        updateBacksoundConfig({
          sourceType: 'youtube',
          youtubeUrl: DEFAULT_CURATED_PLAYLIST[0].url,
          title: DEFAULT_CURATED_PLAYLIST[0].title,
          activeTrackId: DEFAULT_CURATED_PLAYLIST[0].id
        });
      }

      onShowToast(`File "${track.name}" berhasil dihapus.`);
    } catch (err) {
      onShowToast('Gagal menghapus file audio.');
    }
  };

  // Action: Process & Save Uploaded Audio File
  const processAudioFile = async (file: File) => {
    if (!file.type.startsWith('audio/') && !/\.(mp3|wav|ogg|m4a|aac)$/i.test(file.name)) {
      setUploadError('Berkas yang dipilih harus berupa file audio (.mp3, .wav, .m4a, .ogg).');
      return;
    }

    try {
      setIsUploading(true);
      setUploadError(null);

      const titleToUse = customUploadTitle.trim() || file.name.replace(/\.[^/.]+$/, '');
      const savedTrack = await saveUploadedAudioFile(file, titleToUse);

      await refreshTracks();
      setCustomUploadTitle('');

      // Automatically set as active backsound
      updateBacksoundConfig({
        sourceType: 'uploaded_audio',
        activeTrackId: savedTrack.id,
        title: savedTrack.title,
        uploadedFileName: savedTrack.name,
        uploadedFileSize: savedTrack.size,
        uploadedAt: savedTrack.updatedAt,
        isEnabled: true
      });

      onShowToast(`Lagu "${savedTrack.title}" berhasil diunggah & dijadikan backsound aktif!`);
    } catch (err: any) {
      setUploadError(err.message || 'Gagal menyimpan file audio.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await processAudioFile(file);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processAudioFile(file);
    }
  };

  // Action: Add new item to custom playlist
  const handleAddPlaylistSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setPlaylistError(null);

    const trimmedTitle = newPlaylistTitle.trim();
    const trimmedUrl = newPlaylistUrl.trim();

    if (!trimmedTitle) {
      const msg = 'Judul lagu atau audio wajib diisi.';
      setPlaylistError(msg);
      onShowToast(msg);
      return;
    }
    if (!trimmedUrl) {
      const msg = newPlaylistType === 'youtube'
        ? 'Link YouTube wajib diisi.'
        : 'URL file audio wajib diisi.';
      setPlaylistError(msg);
      onShowToast(msg);
      return;
    }

    const normalizedUrl = normalizeMediaUrl(trimmedUrl, newPlaylistType);

    if (newPlaylistType === 'youtube') {
      const vidId = extractYouTubeVideoId(normalizedUrl);
      if (!vidId) {
        const msg = 'Link YouTube tidak valid. Gunakan link youtube.com, youtu.be, shorts, atau ID video 11 karakter.';
        setPlaylistError(msg);
        onShowToast(msg);
        return;
      }
    } else {
      const isValidAudioUrl =
        normalizedUrl.startsWith('/') ||
        /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(normalizedUrl);
      if (!isValidAudioUrl) {
        const msg = 'Format URL audio tidak valid. Gunakan format https://domain.com/lagu.mp3';
        setPlaylistError(msg);
        onShowToast(msg);
        return;
      }
    }

    try {
      const created = addCustomPlaylistItem({
        title: trimmedTitle,
        artist: newPlaylistArtist.trim() || undefined,
        type: newPlaylistType,
        url: normalizedUrl,
        description: 'Koleksi audio kustom yang ditambahkan dari menu admin.'
      });

      const updatedList = getAllPlaylistItems();
      setPlaylistItems(updatedList.some(i => i.id === created.id) ? updatedList : [created, ...updatedList]);
      setRecentlyAddedId(created.id);
      setTimeout(() => {
        setRecentlyAddedId((prev) => (prev === created.id ? null : prev));
      }, 4500);

      setNewPlaylistTitle('');
      setNewPlaylistArtist('');
      setNewPlaylistUrl('');
      onShowToast(`"${created.title}" berhasil ditambahkan ke koleksi!`);
    } catch (err) {
      const msg = 'Gagal menambahkan lagu ke koleksi.';
      setPlaylistError(msg);
      onShowToast(msg);
    }
  };

  // Action: Delete ANY playlist item (custom or curated preset) from database
  const handleDeletePlaylistItem = (item: PlaylistItem) => {
    if (playingTrackId === item.id) {
      stopPreviewAudio();
    }

    const wasActive =
      (item.type === 'youtube' &&
        backsoundConfig.sourceType === 'youtube' &&
        (backsoundConfig.activeTrackId === item.id ||
          backsoundConfig.youtubeUrl === item.url ||
          extractYouTubeVideoId(backsoundConfig.youtubeUrl) === extractYouTubeVideoId(item.url))) ||
      (item.type === 'audio_url' &&
        backsoundConfig.sourceType === 'audio_url' &&
        (backsoundConfig.activeTrackId === item.id || backsoundConfig.audioUrl === item.url));

    deletePlaylistItem(item.id);
    setConfirmDeletePlaylistId(null);

    const remaining = getAllPlaylistItems();
    setPlaylistItems(remaining);
    setHasDeletedPresets(getDeletedPresetIds().size > 0);

    // If the deleted track was currently active, switch gracefully to next available or disable
    if (wasActive) {
      if (remaining.length > 0) {
        const nextItem = remaining[0];
        if (nextItem.type === 'youtube') {
          updateBacksoundConfig({
            sourceType: 'youtube',
            youtubeUrl: nextItem.url,
            activeTrackId: nextItem.id,
            title: nextItem.title
          });
        } else {
          updateBacksoundConfig({
            sourceType: 'audio_url',
            audioUrl: nextItem.url,
            activeTrackId: nextItem.id,
            title: nextItem.title
          });
        }
      } else {
        updateBacksoundConfig({
          isEnabled: false,
          activeTrackId: undefined,
          title: 'Belum Ada Lagu Dipilih'
        });
      }
    }

    onShowToast(`"${item.title}" berhasil dihapus dari database koleksi.`);
  };

  const handleRestoreDefaultPlaylist = () => {
    restoreDefaultCuratedPlaylist();
    refreshPlaylist();
    onShowToast('Koleksi soundscape bawaan berhasil dipulihkan!');
  };

  // Master Volume & Toggle Change
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    updateBacksoundConfig({ volume: newVol });
    if (previewAudioRef.current) {
      previewAudioRef.current.volume = newVol;
    }
  };

  const handleToggleEnable = () => {
    const nextState = !isEnabled;
    setIsEnabled(nextState);
    updateBacksoundConfig({ isEnabled: nextState });
    onShowToast(nextState ? 'Backsound aplikasi diaktifkan.' : 'Backsound aplikasi dinonaktifkan.');
  };

  // Format bytes to readable size
  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner & Active Backsound Monitor */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-950 via-[#072419] to-black p-5 sm:p-6 border border-emerald-500/30 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="relative p-3.5 rounded-2xl bg-emerald-900/50 border border-emerald-500/40 text-emerald-300 shadow-inner shrink-0">
              <Disc3 className={`h-8 w-8 ${isEnabled ? 'animate-[spin_4s_linear_infinite] text-emerald-400' : 'text-slate-500'}`} />
              {isEnabled && (
                <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  {backsoundConfig.sourceType === 'uploaded_audio'
                    ? 'File Audio Unggahan'
                    : backsoundConfig.sourceType === 'youtube'
                    ? 'YouTube Stream'
                    : 'URL Audio Langsung'}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  isEnabled
                    ? 'bg-emerald-900/60 text-emerald-300 border-emerald-500/50'
                    : 'bg-rose-950/60 text-rose-300 border-rose-500/50'
                }`}>
                  {isEnabled ? '● Status: Berputar Otomatis' : '○ Status: Senyap (Mute)'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white font-brand flex items-center gap-2">
                <span>{backsoundConfig.title || 'Belum Ada Lagu Dipilih'}</span>
              </h2>

              <p className="text-xs text-slate-400 max-w-xl">
                Audio backsound ini berputar secara halus di latar belakang saat pengunjung menjelajahi GunungReady.
              </p>
            </div>
          </div>

          {/* Quick Master Controls */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-3 sm:gap-4 bg-black/40 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-white/10 w-full lg:w-auto shrink-0">
            {/* Toggle On/Off */}
            <button
              onClick={handleToggleEnable}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isEnabled
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/60'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {isEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-rose-400" />}
              <span>{isEnabled ? 'Aktif' : 'Senyap'}</span>
            </button>

            {/* Volume Slider */}
            <div className="flex items-center gap-2 flex-1 sm:flex-initial min-w-[110px]">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full sm:w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="text-xs font-mono font-bold text-slate-300 w-8 text-right shrink-0">
                {Math.round(volume * 100)}%
              </span>
            </div>

            {/* Simpan Pengaturan Backsound Button */}
            <button
              onClick={() => {
                onShowToast('Pengaturan audio backsound berhasil disimpan & langsung aktif!');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
              title="Simpan status audio, volume, dan konfigurasi lagu saat ini"
            >
              <CheckCircle2 className="h-4 w-4 stroke-[3]" />
              <span>Simpan Audio</span>
            </button>

            {/* Reset to Default */}
            <button
              onClick={() => {
                if (window.confirm('Reset audio backsound ke musik tema bawaan (Luke Willies)?')) {
                  resetBacksoundConfig();
                  onShowToast('Audio backsound telah direset ke musik tema bawaan.');
                }
              }}
              title="Reset ke Backsound Bawaan"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Tab Navigation Bar */}
      <div className="flex items-center gap-1.5 sm:gap-2 border-b border-emerald-900/60 pb-2 overflow-x-auto scrollbar-none no-scrollbar -mx-2 sm:mx-0 px-2 sm:px-0">
        <button
          onClick={() => {
            stopPreviewAudio();
            setActiveTab('uploaded_list');
          }}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
            activeTab === 'uploaded_list'
              ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/50 shadow-inner'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Upload className="h-4 w-4" />
          <span>File Audio Yang Diupload</span>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded-full font-mono font-bold">
            {uploadedTracks.length}
          </span>
        </button>

        <button
          onClick={() => {
            stopPreviewAudio();
            setActiveTab('playlist');
          }}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
            activeTab === 'playlist'
              ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/50 shadow-inner'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Music className="h-4 w-4" />
          <span>Daftar Putar Koleksi & Link</span>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded-full font-mono font-bold">
            {playlistItems.length}
          </span>
        </button>

        <button
          onClick={() => {
            stopPreviewAudio();
            setActiveTab('direct_settings');
          }}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
            activeTab === 'direct_settings'
              ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-500/50 shadow-inner'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sliders className="h-4 w-4" />
          <span>Input URL & Pengaturan</span>
        </button>
      </div>

      {/* 3. TAB 1: FILE AUDIO YANG DIUPLOAD */}
      {activeTab === 'uploaded_list' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Upload Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all bg-[#04160f]/60 ${
              isDragging
                ? 'border-emerald-400 bg-emerald-950/40 scale-[1.01]'
                : 'border-emerald-500/30 hover:border-emerald-500/60'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
              className="hidden"
              onChange={handleFileInputChange}
            />

            <div className="max-w-md mx-auto space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-900/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-inner">
                {isUploading ? (
                  <RefreshCw className="h-6 w-6 animate-spin text-emerald-400" />
                ) : (
                  <Upload className="h-6 w-6" />
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-white">Unggah Berkas Audio Baru</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Tarik & lepas file audio di sini, atau klik tombol di bawah untuk memilih file dari komputer / HP Anda.
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Mendukung format MP3, WAV, OGG, M4A hingga 50MB+ (Tersimpan aman di penyimpanan browser lokal).
                </p>
              </div>

              {/* Optional Custom Title input before upload */}
              <div className="flex items-center gap-2 max-w-sm mx-auto pt-1">
                <input
                  type="text"
                  placeholder="Judul lagu (opsional, default nama file)..."
                  value={customUploadTitle}
                  onChange={(e) => setCustomUploadTitle(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/60 transition-all hover:scale-105 cursor-pointer disabled:opacity-50"
                >
                  {isUploading ? 'Sedang Memproses & Menyimpan...' : 'Pilih File Audio'}
                </button>
              </div>

              {uploadError && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs text-left">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          </div>

          {/* List of Uploaded Audio Files */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 font-brand flex items-center gap-2">
                <FileAudio className="h-4 w-4" />
                <span>Daftar File Audio Yang Diunggah ({uploadedTracks.length})</span>
              </h3>
              <button
                onClick={refreshTracks}
                className="text-xs text-slate-400 hover:text-emerald-300 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${isLoadingTracks ? 'animate-spin' : ''}`} />
                <span>Segarkan</span>
              </button>
            </div>

            {uploadedTracks.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-black/30 border border-white/5 space-y-2">
                <FileAudio className="h-10 w-10 text-slate-600 mx-auto" />
                <p className="text-sm text-slate-400 font-medium">Belum ada file audio yang diunggah.</p>
                <p className="text-xs text-slate-500">
                  Gunakan kotak unggah di atas untuk menambahkan musik latar favorit Anda.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {uploadedTracks.map((track) => {
                  const isCurrentActive =
                    backsoundConfig.sourceType === 'uploaded_audio' &&
                    (backsoundConfig.activeTrackId === track.id ||
                     (!backsoundConfig.activeTrackId && backsoundConfig.uploadedFileName === track.name));

                  const isPreviewPlaying = playingTrackId === track.id;

                  return (
                    <div
                      key={track.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isCurrentActive
                          ? 'bg-emerald-950/60 border-emerald-500/60 shadow-lg shadow-emerald-950/40'
                          : 'bg-[#051a12]/80 border-white/10 hover:border-emerald-500/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          {/* Play/Pause Preview Button */}
                          <button
                            type="button"
                            onClick={() => handleTogglePreviewUpload(track)}
                            title={isPreviewPlaying ? 'Jeda Pratinjau' : 'Putar Pratinjau'}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all cursor-pointer ${
                              isPreviewPlaying
                                ? 'bg-emerald-500 text-black border-emerald-300 shadow-md animate-pulse'
                                : 'bg-black/40 text-emerald-400 border-white/10 hover:bg-emerald-900/40 hover:text-emerald-200'
                            }`}
                          >
                            {isPreviewPlaying ? (
                              <Pause className="h-5 w-5 fill-current" />
                            ) : (
                              <Play className="h-5 w-5 fill-current ml-0.5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white truncate" title={track.title || track.name}>
                                {track.title || track.name}
                              </h4>
                              {isCurrentActive && (
                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded-full border border-emerald-500/40 shrink-0">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                                  Aktif
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] text-slate-400 truncate mt-0.5" title={track.name}>
                              {track.name}
                            </p>

                            <div className="flex items-center gap-3 text-[10px] text-slate-500 font-mono mt-1">
                              <span>Ukuran: {formatFileSize(track.size)}</span>
                              <span>•</span>
                              <span>{new Date(track.updatedAt).toLocaleDateString('id-ID')}</span>
                            </div>
                          </div>
                        </div>

                        {/* Delete Button */}
                        <button
                          type="button"
                          onClick={() => handleDeleteUploadedTrack(track)}
                          title="Hapus file audio ini"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Action Bar */}
                      <div className="mt-3 pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <span className="text-[11px] text-slate-400">
                          {isCurrentActive ? (
                            <span className="text-emerald-300 font-medium flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                              <span>Sedang digunakan sebagai backsound</span>
                            </span>
                          ) : (
                            'Tersimpan di browser'
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleUseUploadedAsBacksound(track)}
                          disabled={isCurrentActive}
                          className={`w-full sm:w-auto justify-center px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                            isCurrentActive
                              ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/30 opacity-70 cursor-default'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/60 hover:scale-105'
                          }`}
                        >
                          {isCurrentActive ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Sedang Digunakan</span>
                            </>
                          ) : (
                            <>
                              <Music className="h-3.5 w-3.5" />
                              <span>Gunakan Sebagai Backsound</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. TAB 2: DAFTAR PUTAR KOLEKSI & LINK (PLAYLIST) */}
      {activeTab === 'playlist' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Form: Tambah Audio / YouTube ke Koleksi */}
          <div className="rounded-2xl bg-[#04160f]/80 border border-emerald-500/30 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-emerald-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300 font-brand">
                Tambah Lagu / Soundscape ke Daftar Putar
              </h3>
            </div>

            <form onSubmit={handleAddPlaylistSubmit} noValidate className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Judul Lagu / Soundscape *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Petikan Akustik Di Bawah Bintang..."
                    value={newPlaylistTitle}
                    onChange={(e) => {
                      setNewPlaylistTitle(e.target.value);
                      if (playlistError) setPlaylistError(null);
                    }}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Artis / Penyanyi / Pembuat (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Fiersa Besari / Alam Nusantara..."
                    value={newPlaylistArtist}
                    onChange={(e) => setNewPlaylistArtist(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Jenis Tautan *
                  </label>
                  <select
                    value={newPlaylistType}
                    onChange={(e) => {
                      setNewPlaylistType(e.target.value as any);
                      if (playlistError) setPlaylistError(null);
                    }}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="youtube">YouTube (Video / Musik)</option>
                    <option value="audio_url">URL Audio Langsung (.mp3 / .ogg)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {newPlaylistType === 'youtube' ? 'Link YouTube *' : 'URL Audio File Stream *'}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      newPlaylistType === 'youtube'
                        ? 'https://www.youtube.com/watch?v=... atau https://youtu.be/...'
                        : 'https://domain.com/soundtrack.mp3'
                    }
                    value={newPlaylistUrl}
                    onChange={(e) => {
                      setNewPlaylistUrl(e.target.value);
                      if (playlistError) setPlaylistError(null);
                    }}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {playlistError && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{playlistError}</span>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-950/60 cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambahkan ke Koleksi</span>
                </button>
              </div>
            </form>
          </div>

          {/* Playlist Cards List */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 font-brand flex items-center gap-2">
                <Headphones className="h-4 w-4" />
                <span>Koleksi Audio & Soundscape Gunung ({playlistItems.length})</span>
              </h3>

              {hasDeletedPresets && (
                <button
                  type="button"
                  onClick={handleRestoreDefaultPlaylist}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-bold border border-white/10 transition-colors cursor-pointer"
                  title="Pulihkan soundscape bawaan yang pernah dihapus"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Pulihkan Bawaan</span>
                </button>
              )}
            </div>

            {playlistItems.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-black/30 border border-white/5 space-y-3">
                <Headphones className="h-10 w-10 text-slate-600 mx-auto" />
                <p className="text-sm text-slate-300 font-bold">Koleksi audio & soundscape masih kosong.</p>
                <p className="text-xs text-slate-500">
                  Tambahkan link lagu/soundscape baru melalui formulir di atas atau pulihkan koleksi bawaan.
                </p>
                {hasDeletedPresets && (
                  <button
                    type="button"
                    onClick={handleRestoreDefaultPlaylist}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Pulihkan Koleksi Bawaan</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {playlistItems.map((item) => {
                  const isCurrentActive =
                    (item.type === 'youtube' &&
                      backsoundConfig.sourceType === 'youtube' &&
                      (backsoundConfig.activeTrackId === item.id ||
                        backsoundConfig.youtubeUrl === item.url ||
                        extractYouTubeVideoId(backsoundConfig.youtubeUrl) === extractYouTubeVideoId(item.url))) ||
                    (item.type === 'audio_url' &&
                      backsoundConfig.sourceType === 'audio_url' &&
                      (backsoundConfig.activeTrackId === item.id || backsoundConfig.audioUrl === item.url));

                  const isPreviewPlaying = playingTrackId === item.id;
                  const isJustAdded = recentlyAddedId === item.id;
                  const isConfirmingDelete = confirmDeletePlaylistId === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isJustAdded
                          ? 'bg-emerald-900/50 border-emerald-400 shadow-lg shadow-emerald-900/50 ring-2 ring-emerald-400/50'
                          : isCurrentActive
                          ? 'bg-emerald-950/60 border-emerald-500/60 shadow-lg shadow-emerald-950/40'
                          : 'bg-[#051a12]/80 border-white/10 hover:border-emerald-500/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          {/* Play/Preview Button */}
                          <button
                            type="button"
                            onClick={() => handleTogglePreviewUrl(item)}
                            title={item.type === 'youtube' ? 'Putar sebagai backsound' : isPreviewPlaying ? 'Jeda' : 'Pratinjau Suara'}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all cursor-pointer ${
                              isPreviewPlaying
                                ? 'bg-emerald-500 text-black border-emerald-300 shadow-md animate-pulse'
                                : item.type === 'youtube'
                                ? 'bg-rose-950/50 text-rose-400 border-rose-500/30 hover:bg-rose-900/60'
                                : 'bg-black/40 text-emerald-400 border-white/10 hover:bg-emerald-900/40'
                            }`}
                          >
                            {isPreviewPlaying ? (
                              <Pause className="h-5 w-5 fill-current" />
                            ) : item.type === 'youtube' ? (
                              <Youtube className="h-5 w-5" />
                            ) : (
                              <Play className="h-5 w-5 fill-current ml-0.5" />
                            )}
                          </button>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-white truncate" title={item.title}>
                                {item.title}
                              </h4>
                              {isJustAdded && (
                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-slate-950 bg-emerald-400 px-2 py-0.5 rounded-full shrink-0">
                                  Baru Ditambahkan
                                </span>
                              )}
                              {isCurrentActive && (
                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded-full border border-emerald-500/40 shrink-0">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                                  Aktif
                                </span>
                              )}
                            </div>

                            <p className="text-[11px] text-emerald-400/90 truncate mt-0.5">
                              {item.artist || (item.type === 'youtube' ? 'YouTube Audio' : 'Direct Audio Stream')}
                            </p>

                            {item.description && (
                              <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="mt-3 pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-400 border border-white/5 shrink-0">
                            {item.type === 'youtube' ? 'YouTube' : 'Audio URL'}
                          </span>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] text-slate-500 hover:text-slate-300 truncate flex items-center gap-1"
                          >
                            <span className="truncate max-w-[110px] sm:max-w-[140px]">{item.url}</span>
                            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                          </a>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {isConfirmingDelete ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleDeletePlaylistItem(item)}
                                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Ya, Hapus</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePlaylistId(null)}
                                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleUsePlaylistAsBacksound(item)}
                                disabled={isCurrentActive}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                                  isCurrentActive
                                    ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-500/30 opacity-70 cursor-default'
                                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/60 hover:scale-105'
                                }`}
                              >
                                {isCurrentActive ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    <span>Sedang Digunakan</span>
                                  </>
                                ) : (
                                  <>
                                    <Music className="h-3.5 w-3.5" />
                                    <span>Gunakan</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => setConfirmDeletePlaylistId(item.id)}
                                title={`Hapus "${item.title}" dari database`}
                                className="px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Hapus</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. TAB 3: INPUT URL & PENGATURAN MANUAL */}
      {activeTab === 'direct_settings' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="rounded-2xl bg-[#04160f]/80 border border-emerald-500/30 p-5 sm:p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-white font-brand">Pengaturan Backsound Manual</h3>
              <p className="text-xs text-slate-400 mt-1">
                Atur judul, link YouTube, atau URL audio langsung secara manual jika Anda ingin kustomisasi cepat.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Judul Backsound
                </label>
                <input
                  type="text"
                  value={backsoundConfig.title || ''}
                  onChange={(e) => updateBacksoundConfig({ title: e.target.value })}
                  placeholder="Contoh: Suara Alam Lembah..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Link YouTube (Jika menggunakan YouTube Stream)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={backsoundConfig.youtubeUrl || ''}
                    onChange={(e) => updateBacksoundConfig({ youtubeUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const ytId = extractYouTubeVideoId(backsoundConfig.youtubeUrl);
                      if (ytId) {
                        updateBacksoundConfig({ sourceType: 'youtube', isEnabled: true });
                        onShowToast('Berhasil mengubah backsound ke YouTube Stream!');
                      } else {
                        onShowToast('Link YouTube tidak valid.');
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    Gunakan YouTube Ini
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Direct Audio URL (Jika menggunakan URL MP3/OGG)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={backsoundConfig.audioUrl || ''}
                    onChange={(e) => updateBacksoundConfig({ audioUrl: e.target.value })}
                    placeholder="https://domain.com/audio.mp3"
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-black/60 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (backsoundConfig.audioUrl) {
                        updateBacksoundConfig({ sourceType: 'audio_url', isEnabled: true });
                        onShowToast('Berhasil mengubah backsound ke Direct Audio URL!');
                      } else {
                        onShowToast('Masukkan URL audio terlebih dahulu.');
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    Gunakan URL Ini
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <Info className="h-4 w-4" />
                <span>Tips Penggunaan Backsound</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Karena kebijakan autoplay sebagian besar browser modern (Chrome, Safari, Edge), musik akan otomatis berbunyi saat pengunjung melakukan interaksi pertama (klik layar, scroll, atau tekan tombol).
              </p>
            </div>

            {/* Save CTA for Direct Settings */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-400">
                Pengaturan link audio langsung akan aktif di seluruh halaman publik.
              </span>
              <button
                type="button"
                onClick={() => {
                  onShowToast('Pengaturan audio backsound berhasil disimpan & diterapkan!');
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 stroke-[3]" />
                <span>Simpan Konfigurasi Audio</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Save Bar */}
      <div className="sticky bottom-4 z-40 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-emerald-500/40 p-3 sm:p-4 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2 duration-150">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="h-10 w-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
            <Music className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <span>Status Backsound:</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                backsoundConfig.isEnabled
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}>
                {backsoundConfig.isEnabled ? '● Aktif' : '○ Senyap'} ({Math.round((backsoundConfig.volume ?? 0.5) * 100)}%)
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate max-w-sm">
              Lagu: <strong className="text-rose-300">{backsoundConfig.title || 'Lagu Bawaan'}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => {
              onShowToast('Pengaturan audio backsound berhasil disimpan & langsung aktif!');
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4 stroke-[3]" />
            <span>Simpan Pengaturan Backsound</span>
          </button>
        </div>
      </div>
    </div>
  );
};
