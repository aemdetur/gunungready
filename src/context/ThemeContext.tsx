import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ThemeConfig,
  ThemeColors,
  ThemeTypography,
  HeadingFontOption,
  BodyFontOption,
  HeadingWeightOption,
  DEFAULT_THEME_CONFIG,
  THEME_PRESETS,
  loadThemeConfig,
  saveThemeConfig,
  hexToRgb,
  lightenColor,
  darkenColor
} from '../data/themeData';

export interface ThemeContextType {
  themeConfig: ThemeConfig;
  activePresetId: string;
  isCustom: boolean;
  colors: ThemeColors;
  typography: ThemeTypography;
  isThemeDrawerOpen: boolean;
  openThemeDrawer: () => void;
  closeThemeDrawer: () => void;
  toggleThemeDrawer: () => void;
  selectPreset: (presetId: string) => void;
  setCustomColor: (key: keyof ThemeColors, value: string) => void;
  setHeadingFont: (font: HeadingFontOption) => void;
  setBodyFont: (font: BodyFontOption) => void;
  setFontSizeScale: (scale: number) => void;
  setHeadingWeight: (weight: HeadingWeightOption) => void;
  resetToDefaultTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function generateThemeStyle(config: ThemeConfig): string {
  const { colors, typography } = config;
  const primaryRgb = hexToRgb(colors.primary);
  const accentRgb = hexToRgb(colors.accent);

  const primary300 = lightenColor(colors.primary, 35);
  const primary400 = lightenColor(colors.primary, 18);
  const primary500 = colors.primary;
  const primary600 = darkenColor(colors.primary, 15);
  const primary700 = darkenColor(colors.primary, 30);
  const primary800 = darkenColor(colors.primary, 48);
  const primary900 = darkenColor(colors.primary, 65);
  const primary950 = darkenColor(colors.primary, 82);

  const accent300 = lightenColor(colors.accent, 30);
  const accent400 = lightenColor(colors.accent, 15);
  const accent500 = colors.accent;
  const accent600 = darkenColor(colors.accent, 15);
  const accent950 = darkenColor(colors.accent, 80);

  return `
    :root {
      --theme-primary: ${primary500};
      --theme-primary-rgb: ${primaryRgb};
      --theme-accent: ${accent500};
      --theme-accent-rgb: ${accentRgb};
      --theme-highlight: ${colors.highlight};
      --theme-bg-main: ${colors.bgMain};
      --theme-bg-card: ${colors.bgCard};
      --theme-bg-card-hover: ${colors.bgCardHover};
      --theme-border: ${colors.borderColor};
      --theme-text-primary: ${colors.textPrimary};
      --theme-text-muted: ${colors.textMuted};
      --theme-font-heading: '${typography.headingFont}', sans-serif;
      --theme-font-body: '${typography.bodyFont}', sans-serif;
      --theme-font-scale: ${typography.fontSizeScale};
      --theme-heading-weight: ${typography.headingWeight};

      /* Tailwind CSS v4 variables */
      --color-emerald-200: ${lightenColor(colors.primary, 50)};
      --color-emerald-300: ${primary300};
      --color-emerald-400: ${primary400};
      --color-emerald-500: ${primary500};
      --color-emerald-600: ${primary600};
      --color-emerald-700: ${primary700};
      --color-emerald-800: ${primary800};
      --color-emerald-900: ${primary900};
      --color-emerald-950: ${primary950};

      --color-teal-300: ${accent300};
      --color-teal-400: ${accent400};
      --color-teal-500: ${accent500};
      --color-teal-600: ${accent600};
      --color-teal-950: ${accent950};
    }

    /* Base Body & Layout */
    html, body {
      background-color: ${colors.bgMain} !important;
      color: ${colors.textPrimary} !important;
      font-family: '${typography.bodyFont}', sans-serif !important;
      font-size: calc(16px * ${typography.fontSizeScale}) !important;
    }

    /* Headings */
    h1, h2, h3, h4, h5, h6, .font-brand {
      font-family: '${typography.headingFont}', sans-serif !important;
      font-weight: ${typography.headingWeight} !important;
    }

    /* Background overrides: Main Background */
    .bg-slate-900,
    .bg-slate-950,
    [class*="bg-[#020b07]"],
    [class*="bg-[#040e0a]"],
    [class*="bg-[#030d08]"],
    [class*="bg-[#040e09]"],
    [class*="bg-[#030e09]"],
    [class*="bg-[#061811]"],
    [class*="bg-[#05140e]"],
    [class*="bg-[#03130d]"] {
      background-color: ${colors.bgMain} !important;
    }

    /* Background overrides: Cards & Panels */
    [class*="bg-[#071913]"],
    [class*="bg-[#061812]"],
    [class*="bg-[#041710]"],
    [class*="bg-[#071a14]"],
    [class*="bg-[#0b1a14]"] {
      background-color: ${colors.bgCard} !important;
    }

    /* Hover state for cards */
    [class*="hover:bg-[#0a291d]"]:hover,
    [class*="hover:bg-emerald-950"]:hover {
      background-color: ${colors.bgCardHover} !important;
    }

    /* Primary Color text overrides */
    .text-emerald-300,
    .text-emerald-400,
    .text-emerald-500,
    .text-teal-300,
    .text-teal-400,
    .text-teal-500 {
      color: ${colors.primary} !important;
    }

    /* Primary Background overrides */
    .bg-emerald-500,
    .bg-emerald-600,
    .bg-teal-500 {
      background-color: ${colors.primary} !important;
    }

    /* Badges & Semi-transparent highlights */
    .bg-emerald-950,
    [class*="bg-emerald-950"] {
      background-color: rgba(${primaryRgb}, 0.18) !important;
    }

    [class*="bg-emerald-500/"] {
      background-color: rgba(${primaryRgb}, 0.22) !important;
    }

    [class*="bg-teal-950"] {
      background-color: rgba(${accentRgb}, 0.18) !important;
    }

    [class*="bg-teal-500/"] {
      background-color: rgba(${accentRgb}, 0.22) !important;
    }

    /* Gradient CTAs */
    [class*="from-emerald-500"],
    [class*="from-emerald-600"] {
      --tw-gradient-from: ${colors.primary} !important;
      --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important;
    }

    [class*="to-teal-500"],
    [class*="to-teal-600"],
    [class*="to-emerald-600"] {
      --tw-gradient-to: ${colors.accent} !important;
    }

    [class*="via-teal-500"],
    [class*="via-teal-600"] {
      --tw-gradient-via: ${colors.accent} !important;
    }

    /* Borders */
    [class*="border-emerald-500"],
    [class*="border-emerald-600"],
    [class*="border-teal-500"],
    [class*="border-emerald-950"] {
      border-color: ${colors.borderColor} !important;
    }

    /* Selection and scrollbar */
    ::selection {
      background-color: ${colors.primary} !important;
      color: #020b07 !important;
    }

    ::-webkit-scrollbar-thumb {
      background-color: ${colors.primary} !important;
    }
    ::-webkit-scrollbar-track {
      background-color: ${colors.bgMain} !important;
    }
  `;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(() => loadThemeConfig());
  const [isThemeDrawerOpen, setIsThemeDrawerOpen] = useState(false);

  // Apply CSS variables and dynamic stylesheet
  const applyThemeVariables = useCallback((config: ThemeConfig) => {
    try {
      const root = document.documentElement;
      const { colors, typography } = config;

      // Color variables
      root.style.setProperty('--theme-primary', colors.primary);
      root.style.setProperty('--theme-primary-rgb', hexToRgb(colors.primary));
      root.style.setProperty('--theme-accent', colors.accent);
      root.style.setProperty('--theme-accent-rgb', hexToRgb(colors.accent));
      root.style.setProperty('--theme-highlight', colors.highlight);
      root.style.setProperty('--theme-bg-main', colors.bgMain);
      root.style.setProperty('--theme-bg-card', colors.bgCard);
      root.style.setProperty('--theme-bg-card-hover', colors.bgCardHover);
      root.style.setProperty('--theme-border', colors.borderColor);
      root.style.setProperty('--theme-text-primary', colors.textPrimary);
      root.style.setProperty('--theme-text-muted', colors.textMuted);

      // Typography variables
      root.style.setProperty('--theme-font-heading', `'${typography.headingFont}', sans-serif`);
      root.style.setProperty('--theme-font-body', `'${typography.bodyFont}', sans-serif`);
      root.style.setProperty('--theme-font-scale', `${typography.fontSizeScale}`);
      root.style.setProperty('--theme-heading-weight', `${typography.headingWeight}`);

      // Data attributes for targeted CSS
      root.setAttribute('data-theme-preset', config.activePresetId);
      root.setAttribute('data-theme-custom', config.isCustom ? 'true' : 'false');

      // Inject / update dynamic style block in head
      const STYLE_ID = 'gunungready-theme-dynamic-styles';
      let styleEl = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ID;
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = generateThemeStyle(config);
    } catch (err) {
      console.error('Failed to apply theme variables:', err);
    }
  }, []);

  const isFirstThemeRenderRef = React.useRef(true);

  // Sync on mount and updates
  useEffect(() => {
    applyThemeVariables(themeConfig);
    if (isFirstThemeRenderRef.current) {
      isFirstThemeRenderRef.current = false;
      return;
    }
    saveThemeConfig(themeConfig);
  }, [themeConfig, applyThemeVariables]);

  const selectPreset = (presetId: string) => {
    const preset = THEME_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    setThemeConfig(prev => ({
      activePresetId: preset.id,
      isCustom: false,
      colors: { ...preset.colors },
      typography: {
        ...preset.typography,
        // preserve user's font scale preference if set
        fontSizeScale: prev.typography.fontSizeScale
      }
    }));
  };

  const setCustomColor = (key: keyof ThemeColors, value: string) => {
    setThemeConfig(prev => {
      const newColors = { ...prev.colors, [key]: value };
      // auto-adjust border color if primary changed
      if (key === 'primary') {
        const rgb = hexToRgb(value);
        newColors.borderColor = `rgba(${rgb}, 0.28)`;
      }
      return {
        ...prev,
        isCustom: true,
        colors: newColors
      };
    });
  };

  const setHeadingFont = (font: HeadingFontOption) => {
    setThemeConfig(prev => ({
      ...prev,
      isCustom: true,
      typography: {
        ...prev.typography,
        headingFont: font
      }
    }));
  };

  const setBodyFont = (font: BodyFontOption) => {
    setThemeConfig(prev => ({
      ...prev,
      isCustom: true,
      typography: {
        ...prev.typography,
        bodyFont: font
      }
    }));
  };

  const setFontSizeScale = (scale: number) => {
    setThemeConfig(prev => ({
      ...prev,
      isCustom: true,
      typography: {
        ...prev.typography,
        fontSizeScale: scale
      }
    }));
  };

  const setHeadingWeight = (weight: HeadingWeightOption) => {
    setThemeConfig(prev => ({
      ...prev,
      isCustom: true,
      typography: {
        ...prev.typography,
        headingWeight: weight
      }
    }));
  };

  const resetToDefaultTheme = () => {
    setThemeConfig(DEFAULT_THEME_CONFIG);
  };

  return (
    <ThemeContext.Provider
      value={{
        themeConfig,
        activePresetId: themeConfig.activePresetId,
        isCustom: themeConfig.isCustom,
        colors: themeConfig.colors,
        typography: themeConfig.typography,
        isThemeDrawerOpen,
        openThemeDrawer: () => setIsThemeDrawerOpen(true),
        closeThemeDrawer: () => setIsThemeDrawerOpen(false),
        toggleThemeDrawer: () => setIsThemeDrawerOpen(prev => !prev),
        selectPreset,
        setCustomColor,
        setHeadingFont,
        setBodyFont,
        setFontSizeScale,
        setHeadingWeight,
        resetToDefaultTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
