import React, { useState } from 'react';
import {
  Heart,
  RotateCcw,
  Plus,
  X,
  Check,
  BookOpen,
  Type,
} from 'lucide-react';
import { SholawatItem } from '../data/sholawatData';

interface SholawatReaderProps {
  item: SholawatItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export function SholawatReader({
  item,
  isFavorite,
  onToggleFavorite,
  onClose,
  isModal = false,
}: SholawatReaderProps) {
  const [tasbihCount, setTasbihCount] = useState(0);
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [arabicScale, setArabicScale] = useState<'normal' | 'large'>('normal');

  const target = item.recommendedCount;
  const completed = tasbihCount >= target;

  return (
    <div
      className={`flex flex-col ${
        isModal
          ? 'bg-[#FFFAF0] dark:bg-[#0E241C] rounded-t-[26px] max-h-[90vh] w-full overflow-hidden'
          : 'bg-[#FFFAF0] dark:bg-[#10261D] rounded-[22px] border border-[#E8C872]/60 shadow-[0_8px_24px_rgba(184,134,11,0.08)] overflow-hidden'
      }`}
    >
      {/* Drag Handle for mobile modal */}
      {isModal && (
        <div className="pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-[#E8C872]/50" />
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-[#0F734F] to-[#23A070] px-5 py-4 text-white relative overflow-hidden shrink-0">
        <div
          className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#F2D06B]/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#F2D06B] tracking-wide">
              {item.cat || 'Sholawat'} · {item.author}
            </p>
            <h2 className="text-lg font-bold text-white leading-snug mt-0.5 text-balance">
              {item.title}
            </h2>
            <p className="font-arabic text-xl text-[#FFF5D6] mt-1 leading-relaxed">
              {item.arabicTitle}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
              className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-colors ${
                isFavorite
                  ? 'bg-[#F2D06B] text-[#0B553A]'
                  : 'bg-[#0A4F36]/50 text-white hover:bg-[#0A4F36]/75'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup bacaan"
                className="min-h-[44px] min-w-[44px] rounded-full bg-[#0A4F36]/50 text-white hover:bg-[#0A4F36]/75 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Reading Controls Bar */}
      <div className="px-5 py-3 border-b border-[#E8C872]/35 bg-[#FFF9EA] dark:bg-[#0D2119] flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLatin((v) => !v)}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
              showLatin
                ? 'bg-[#0F734F] text-white'
                : 'bg-[#FFFAF0] dark:bg-[#143025] text-[#2F4F4F] dark:text-[#EAE4D3] border border-[#E8C872]/60'
            }`}
          >
            Teks Latin
          </button>
          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
              showTranslation
                ? 'bg-[#0F734F] text-white'
                : 'bg-[#FFFAF0] dark:bg-[#143025] text-[#2F4F4F] dark:text-[#EAE4D3] border border-[#E8C872]/60'
            }`}
          >
            Terjemahan
          </button>
        </div>

        <button
          type="button"
          onClick={() => setArabicScale((s) => (s === 'normal' ? 'large' : 'normal'))}
          className="px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-medium bg-[#FFFAF0] dark:bg-[#143025] text-[#2F4F4F] dark:text-[#EAE4D3] border border-[#E8C872]/60 flex items-center gap-1.5 whitespace-nowrap hover:border-[#B8860B]"
        >
          <Type className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#F2D06B]" />
          <span>{arabicScale === 'normal' ? 'Perbesar Arab' : 'Ukuran Normal'}</span>
        </button>
      </div>

      {/* Scrollable Verses Body */}
      <div className="p-5 space-y-5 overflow-y-auto flex-1">
        {/* Fadhilah */}
        <div className="rounded-2xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/45 px-4 py-3 flex items-start gap-3">
          <BookOpen className="w-4 h-4 text-[#B8860B] dark:text-[#F2D06B] shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-[#2F4F4F] dark:text-[#D9D2C0]">
            <span className="font-semibold text-[#B8860B] dark:text-[#F2D06B]">Keutamaan: </span>
            {item.fadhilah}
          </p>
        </div>

        {/* Verses */}
        <div className="space-y-4">
          {item.verses.map((verse, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/70 dark:bg-[#122A21] border border-[#E8C872]/40 p-4 space-y-3"
            >
              <p
                className={`font-arabic text-right text-[#1C3B2F] dark:text-[#F8F3E3] whitespace-pre-line ${
                  arabicScale === 'large' ? 'text-[28px]' : 'text-[23px]'
                }`}
              >
                {verse.arabic}
              </p>

              {showLatin && (
                <p className="text-[13px] font-medium italic text-[#0F734F] dark:text-[#6AD8A7] leading-relaxed">
                  {verse.latin}
                </p>
              )}

              {showTranslation && (
                <p className="text-[13px] text-[#2F4F4F]/90 dark:text-[#D5CEBC] leading-relaxed border-t border-[#E8C872]/25 pt-2.5">
                  {verse.translation}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Tasbih Counter Footer */}
      <div className="px-5 py-3.5 bg-[#FFF9EA] dark:bg-[#0D2119] border-t border-[#E8C872]/50 flex items-center justify-between gap-3 shrink-0">
        <div>
          <p className="text-[11px] font-medium text-[#B8860B] dark:text-[#F2D06B]">
            Hitungan Wirid / Sholawat
          </p>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-bold text-[#0F734F] dark:text-[#6AD8A7] tabular-nums">
              {tasbihCount}
            </span>
            <span className="text-xs text-[#2F4F4F]/70 dark:text-[#B8B2A2] tabular-nums">
              / anjuran {target}×
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTasbihCount(0)}
            aria-label="Reset hitungan"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-[#FFFAF0] dark:bg-[#143025] border border-[#E8C872]/60 text-[#2F4F4F] dark:text-[#EAE4D3] flex items-center justify-center hover:border-[#B8860B] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setTasbihCount((c) => c + 1)}
            className={`min-h-[44px] px-4 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap ${
              completed
                ? 'bg-[#B8860B] text-white shadow-sm'
                : 'bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white shadow-sm'
            }`}
          >
            {completed ? (
              <>
                <Check className="w-4 h-4" />
                <span>Tercapai ({tasbihCount})</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Hitung +1</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
