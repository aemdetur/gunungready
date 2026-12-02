import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Compass,
  Mountain,
  ShieldCheck,
  Flame,
  Camera,
  Backpack,
  Map as MapIcon,
  Heart,
  BookOpen,
  Calculator,
  Bell,
  CheckCircle2,
  Circle,
  RotateCcw,
  Lightbulb,
  ListChecks,
  Layers
} from 'lucide-react';
import {
  CustomFeatureModule,
  CustomFeatureIconKey,
  CustomFeatureAccent
} from '../utils/featureFlagsStorage';

export const CustomFeatureIcon: React.FC<{
  icon: CustomFeatureIconKey;
  className?: string;
}> = ({ icon, className = 'h-4 w-4' }) => {
  switch (icon) {
    case 'compass':
      return <Compass className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'backpack':
      return <Backpack className={className} />;
    case 'map':
      return <MapIcon className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'bell':
      return <Bell className={className} />;
    case 'sparkles':
    default:
      return <Sparkles className={className} />;
  }
};

const ACCENT_STYLES: Record<
  CustomFeatureAccent,
  {
    heroBorder: string;
    badgeBg: string;
    iconText: string;
    progressBar: string;
    stepBg: string;
    tipBorder: string;
  }
> = {
  emerald: {
    heroBorder: 'border-emerald-500/35',
    badgeBg: 'bg-emerald-950/90 border-emerald-500/40 text-emerald-300',
    iconText: 'text-emerald-400',
    progressBar: 'from-emerald-500 to-teal-400',
    stepBg: 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300',
    tipBorder: 'border-emerald-500/35 bg-emerald-950/35'
  },
  amber: {
    heroBorder: 'border-amber-500/35',
    badgeBg: 'bg-amber-950/90 border-amber-500/40 text-amber-300',
    iconText: 'text-amber-400',
    progressBar: 'from-amber-500 to-yellow-400',
    stepBg: 'bg-amber-500/20 border-amber-400/40 text-amber-300',
    tipBorder: 'border-amber-500/35 bg-amber-950/35'
  },
  sky: {
    heroBorder: 'border-sky-500/35',
    badgeBg: 'bg-sky-950/90 border-sky-500/40 text-sky-300',
    iconText: 'text-sky-400',
    progressBar: 'from-sky-500 to-cyan-400',
    stepBg: 'bg-sky-500/20 border-sky-400/40 text-sky-300',
    tipBorder: 'border-sky-500/35 bg-sky-950/35'
  },
  purple: {
    heroBorder: 'border-purple-500/35',
    badgeBg: 'bg-purple-950/90 border-purple-500/40 text-purple-300',
    iconText: 'text-purple-400',
    progressBar: 'from-purple-500 to-fuchsia-400',
    stepBg: 'bg-purple-500/20 border-purple-400/40 text-purple-300',
    tipBorder: 'border-purple-500/35 bg-purple-950/35'
  },
  rose: {
    heroBorder: 'border-rose-500/35',
    badgeBg: 'bg-rose-950/90 border-rose-500/40 text-rose-300',
    iconText: 'text-rose-400',
    progressBar: 'from-rose-500 to-orange-400',
    stepBg: 'bg-rose-500/20 border-rose-400/40 text-rose-300',
    tipBorder: 'border-rose-500/35 bg-rose-950/35'
  },
  teal: {
    heroBorder: 'border-teal-500/35',
    badgeBg: 'bg-teal-950/90 border-teal-500/40 text-teal-300',
    iconText: 'text-teal-400',
    progressBar: 'from-teal-500 to-emerald-400',
    stepBg: 'bg-teal-500/20 border-teal-400/40 text-teal-300',
    tipBorder: 'border-teal-500/35 bg-teal-950/35'
  }
};

interface CustomFeaturePageProps {
  feature: CustomFeatureModule;
}

export const CustomFeaturePage: React.FC<CustomFeaturePageProps> = ({ feature }) => {
  const accent = ACCENT_STYLES[feature.accentColor] || ACCENT_STYLES.emerald;
  const storageKey = `gunungready_cf_check_${feature.id}`;

  const [checkedKeys, setCheckedKeys] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setCheckedKeys(raw ? JSON.parse(raw) : {});
    } catch {
      setCheckedKeys({});
    }
  }, [storageKey]);

  const toggleCheck = (itemKey: string) => {
    setCheckedKeys((prev) => {
      const next = { ...prev, [itemKey]: !prev[itemKey] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const resetBlockChecklist = (blockIdx: number) => {
    setCheckedKeys((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${blockIdx}:`)) delete next[k];
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07261b] via-[#051811] to-[#030d09] border ${accent.heroBorder} p-6 sm:p-8 shadow-2xl`}
      >
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${accent.badgeBg}`}
            >
              <CustomFeatureIcon icon={feature.icon} className="h-3.5 w-3.5" />
              <span>{feature.menuTitle}</span>
            </span>
            {feature.badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                {feature.badge}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-brand tracking-tight">
            {feature.heroTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{feature.heroSubtitle}</p>
        </div>
      </div>

      {/* Dynamic Interactive Content Blocks */}
      <div className="space-y-6">
        {feature.blocks.map((block, bIdx) => {
          if (block.type === 'checklist') {
            const total = block.items.length || 1;
            const done = block.items.filter((_, iIdx) => Boolean(checkedKeys[`${bIdx}:${iIdx}`])).length;
            const pct = Math.round((done / total) * 100);

            return (
              <div
                key={bIdx}
                className="rounded-3xl bg-[#061811]/95 border border-white/10 p-5 sm:p-6 space-y-4 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ListChecks className={`h-5 w-5 ${accent.iconText}`} />
                    <h2 className="text-base sm:text-lg font-black text-white font-brand">{block.title}</h2>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {done}/{block.items.length} ({pct}%)
                    </span>
                    {done > 0 && (
                      <button
                        type="button"
                        onClick={() => resetBlockChecklist(bIdx)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white bg-white/5 px-2.5 py-1 rounded-lg border border-white/10 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full rounded-full bg-black/60 overflow-hidden border border-white/5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${accent.progressBar} transition-all duration-300`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {block.items.map((item, iIdx) => {
                    const key = `${bIdx}:${iIdx}`;
                    const checked = Boolean(checkedKeys[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleCheck(key)}
                        className={`text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                          checked
                            ? 'bg-emerald-950/60 border-emerald-500/45 text-emerald-100'
                            : 'bg-black/40 border-white/10 hover:border-white/25 text-slate-200'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs sm:text-sm font-bold ${checked ? 'line-through opacity-80' : 'text-white'}`}>
                              {item.title}
                            </span>
                            {item.tag && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          {item.detail && (
                            <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-relaxed">
                              {item.detail}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }

          if (block.type === 'steps') {
            return (
              <div
                key={bIdx}
                className="rounded-3xl bg-[#061811]/95 border border-white/10 p-5 sm:p-6 space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <Layers className={`h-5 w-5 ${accent.iconText}`} />
                  <h2 className="text-base sm:text-lg font-black text-white font-brand">{block.title}</h2>
                </div>
                <div className="space-y-3">
                  {block.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-black/40 border border-white/10"
                    >
                      <div
                        className={`h-8 w-8 rounded-xl border font-mono font-black text-xs flex items-center justify-center shrink-0 ${accent.stepBg}`}
                      >
                        {iIdx + 1}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-xs sm:text-sm font-extrabold text-white">{item.title}</h3>
                          {item.tag && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          if (block.type === 'tips') {
            return (
              <div
                key={bIdx}
                className={`rounded-3xl border p-5 sm:p-6 space-y-3.5 shadow-xl ${accent.tipBorder}`}
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className={`h-5 w-5 ${accent.iconText}`} />
                  <h2 className="text-base sm:text-lg font-black text-white font-brand">{block.title}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {block.items.map((item, iIdx) => (
                    <div key={iIdx} className="rounded-2xl bg-black/45 border border-white/10 p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-bold text-white">{item.title}</h3>
                        {item.tag && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-slate-300 shrink-0">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          // Default: 'cards'
          return (
            <div
              key={bIdx}
              className="rounded-3xl bg-[#061811]/95 border border-white/10 p-5 sm:p-6 space-y-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <CustomFeatureIcon icon={feature.icon} className={`h-5 w-5 ${accent.iconText}`} />
                <h2 className="text-base sm:text-lg font-black text-white font-brand">{block.title}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {block.items.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="rounded-2xl bg-black/45 border border-white/10 hover:border-emerald-500/35 p-4 space-y-2 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-white leading-snug">{item.title}</h3>
                      {item.tag && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-200 shrink-0">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
