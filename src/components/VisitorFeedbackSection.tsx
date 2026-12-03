import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Star,
  Send,
  ShieldCheck,
  User,
  Mail,
  Instagram,
  MessageSquare,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ThumbsUp,
  Search,
  Lock,
  Clock,
  Sparkles,
  ExternalLink,
  Filter
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Pagination } from './Pagination';
import {
  VisitorFeedbackEntry,
  getVisitorFeedbackList,
  addVisitorFeedback,
  toggleHelpfulVisitorFeedback,
  getLikedFeedbackIds,
  getRemainingCooldownSeconds,
  isDuplicateFeedback,
  isValidEmail,
  isValidInstagramHandle,
  normalizeInstagramHandle,
  detectSpamContent,
  maskEmailForPublic,
  maskNameForPublic,
  VISITOR_FEEDBACK_UPDATED_EVENT
} from '../utils/visitorFeedbackStorage';

interface MathChallenge {
  a: number;
  b: number;
  operator: '+' | '-';
  answer: number;
}

function generateMathChallenge(): MathChallenge {
  const isAddition = Math.random() >= 0.35;
  if (isAddition) {
    const a = Math.floor(Math.random() * 9) + 2; // 2..10
    const b = Math.floor(Math.random() * 9) + 1; // 1..9
    return { a, b, operator: '+', answer: a + b };
  }
  const a = Math.floor(Math.random() * 9) + 7; // 7..15
  const b = Math.floor(Math.random() * 6) + 1; // 1..6
  return { a, b, operator: '-', answer: a - b };
}

const STAR_LABELS_ID: Record<number, string> = {
  1: 'Sangat Kurang',
  2: 'Perlu Perbaikan',
  3: 'Cukup Bagus',
  4: 'Sangat Bagus',
  5: 'Luar Biasa!'
};

const STAR_LABELS_EN: Record<number, string> = {
  1: 'Poor',
  2: 'Needs Improvement',
  3: 'Good',
  4: 'Very Good',
  5: 'Awesome!'
};

export const VisitorFeedbackSection: React.FC = () => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  // Feedback database state
  const [entries, setEntries] = useState<VisitorFeedbackEntry[]>(() => getVisitorFeedbackList());
  const [likedIds, setLikedIds] = useState<Set<string>>(() => getLikedFeedbackIds());
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Filter & search state for guestbook list
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [instagram, setInstagram] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState('');

  // Multi-layer anti-spam states
  const [honeypot, setHoneypot] = useState(''); // Invisible trap for automated bots
  const formLoadedAtRef = useRef<number>(Date.now());
  const [challenge, setChallenge] = useState<MathChallenge>(() => generateMathChallenge());
  const [captchaInput, setCaptchaInput] = useState('');
  const [cooldownSec, setCooldownSec] = useState<number>(() => getRemainingCooldownSeconds());

  // UI feedback states
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Listen to storage sync events
  useEffect(() => {
    const syncEntries = () => {
      setEntries(getVisitorFeedbackList());
      setLikedIds(getLikedFeedbackIds());
    };
    window.addEventListener(VISITOR_FEEDBACK_UPDATED_EVENT, syncEntries);
    return () => window.removeEventListener(VISITOR_FEEDBACK_UPDATED_EVENT, syncEntries);
  }, []);

  // Countdown timer for anti-spam cooldown
  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      const remaining = getRemainingCooldownSeconds();
      setCooldownSec(remaining);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSec]);

  const refreshChallenge = () => {
    setChallenge(generateMathChallenge());
    setCaptchaInput('');
  };

  // Compute rating metrics
  const ratingStats = useMemo(() => {
    const total = entries.length;
    if (total === 0) {
      return {
        total: 0,
        average: 0,
        distribution: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 }))
      };
    }

    const sum = entries.reduce((acc, e) => acc + e.rating, 0);
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    entries.forEach((e) => {
      const s = Math.max(1, Math.min(5, Math.round(e.rating)));
      counts[s] = (counts[s] || 0) + 1;
    });

    return {
      total,
      average: sum / total,
      distribution: [5, 4, 3, 2, 1].map((star) => ({
        star,
        count: counts[star],
        pct: Math.round((counts[star] / total) * 100)
      }))
    };
  }, [entries]);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      if (filterRating !== 'all' && item.rating !== filterRating) return false;
      if (!q) return true;
      return (
        maskNameForPublic(item.name).toLowerCase().includes(q) ||
        item.instagram.toLowerCase().includes(q) ||
        item.feedback.toLowerCase().includes(q)
      );
    });
  }, [entries, filterRating, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterRating, searchQuery]);

  const paginatedEntries = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEntries.slice(start, start + pageSize);
  }, [filteredEntries, currentPage, pageSize]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    // Anti-Spam Layer 1: Honeypot Trap
    if (honeypot.trim() !== '') {
      setFormError(
        isEn
          ? 'Submission blocked by anti-spam protection.'
          : 'Pengiriman diblokir oleh sistem pengaman anti-spam.'
      );
      return;
    }

    // Anti-Spam Layer 2: Rate Limit / Cooldown check
    const remainingCooldown = getRemainingCooldownSeconds();
    if (remainingCooldown > 0) {
      setCooldownSec(remainingCooldown);
      setFormError(
        isEn
          ? `Please wait ${remainingCooldown} seconds before sending another review.`
          : `Mohon tunggu ${remainingCooldown} detik sebelum mengirim masukan berikutnya (anti-spam).`
      );
      return;
    }

    // Anti-Spam Layer 3: Minimum fill time check (bots submit instantly < 3s)
    const elapsedMs = Date.now() - formLoadedAtRef.current;
    if (elapsedMs < 3000) {
      setFormError(
        isEn
          ? 'Submission was too fast. Please review your input and verify the math question.'
          : 'Pengiriman terdeteksi terlalu cepat. Mohon periksa kembali isian Anda dan jawab verifikasi.'
      );
      refreshChallenge();
      return;
    }

    // Standard Field Validation
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const normalizedIg = normalizeInstagramHandle(instagram);
    const trimmedFeedback = feedback.trim();

    if (trimmedName.length < 2) {
      setFormError(
        isEn
          ? 'Please enter your name (at least 2 characters).'
          : 'Nama lengkap wajib diisi (minimal 2 karakter).'
      );
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setFormError(
        isEn
          ? 'Please enter a valid email address.'
          : 'Format alamat email tidak valid. Contoh: nama@email.com'
      );
      return;
    }

    if (normalizedIg && !isValidInstagramHandle(normalizedIg)) {
      setFormError(
        isEn
          ? 'Invalid Instagram username. Use only letters, numbers, dots, or underscores.'
          : 'Format akun Instagram tidak valid. Gunakan huruf, angka, titik (.), atau garis bawah (_).'
      );
      return;
    }

    if (rating < 1 || rating > 5) {
      setFormError(
        isEn
          ? 'Please select a star rating between 1 and 5.'
          : 'Silakan pilih penilaian bintang antara 1 hingga 5.'
      );
      return;
    }

    if (trimmedFeedback.length < 10) {
      setFormError(
        isEn
          ? 'Please write at least 10 characters for your feedback & suggestions.'
          : 'Kritik dan saran minimal 10 karakter agar masukan lebih jelas dan bermanfaat.'
      );
      return;
    }

    // Anti-Spam Layer 4: Content spam & duplicate check
    const spamReason = detectSpamContent(trimmedFeedback);
    if (spamReason) {
      setFormError(spamReason);
      return;
    }

    if (isDuplicateFeedback(trimmedEmail, trimmedFeedback)) {
      setFormError(
        isEn
          ? 'This exact feedback has already been submitted.'
          : 'Kritik dan saran yang sama persis sudah pernah Anda kirim sebelumnya.'
      );
      return;
    }

    // Anti-Spam Layer 5: Human Math CAPTCHA verification
    const parsedAnswer = Number(captchaInput.trim());
    if (captchaInput.trim() === '' || Number.isNaN(parsedAnswer) || parsedAnswer !== challenge.answer) {
      setFormError(
        isEn
          ? 'Incorrect anti-spam verification answer. Please try the new question.'
          : 'Jawaban verifikasi anti-spam salah. Silakan jawab soal baru di bawah ini.'
      );
      refreshChallenge();
      return;
    }

    // Save entry
    const created = addVisitorFeedback({
      name: trimmedName,
      email: trimmedEmail,
      instagram: normalizedIg,
      rating,
      feedback: trimmedFeedback
    });

    setEntries(getVisitorFeedbackList());
    setRecentlyAddedId(created.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === created.id ? null : prev));
    }, 6000);

    // Reset form & start anti-spam cooldown
    setName('');
    setEmail('');
    setInstagram('');
    setRating(5);
    setHoverRating(0);
    setFeedback('');
    setHoneypot('');
    refreshChallenge();
    formLoadedAtRef.current = Date.now();
    setCooldownSec(getRemainingCooldownSeconds());
    setFilterRating('all');
    setSearchQuery('');
    setCurrentPage(1);

    setSuccessMessage(
      isEn
        ? `Thank you! Your ${created.rating}-star rating and feedback have been published (displayed as ${maskNameForPublic(created.name)} for privacy).`
        : `Terima kasih! Penilaian ${created.rating} bintang serta kritik & saran Anda berhasil dikirim (nama ditampilkan sebagai ${maskNameForPublic(created.name)} demi privasi).`
    );
  };

  const handleToggleHelpful = (id: string) => {
    const { list } = toggleHelpfulVisitorFeedback(id);
    setEntries(list);
    setLikedIds(getLikedFeedbackIds());
  };

  const activeStarValue = hoverRating || rating;
  const activeStarLabel = isEn
    ? STAR_LABELS_EN[activeStarValue] || ''
    : STAR_LABELS_ID[activeStarValue] || '';

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'V';
    if (parts.length === 1) return (Array.from(parts[0])[0] || 'V').toUpperCase();
    const first = Array.from(parts[0])[0] || '';
    const second = Array.from(parts[1])[0] || '';
    return (first + second).toUpperCase() || 'V';
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-300">
      {/* Header Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07261b] via-[#051811] to-[#030d09] border border-emerald-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{isEn ? 'Visitor Guestbook & Reviews' : 'Menu Visitor · Buku Tamu & Ulasan'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-950/80 border border-teal-500/30 text-teal-300 text-[11px] font-semibold">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
                <span>{isEn ? 'Anti-Spam Protected' : 'Dilindungi Pengaman Anti-Spam'}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-brand tracking-tight">
              {isEn ? 'Share Your Experience & Feedback' : 'Suara Pengunjung, Rating & Masukan'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isEn
                ? 'Help us make this Indonesian mountaineering platform safer and more helpful. Leave your star rating, Instagram handle, and constructive feedback below.'
                : 'Bantu kami mengembangkan platform panduan keselamatan pendakian ini menjadi lebih lengkap dan bermanfaat. Berikan penilaian bintang, akun Instagram, serta kritik dan saran Anda.'}
            </p>
          </div>

          {/* Quick Rating Summary Pill */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 rounded-2xl bg-black/45 backdrop-blur-md border border-white/10 p-4 sm:p-5 shrink-0 self-start lg:self-center w-full sm:w-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-amber-400 font-mono leading-none">
                {ratingStats.average > 0 ? ratingStats.average.toFixed(1) : '0.0'}
              </div>
              <div className="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider">
                {isEn ? 'out of 5.0' : 'dari 5.0'}
              </div>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="space-y-1">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${
                      s <= Math.round(ratingStats.average)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>
              <div className="text-xs font-bold text-white">
                {ratingStats.total} {isEn ? 'Verified Visitors' : 'Ulasan Pengunjung'}
              </div>
              <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                <span>{isEn ? '100% Real Human Inputs' : 'Terverifikasi Manusia'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (5 cols): Interactive Visitor Feedback Form */}
        <div className="lg:col-span-5 rounded-3xl bg-[#061811]/95 border border-emerald-500/30 p-5 sm:p-6 shadow-2xl space-y-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-white font-brand">
                  {isEn ? 'Visitor Feedback Form' : 'Formulir Pengunjung'}
                </h2>
                <p className="text-[11px] text-slate-400">
                  {isEn ? 'Rate the app & write your suggestions' : 'Isi data singkat, rating bintang & masukan Anda'}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* ANTI-SPAM HONEYPOT (Hidden from real users, traps automated spam bots) */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-9999px',
                top: '-9999px',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
                opacity: 0,
                pointerEvents: 'none'
              }}
            >
              <label htmlFor="visitor-website-url">Website URL (Leave blank)</label>
              <input
                id="visitor-website-url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="new-password"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* 1. Nama */}
            <div>
              <label htmlFor="visitor-name" className="flex items-center justify-between text-xs font-bold text-slate-200 mb-1.5">
                <span>
                  {isEn ? 'Full Name' : 'Nama Lengkap'} <span className="text-rose-400">*</span>
                </span>
                <span className="text-[10px] font-normal text-slate-400 flex items-center gap-1">
                  <Lock className="h-2.5 w-2.5 text-emerald-400" />
                  {isEn ? 'Masked publicly (e.g. R***)' : 'Disamarkan (cth: R***)'}
                </span>
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-emerald-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="visitor-name"
                  type="text"
                  maxLength={80}
                  placeholder={isEn ? 'e.g. Budi Santoso' : 'Contoh: Budi Santoso'}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/40 transition-all"
                />
              </div>
            </div>

            {/* 2. Email */}
            <div>
              <label htmlFor="visitor-email" className="flex items-center justify-between text-xs font-bold text-slate-200 mb-1.5">
                <span>
                  {isEn ? 'Email Address' : 'Alamat Email'} <span className="text-rose-400">*</span>
                </span>
                <span className="text-[10px] font-normal text-slate-400 flex items-center gap-1">
                  <Lock className="h-2.5 w-2.5 text-emerald-400" />
                  {isEn ? 'Masked publicly' : 'Privasi terjaga'}
                </span>
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-emerald-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="visitor-email"
                  type="email"
                  maxLength={120}
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/40 transition-all"
                />
              </div>
            </div>

            {/* 3. Akun Instagram */}
            <div>
              <label htmlFor="visitor-instagram" className="flex items-center justify-between text-xs font-bold text-slate-200 mb-1.5">
                <span>{isEn ? 'Instagram Account' : 'Akun Instagram'}</span>
                <span className="text-[10px] font-normal text-slate-400">
                  {isEn ? 'Optional' : 'Opsional'}
                </span>
              </label>
              <div className="relative flex items-center">
                <Instagram className="h-4 w-4 text-pink-400 absolute left-3.5 pointer-events-none" />
                <span className="absolute left-9 text-xs font-bold text-slate-400 select-none pointer-events-none">@</span>
                <input
                  id="visitor-instagram"
                  type="text"
                  maxLength={60}
                  placeholder={isEn ? 'username_ig' : 'username_instagram'}
                  value={instagram}
                  onChange={(e) => {
                    setInstagram(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="w-full pl-13 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-pink-400/70 focus:ring-1 focus:ring-pink-400/30 transition-all"
                />
              </div>
            </div>

            {/* 4. Interactive Star Rating */}
            <div className="rounded-2xl bg-black/45 border border-amber-500/25 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-200">
                  {isEn ? 'Star Rating for This App' : 'Rate Bintang untuk Aplikasi Ini'}{' '}
                  <span className="text-rose-400">*</span>
                </label>
                <span className="text-xs font-black text-amber-300 bg-amber-950/70 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
                  {activeStarValue}/5 · {activeStarLabel}
                </span>
              </div>

              <div
                className="flex items-center justify-center gap-2 py-1"
                onMouseLeave={() => setHoverRating(0)}
                role="radiogroup"
                aria-label={isEn ? 'App star rating' : 'Penilaian bintang aplikasi'}
              >
                {[1, 2, 3, 4, 5].map((starValue) => {
                  const isFilled = starValue <= activeStarValue;
                  return (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      onMouseEnter={() => setHoverRating(starValue)}
                      aria-label={`${starValue} ${isEn ? 'stars' : 'bintang'}`}
                      aria-checked={rating === starValue}
                      role="radio"
                      className="p-1.5 rounded-xl transition-transform duration-150 hover:scale-125 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400/60"
                    >
                      <Star
                        className={`h-8 w-8 sm:h-9 sm:w-9 transition-colors ${
                          isFilled
                            ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                            : 'text-slate-600 hover:text-amber-300/60'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Kritik dan Saran */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="visitor-feedback" className="text-xs font-bold text-slate-200">
                  {isEn ? 'Feedback & Suggestions' : 'Kritik dan Saran'} <span className="text-rose-400">*</span>
                </label>
                <span
                  className={`text-[10px] font-mono ${
                    feedback.length > 720 ? 'text-amber-400 font-bold' : 'text-slate-400'
                  }`}
                >
                  {feedback.length}/800
                </span>
              </div>
              <textarea
                id="visitor-feedback"
                rows={4}
                maxLength={800}
                placeholder={
                  isEn
                    ? 'Write your honest review, missing mountain info, or feature ideas (min. 10 characters)...'
                    : 'Tuliskan ulasan, info gunung yang ingin ditambahkan, atau kritik & saran membangun (minimal 10 karakter)...'
                }
                value={feedback}
                onChange={(e) => {
                  setFeedback(e.target.value);
                  if (formError) setFormError(null);
                }}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/40 transition-all resize-none"
              />
            </div>

            {/* 6. Anti-Spam Verification Challenge */}
            <div className="rounded-2xl bg-emerald-950/40 border border-emerald-500/35 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>{isEn ? 'Anti-Spam Verification' : 'Verifikasi Pengaman Anti-Spam'}</span>
                </div>
                <button
                  type="button"
                  onClick={refreshChallenge}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-300 hover:text-emerald-300 bg-black/50 px-2 py-1 rounded-lg border border-white/10 transition-colors cursor-pointer"
                  title={isEn ? 'Generate new question' : 'Ganti soal baru'}
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>{isEn ? 'New' : 'Ganti Soal'}</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-3.5 py-2 rounded-xl bg-black/70 border border-emerald-500/40 font-mono text-sm font-black text-amber-300 tracking-wider select-none shrink-0">
                  {challenge.a} {challenge.operator} {challenge.b} = ?
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder={isEn ? 'Type answer...' : 'Hasil angka...'}
                  value={captchaInput}
                  onChange={(e) => {
                    const onlyDigits = e.target.value.replace(/[^0-9-]/g, '');
                    setCaptchaInput(onlyDigits);
                    if (formError) setFormError(null);
                  }}
                  className="flex-1 px-3 py-2 text-xs sm:text-sm font-mono font-bold rounded-xl bg-black/70 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
              </div>

              <p className="text-[10px] text-slate-400 leading-relaxed">
                {isEn
                  ? 'Protected by math challenge, hidden honeypot trap, duplicate filter, and 60s cooldown.'
                  : 'Dilindungi verifikasi hitung, jebakan bot honeypot, filter spam, dan jeda kirim 60 detik.'}
              </p>
            </div>

            {/* Error Alert */}
            {formError && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-950/85 border border-rose-500/50 text-rose-200 text-xs animate-in fade-in duration-150">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {/* Success Alert */}
            {successMessage && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/90 border border-emerald-400/60 text-emerald-200 text-xs animate-in fade-in duration-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={cooldownSec > 0}
              className={`w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider font-brand flex items-center justify-center gap-2 transition-all shadow-lg ${
                cooldownSec > 0
                  ? 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-emerald-950/70'
              }`}
            >
              {cooldownSec > 0 ? (
                <>
                  <Clock className="h-4 w-4" />
                  <span>
                    {isEn ? `Anti-Spam Cooldown (${cooldownSec}s)` : `Jeda Anti-Spam (${cooldownSec} dtk)`}
                  </span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{isEn ? 'Submit Rating & Feedback' : 'Kirim Rating & Masukan'}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN (7 cols): Rating Distribution & Interactive Visitor Feed */}
        <div className="lg:col-span-7 space-y-5">
          {/* Rating Distribution Card */}
          <div className="rounded-3xl bg-[#061811]/90 border border-white/10 p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-black uppercase tracking-wider text-emerald-400 font-brand flex items-center gap-2">
                <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                <span>{isEn ? 'Rating Breakdown' : 'Distribusi Penilaian Pengunjung'}</span>
              </h3>
              {filterRating !== 'all' && (
                <button
                  type="button"
                  onClick={() => setFilterRating('all')}
                  className="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                >
                  {isEn ? 'Show all ratings' : 'Tampilkan semua bintang'}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {ratingStats.distribution.map((row) => {
                const isSelected = filterRating === row.star;
                return (
                  <button
                    key={row.star}
                    type="button"
                    onClick={() => setFilterRating(isSelected ? 'all' : row.star)}
                    className={`w-full flex items-center gap-3 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/15 border border-amber-500/40'
                        : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span className="w-12 text-xs font-bold text-slate-200 flex items-center gap-1 shrink-0">
                      <span>{row.star}</span>
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-black/60 overflow-hidden border border-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-16 text-right text-[11px] font-mono text-slate-400 shrink-0">
                      {row.count} ({row.pct}%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Star Filter Toolbar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder={
                  isEn ? 'Search visitor name, Instagram, or review...' : 'Cari nama, akun IG, atau isi ulasan...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs rounded-xl bg-[#061811] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <Filter className="h-3.5 w-3.5 text-slate-400 shrink-0 mr-0.5 hidden sm:block" />
              {(['all', 5, 4, 3, 2, 1] as const).map((val) => {
                const active = filterRating === val;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() => setFilterRating(val)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                      active
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-[#061811] text-slate-300 border border-white/10 hover:border-emerald-500/40'
                    }`}
                  >
                    {val === 'all' ? (
                      <span>{isEn ? 'All' : 'Semua'}</span>
                    ) : (
                      <>
                        <span>{val}</span>
                        <Star className="h-2.5 w-2.5 text-amber-400 fill-amber-400" />
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visitor Entries List */}
          {filteredEntries.length === 0 ? (
            <div className="rounded-3xl bg-[#061811]/70 border border-white/10 p-10 text-center space-y-2">
              <MessageSquare className="h-10 w-10 text-slate-600 mx-auto" />
              <p className="text-sm font-bold text-slate-300">
                {isEn ? 'No matching visitor reviews found.' : 'Belum ada ulasan pengunjung yang sesuai.'}
              </p>
              <p className="text-xs text-slate-500">
                {isEn
                  ? 'Try resetting the filter or be the first to leave feedback!'
                  : 'Coba ubah filter pencarian atau jadilah yang pertama memberikan ulasan!'}
              </p>
            </div>
          ) : (
            <>
              <div id="visitor-feedback-list" className="space-y-3.5">
                {paginatedEntries.map((item) => {
                  const isLiked = likedIds.has(item.id);
                  const isJustAdded = recentlyAddedId === item.id;
                  const safeIg = normalizeInstagramHandle(item.instagram);
                  const hasValidIg = Boolean(safeIg && isValidInstagramHandle(safeIg));

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                        isJustAdded
                          ? 'bg-emerald-950/60 border-emerald-400 ring-2 ring-emerald-400/40 shadow-lg'
                          : 'bg-[#061811]/90 border-white/10 hover:border-emerald-500/30'
                      }`}
                    >
                      <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2.5 sm:gap-3">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600/30 to-teal-700/40 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-black text-xs font-brand shrink-0">
                          {getInitials(item.name)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-bold text-white truncate">
                              {maskNameForPublic(item.name)}
                            </h4>
                            {isJustAdded && (
                              <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full">
                                {isEn ? 'Just Posted' : 'Baru Dikirim'}
                              </span>
                            )}
                            {item.verifiedHuman && (
                              <span
                                className="inline-flex items-center gap-0.5 text-[10px] text-teal-300 bg-teal-950/80 border border-teal-500/30 px-1.5 py-0.2 rounded-full"
                                title={isEn ? 'Passed anti-spam check' : 'Lolos verifikasi anti-spam'}
                              >
                                <ShieldCheck className="h-2.5 w-2.5" />
                                <span>Verified</span>
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2 flex-wrap text-[11px] text-slate-400 mt-0.5">
                            {hasValidIg && (
                              <a
                                href={`https://instagram.com/${safeIg}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-pink-300 hover:text-pink-200 font-semibold transition-colors"
                              >
                                <Instagram className="h-3 w-3" />
                                <span>@{safeIg}</span>
                                <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                              </a>
                            )}
                            {hasValidIg && <span className="text-slate-600">•</span>}
                            <span className="font-mono text-[10px] text-slate-500">
                              {maskEmailForPublic(item.email)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Star Rating Pill */}
                      <div className="flex flex-col items-end shrink-0">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-3.5 w-3.5 ${
                                s <= item.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-500 mt-1 font-mono">
                          {new Date(item.createdAt).toLocaleDateString(isEn ? 'en-US' : 'id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                      {item.feedback}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-medium">
                        {isEn ? STAR_LABELS_EN[item.rating] : STAR_LABELS_ID[item.rating]}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleToggleHelpful(item.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                          isLiked
                            ? 'bg-emerald-900/60 text-emerald-300 border-emerald-500/50'
                            : 'bg-black/40 text-slate-400 hover:text-white border-white/10 hover:border-emerald-500/40'
                        }`}
                      >
                        <ThumbsUp className={`h-3 w-3 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{isEn ? 'Helpful' : 'Bermanfaat'}</span>
                        <span className="font-mono">({item.helpfulCount || 0})</span>
                      </button>
                    </div>
                    </article>
                  );
                })}
              </div>

              <Pagination
                currentPage={currentPage}
                totalItems={filteredEntries.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                pageSizeOptions={[5, 10, 15]}
                onPageSizeChange={setPageSize}
                theme="dark"
                itemLabel={isEn ? 'reviews' : 'ulasan'}
                scrollTargetId="visitor-feedback-list"
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};
