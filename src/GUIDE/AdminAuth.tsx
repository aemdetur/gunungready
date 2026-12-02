import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ShieldAlert, ArrowLeft, Mountain, CheckCircle2 } from 'lucide-react';

interface AdminAuthProps {
  onSuccess: () => void;
  onExit: () => void;
}

export const AdminAuth: React.FC<AdminAuthProps> = ({ onSuccess, onExit }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    // Verify credentials according to requirements:
    // User: adminguide
    // Password: Admin@123
    setTimeout(() => {
      if (username.trim() === 'adminguide' && password === 'Admin@123') {
        try {
          sessionStorage.setItem('gunungready_guide_auth', 'true');
        } catch {}
        onSuccess();
      } else {
        setErrorMsg('Username atau Password Admin salah! Periksa kembali kredensial Anda.');
        setIsSubmitting(false);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Mountain Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/40 via-slate-950 to-black pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Back Link */}
        <button
          onClick={onExit}
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Kembali ke Beranda Publik GunungReady</span>
        </button>

        {/* Auth Card */}
        <div className="rounded-3xl border border-emerald-500/30 bg-slate-900/90 backdrop-blur-xl p-7 sm:p-8 shadow-2xl shadow-emerald-950/50">
          {/* Logo & Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-slate-950 font-black shadow-lg shadow-emerald-900/50 mb-3">
              <Mountain className="h-8 w-8 stroke-[2.2]" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[11px] font-mono font-bold text-emerald-300 uppercase tracking-widest mb-1.5">
              Portal Admin GUIDE
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight font-brand">
              GunungReady Control Center
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
              Masuk untuk mengelola data operasional gunung, tektok, ransel, dan soal audit kesiapan.
            </p>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/70 p-3 text-xs text-rose-200 animate-shake">
              <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Username Admin
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4 text-emerald-400" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Masukkan username admin..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all font-mono"
                  autoComplete="username"
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Password Admin
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4 text-emerald-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Masukkan password admin..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 pl-10 pr-10 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all font-mono"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 py-3 text-sm font-black text-slate-950 shadow-lg shadow-emerald-950/60 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 font-brand uppercase tracking-wider"
            >
              {isSubmitting ? (
                <span>Memverifikasi...</span>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-slate-950 stroke-[2.5]" />
                  <span>Masuk ke Dashboard GUIDE</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Help Card */}
          <div className="mt-6 pt-5 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
            <div className="font-semibold text-slate-300">Catatan Akses Dashboard:</div>
            <div className="text-slate-400 flex items-center justify-between">
              <span>Username Default:</span>
              <code className="text-emerald-300 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                adminguide
              </code>
            </div>
            <div className="text-slate-400 flex items-center justify-between">
              <span>Password Default:</span>
              <code className="text-emerald-300 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                Admin@123
              </code>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 text-center text-[11px] text-slate-400">
          GunungReady Guide Platform · Rute Khusus Pengelola & Pengurus Jalur
        </div>
      </div>
    </div>
  );
};
