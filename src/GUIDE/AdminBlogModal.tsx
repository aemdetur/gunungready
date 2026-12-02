import React, { useState, useEffect, useRef } from 'react';
import { BlogPost, BlogCategory, BLOG_CATEGORIES } from '../data/blogPosts';
import { useData } from './DataContext';
import { resizeImageFileToBase64, isImageFile, IMAGE_INPUT_ACCEPT } from '../utils/imageUploadHelper';
import {
  X,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Mountain,
  Tag,
  Clock,
  User,
  FileText,
  Trash2,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

interface AdminBlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: BlogPost | null;
  onSave: (post: BlogPost) => void;
}

export const AdminBlogModal: React.FC<AdminBlogModalProps> = ({
  isOpen,
  onClose,
  post,
  onSave
}) => {
  const { mountains } = useData();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('fakta');
  const [mountainId, setMountainId] = useState<string>('');
  const [mountainName, setMountainName] = useState<string>('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [author, setAuthor] = useState('Tim Redaksi GunungReady');
  const [readTimeMinutes, setReadTimeMinutes] = useState(5);
  const [tagsStr, setTagsStr] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);

  // Image Upload State
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [imageSizeKb, setImageSizeKb] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setCategory(post.category);
      setMountainId(post.mountainId || '');
      setMountainName(post.mountainName || '');
      setSummary(post.summary);
      setContent(post.content);
      setCoverImage(post.coverImage || '');
      setAuthor(post.author || 'Tim Redaksi GunungReady');
      setReadTimeMinutes(post.readTimeMinutes || 5);
      setTagsStr(post.tags ? post.tags.join(', ') : '');
      setIsFeatured(Boolean(post.isFeatured));
      setImageUploadError(null);
      setImageSizeKb(null);
    } else {
      setTitle('');
      setCategory('fakta');
      setMountainId('');
      setMountainName('');
      setSummary('');
      setContent('');
      setCoverImage('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80');
      setAuthor('Tim Redaksi GunungReady');
      setReadTimeMinutes(5);
      setTagsStr('Fakta, Gunung, Alam');
      setIsFeatured(false);
      setImageUploadError(null);
      setImageSizeKb(null);
    }
  }, [post, isOpen]);

  if (!isOpen) return null;

  // Auto calculate estimated reading time based on word count
  const handleContentChange = (val: string) => {
    setContent(val);
    const words = val.trim().split(/\s+/).filter(Boolean).length;
    const estimatedMinutes = Math.max(1, Math.ceil(words / 180));
    setReadTimeMinutes(estimatedMinutes);
  };

  const handleMountainSelect = (id: string) => {
    setMountainId(id);
    if (!id) {
      setMountainName('');
      return;
    }
    const found = mountains.find(m => m.id === id);
    if (found) {
      setMountainName(`${found.name} (${found.location})`);
    }
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isImageFile(file)) {
      setImageUploadError('Berkas harus berupa gambar (JPG, PNG, WebP, SVG, AVIF, dll).');
      return;
    }

    try {
      setIsUploadingImage(true);
      setImageUploadError(null);

      // Compress and resize for crisp photographic rendering while remaining super lightweight
      const base64Data = await resizeImageFileToBase64(file, 960, 640, 0.75);
      setCoverImage(base64Data);

      const approxKb = Math.round((base64Data.length * 3) / 4 / 1024);
      setImageSizeKb(approxKb);
    } catch (err: any) {
      setImageUploadError(err?.message || 'Gagal memproses gambar berita.');
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Judul berita tidak boleh kosong.');
      return;
    }
    if (!summary.trim()) {
      alert('Ringkasan berita tidak boleh kosong.');
      return;
    }
    if (!content.trim()) {
      alert('Isi lengkap berita tidak boleh kosong.');
      return;
    }

    const selectedCategoryMeta = BLOG_CATEGORIES.find(c => c.id === category);

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `berita-${Date.now()}`;

    const tags = tagsStr
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const nowFormatted = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date());

    const savedPost: BlogPost = {
      id: post?.id || `post-${Date.now()}`,
      title: title.trim(),
      slug,
      category,
      categoryLabel: selectedCategoryMeta?.label || 'Fakta Menarik',
      mountainId: mountainId || undefined,
      mountainName: mountainName || undefined,
      summary: summary.trim(),
      content: content.trim(),
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      author: author.trim() || 'Tim Redaksi GunungReady',
      publishedAt: post?.publishedAt || nowFormatted,
      readTimeMinutes: Number(readTimeMinutes) || 4,
      tags: tags.length > 0 ? tags : ['Gunung', 'Berita'],
      isFeatured,
      viewsCount: post?.viewsCount || 120
    };

    onSave(savedPost);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl my-8 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center font-black shadow-md shadow-purple-950/50">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white font-brand">
                {post ? 'Edit Berita & Warta Gunung' : 'Post Berita Baru untuk Blog'}
              </h2>
              <p className="text-xs text-slate-400">
                Publikasikan mitos, fakta unik, legenda lokal, atau kabar ekspedisi gunung
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* Judul Berita */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Judul Berita / Cerita Gunung <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Misteri Pasar Bubrah Merapi atau Fakta Kaldera Rinjani..."
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-hidden focus:border-purple-500 transition-colors font-medium placeholder:text-slate-500"
            />
          </div>

          {/* Kategori & Gunung Terkait Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Kategori Berita <span className="text-rose-400">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BlogCategory)}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-hidden focus:border-purple-500 transition-colors"
              >
                {BLOG_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Mountain className="h-3.5 w-3.5 text-emerald-400" />
                <span>Gunung Terkait (Opsional)</span>
              </label>
              <select
                value={mountainId}
                onChange={(e) => handleMountainSelect(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-hidden focus:border-purple-500 transition-colors"
              >
                <option value="">Umum / Seluruh Gunung Nusantara</option>
                {mountains.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.location})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Fitur Upload Gambar Berita (USER REQUIREMENT) */}
          <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-purple-300 font-brand flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-purple-400" />
                <span>Gambar Utama Berita (Upload Gambar)</span>
              </label>
              <span className="text-[10px] text-purple-300/80 font-mono">
                Mendukung JPG, PNG, WebP, SVG, AVIF, HEIC
              </span>
            </div>

            {/* Preview Box & Upload Button */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Preview Thumbnail */}
              <div className="relative w-full sm:w-48 h-32 rounded-xl border border-slate-700 overflow-hidden bg-slate-950 shrink-0 group shadow-md">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt="Preview Berita"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                    <ImageIcon className="h-8 w-8 stroke-[1.5] mb-1 text-slate-600" />
                    <span className="text-[10px]">Belum ada gambar</span>
                  </div>
                )}
                {coverImage && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white bg-black/70 px-2 py-0.5 rounded-full">
                      Preview Gambar
                    </span>
                  </div>
                )}
              </div>

              {/* Upload Controls */}
              <div className="w-full space-y-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept={IMAGE_INPUT_ACCEPT}
                  onChange={handleImageFileChange}
                  className="hidden"
                  id="blog-image-file-input"
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isUploadingImage}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-950/60 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    {isUploadingImage ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Mengompres & Memproses...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        <span>Pilih & Upload Gambar Berita</span>
                      </>
                    )}
                  </button>

                  {coverImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setCoverImage('');
                        setImageSizeKb(null);
                      }}
                      className="p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/50 transition-colors"
                      title="Hapus gambar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {imageSizeKb !== null && (
                  <p className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Gambar dikompresi optimal (~{imageSizeKb} KB), siap tayang cepat.</span>
                  </p>
                )}

                {imageUploadError && (
                  <p className="text-[11px] text-rose-400 font-medium flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{imageUploadError}</span>
                  </p>
                )}

                {/* Alternatif URL Gambar */}
                <div>
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="Atau tempel URL gambar langsung (https://...)"
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700/80 px-3 py-1.5 text-xs text-slate-300 focus:outline-hidden focus:border-purple-500 font-mono placeholder:text-slate-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Penulis, Waktu Baca, Tags Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-purple-400" />
                <span>Penulis / Redaksi</span>
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Tim Ekspedisi GunungReady"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                <span>Estimasi Baca (Menit)</span>
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={readTimeMinutes}
                onChange={(e) => setReadTimeMinutes(Number(e.target.value))}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-purple-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Tag className="h-3.5 w-3.5 text-emerald-400" />
                <span>Tags (Pisah Koma)</span>
              </label>
              <input
                type="text"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
                placeholder="Mitos, Merapi, Geologi"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-hidden focus:border-purple-500"
              />
            </div>
          </div>

          {/* Ringkasan Berita (Lead Summary) */}
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Ringkasan Singkat (Lead / Preview Card) <span className="text-rose-400">*</span>
            </label>
            <textarea
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Tuliskan 1-2 kalimat ringkasan menarik untuk ditampilkan di kartu blog..."
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-xs text-white focus:outline-hidden focus:border-purple-500 transition-colors placeholder:text-slate-500"
            />
          </div>

          {/* Isi Lengkap Berita (Full Content) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Isi Lengkap Artikel Berita <span className="text-rose-400">*</span>
              </label>
              <span className="text-[10px] text-slate-400">
                Gunakan baris baru / enter untuk memisahkan paragraf
              </span>
            </div>
            <textarea
              required
              rows={8}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder="Tuliskan kisah lengkap, latar belakang sejarah, mitos lokal, atau fakta ilmiah secara mendalam..."
              className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3.5 text-xs text-white focus:outline-hidden focus:border-purple-500 transition-colors leading-relaxed placeholder:text-slate-500 font-mono"
            />
          </div>

          {/* Opsi Featured Article */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <input
              type="checkbox"
              id="isFeatured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="h-4 w-4 rounded-md border-slate-700 bg-slate-900 text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="isFeatured" className="text-xs font-bold text-slate-300 cursor-pointer select-none">
              Jadikan Artikel Utama / Pilihan Teratas (Featured Hero Spotlight di Blog)
            </label>
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-purple-950/80 transition-all cursor-pointer font-brand uppercase tracking-wider hover:scale-[1.02] active:scale-95"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{post ? 'Simpan Perubahan' : 'Terbitkan Berita'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
