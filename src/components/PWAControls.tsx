import React, { useState } from 'react';
import {
  ChevronRight,
  Download,
  Share,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWA';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card' | 'banner';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [dismissedBanner, setDismissedBanner] = useState(false);

  // Suppress install UI when already running in standalone/installed mode
  if (isInstalled) {
    return null;
  }

  // Banner & compact variants only appear when browser install prompt or iOS is detected
  if ((variant === 'compact' || variant === 'banner') && !isInstallable && !isIOS) {
    return null;
  }

  if (variant === 'banner' && dismissedBanner) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      {variant === 'compact' && (
        <button
          type="button"
          onClick={handleClick}
          className="px-3 py-2 rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/80 text-[#0F734F] dark:text-[#6AD8A7] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap hover:border-[#0F734F] transition-colors"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#F2D06B]" />
          <span>{isIOS ? 'Pasang di iOS' : 'Pasang Aplikasi'}</span>
        </button>
      )}

      {variant === 'banner' && (
        <div className="rounded-[18px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/70 px-3.5 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_3px_10px_rgba(184,134,11,0.08)]">
          <button
            type="button"
            onClick={handleClick}
            className="flex items-center gap-2.5 flex-1 text-left min-w-0"
          >
            <div className="w-9 h-9 rounded-[12px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-[#0F734F] dark:text-[#6AD8A7] truncate">
                Pasang Aplikasi ke Layar Utama
              </p>
              <p className="text-[10.5px] text-[#6C7F76] dark:text-[#B8B2A2] truncate">
                Akses cepat secara online &amp; offline tanpa browser
              </p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setDismissedBanner(true)}
            aria-label="Tutup ajakan pasang aplikasi"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#93A39B] hover:text-[#2F4F4F] dark:hover:text-white shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {variant === 'card' && (
        <button
          type="button"
          onClick={handleClick}
          className="w-full text-left rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/70 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)] hover:border-[#0F734F] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#F6E3B8] dark:bg-[#382C11] text-[#B8860B] dark:text-[#F2D06B] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                Pasang Aplikasi (Online &amp; Offline)
              </div>
              <div className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2]">
                {isInstallable
                  ? 'Ketuk untuk pasang langsung ke layar utama HP/laptop'
                  : isIOS
                  ? 'Panduan Tambah ke Layar Utama di Safari iPhone/iPad'
                  : 'Simpan sebagai aplikasi mandiri agar tetap aktif saat offline'}
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#B8860B] dark:text-[#F2D06B] shrink-0" />
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Pasang Aplikasi"
        >
          <div className="w-full max-w-[340px] rounded-[24px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/80 p-5 shadow-2xl space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
                  {isIOS ? (
                    <Share className="w-5 h-5" />
                  ) : (
                    <Smartphone className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
                    {isIOS ? 'Pasang di iPhone / iPad' : 'Pasang Buku Sholawat'}
                  </h3>
                  <p className="text-[11px] text-[#6C7F76] dark:text-[#B8B2A2]">
                    Akses online &amp; offline dari layar utama
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Tutup panduan instalasi"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6C7F76] hover:bg-[#FFF9EA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-xs text-[#2F4F4F] dark:text-[#D5CEBC] leading-relaxed list-decimal pl-4">
                <li>
                  Ketuk tombol <strong>Bagikan (Share)</strong> pada bilah Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih{' '}
                  <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                </li>
                <li>
                  Ketuk <strong>Tambah</strong> — aplikasi siap dibuka kapan saja,
                  termasuk tanpa internet.
                </li>
              </ol>
            ) : (
              <ol className="space-y-2 text-xs text-[#2F4F4F] dark:text-[#D5CEBC] leading-relaxed list-decimal pl-4">
                <li>
                  Buka aplikasi ini lewat tautan web langsung di browser{' '}
                  <strong>Chrome</strong>, <strong>Edge</strong>, atau{' '}
                  <strong>Safari</strong>.
                </li>
                <li>
                  Ketuk ikon <strong>Pasang / Install</strong> di bilah alamat atau
                  buka menu browser (⋮) lalu pilih{' '}
                  <strong>Tambahkan ke Layar Utama</strong>.
                </li>
                <li>
                  Setelah terpasang, naskah sholawat, Wirid, Yasin &amp; Tahlil, dan
                  kitab scan otomatis tersimpan untuk dibaca offline.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full min-h-[42px] rounded-xl bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-xs font-bold"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-[14px] bg-[#0F4D36] border border-[#F2D06B]/70 px-3.5 py-2 text-[11.5px] font-semibold text-[#FFF3D1] shadow-lg max-w-[92vw]"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#F2D06B] shrink-0" />
      <span>Mode Offline — Data &amp; naskah tersimpan di perangkat digunakan</span>
    </div>
  );
};
