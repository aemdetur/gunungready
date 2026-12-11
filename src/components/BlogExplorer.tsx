import React, { useState, useMemo, useRef } from 'react';
import { BlogPost, BlogCategory, BLOG_CATEGORIES } from '../data/blogPosts';
import { DailySafetyTipCard } from './DailySafetyTipCard';
import { Pagination } from './Pagination';
import { useData } from '../GUIDE/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/clipboard';
import {
  BookOpen,
  Sparkles,
  Search,
  Filter,
  Clock,
  Calendar,
  User,
  Mountain as MountainIcon,
  Tag,
  ArrowRight,
  ArrowLeft,
  Share2,
  X,
  Compass,
  CheckCircle2,
  Eye,
  ChevronRight,
  Quote,
  Minus,
  Plus,
  ArrowUp
} from 'lucide-react';

interface BlogExplorerProps {
  onSelectMountain?: (mountainId: string) => void;
}

// Inline Markdown Parser: handles **bold**, *italic*, and `code`
function renderInlineMarkdown(text: string): React.ReactNode {
  // Regex pattern matching **bold**, *italic*, and `code`
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.substring(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${match.index}`} className="font-bold text-white tracking-normal">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${match.index}`} className="italic text-emerald-300">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`c-${match.index}`}
          className="font-mono text-xs px-1.5 py-0.5 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-500/20"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(text.substring(lastIdx));
  }

  return parts.length > 0 ? parts : text;
}

export const BlogExplorer: React.FC<BlogExplorerProps> = ({ onSelectMountain }) => {
  const { blogPosts, mountains } = useData();
  const { language } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(6);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copyToast, setCopyToast] = useState<string | null>(null);
  const [fontSizeLevel, setFontSizeLevel] = useState<'normal' | 'large'>('normal');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const articleScrollRef = useRef<HTMLDivElement>(null);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchCategory =
        selectedCategory === 'all' || post.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.mountainName && post.mountainName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchSearch;
    });
  }, [blogPosts, selectedCategory, searchQuery]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentPage, pageSize]);

  // Featured post (either flagged as isFeatured or the first post)
  const featuredPost = useMemo(() => {
    return blogPosts.find((p) => p.isFeatured) || blogPosts[0] || null;
  }, [blogPosts]);

  // Related posts when viewing an article
  const relatedPosts = useMemo(() => {
    if (!readingPost) return [];
    return blogPosts
      .filter((p) => p.id !== readingPost.id)
      .slice(0, 3);
  }, [blogPosts, readingPost]);

  const handleShare = async (post: BlogPost, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const shareUrl = `${window.location.origin}/#blog-${post.slug}`;
    const ok = await copyToClipboard(shareUrl);
    setCopyToast(ok ? 'Tautan artikel disalin ke papan klip!' : 'Gagal menyalin tautan artikel.');
    setTimeout(() => setCopyToast(null), 2500);
  };

  const getCategoryMeta = (cat: BlogCategory) => {
    return BLOG_CATEGORIES.find((c) => c.id === cat) || BLOG_CATEGORIES[0];
  };

  const handleModalScroll = () => {
    if (!articleScrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = articleScrollRef.current;
    if (scrollHeight - clientHeight > 0) {
      const percent = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setScrollProgress(Math.min(100, Math.max(0, percent)));
    }
  };

  const scrollToTop = () => {
    if (articleScrollRef.current) {
      articleScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030d08] text-slate-100 font-sans pb-24">
      {/* Toast Notification */}
      {copyToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-emerald-500 text-slate-950 px-4 py-3 text-xs font-bold shadow-2xl shadow-emerald-950 animate-bounce">
          <CheckCircle2 className="h-4 w-4 stroke-[3]" />
          <span>{copyToast}</span>
        </div>
      )}

      {/* Hero Header Section */}
      <section className="relative overflow-hidden border-b border-emerald-950/70 bg-gradient-to-b from-[#02140c] via-[#041a10] to-[#030d08] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_50%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                <span>Warta & Cerita Gunung Indonesia</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-brand tracking-tight">
                Mitos, Legenda & Fakta Menarik
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Jelajahi kearifan lokal, misteri pos pendakian, fenomena geologis kawah aktif, serta kisah ekspedisi puncak Nusantara dari sudut pandang pendaki dan sains.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
                {blogPosts.length} Artikel Terbit
              </span>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 pt-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari mitos (Pasar Bubrah, Penanggungan), fakta geologi, atau nama gunung..."
                className="w-full rounded-2xl bg-black/50 border border-emerald-500/30 pl-10 pr-4 py-3 text-xs sm:text-sm text-white focus:outline-hidden focus:border-emerald-400 transition-colors placeholder:text-slate-500 shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-emerald-950/40 text-slate-300 hover:text-white hover:bg-emerald-900/40 border border-emerald-500/20'
                }`}
              >
                Semua Kategori
              </button>
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                    selectedCategory === cat.id
                      ? `${cat.badgeBg} ring-1 ring-emerald-400`
                      : 'bg-emerald-950/40 text-slate-300 hover:text-white hover:bg-emerald-900/40 border-emerald-500/20'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Fitur Tips Harian Keselamatan Pendakian */}
        <DailySafetyTipCard />

        {/* Featured Hero Article Spotlight (only if not searching or filtering away) */}
        {featuredPost && selectedCategory === 'all' && !searchQuery && (
          <div className="relative rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 via-[#041a10] to-black overflow-hidden shadow-2xl group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Image Col (7 cols) */}
              <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-video lg:aspect-auto lg:min-h-[320px] overflow-hidden">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041a10] via-[#041a10]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#041a10]" />
                <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-orange-600/90 text-white text-[10px] font-black uppercase tracking-wider font-brand shadow-md">
                    ★ Artikel Pilihan
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md ${
                      getCategoryMeta(featuredPost.category).badgeBg
                    }`}
                  >
                    {featuredPost.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Text Col (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {featuredPost.mountainName && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                      <MountainIcon className="h-3.5 w-3.5" />
                      <span>{featuredPost.mountainName}</span>
                    </div>
                  )}

                  <h2 className="text-xl sm:text-2xl font-black text-white font-brand leading-snug group-hover:text-emerald-300 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                    {featuredPost.summary}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono pt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-amber-400" />
                      <span>{featuredPost.readTimeMinutes} menit baca</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{featuredPost.publishedAt}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-emerald-900/40 flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-xs text-slate-400 font-medium min-w-0 flex-1 truncate">
                    Oleh: <strong className="text-slate-200">{featuredPost.author}</strong>
                  </span>

                  <button
                    onClick={() => {
                      setReadingPost(featuredPost);
                      setScrollProgress(0);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider font-brand transition-all hover:scale-105 cursor-pointer shadow-md shadow-emerald-950/60 shrink-0"
                  >
                    <span>Baca Lengkap</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Grid Header */}
        <div id="blog-grid" className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-950/60 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-black text-white font-brand">
              {selectedCategory === 'all'
                ? 'Semua Berita & Artikel'
                : BLOG_CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Daftar Artikel'}
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              ({filteredPosts.length})
            </span>
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-emerald-400 hover:underline cursor-pointer"
            >
              Reset Pencarian
            </button>
          )}
        </div>

        {/* Grid of Articles */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl border border-dashed border-emerald-900/60 bg-emerald-950/20">
            <BookOpen className="h-12 w-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-300">
              Tidak ada artikel yang cocok
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              Coba gunakan kata kunci lain atau pilih kategori "Semua Kategori" untuk melihat cerita lainnya.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedPosts.map((post) => {
                const catMeta = getCategoryMeta(post.category);
                return (
                  <article
                    key={post.id}
                    onClick={() => {
                      setReadingPost(post);
                      setScrollProgress(0);
                    }}
                    className="rounded-2xl border border-emerald-900/50 bg-[#061912]/80 hover:bg-[#072017] transition-all hover:border-emerald-500/40 hover:-translate-y-1 shadow-lg hover:shadow-2xl hover:shadow-black/60 flex flex-col justify-between overflow-hidden cursor-pointer group min-w-0"
                  >
                    {/* Thumbnail Cover */}
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061912] via-transparent to-black/25 opacity-85" />

                      {/* Category Badge */}
                      <div className="absolute top-2.5 left-2.5 right-14 flex items-center pointer-events-none">
                        <span
                          className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border backdrop-blur-md shadow-sm truncate max-w-full ${catMeta.badgeBg}`}
                        >
                          {post.categoryLabel}
                        </span>
                      </div>

                      {/* Read Time Badge */}
                      <div className="absolute top-2.5 right-2.5">
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono text-slate-200 bg-black/65 backdrop-blur-md border border-white/10 flex items-center gap-1">
                          <Clock className="h-3 w-3 text-amber-400" />
                          <span>{post.readTimeMinutes}m</span>
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        {/* Mountain tag */}
                        {post.mountainName && (
                          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium truncate">
                            <MountainIcon className="h-3 w-3 shrink-0" />
                            <span className="truncate">{post.mountainName}</span>
                          </div>
                        )}

                        <h3 className="text-base font-extrabold text-white group-hover:text-emerald-300 transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-3 border-t border-emerald-900/40 flex items-center justify-between gap-2 text-xs">
                        <span className="text-[11px] text-slate-400 truncate min-w-0 flex-1">
                          {post.author}
                        </span>

                        <span className="text-emerald-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform text-[11px] shrink-0">
                          <span>Baca</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <Pagination
              currentPage={currentPage}
              totalItems={filteredPosts.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              pageSizeOptions={[6, 9, 12]}
              onPageSizeChange={setPageSize}
              theme="dark"
              itemLabel={language === 'en' ? 'articles' : 'artikel'}
              scrollTargetId="blog-grid"
            />
          </>
        )}
      </main>

      {/* MODERN EDITORIAL ARTICLE READER MODAL */}
      {readingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/92 backdrop-blur-lg overflow-hidden animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl h-[92vh] max-h-[920px] rounded-3xl border border-emerald-500/30 bg-[#04150d] shadow-2xl flex flex-col overflow-hidden">
            
            {/* Top Reading Progress Bar */}
            <div className="w-full bg-slate-900 h-1 relative overflow-hidden z-30 shrink-0">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Sticky Editorial Header Navigation */}
            <header className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-6 py-3 border-b border-emerald-900/60 bg-[#04150d]/95 backdrop-blur-md z-20">
              <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1 pr-1">
                <button
                  onClick={() => setReadingPost(null)}
                  className="flex items-center gap-1 px-2 py-1 rounded-xl text-slate-400 hover:text-white hover:bg-emerald-950/60 transition-colors text-xs font-semibold cursor-pointer shrink-0"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Daftar Blog</span>
                </button>

                <div className="h-4 w-px bg-emerald-900/80 hidden sm:block shrink-0" />

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border truncate max-w-[140px] sm:max-w-none shrink-0 ${
                    getCategoryMeta(readingPost.category).badgeBg
                  }`}
                >
                  {readingPost.categoryLabel}
                </span>

                <span className="text-xs text-slate-300 font-medium truncate hidden sm:inline">
                  {readingPost.title}
                </span>
              </div>

              {/* Reader Controls: Font Size, Share, Close */}
              <div className="flex items-center gap-2 shrink-0">
                {/* Font Size Toggle */}
                <div className="flex items-center bg-black/40 border border-emerald-500/20 rounded-xl p-0.5 text-xs text-slate-300">
                  <button
                    onClick={() => setFontSizeLevel('normal')}
                    title="Ukuran Font Standar"
                    className={`px-2 py-1 rounded-lg transition-all text-xs font-semibold cursor-pointer ${
                      fontSizeLevel === 'normal'
                        ? 'bg-emerald-500 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSizeLevel('large')}
                    title="Ukuran Font Lebih Besar"
                    className={`px-2 py-1 rounded-lg transition-all text-sm font-bold cursor-pointer ${
                      fontSizeLevel === 'large'
                        ? 'bg-emerald-500 text-slate-950 shadow-xs'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    A+
                  </button>
                </div>

                {/* Share Button */}
                <button
                  onClick={() => handleShare(readingPost)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
                  title="Salin tautan artikel"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Bagikan</span>
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setReadingPost(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Tutup artikel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            {/* Scrollable Article Canvas */}
            <div
              ref={articleScrollRef}
              onScroll={handleModalScroll}
              className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 md:px-12 py-6 sm:py-8 space-y-8"
            >
              <div className="max-w-3xl mx-auto space-y-8">
                
                {/* Article Header & Typography Hero */}
                <div className="space-y-4">
                  {/* Category & Mountain Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        getCategoryMeta(readingPost.category).badgeBg
                      }`}
                    >
                      {readingPost.categoryLabel}
                    </span>

                    {readingPost.mountainName && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                        <MountainIcon className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{readingPost.mountainName}</span>
                      </span>
                    )}
                  </div>

                  {/* Article Title */}
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white font-brand tracking-tight leading-[1.25]">
                    {readingPost.title}
                  </h1>

                  {/* Author Byline & Article Meta Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-emerald-900/40 text-xs text-slate-400 font-sans">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
                        {readingPost.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {readingPost.author}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Kontributor & Riset Alam GunungReady
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{readingPost.publishedAt}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                        <span>{readingPost.readTimeMinutes} mnt baca</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hero Cover Image */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-emerald-500/20 shadow-2xl bg-slate-950">
                  <img
                    src={readingPost.coverImage}
                    alt={readingPost.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Lead Summary Highlight Box */}
                <div className="relative rounded-2xl bg-gradient-to-r from-emerald-950/60 to-black/60 border-l-4 border-emerald-400 border-y border-r border-emerald-500/20 p-5 sm:p-6 shadow-lg">
                  <Quote className="h-6 w-6 text-emerald-400/40 mb-2" />
                  <p className="text-slate-200 text-sm sm:text-base font-normal italic leading-relaxed">
                    {readingPost.summary}
                  </p>
                </div>

                {/* Main Article Content - Rendered with Clean Typography and Markdown parser */}
                <article
                  className={`space-y-6 ${
                    fontSizeLevel === 'large'
                      ? 'text-base sm:text-[17px]'
                      : 'text-[15px] sm:text-base'
                  }`}
                >
                  {readingPost.content
                    .replace(/^(#{2,4}\s+[^\n]+)\n(?!\n)/gm, '$1\n\n')
                    .split('\n\n')
                    .map((block, bIdx) => {
                      const trimmed = block.trim();
                      if (!trimmed) return null;

                      // 1. Horizontal Divider ---
                      if (trimmed === '---') {
                        return (
                          <div key={bIdx} className="py-4 flex items-center justify-center gap-3">
                            <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent flex-1" />
                            <div className="flex items-center gap-1 text-emerald-400/50">
                              <MountainIcon className="h-3.5 w-3.5" />
                            </div>
                            <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent flex-1" />
                          </div>
                        );
                      }

                      // 2. Subheading ###
                      if (trimmed.startsWith('###')) {
                        const lines = trimmed.split('\n');
                        const headingText = lines[0].replace(/^###\s*/, '').trim();
                        const restOfBlock = lines.slice(1).join('\n').trim();

                        return (
                          <div key={bIdx} className="space-y-4">
                            <div className="pt-6 pb-2 first:pt-0">
                              <h3 className="text-base sm:text-lg font-bold font-brand text-emerald-400 tracking-tight flex items-center gap-2.5 border-b border-emerald-900/40 pb-2">
                                <span className="w-1.5 h-4 rounded-full bg-emerald-400 shrink-0 shadow-xs shadow-emerald-400" />
                                <span>{renderInlineMarkdown(headingText)}</span>
                              </h3>
                            </div>
                            {restOfBlock && (
                              <p className="text-[15px] sm:text-base text-slate-300/90 leading-[1.8] sm:leading-[1.85] font-normal tracking-normal mb-5 text-justify sm:text-left">
                                {renderInlineMarkdown(restOfBlock)}
                              </p>
                            )}
                          </div>
                        );
                      }

                      // 3. Section Heading ##
                      if (trimmed.startsWith('##')) {
                        const lines = trimmed.split('\n');
                        const headingText = lines[0].replace(/^##\s*/, '').trim();
                        const restOfBlock = lines.slice(1).join('\n').trim();

                        return (
                          <div key={bIdx} className="space-y-4">
                            <div className="pt-8 pb-3 first:pt-0">
                              <h2 className="text-xl sm:text-2xl font-extrabold font-brand text-emerald-300 tracking-tight">
                                {renderInlineMarkdown(headingText)}
                              </h2>
                            </div>
                            {restOfBlock && (
                              <p className="text-[15px] sm:text-base text-slate-300/90 leading-[1.8] sm:leading-[1.85] font-normal tracking-normal mb-5 text-justify sm:text-left">
                                {renderInlineMarkdown(restOfBlock)}
                              </p>
                            )}
                          </div>
                        );
                      }

                      // 4. Bullet lists (lines starting with - or * )
                      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                        const lines = trimmed.split('\n');
                        return (
                          <ul key={bIdx} className="space-y-2.5 my-3 pl-1">
                            {lines.map((line, lIdx) => {
                              const cleanLine = line.replace(/^[-*]\s*/, '').trim();
                              if (!cleanLine) return null;
                              return (
                                <li key={lIdx} className="flex items-start gap-3 text-slate-300/90 leading-[1.8] text-[15px] sm:text-base font-normal">
                                  <span className="h-2 w-2 rounded-full bg-emerald-400 mt-2.5 shrink-0 ring-4 ring-emerald-500/15" />
                                  <div className="flex-1">
                                    {renderInlineMarkdown(cleanLine)}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        );
                      }

                      // 5. Numbered Steps or Cards (e.g., 1. Item or 1. **Title:** text)
                      if (/^\d+\.\s+/.test(trimmed)) {
                        const lines = trimmed.split('\n');
                        return (
                          <div key={bIdx} className="space-y-3 my-4">
                            {lines.map((line, lIdx) => {
                              const matchNum = line.match(/^(\d+)\.\s+(.*)/);
                              if (matchNum) {
                                const num = matchNum[1];
                                const contentPart = matchNum[2];
                                return (
                                  <div
                                    key={lIdx}
                                    className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 hover:bg-emerald-950/30 transition-colors p-4 sm:p-5 flex items-start gap-4 shadow-sm"
                                  >
                                    <span className="flex items-center justify-center h-7 w-7 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-bold shrink-0 mt-0.5">
                                      {num.padStart(2, '0')}
                                    </span>
                                    <div className="flex-1 text-slate-300/90 leading-[1.8] text-[15px] sm:text-base font-normal">
                                      {renderInlineMarkdown(contentPart)}
                                    </div>
                                  </div>
                                );
                              }

                              // Sub-bullet or continuation within numbered block
                              if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                                const cleanSub = line.trim().replace(/^[-*]\s*/, '');
                                return (
                                  <div key={lIdx} className="pl-12 flex items-start gap-2.5 text-slate-300/90 text-[15px] sm:text-base font-normal leading-[1.8]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                                    <div>{renderInlineMarkdown(cleanSub)}</div>
                                  </div>
                                );
                              }

                              return (
                                <p key={lIdx} className="pl-12 text-slate-300/90 text-[15px] sm:text-base font-normal leading-[1.8]">
                                  {renderInlineMarkdown(line)}
                                </p>
                              );
                            })}
                          </div>
                        );
                      }

                      // 6. Standard Paragraph
                      return (
                        <p
                          key={bIdx}
                          className="text-slate-300/90 leading-[1.8] sm:leading-[1.85] font-normal tracking-normal mb-5 text-justify sm:text-left text-[15px] sm:text-base"
                        >
                          {renderInlineMarkdown(trimmed)}
                        </p>
                      );
                    })}
                </article>

                {/* Topic Tags */}
                {readingPost.tags && readingPost.tags.length > 0 && (
                  <div className="pt-6 border-t border-emerald-900/50">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5 mr-2">
                        <Tag className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Topik Terkait:</span>
                      </span>
                      {readingPost.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-medium px-3 py-1 rounded-xl bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/20 transition-colors"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mountain Guide CTA Banner (if linked to a mountain) */}
                {readingPost.mountainId && onSelectMountain && (
                  <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/60 via-[#072418] to-slate-950 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                        <Compass className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          Rencanakan Ekspedisi ke {readingPost.mountainName || 'Gunung Ini'}
                        </h4>
                        <p className="text-xs text-slate-300 mt-0.5">
                          Akses info jalur resmi, tiket SIMAKSI, prakiraan cuaca, dan SOP keselamatan.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        if (readingPost.mountainId && onSelectMountain) {
                          onSelectMountain(readingPost.mountainId);
                          setReadingPost(null);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs font-brand uppercase tracking-wider transition-transform hover:scale-105 cursor-pointer shrink-0 shadow-md"
                    >
                      Buka Rute & SIMAKSI
                    </button>
                  </div>
                )}

                {/* Author Bio Box */}
                <div className="rounded-2xl border border-emerald-900/50 bg-black/40 p-5 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
                    {readingPost.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>{readingPost.author}</span>
                      <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                        Author
                      </span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Menyajikan warta, sejarah peradaban gunung Nusantara, tips keamanan mountaineering, serta kisah ekspedisi bagi komunitas pendaki Indonesia.
                    </p>
                  </div>
                </div>

                {/* Recommended Related Articles */}
                {relatedPosts.length > 0 && (
                  <div className="pt-6 border-t border-emerald-900/50 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white font-brand flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-emerald-400" />
                        <span>Baca Artikel Menarik Lainnya</span>
                      </h4>
                      <span className="text-xs text-slate-400 font-mono">Pilihan Redaksi</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {relatedPosts.map((rel) => (
                        <div
                          key={rel.id}
                          onClick={() => {
                            setReadingPost(rel);
                            setScrollProgress(0);
                            scrollToTop();
                          }}
                          className="rounded-xl border border-emerald-900/50 bg-[#061912] hover:bg-[#07251a] p-3 transition-all hover:border-emerald-500/40 cursor-pointer group flex flex-col justify-between space-y-2"
                        >
                          <div className="aspect-video w-full rounded-lg overflow-hidden bg-slate-900 mb-1">
                            <img
                              src={rel.coverImage}
                              alt={rel.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                            {rel.categoryLabel}
                          </span>
                          <h5 className="text-xs font-bold text-white line-clamp-2 group-hover:text-emerald-300 transition-colors leading-snug">
                            {rel.title}
                          </h5>
                          <div className="text-[10px] text-slate-400 flex items-center gap-1 font-mono pt-1">
                            <Clock className="h-3 w-3 text-amber-400" />
                            <span>{rel.readTimeMinutes} menit</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Controls: Back to top & Close */}
                <div className="pt-8 pb-4 border-t border-emerald-900/50 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={scrollToTop}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <ArrowUp className="h-4 w-4" />
                    <span>Kembali ke Atas</span>
                  </button>

                  <button
                    onClick={() => setReadingPost(null)}
                    className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider font-brand transition-all cursor-pointer shadow-md"
                  >
                    Tutup & Kembali ke Blog
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

