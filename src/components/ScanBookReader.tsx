import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  List,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { CollectionMeta, SholawatItem } from '../data/sholawatData';

interface ScanBookReaderProps {
  book: CollectionMeta;
  sholawatItems?: SholawatItem[];
  onClose?: () => void;
  isModal?: boolean;
}

export function ScanBookReader({
  book,
  sholawatItems = [],
  onClose,
  isModal = false,
}: ScanBookReaderProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [tocOpen, setTocOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  // Reset state whenever the selected book changes
  useEffect(() => {
    setPageIdx(0);
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setTocOpen(false);
    setImgError(false);
  }, [book.id]);

  useEffect(() => {
    setImgError(false);
  }, [pageIdx]);

  const totalPages =
    book.kind === 'scan'
      ? book.totalScanPages || 1
      : book.customPages?.length
        ? book.customPages.length
        : Math.max(sholawatItems.length, 1);

  const goToPage = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextIdx));
    setPageIdx(clamped);
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  const adjustZoom = (delta: number) => {
    setScale((prev) => {
      const next = Math.min(4, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next === 1) {
        setOffset({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active || scale <= 1) return;
    const dx = e.clientX - draggingRef.current.x;
    const dy = e.clientY - draggingRef.current.y;
    draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
    setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const handleDoubleClick = () => {
    if (scale > 1) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };

  const scanSrc =
    book.kind === 'scan' && book.scanDir
      ? `${book.scanDir}/page-${pageIdx + 1}.jpg`
      : null;

  const currentCustomPage = book.customPages?.[pageIdx];
  const currentSholawatPage = !book.customPages?.length
    ? sholawatItems[pageIdx]
    : undefined;

  const tocRows =
    book.sections?.map((sec) => ({
      label: sec.name,
      sub: `Hal. ${sec.from}–${sec.to}`,
      page: sec.from - 1,
    })) ||
    book.customPages?.map((pg, idx) => ({
      label: pg.title || `Halaman ${idx + 1}`,
      sub: `Hal. ${idx + 1}`,
      page: idx,
    })) ||
    sholawatItems.map((it, idx) => ({
      label: it.title,
      sub: `Hal. ${idx + 1}`,
      page: idx,
    }));

  return (
    <div
      className={`flex flex-col bg-[#10251C] text-white overflow-hidden relative ${
        isModal
          ? 'w-full h-full max-w-[460px] mx-auto md:h-[92vh] md:rounded-[26px] border border-[#E8C872]/45 shadow-2xl'
          : 'rounded-[22px] border border-[#E8C872]/60 h-[720px] shadow-[0_12px_32px_rgba(15,115,79,0.18)]'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center gap-2.5 px-3 py-2.5 bg-[#0C3A2A] border-b border-[#F2D06B]/30 shrink-0">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-[#F2D06B]/35 text-[#F2D06B] text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Tutup</span>
          </button>
        )}

        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-extrabold text-[#F7E3A1] truncate leading-tight">
            {book.title}
          </h3>
          <p className="text-[11px] text-[#CFE6D8] truncate mt-0.5">
            {book.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTocOpen((v) => !v)}
          className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
            tocOpen
              ? 'bg-[#F2D06B] text-[#0C3A2A] border-[#F2D06B]'
              : 'bg-white/10 hover:bg-white/20 text-[#F2D06B] border-[#F2D06B]/35'
          }`}
        >
          <List className="w-4 h-4" />
          <span>Bagian</span>
        </button>
      </div>

      {/* Stage Area */}
      <div
        className="flex-1 overflow-auto relative p-4 flex flex-col items-center justify-start touch-pan-y select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        {book.kind === 'scan' && scanSrc ? (
          <div className="w-full max-w-[460px] flex flex-col items-center">
            {imgError ? (
              <div className="w-full rounded-2xl bg-[#163629] border border-[#E8C872]/40 p-8 text-center space-y-2">
                <p className="text-sm font-bold text-[#F2D06B]">
                  Halaman {pageIdx + 1} belum tersedia
                </p>
                <p className="text-xs text-[#CFE6D8]">
                  Naskah pindai untuk halaman ini tidak dapat dimuat.
                </p>
              </div>
            ) : (
              <img
                src={scanSrc}
                alt={`Halaman ${pageIdx + 1} ${book.title}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                draggable={false}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                  transformOrigin: 'top center',
                }}
                className="w-full rounded-[14px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-100"
              />
            )}
            <p className="text-center text-[#F2D06B] text-[11px] font-semibold mt-3">
              Halaman {pageIdx + 1} · Naskah Asli Pindai
            </p>
          </div>
        ) : currentCustomPage ? (
          <div
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: 'top center',
            }}
            className="w-full max-w-[480px] rounded-[18px] bg-[#FFFAF0] text-[#2F4F4F] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.3)] space-y-3"
          >
            <h4 className="text-[15px] font-extrabold text-[#0F734F]">
              {currentCustomPage.title || `Halaman ${pageIdx + 1} dari ${totalPages}`}
            </h4>
            {currentCustomPage.type === 'image' && currentCustomPage.src && (
              <img
                src={currentCustomPage.src}
                alt={currentCustomPage.title || 'Materi gambar'}
                referrerPolicy="no-referrer"
                className="w-full rounded-xl"
              />
            )}
            {currentCustomPage.type === 'pdf' && currentCustomPage.src && (
              <div className="space-y-2">
                <iframe
                  src={currentCustomPage.src}
                  title={currentCustomPage.title || 'PDF materi'}
                  className="w-full h-[52vh] rounded-xl bg-white border-0"
                />
                <p className="text-xs text-[#2F4F4F]/80">
                  Jika PDF tidak tampil di pratinjau, gunakan aplikasi pembuka PDF perangkat Anda.
                </p>
              </div>
            )}
            {currentCustomPage.body && (
              <p className="text-[13px] leading-relaxed whitespace-pre-line">
                {currentCustomPage.body}
              </p>
            )}
          </div>
        ) : currentSholawatPage ? (
          <div
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: 'top center',
            }}
            className="w-full max-w-[480px] rounded-[18px] bg-[#FFFAF0] text-[#2F4F4F] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.3)] space-y-4"
          >
            <div>
              <p className="text-[11px] font-semibold text-[#B8860B]">
                {currentSholawatPage.author} · Anjuran {currentSholawatPage.recommendedCount}×
              </p>
              <h4 className="text-base font-extrabold text-[#0F734F] mt-0.5">
                {currentSholawatPage.title}
              </h4>
            </div>
            {currentSholawatPage.verses.map((v, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#FFF9EA] border border-[#E8C872]/50 p-3.5 space-y-2.5"
              >
                <p className="font-arabic text-[22px] text-right text-[#1C3B2F] whitespace-pre-line">
                  {v.arabic}
                </p>
                <p className="text-xs italic font-medium text-[#0F734F]">
                  {v.latin}
                </p>
                <p className="text-xs text-[#2F4F4F]/85 border-t border-[#E8C872]/30 pt-2">
                  {v.translation}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full max-w-[460px] rounded-[18px] bg-[#FFFAF0] text-[#2F4F4F] p-6 text-center space-y-2">
            <h4 className="text-base font-bold text-[#0F734F]">{book.title}</h4>
            <p className="text-xs text-[#2F4F4F]/80">{book.subtitle}</p>
          </div>
        )}
      </div>

      {/* Slide-out Table of Contents Drawer */}
      <div
        className={`absolute top-[60px] right-0 bottom-[62px] w-[82%] max-w-[320px] bg-[#FFFAF0] dark:bg-[#10261D] border-l border-[#E8C872]/60 p-3.5 overflow-y-auto transition-transform duration-200 z-20 ${
          tocOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
            Daftar Bagian / Halaman
          </h4>
          <button
            type="button"
            onClick={() => setTocOpen(false)}
            aria-label="Tutup daftar bagian"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#2F4F4F] dark:text-[#EAE4D3]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {tocRows.map((row, idx) => {
            const active = pageIdx === row.page;
            return (
              <button
                key={`${row.label}-${idx}`}
                type="button"
                onClick={() => {
                  goToPage(row.page);
                  setTocOpen(false);
                }}
                className={`w-full text-left rounded-xl px-3 py-2.5 text-xs transition-colors border ${
                  active
                    ? 'bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white border-transparent'
                    : 'bg-[#FFFDF7] dark:bg-[#143025] text-[#2F4F4F] dark:text-[#EAE4D3] border-[#E8C872]/45 hover:border-[#B8860B]'
                }`}
              >
                <div className="font-bold leading-snug">{row.label}</div>
                <div
                  className={`text-[10.5px] mt-0.5 tabular-nums ${
                    active ? 'text-[#FFF4D6]' : 'text-[#8C9892]'
                  }`}
                >
                  {row.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="flex items-center justify-center gap-2 px-3 py-2.5 bg-[#0C3A2A] border-t border-[#F2D06B]/30 shrink-0">
        <button
          type="button"
          disabled={pageIdx === 0}
          onClick={() => goToPage(pageIdx - 1)}
          aria-label="Halaman sebelumnya"
          className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 border border-[#F2D06B]/35 text-[#F2D06B] flex items-center justify-center"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-xs font-bold text-[#F2D06B] min-w-[82px] text-center tabular-nums">
          Hal. {pageIdx + 1} / {totalPages}
        </span>

        <button
          type="button"
          disabled={pageIdx >= totalPages - 1}
          onClick={() => goToPage(pageIdx + 1)}
          aria-label="Halaman berikutnya"
          className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 border border-[#F2D06B]/35 text-[#F2D06B] flex items-center justify-center"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-[#F2D06B]/30 mx-1" />

        <button
          type="button"
          onClick={() => adjustZoom(-0.25)}
          aria-label="Perkecil"
          className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 border border-[#F2D06B]/35 text-[#F2D06B] flex items-center justify-center"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="text-[11px] text-[#CFE6D8] min-w-[42px] text-center tabular-nums">
          {Math.round(scale * 100)}%
        </span>

        <button
          type="button"
          onClick={() => adjustZoom(0.25)}
          aria-label="Perbesar"
          className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 border border-[#F2D06B]/35 text-[#F2D06B] flex items-center justify-center"
        >
          <Plus className="w-4 h-4" />
        </button>

        {scale > 1 && (
          <button
            type="button"
            onClick={() => {
              setScale(1);
              setOffset({ x: 0, y: 0 });
            }}
            aria-label="Reset zoom"
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 border border-[#F2D06B]/35 text-[#F2D06B] flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
