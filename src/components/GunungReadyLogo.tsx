import React, { useState, useEffect } from 'react';
import {
  LogoConfig,
  getLogoConfig,
  LOGO_CONFIG_UPDATED_EVENT,
  DEFAULT_EMBLEM_LOGO_PATH,
  DEFAULT_BADGE_LOGO_PATH,
  hexToRgba
} from '../utils/logoConfigStorage';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'horizontal' | 'stacked' | 'badge' | 'icon-only';
  theme?: 'light' | 'dark' | 'auto';
  showTagline?: boolean;
  taglineText?: string;
  className?: string;
  /** Optional live preview override used in Admin Logo Manager before saving */
  overrideConfig?: LogoConfig;
}

export const GunungReadyLogo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'horizontal',
  theme = 'auto',
  showTagline = true,
  taglineText,
  className = '',
  overrideConfig
}) => {
  const [storedConfig, setStoredConfig] = useState<LogoConfig>(() => getLogoConfig());

  useEffect(() => {
    if (overrideConfig) return;
    const handleCustomSync = () => setStoredConfig(getLogoConfig());
    const handleStorageSync = () => setStoredConfig(getLogoConfig(true));
    // Re-read in case IndexedDB hydrated right before effect attachment
    setStoredConfig(getLogoConfig());
    window.addEventListener(LOGO_CONFIG_UPDATED_EVENT, handleCustomSync);
    window.addEventListener('storage', handleStorageSync);
    return () => {
      window.removeEventListener(LOGO_CONFIG_UPDATED_EVENT, handleCustomSync);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, [overrideConfig]);

  const config = overrideConfig || storedConfig;

  // Sizing definitions - micro-proportioned subtitle
  const dimensions = {
    sm: {
      emblemPx: 38,
      title: 'text-[14px] sm:text-[15px]',
      tag: 'text-[4.5px] sm:text-[5.2px]',
      gap: 'gap-2',
      badgeSize: 'h-24 w-24 sm:h-28 sm:w-28',
      platePad: 'p-1',
      lockupPad: 'px-2.5 py-1.5'
    },
    md: {
      emblemPx: 46,
      title: 'text-[16px] sm:text-[18px]',
      tag: 'text-[5px] sm:text-[5.8px]',
      gap: 'gap-2.5',
      badgeSize: 'h-36 w-36 sm:h-44 sm:w-44',
      platePad: 'p-1.5',
      lockupPad: 'px-3 py-1.5'
    },
    lg: {
      emblemPx: 58,
      title: 'text-[20px] sm:text-[22px]',
      tag: 'text-[6px] sm:text-[7px]',
      gap: 'gap-3',
      badgeSize: 'h-48 w-48 sm:h-56 sm:w-56',
      platePad: 'p-2',
      lockupPad: 'px-3.5 py-2'
    },
    xl: {
      emblemPx: 74,
      title: 'text-[25px] sm:text-[28px]',
      tag: 'text-[7px] sm:text-[8px]',
      gap: 'gap-3.5',
      badgeSize: 'h-64 w-64 sm:h-72 sm:w-72',
      platePad: 'p-2.5',
      lockupPad: 'px-4 py-2.5'
    }
  };

  const dim = dimensions[size];
  const surfaceIsLight = theme === 'light';
  const surfaceIsDark = !surfaceIsLight;

  // Effective dark/light surface for text inside lockup when full-lockup plate overrides background
  const effectiveTextOnDark =
    config.safeScope === 'full-lockup' && config.safeMode === 'safe-plate-light'
      ? false
      : config.safeScope === 'full-lockup' && config.safeMode === 'safe-plate-dark'
        ? true
        : surfaceIsDark;

  const effectiveEmblemOnDark =
    config.safeMode === 'safe-plate-light'
      ? false
      : config.safeMode === 'safe-plate-dark'
        ? true
        : surfaceIsDark;

  const emblemSrc = config.logoUrl || DEFAULT_EMBLEM_LOGO_PATH;
  const badgeSrc = config.badgeLogoUrl || config.logoUrl || DEFAULT_BADGE_LOGO_PATH;

  const intensityMultiplier =
    config.effectIntensity === 'strong' ? 1.45 : config.effectIntensity === 'medium' ? 1 : 0.65;

  // Compute safe backing classes (Color-Safe on All Backgrounds)
  const getSafePlateClasses = (isFullLockup: boolean): string => {
    const shapeClass = config.frameShape === 'none' ? '' : config.frameShape;
    const padClass = isFullLockup ? dim.lockupPad : dim.platePad;

    switch (config.safeMode) {
      case 'safe-plate-light':
        return `${shapeClass} ${padClass} bg-white/95 border border-slate-200/95 shadow-[0_4px_16px_rgba(0,0,0,0.22)] ring-1 ring-black/5`;
      case 'safe-plate-dark':
        return `${shapeClass} ${padClass} bg-[#061811]/95 border border-emerald-400/35 shadow-[0_4px_18px_rgba(0,0,0,0.35)] ring-1 ring-white/10`;
      case 'glass-universal':
        return surfaceIsLight
          ? `${shapeClass} ${padClass} bg-slate-900/8 backdrop-blur-md border border-slate-900/15 shadow-sm ring-1 ring-white/60`
          : `${shapeClass} ${padClass} bg-white/12 backdrop-blur-md border border-white/25 shadow-[0_4px_20px_rgba(0,0,0,0.3)] ring-1 ring-black/20`;
      case 'adaptive-auto':
        return isFullLockup
          ? surfaceIsLight
            ? `${shapeClass} ${padClass} bg-slate-50/90 border border-slate-200/90 shadow-xs`
            : `${shapeClass} ${padClass} bg-black/35 backdrop-blur-sm border border-white/15 shadow-md`
          : surfaceIsLight
            ? `${shapeClass} ${padClass} bg-slate-900/[0.04] border border-slate-900/10`
            : `${shapeClass} ${padClass} bg-white/[0.07] border border-white/15`;
      case 'contrast-halo':
      case 'none':
      default:
        return '';
    }
  };

  // Compute image CSS filter combining Color-Safe Mode + Image Color Mode + Visual Effect
  const getImageFilterStyle = (): string => {
    const filters: string[] = [];

    // 1. Image color adaptation for solid black/white uploaded logos
    if (config.imageColorMode === 'auto-invert-on-dark' && effectiveEmblemOnDark) {
      filters.push('brightness(0) invert(1)');
    } else if (config.imageColorMode === 'auto-invert-on-light' && !effectiveEmblemOnDark) {
      filters.push('brightness(0)');
    } else if (config.imageColorMode === 'vivid-boost') {
      filters.push('contrast(1.12) saturate(1.2) brightness(1.04)');
    }

    // 2. Protective halo so transparent logos never vanish on any background
    if (config.safeMode === 'contrast-halo') {
      if (effectiveEmblemOnDark) {
        filters.push('drop-shadow(0 0 1.5px rgba(255,255,255,0.92))');
        filters.push('drop-shadow(0 2px 6px rgba(0,0,0,0.6))');
      } else {
        filters.push('drop-shadow(0 0 1.5px rgba(15,23,42,0.75))');
        filters.push('drop-shadow(0 2px 5px rgba(15,23,42,0.22))');
      }
    } else if (config.safeMode === 'adaptive-auto') {
      if (effectiveEmblemOnDark) {
        filters.push('drop-shadow(0 1px 4px rgba(0,0,0,0.55))');
        filters.push('drop-shadow(0 0 1px rgba(255,255,255,0.35))');
      } else {
        filters.push('drop-shadow(0 1px 3px rgba(15,23,42,0.28))');
      }
    }

    // 3. Selected visual effect
    if (config.effect === 'ambient-glow' || config.effect === 'pulse-aura') {
      const blurPx = Math.round(10 * intensityMultiplier);
      const alpha = Math.min(0.9, 0.55 * intensityMultiplier);
      filters.push(`drop-shadow(0 0 ${blurPx}px ${hexToRgba(config.effectColor, alpha)})`);
    } else if (config.effect === '3d-elevation') {
      const spread = Math.round(6 * intensityMultiplier);
      filters.push(`drop-shadow(0 ${Math.round(4 * intensityMultiplier)}px ${spread}px rgba(0,0,0,0.55))`);
      filters.push(`drop-shadow(0 0 ${Math.round(4 * intensityMultiplier)}px ${hexToRgba(config.effectColor, 0.35)})`);
    } else if (config.effect !== 'none') {
      filters.push('drop-shadow(0 2px 4px rgba(0,0,0,0.28))');
    }

    return filters.join(' ');
  };

  const effectWrapperClass =
    config.effect === 'float-gentle'
      ? 'animate-logo-float'
      : config.effect === 'hover-lift'
        ? 'transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3'
        : config.effect === '3d-elevation'
          ? 'transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5'
          : 'transition-transform duration-300 group-hover:scale-105';

  // Outline / contrast stroke style for typography
  const getTextStrokeStyle = (): React.CSSProperties => {
    if (!config.textStrokeEnabled) return {};
    const strokeWidth = size === 'sm' ? '0.6px' : size === 'lg' ? '1px' : size === 'xl' ? '1.3px' : '0.85px';
    if (effectiveTextOnDark) {
      return {
        WebkitTextStroke: `${strokeWidth} rgba(0,0,0,0.85)`,
        paintOrder: 'stroke fill'
      };
    }
    return {
      textShadow: '0 1px 0 rgba(255,255,255,0.85)'
    };
  };

  const textStrokeStyle = getTextStrokeStyle();

  // Compute safe wordmark colors so text NEVER blends into dark or light backgrounds
  const primaryWordmarkClass = config.autoSafeTextColor
    ? effectiveTextOnDark
      ? 'text-white'
      : 'text-slate-900'
    : 'text-white';

  const secondaryWordmarkClass = config.autoSafeTextColor
    ? effectiveTextOnDark
      ? 'text-[#EAB308]'
      : 'text-[#B47608]'
    : 'text-[#D49B24]';

  const taglineClass = config.autoSafeTextColor
    ? effectiveTextOnDark
      ? 'text-amber-300/90'
      : 'text-emerald-800/85'
    : effectiveTextOnDark
      ? 'text-amber-300/85'
      : 'text-stone-600';

  const scaledPx = Math.round(dim.emblemPx * config.logoScale);
  const emblemPlateClass = config.safeScope === 'emblem-only' ? getSafePlateClasses(false) : '';
  const lockupPlateClass = config.safeScope === 'full-lockup' ? getSafePlateClasses(true) : '';
  const imageFilter = getImageFilterStyle();

  const renderShimmerOverlay = () =>
    config.effect === 'shimmer-sweep' ? (
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <span
          className="animate-logo-shimmer absolute inset-y-0 w-1/2"
          style={{
            background: `linear-gradient(90deg, transparent, ${hexToRgba(
              '#ffffff',
              config.effectIntensity === 'strong' ? 0.65 : config.effectIntensity === 'medium' ? 0.45 : 0.3
            )}, transparent)`
          }}
        />
      </span>
    ) : null;

  const renderPulseAuraBackdrop = () =>
    config.effect === 'pulse-aura' ? (
      <span
        className="pointer-events-none absolute inset-0 rounded-full blur-md animate-logo-pulse-aura -z-0"
        style={{
          backgroundColor: hexToRgba(
            config.effectColor,
            config.effectIntensity === 'strong' ? 0.55 : config.effectIntensity === 'medium' ? 0.38 : 0.25
          )
        }}
      />
    ) : null;

  // Standalone Full Badge
  const FullLogoImage = (
    <div
      className={`relative shrink-0 flex items-center justify-center select-none overflow-hidden ${dim.badgeSize} ${getSafePlateClasses(
        false
      )} ${effectWrapperClass}`}
    >
      {renderPulseAuraBackdrop()}
      <img
        key={badgeSrc}
        src={badgeSrc}
        alt={`Logo ${config.brandPrimary} ${config.brandSecondary}`.trim()}
        className="relative z-10 w-full h-full object-contain"
        style={{ filter: imageFilter || undefined }}
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = DEFAULT_BADGE_LOGO_PATH;
          }
        }}
      />
      {renderShimmerOverlay()}
    </div>
  );

  // Compact Logo Emblem for Navbar / Footer / Mobile
  const CompactLogoEmblem = (
    <div
      className={`relative shrink-0 flex items-center justify-center select-none ${emblemPlateClass} ${effectWrapperClass}`}
      style={{
        width: `${scaledPx}px`,
        height: `${scaledPx}px`
      }}
    >
      {renderPulseAuraBackdrop()}
      <img
        key={emblemSrc}
        src={emblemSrc}
        alt={`Logo ${config.brandPrimary} ${config.brandSecondary}`.trim()}
        className="relative z-10 w-full h-full object-contain"
        style={{ filter: imageFilter || undefined }}
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = DEFAULT_EMBLEM_LOGO_PATH;
          }
        }}
      />
      {renderShimmerOverlay()}
    </div>
  );

  const effectiveShowTagline = showTagline && config.showTagline;
  const resolvedTagline = taglineText !== undefined ? taglineText : config.taglineText;

  // 1. Icon-Only Variant
  if (variant === 'icon-only') {
    return <div className={`inline-flex items-center group ${className}`}>{CompactLogoEmblem}</div>;
  }

  // 2. Badge Variant
  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center justify-center group cursor-pointer ${className}`}>
        {FullLogoImage}
      </div>
    );
  }

  // 3. Stacked Variant
  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center group cursor-pointer ${className}`}>
        {FullLogoImage}
      </div>
    );
  }

  // 4. Horizontal Layout (Navbar & Footer)
  return (
    <div
      className={`inline-flex items-center max-w-full min-w-0 ${dim.gap} group cursor-pointer text-left select-none relative overflow-hidden ${lockupPlateClass} ${className}`}
    >
      {CompactLogoEmblem}

      {config.showBrandText && (config.brandPrimary || config.brandSecondary) && (
        <div className="flex flex-col justify-center relative z-10 min-w-0">
          <div
            className={`${dim.title} font-['Outfit',_'Plus_Jakarta_Sans',_sans-serif] font-black tracking-[-0.01em] uppercase leading-none flex items-baseline flex-wrap`}
          >
            {config.brandPrimary && (
              <span className={`${primaryWordmarkClass} select-none font-black truncate max-w-full`} style={textStrokeStyle}>
                {config.brandPrimary}
              </span>
            )}
            {config.brandSecondary && (
              <span
                className={`${secondaryWordmarkClass} ${config.brandPrimary ? 'ml-1.5' : ''} select-none font-black truncate max-w-full`}
                style={textStrokeStyle}
              >
                {config.brandSecondary}
              </span>
            )}
          </div>

          {effectiveShowTagline && resolvedTagline && (
            <p
              className={`mt-1 font-['Outfit',_'Plus_Jakarta_Sans',_sans-serif] font-semibold uppercase ${taglineClass} leading-none ${dim.tag} tracking-[0.12em] sm:tracking-[0.19em] truncate max-w-full`}
            >
              {resolvedTagline}
            </p>
          )}
        </div>
      )}

      {config.safeScope === 'full-lockup' && renderShimmerOverlay()}
    </div>
  );
};
