import React from 'react';
import { SocialMediaPlatformKey } from '../utils/socialMediaStorage';

interface SocialBrandIconProps {
  platform: SocialMediaPlatformKey;
  className?: string;
}

export const SOCIAL_PLATFORM_META: Record<
  SocialMediaPlatformKey,
  {
    name: string;
    placeholderHandle: string;
    placeholderUrl: string;
    adminBadgeClass: string;
    footerPillClass: string;
    footerIconBgClass: string;
  }
> = {
  instagram: {
    name: 'Instagram',
    placeholderHandle: '@gunungready.id',
    placeholderUrl: 'https://instagram.com/gunungready.id',
    adminBadgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    footerPillClass: 'hover:border-pink-400 hover:bg-pink-50/80 hover:text-pink-700',
    footerIconBgClass: 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white'
  },
  facebook: {
    name: 'Facebook',
    placeholderHandle: 'GunungReady Indonesia',
    placeholderUrl: 'https://facebook.com/gunungready.id',
    adminBadgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    footerPillClass: 'hover:border-blue-400 hover:bg-blue-50/80 hover:text-blue-700',
    footerIconBgClass: 'bg-blue-600 text-white'
  },
  tiktok: {
    name: 'TikTok',
    placeholderHandle: '@gunungready.id',
    placeholderUrl: 'https://tiktok.com/@gunungready.id',
    adminBadgeClass: 'bg-cyan-500/15 text-cyan-200 border-cyan-500/30',
    footerPillClass: 'hover:border-slate-800 hover:bg-slate-100 hover:text-slate-950',
    footerIconBgClass: 'bg-slate-900 text-white'
  },
  x: {
    name: 'X (Twitter)',
    placeholderHandle: '@gunungready_id',
    placeholderUrl: 'https://x.com/gunungready_id',
    adminBadgeClass: 'bg-slate-500/20 text-slate-200 border-slate-500/40',
    footerPillClass: 'hover:border-slate-700 hover:bg-slate-100 hover:text-slate-950',
    footerIconBgClass: 'bg-black text-white'
  },
  youtube: {
    name: 'YouTube',
    placeholderHandle: 'GunungReady Official',
    placeholderUrl: 'https://youtube.com/@gunungready',
    adminBadgeClass: 'bg-red-500/15 text-red-300 border-red-500/30',
    footerPillClass: 'hover:border-red-400 hover:bg-red-50/80 hover:text-red-700',
    footerIconBgClass: 'bg-red-600 text-white'
  },
  threads: {
    name: 'Threads',
    placeholderHandle: '@gunungready.id',
    placeholderUrl: 'https://threads.net/@gunungready.id',
    adminBadgeClass: 'bg-zinc-500/20 text-zinc-200 border-zinc-500/40',
    footerPillClass: 'hover:border-zinc-700 hover:bg-zinc-100 hover:text-zinc-950',
    footerIconBgClass: 'bg-zinc-900 text-white'
  },
  whatsapp: {
    name: 'WhatsApp',
    placeholderHandle: 'Saluran Info Gunung',
    placeholderUrl: 'https://whatsapp.com/channel/... atau 62812...',
    adminBadgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    footerPillClass: 'hover:border-emerald-400 hover:bg-emerald-50/80 hover:text-emerald-700',
    footerIconBgClass: 'bg-emerald-500 text-white'
  },
  telegram: {
    name: 'Telegram',
    placeholderHandle: '@gunungready_info',
    placeholderUrl: 'https://t.me/gunungready_info',
    adminBadgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    footerPillClass: 'hover:border-sky-400 hover:bg-sky-50/80 hover:text-sky-700',
    footerIconBgClass: 'bg-sky-500 text-white'
  },
  website: {
    name: 'Tautan / Lainnya',
    placeholderHandle: 'Komunitas / Portal',
    placeholderUrl: 'https://...',
    adminBadgeClass: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    footerPillClass: 'hover:border-teal-400 hover:bg-teal-50/80 hover:text-teal-700',
    footerIconBgClass: 'bg-teal-600 text-white'
  }
};

export const SocialBrandIcon: React.FC<SocialBrandIconProps> = ({ platform, className = 'h-4 w-4' }) => {
  switch (platform) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-3.2 5.9" />
          <path d="M16 12a4 4 0 1 0-4 4c1.5 0 2.8-.7 3.5-2 .5-1 .5-2.5.5-4" />
          <path d="M12 12.5c0-1.5 1-2.5 2.5-2.5" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.999 4.483-9.999 9.998 0 1.763.462 3.486 1.339 5.004L2 22l5.126-1.344a9.956 9.956 0 0 0 4.905 1.288h.004c5.515 0 9.998-4.484 9.998-9.999C22.033 6.483 17.547 2 12.031 2zm5.826 14.122c-.246.693-1.434 1.324-1.992 1.404-.51.073-1.158.105-1.87-.12-.43-.137-.983-.32-1.693-.627-2.98-1.286-4.926-4.294-5.075-4.492-.148-.198-1.211-1.612-1.211-3.076 0-1.464.767-2.183 1.039-2.48.272-.298.594-.372.792-.372.198 0 .396.002.569.01.183.009.428-.07.67.512.248.595.842 2.058.916 2.207.074.149.124.322.025.52-.099.198-.149.322-.297.495-.149.174-.313.388-.446.52-.149.149-.304.31-.131.608.174.298.771 1.272 1.656 2.061 1.138 1.015 2.098 1.33 2.395 1.479.298.149.471.124.644-.074.174-.198.743-.867.941-1.164.198-.298.396-.248.669-.149.272.099 1.734.818 2.031.967.298.148.496.223.57.347.075.124.075.718-.171 1.411z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      );
    case 'website':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      );
  }
};
