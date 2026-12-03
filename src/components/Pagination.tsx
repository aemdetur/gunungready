import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  theme?: 'dark' | 'light';
  itemLabel?: string;
  scrollTargetId?: string;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  pageSizeOptions,
  onPageSizeChange,
  theme = 'dark',
  itemLabel = 'item',
  scrollTargetId,
  className = ''
}) => {
  const { language } = useLanguage();
  const isEn = language === 'en';

  if (totalItems <= 0) return null;

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startItem = (safePage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, safePage * pageSize);

  const minPageSize = pageSizeOptions && pageSizeOptions.length > 0
    ? Math.min(...pageSizeOptions)
    : pageSize;

  // Hide only if there's 1 page AND there's no smaller pageSize option relevant
  if (totalPages <= 1 && (!onPageSizeChange || totalItems <= minPageSize)) {
    return null;
  }

  const handleSelectPage = (targetPage: number) => {
    const clamped = Math.min(Math.max(1, targetPage), totalPages);
    if (clamped === safePage) return;
    onPageChange(clamped);

    if (scrollTargetId && typeof document !== 'undefined') {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        const yOffset = -96;
        const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  // Build compact page number list with ellipsis
  const getPageNumbers = (): (number | 'ellipsis-left' | 'ellipsis-right')[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis-left' | 'ellipsis-right')[] = [1];
    const leftSibling = Math.max(2, safePage - 1);
    const rightSibling = Math.min(totalPages - 1, safePage + 1);

    if (leftSibling > 2) {
      pages.push('ellipsis-left');
    }

    for (let p = leftSibling; p <= rightSibling; p++) {
      pages.push(p);
    }

    if (rightSibling < totalPages - 1) {
      pages.push('ellipsis-right');
    }

    pages.push(totalPages);
    return pages;
  };

  const pageNumbers = getPageNumbers();
  const isDark = theme === 'dark';

  const containerClass = isDark
    ? 'rounded-2xl border border-emerald-500/20 bg-[#04140d]/90 text-slate-300 shadow-lg'
    : 'rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-xs';

  const navBtnClass = (disabled: boolean) =>
    disabled
      ? isDark
        ? 'border-white/5 bg-black/25 text-slate-600 cursor-not-allowed'
        : 'border-slate-200 bg-slate-50 text-slate-300 cursor-not-allowed'
      : isDark
        ? 'border-emerald-500/25 bg-black/40 text-slate-200 hover:bg-emerald-950 hover:text-emerald-300 hover:border-emerald-400/50 cursor-pointer active:scale-95'
        : 'border-slate-200 bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 cursor-pointer active:scale-95';

  const pageBtnClass = (active: boolean) =>
    active
      ? isDark
        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-md shadow-emerald-950/60'
        : 'bg-emerald-600 text-white border-emerald-600 font-black shadow-xs'
      : isDark
        ? 'border-white/10 bg-black/35 text-slate-300 hover:bg-emerald-950/70 hover:text-white hover:border-emerald-500/40 cursor-pointer'
        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 cursor-pointer';

  const selectClass = isDark
    ? 'rounded-xl border border-emerald-500/30 bg-black/50 text-white px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:border-emerald-400 cursor-pointer'
    : 'rounded-xl border border-slate-300 bg-slate-50 text-slate-800 px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:border-emerald-500 cursor-pointer';

  return (
    <div
      className={`mt-6 px-3.5 py-3 sm:px-5 sm:py-3.5 flex flex-col md:flex-row items-center justify-between gap-3.5 ${containerClass} ${className}`}
      role="navigation"
      aria-label="Pagination"
    >
      {/* Left: Item range summary & optional page size selector */}
      <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-xs w-full md:w-auto">
        <span className="text-center sm:text-left">
          {isEn ? 'Showing ' : 'Menampilkan '}
          <strong className={isDark ? 'text-white font-mono' : 'text-slate-900 font-mono'}>
            {startItem}–{endItem}
          </strong>
          {isEn ? ' of ' : ' dari '}
          <strong className={isDark ? 'text-emerald-400 font-mono' : 'text-emerald-700 font-mono'}>
            {totalItems}
          </strong>{' '}
          <span>{itemLabel}</span>
        </span>

        {pageSizeOptions && pageSizeOptions.length > 0 && onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>•</span>
            <label className="flex items-center gap-1.5 text-[11px]">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                {isEn ? 'Per page:' : 'Tampil:'}
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  onPageSizeChange(Number(e.target.value));
                  onPageChange(1);
                }}
                className={selectClass}
                aria-label={isEn ? 'Items per page' : 'Jumlah tampil per halaman'}
              >
                {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      {/* Right: Page buttons */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
          {/* First page (hidden on very small phones to reduce clutter) */}
          <button
            type="button"
            onClick={() => handleSelectPage(1)}
            disabled={safePage <= 1}
            aria-label={isEn ? 'First page' : 'Halaman pertama'}
            className={`hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${navBtnClass(
              safePage <= 1
            )}`}
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={() => handleSelectPage(safePage - 1)}
            disabled={safePage <= 1}
            aria-label={isEn ? 'Previous page' : 'Halaman sebelumnya'}
            className={`inline-flex h-9 items-center justify-center gap-1 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-all ${navBtnClass(
              safePage <= 1
            )}`}
          >
            <ChevronLeft className="h-4 w-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">{isEn ? 'Prev' : 'Sebelumnya'}</span>
          </button>

          {/* Page Number Pills */}
          <div className="flex items-center gap-1">
            {pageNumbers.map((item) => {
              if (item === 'ellipsis-left' || item === 'ellipsis-right') {
                return (
                  <span
                    key={item}
                    className={`px-1.5 text-xs font-mono select-none ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    …
                  </span>
                );
              }

              const active = item === safePage;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleSelectPage(item)}
                  aria-current={active ? 'page' : undefined}
                  aria-label={`${isEn ? 'Page' : 'Halaman'} ${item}`}
                  className={`inline-flex h-9 min-w-[36px] px-2.5 items-center justify-center rounded-xl border text-xs font-mono transition-all ${pageBtnClass(
                    active
                  )}`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={() => handleSelectPage(safePage + 1)}
            disabled={safePage >= totalPages}
            aria-label={isEn ? 'Next page' : 'Halaman berikutnya'}
            className={`inline-flex h-9 items-center justify-center gap-1 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-all ${navBtnClass(
              safePage >= totalPages
            )}`}
          >
            <span className="hidden xs:inline sm:inline">{isEn ? 'Next' : 'Berikutnya'}</span>
            <ChevronRight className="h-4 w-4 shrink-0" />
          </button>

          {/* Last page */}
          <button
            type="button"
            onClick={() => handleSelectPage(totalPages)}
            disabled={safePage >= totalPages}
            aria-label={isEn ? 'Last page' : 'Halaman terakhir'}
            className={`hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${navBtnClass(
              safePage >= totalPages
            )}`}
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
