import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Mountain as MountainIcon } from 'lucide-react';
import { getCustomPhoto } from '../GUIDE/DataContext';

interface MountainCardImageProps {
  src?: string;
  mountainId?: string;
  alt: string;
  mountainName?: string;
  elevation?: number;
  className?: string;
  aspectRatioClass?: string;
}

export const MountainCardImage: React.FC<MountainCardImageProps> = ({
  src,
  mountainId,
  alt,
  mountainName,
  elevation,
  className = 'h-full w-full object-cover object-center',
  aspectRatioClass = 'h-48 w-full'
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  // Normalize mountain key by stripping 'gunung-' prefix and '-tektok' suffixes
  const cleanKey = useMemo(() => {
    return (mountainId || '')
      .replace(/^gunung-/, '')
      .replace(/-tektok.*$/, '')
      .replace(/-selo.*$/, '')
      .replace(/-putri.*$/, '')
      .trim()
      .toLowerCase();
  }, [mountainId]);

  // Reactive state for uploaded or preloaded photos
  const [livePhoto, setLivePhoto] = useState<string | null>(() => {
    return mountainId ? getCustomPhoto(mountainId) : (cleanKey ? getCustomPhoto(cleanKey) : null);
  });

  useEffect(() => {
    const handleUpdate = (e: any) => {
      const detail = e.detail;
      if (!detail) return;
      if (detail.initialized) {
        const photo = mountainId ? getCustomPhoto(mountainId) : (cleanKey ? getCustomPhoto(cleanKey) : null);
        if (photo) setLivePhoto(photo);
      } else if (detail.mountainId && detail.dataUrl) {
        const variants: string[] = detail.variants || [detail.mountainId];
        if (
          (mountainId && variants.includes(mountainId)) ||
          (cleanKey && variants.includes(cleanKey))
        ) {
          setLivePhoto(detail.dataUrl);
        }
      } else if (detail.mountainId && detail.dataUrl === null) {
        const variants: string[] = detail.variants || [detail.mountainId];
        if (
          (mountainId && variants.includes(mountainId)) ||
          (cleanKey && variants.includes(cleanKey))
        ) {
          setLivePhoto(null);
        }
      }
    };
    window.addEventListener('gunungready_photo_updated', handleUpdate);
    return () => window.removeEventListener('gunungready_photo_updated', handleUpdate);
  }, [mountainId, cleanKey]);

  // Compute initial source: check live custom photo first, then direct data URL or custom storage
  const initialSource = useMemo(() => {
    if (livePhoto) return livePhoto;
    if (src && (src.startsWith('data:') || src.startsWith('blob:') || src.startsWith('http://') || src.startsWith('https://'))) {
      return src;
    }
    // Check if custom uploaded photo exists for this mountain
    if (mountainId || cleanKey) {
      const custom = getCustomPhoto(mountainId || cleanKey);
      if (custom) return custom;
    }
    // Clean up outdated paths if any
    if (src && src.startsWith('/src/assets/images/')) {
      return cleanKey ? `/images/mountains/${cleanKey}.jpg` : '/images/mountains/bromo.jpg';
    }
    if (src) return src;
    return cleanKey ? `/images/mountains/${cleanKey}.jpg` : '/images/mountains/bromo.jpg';
  }, [livePhoto, src, mountainId, cleanKey]);

  // Reset states whenever the primary source or mountainId changes
  useEffect(() => {
    setHasError(false);
    setFallbackIndex(0);
    // If it's a data URL or blob, it's already in memory and ready
    if (initialSource.startsWith('data:') || initialSource.startsWith('blob:')) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [initialSource, mountainId]);

  // Check if image is already completed by browser on mount
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [fallbackIndex]);

  // Fallback candidate chain
  const candidateChain = useMemo(() => {
    const list: string[] = [initialSource];
    if (cleanKey) {
      const jpgCandidate = `/images/mountains/${cleanKey}.jpg`;
      const svgCandidate = `/images/mountains/${cleanKey}.svg`;
      if (!list.includes(jpgCandidate)) list.push(jpgCandidate);
      if (!list.includes(svgCandidate)) list.push(svgCandidate);
    }
    const defaultLandscape = '/images/mountains/bromo.jpg';
    if (!list.includes(defaultLandscape)) list.push(defaultLandscape);
    return list;
  }, [initialSource, cleanKey]);

  const currentSrc = candidateChain[fallbackIndex] || candidateChain[0];

  const handleImageError = () => {
    if (fallbackIndex + 1 < candidateChain.length) {
      setFallbackIndex(prev => prev + 1);
      setIsLoaded(false);
    } else {
      setHasError(true);
    }
  };

  // If all candidate sources failed, render vector alpine contour
  if (hasError || !currentSrc) {
    return (
      <div
        className={`relative ${aspectRatioClass} overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 flex flex-col justify-end p-4 select-none border-b border-emerald-500/20`}
        aria-label={alt}
      >
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <svg viewBox="0 0 400 240" className="w-full h-full object-cover" preserveAspectRatio="none">
            <polygon points="200,60 80,240 320,240" fill="#34d399" />
            <polygon points="120,110 30,240 210,240" fill="#059669" />
            <polygon points="280,100 190,240 370,240" fill="#10b981" />
          </svg>
        </div>
        <div className="relative z-10 flex items-center gap-1.5 text-emerald-400/80 text-xs font-semibold">
          <MountainIcon className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-[11px] tracking-wider uppercase">
            {mountainName || alt || 'Jelajah Gunung'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${aspectRatioClass} overflow-hidden bg-[#071610]`}>
      {/* Background skeleton while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-900/90 animate-pulse flex items-center justify-center pointer-events-none">
          <MountainIcon className="h-7 w-7 text-emerald-500/20 animate-bounce" />
        </div>
      )}

      <img
        ref={imgRef}
        key={currentSrc}
        src={currentSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-85'
        }`}
      />
    </div>
  );
};
