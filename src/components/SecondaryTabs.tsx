import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  MapPin,
  Users,
  Heart,
  CheckCircle2,
  Plus,
  Send,
  ChevronRight,
  Moon,
  Sun,
  User,
  Settings,
  Image as ImageIcon,
  FileText,
  Sparkles,
  Lock,
  Unlock,
  Pencil,
  Trash2,
  Download,
} from 'lucide-react';
import { PWAInstallButton } from './PWAControls';
import {
  YASIN_TAHLIL_SECTIONS,
  MajelisEvent,
  SholawatItem,
  CollectionMeta,
  CustomBookPage,
  FilterKey,
  ADMIN_PIN,
} from '../data/sholawatData';

/* 1. Yasin & Tahlil Tab */
export function YasinTahlilTab() {
  const [tahlilCounter, setTahlilCounter] = useState(0);
  const [showArabicOnly, setShowArabicOnly] = useState(false);

  return (
    <div className="space-y-4">
      <div className="rounded-[22px] bg-gradient-to-br from-[#0F734F] to-[#23A070] p-5 text-white border border-[#E8C872]/55 shadow-[0_6px_18px_rgba(15,115,79,0.14)]">
        <h2 className="text-[17px] font-extrabold">Yasin &amp; Tahlil</h2>
        <p className="text-xs text-[#E9F4EC] mt-1 leading-relaxed">
          Alunan surat Yasin, tahlil, dan doa arwah — dibawa dalam satu majelis yang tenang.
        </p>

        {/* Interactive Tahlil Counter */}
        <div className="mt-4 rounded-2xl bg-[#073E2A]/45 border border-[#E8C872]/50 p-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10.5px] text-[#FFF3D1]">Penghitung Dzikir Tahlil</p>
            <p className="text-lg font-bold tabular-nums mt-0.5">
              {tahlilCounter}{' '}
              <span className="text-xs font-normal text-white/80">/ 33×</span>
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTahlilCounter(0)}
              className="px-2.5 min-h-[38px] rounded-xl bg-white/15 hover:bg-white/25 text-xs font-medium transition-colors"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setTahlilCounter((c) => c + 1)}
              className="px-3.5 min-h-[38px] rounded-xl bg-[#F2D06B] text-[#0B553A] text-xs font-bold flex items-center gap-1 active:scale-[0.97] transition-transform"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Baca +1</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-0.5">
        <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
          Daftar Bacaan
        </h3>
        <button
          type="button"
          onClick={() => setShowArabicOnly((v) => !v)}
          className="px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-semibold bg-[#FFFAF0] dark:bg-[#143025] border border-[#E8C872]/65 text-[#0F734F] dark:text-[#6AD8A7]"
        >
          {showArabicOnly ? 'Tampil Lengkap' : 'Mode Arab Saja'}
        </button>
      </div>

      {YASIN_TAHLIL_SECTIONS.map((sec) => (
        <div
          key={sec.id}
          className="rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/55 p-4 space-y-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                {sec.title}
              </h4>
              <p className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2]">
                {sec.subtitle}
              </p>
            </div>
          </div>

          <p className="font-arabic text-[22px] text-right text-[#14532D] dark:text-[#F8F3E3] pt-1">
            {sec.arabic}
          </p>

          {!showArabicOnly && (
            <>
              <p className="text-xs font-medium italic text-[#0F734F] dark:text-[#6AD8A7] leading-relaxed">
                {sec.latin}
              </p>
              <p className="text-xs text-[#2F4F4F]/85 dark:text-[#D5CEBC] leading-relaxed border-t border-[#E8C872]/30 pt-2.5">
                {sec.translation}
              </p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/* 2. Komunitas Tab */
interface KomunitasTabProps {
  communityName: string;
  communityScope: string;
  events: MajelisEvent[];
  joinedIds: string[];
  onToggleJoin: (id: string) => void;
}

export function KomunitasTab({
  communityName,
  communityScope,
  events,
  joinedIds,
  onToggleJoin,
}: KomunitasTabProps) {
  const [prayerNote, setPrayerNote] = useState('');
  const [prayerRequests, setPrayerRequests] = useState([
    {
      id: 'pr-1',
      sender: 'H. Ahmad Fauzi',
      text: 'Mohon doa kelancaran dan kesehatan untuk orang tua kami yang sedang pemulihan.',
      amiinCount: 24,
      liked: false,
    },
    {
      id: 'pr-2',
      sender: 'Ustadzah Nur Aini',
      text: 'Semoga majelis rutinan malam Jumat pekan ini diberi kemudahan dan keberkahan untuk seluruh jamaah.',
      amiinCount: 31,
      liked: true,
    },
  ]);

  const handlePostPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = prayerNote.trim();
    if (!trimmed) return;
    setPrayerRequests((prev) => [
      {
        id: `pr-${Date.now()}`,
        sender: `Sahabat ${communityName}`,
        text: trimmed,
        amiinCount: 1,
        liked: true,
      },
      ...prev,
    ]);
    setPrayerNote('');
  };

  const handleToggleAmiin = (id: string) => {
    setPrayerRequests((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              amiinCount: p.liked ? p.amiinCount - 1 : p.amiinCount + 1,
            }
          : p
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-[22px] bg-gradient-to-br from-[#0F734F] to-[#23A070] p-5 text-white border border-[#E8C872]/55 shadow-[0_6px_18px_rgba(15,115,79,0.16)]">
        <h2 className="text-[17px] font-extrabold">Majelis {communityName}</h2>
        <p className="text-xs text-[#E9F4EC] mt-1 leading-relaxed">
          {communityScope} · 248 anggota aktif · Majelis rutin setiap Ba&apos;dah Maghrib.
        </p>
      </div>

      {/* Aktivitas Terbaru */}
      <div className="space-y-2.5">
        <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
          Aktivitas Terbaru
        </h3>

        {events.map((ev) => {
          const joined = joinedIds.includes(ev.id);
          return (
            <div
              key={ev.id}
              className="rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/55 p-4 space-y-2.5 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                    {ev.title}
                  </h4>
                  <p className="text-[11.5px] font-medium text-[#B8860B] dark:text-[#E8C872] mt-0.5">
                    {ev.kitab}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0F734F] dark:text-[#6AD8A7] tabular-nums shrink-0">
                  {ev.attendees + (joined ? 1 : 0)} hadir
                </span>
              </div>

              <div className="space-y-1 text-xs text-[#2F4F4F]/85 dark:text-[#D5CEBC]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#0F734F] dark:text-[#6AD8A7] shrink-0" />
                  <span>{ev.dayTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B8860B] dark:text-[#F2D06B] shrink-0" />
                  <span>{ev.location}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleJoin(ev.id)}
                className={`w-full min-h-[42px] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                  joined
                    ? 'bg-[#E3F5EC] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] border border-[#0F734F]/30'
                    : 'bg-[#0F734F] text-white hover:bg-[#0D6344]'
                }`}
              >
                {joined ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>InsyaAllah Hadir</span>
                  </>
                ) : (
                  <>
                    <Users className="w-4 h-4" />
                    <span>Konfirmasi Hadir</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Hajat & Doa Bersama */}
      <div className="rounded-[22px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/60 p-4 space-y-3">
        <h3 className="text-sm font-bold text-[#B8860B] dark:text-[#F2D06B]">
          Titip Doa &amp; Hajat Majelis
        </h3>
        <form onSubmit={handlePostPrayer} className="flex gap-2">
          <input
            type="text"
            value={prayerNote}
            onChange={(e) => setPrayerNote(e.target.value)}
            placeholder="Tulis doa atau hajat untuk diaminkan..."
            className="flex-1 min-h-[44px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/70 px-3 text-xs text-[#2F4F4F] dark:text-[#EAE4D3] placeholder:text-[#2F4F4F]/50 dark:placeholder:text-[#B8B2A2]/60 focus:outline-none focus:border-[#0F734F]"
          />
          <button
            type="submit"
            aria-label="Kirim doa"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-[#0F734F] text-white flex items-center justify-center hover:bg-[#0D6344] transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="space-y-2.5 pt-1">
          {prayerRequests.map((req) => (
            <div
              key={req.id}
              className="rounded-2xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/40 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                  {req.sender}
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleAmiin(req.id)}
                  className={`px-2.5 py-1 min-h-[32px] rounded-lg text-[11px] font-semibold transition-colors tabular-nums ${
                    req.liked
                      ? 'bg-[#0F734F] text-white'
                      : 'bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/60 text-[#0F734F] dark:text-[#6AD8A7]'
                  }`}
                >
                  Aamiin ({req.amiinCount})
                </button>
              </div>
              <p className="text-xs text-[#2F4F4F]/85 dark:text-[#D5CEBC] leading-relaxed">
                {req.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. Favorit Tab */
interface FavoritTabProps {
  favorites: SholawatItem[];
  onSelect: (item: SholawatItem) => void;
  onToggleFavorite: (id: string) => void;
}

export function FavoritTab({
  favorites,
  onSelect,
  onToggleFavorite,
}: FavoritTabProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[22px] bg-gradient-to-br from-[#0F734F] to-[#23A070] p-5 text-white border border-[#E8C872]/55">
        <h2 className="text-[17px] font-extrabold">Sholawat Favoritmu</h2>
        <p className="text-xs text-[#E9F4EC] mt-1 leading-relaxed">
          Naskah yang kamu simpan untuk dibuka kapan saja, tanpa internet.
        </p>
      </div>

      <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B] px-0.5">
        Tersimpan ({favorites.length})
      </h3>

      {favorites.length === 0 ? (
        <div className="rounded-[22px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/50 p-8 text-center space-y-2">
          <Heart className="w-8 h-8 text-[#E8C872] mx-auto" />
          <p className="text-sm font-semibold text-[#2F4F4F] dark:text-[#F4EBD0]">
            Belum ada bacaan favorit
          </p>
          <p className="text-xs text-[#2F4F4F]/70 dark:text-[#B8B2A2]">
            Ketuk ikon hati pada bacaan sholawat untuk menyimpannya di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/50 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
            >
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="flex items-center gap-3 flex-1 text-left min-w-0"
              >
                <div className="w-11 h-11 rounded-[14px] bg-[#F8D9D9] dark:bg-[#3A1E24] flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-[#C0504D] fill-[#C0504D]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0] truncate">
                    {item.title}
                  </p>
                  <p className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2] truncate mt-0.5">
                    {item.openCountLabel || `${item.cat} · ${item.author}`}
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label="Hapus favorit"
                  className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#C0504D] hover:bg-[#FFF9EA] dark:hover:bg-[#143025]"
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  aria-label="Buka bacaan"
                  className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#0F734F] dark:text-[#6AD8A7]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 4. Profil & Dashboard Admin Tab */
interface ProfilTabProps {
  memberName: string;
  communityName: string;
  communityScope: string;
  communityLoggedIn: boolean;
  collections: CollectionMeta[];
  adminUnlocked: boolean;
  onUnlockAdmin: () => void;
  onLockAdmin: () => void;
  onUpdateProfile: (member: string, name: string, scope: string) => void;
  onAddCustomBook: (book: CollectionMeta) => void;
  onUpdateBook: (book: CollectionMeta) => void;
  onDeleteBook: (bookId: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function ProfilTab({
  memberName,
  communityName,
  communityScope,
  communityLoggedIn,
  collections,
  adminUnlocked,
  onUnlockAdmin,
  onLockAdmin,
  onUpdateProfile,
  onAddCustomBook,
  onUpdateBook,
  onDeleteBook,
  darkMode,
  onToggleDarkMode,
}: ProfilTabProps) {
  const [memberInput, setMemberInput] = useState(memberName);
  const [nameInput, setNameInput] = useState(communityName);
  const [scopeInput, setScopeInput] = useState(communityScope);
  const [editingProfile, setEditingProfile] = useState(false);

  // Admin PIN state (terpisah dari PIN Komunitas)
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState('');

  // Dashboard Admin state (Tambah & Edit Materi)
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [admJudul, setAdmJudul] = useState('');
  const [admKategori, setAdmKategori] = useState<FilterKey>("Syi'iran");
  const [admTeks, setAdmTeks] = useState('');
  const [admImgSrc, setAdmImgSrc] = useState<string | null>(null);
  const [admImgName, setAdmImgName] = useState<string>('');
  const [admPdfSrc, setAdmPdfSrc] = useState<string | null>(null);
  const [admPdfName, setAdmPdfName] = useState<string>('');
  const [admNotice, setAdmNotice] = useState(
    'Admin dapat mengunggah, mengedit, atau menghapus materi koleksi beranda.'
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleAdminUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPinInput.trim() === ADMIN_PIN) {
      setAdminPinError('');
      setAdminPinInput('');
      onUnlockAdmin();
    } else {
      setAdminPinError('PIN Admin salah. PIN Komunitas tidak dapat membuka menu Admin.');
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(
      memberInput.trim() || 'Umar Abdullah',
      nameInput.trim() || 'Al-Hidayah',
      scopeInput.trim() || 'Majelis Sholawat Al-Hidayah · Wonokromo, Surabaya'
    );
    setEditingProfile(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAdmImgSrc(URL.createObjectURL(file));
    setAdmImgName(file.name);
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAdmPdfSrc(URL.createObjectURL(file));
    setAdmPdfName(file.name);
  };

  const startEditBook = (book: CollectionMeta) => {
    setEditingBookId(book.id);
    setAdmJudul(book.title);
    setAdmKategori(book.cat || "Syi'iran");
    const firstText = book.customPages?.find((p) => p.type === 'text')?.body || '';
    setAdmTeks(firstText);
    setAdmImgSrc(book.customPages?.find((p) => p.type === 'image')?.src || null);
    setAdmImgName('');
    setAdmPdfSrc(book.customPages?.find((p) => p.type === 'pdf')?.src || null);
    setAdmPdfName('');
    setAdmNotice(`Sedang mengedit materi "${book.title}".`);
  };

  const cancelEditBook = () => {
    setEditingBookId(null);
    setAdmJudul('');
    setAdmTeks('');
    setAdmImgSrc(null);
    setAdmImgName('');
    setAdmPdfSrc(null);
    setAdmPdfName('');
    setAdmNotice('Edit dibatalkan.');
  };

  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    const judul = admJudul.trim();
    const teks = admTeks.trim();

    if (!judul && !teks && !admImgSrc && !admPdfSrc) {
      setAdmNotice('Isi judul/teks atau unggah file gambar/PDF dulu.');
      return;
    }

    const pages: CustomBookPage[] = [];
    if (admImgSrc) {
      pages.push({ type: 'image', title: judul || 'Gambar Materi', src: admImgSrc });
    }
    if (admPdfSrc) {
      pages.push({ type: 'pdf', title: judul || 'Dokumen PDF', src: admPdfSrc });
    }
    if (teks) {
      pages.push({ type: 'text', title: judul || 'Materi Baru', body: teks });
    }
    if (pages.length === 0) {
      pages.push({
        type: 'text',
        title: judul || 'Materi Baru',
        body: 'Materi baru siap dibaca.',
      });
    }

    const finalTitle = judul || 'Materi Baru';

    if (editingBookId) {
      const existing = collections.find((c) => c.id === editingBookId);
      if (existing) {
        onUpdateBook({
          ...existing,
          title: finalTitle,
          cat: admKategori,
          countLabel:
            existing.kind === 'scan'
              ? existing.countLabel
              : `${pages.length} hal.`,
          subtitle:
            existing.kind === 'scan'
              ? existing.subtitle
              : `${admKategori || 'Umum'} · ${pages.length} halaman`,
          customPages: existing.kind === 'scan' ? existing.customPages : pages,
        });
        setAdmNotice(`Perubahan pada "${finalTitle}" berhasil disimpan.`);
      }
      setEditingBookId(null);
    } else {
      const newBook: CollectionMeta = {
        id: `custom-${Date.now()}`,
        title: finalTitle,
        countLabel: `${pages.length} hal.`,
        subtitle: `${admKategori || 'Umum'} · ${pages.length} halaman`,
        cat: admKategori,
        kind: 'book',
        customPages: pages,
        iconBg: 'bg-[#EDE2F8]',
        iconBgDark: 'dark:bg-[#2A2044]',
        iconColor: 'text-[#7A4FA8]',
        iconColorDark: 'dark:text-[#B59DF0]',
        isCustom: true,
      };
      onAddCustomBook(newBook);
      setAdmNotice(`"${finalTitle}" ditambahkan ke koleksi beranda.`);
    }

    setAdmJudul('');
    setAdmTeks('');
    setAdmImgSrc(null);
    setAdmImgName('');
    setAdmPdfSrc(null);
    setAdmPdfName('');
  };

  return (
    <div className="space-y-4">
      {/* Profile Hero */}
      <div className="rounded-[22px] bg-gradient-to-br from-[#0F734F] to-[#23A070] p-6 text-center text-white border border-[#E8C872]/55 shadow-[0_6px_18px_rgba(15,115,79,0.16)]">
        <div className="w-16 h-16 rounded-full mx-auto mb-3 bg-white/15 border border-[#F2D06B]/60 flex items-center justify-center">
          <User className="w-8 h-8 text-[#F2D06B]" />
        </div>
        <h2 className="text-[18px] font-extrabold">
          {communityLoggedIn ? memberName : 'Sahabat Pengunjung'}
        </h2>
        <p className="text-xs text-[#E9F4EC] mt-1">
          {communityLoggedIn
            ? `Anggota Majelis ${communityName} · Masa sesi 30 hari aktif`
            : 'Mode Umum · Masuk PIN Komunitas di Beranda untuk akses anggota'}
        </p>
      </div>

      {/* Menu List */}
      <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B] px-0.5">
        Menu
      </h3>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setEditingProfile((v) => !v)}
          className="w-full text-left rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/55 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                Data Diri &amp; Identitas Komunitas
              </div>
              <div className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2]">
                Ubah nama anggota, majelis, dan lokasi
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#93A39B]" />
        </button>

        {editingProfile && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-[20px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/65 p-4 space-y-3"
          >
            <div className="space-y-1">
              <label className="block text-xs font-bold text-[#B8860B] dark:text-[#F2D06B]">
                Nama Anggota
              </label>
              <input
                type="text"
                value={memberInput}
                onChange={(e) => setMemberInput(e.target.value)}
                className="w-full min-h-[42px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/60 px-3 text-sm text-[#2F4F4F] dark:text-[#EAE4D3]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-[#B8860B] dark:text-[#F2D06B]">
                Nama Majelis / Komunitas
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full min-h-[42px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/60 px-3 text-sm text-[#2F4F4F] dark:text-[#EAE4D3]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-[#B8860B] dark:text-[#F2D06B]">
                Alamat / Lingkup Wilayah
              </label>
              <input
                type="text"
                value={scopeInput}
                onChange={(e) => setScopeInput(e.target.value)}
                className="w-full min-h-[42px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/60 px-3 text-sm text-[#2F4F4F] dark:text-[#EAE4D3]"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[42px] rounded-xl bg-[#0F734F] text-white text-xs font-bold"
            >
              Simpan Identitas
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="w-full text-left rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/55 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#F6E3B8] dark:bg-[#382C11] text-[#B8860B] dark:text-[#F2D06B] flex items-center justify-center shrink-0">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                Pengaturan Tampilan
              </div>
              <div className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2]">
                {darkMode ? 'Mode Gelap aktif — ketuk untuk terang' : 'Mode Terang aktif — ketuk untuk gelap'}
              </div>
            </div>
          </div>
          <Settings className="w-4 h-4 text-[#93A39B]" />
        </button>

        <PWAInstallButton variant="card" />

        {/* Unduh HTML Offline */}
        <a
          href="/Buku-Sholawat-Versi-Komunitas-Offline.html"
          download="Buku-Sholawat-Versi-Komunitas.html"
          className="w-full text-left rounded-[18px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/70 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)] hover:border-[#0F734F] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[13.5px] font-bold text-[#0F734F] dark:text-[#6AD8A7]">
                Unduh File HTML Offline (.html)
              </div>
              <div className="text-[11.5px] text-[#93A39B] dark:text-[#B8B2A2]">
                Bisa dibuka langsung &amp; offline di browser HP
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#0F734F] dark:text-[#6AD8A7]" />
        </a>
      </div>

      {/* Dashboard Admin — Terkunci PIN Admin Khusus */}
      <div className="flex items-center justify-between pt-1 px-0.5">
        <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
          Dashboard Admin — Kelola Materi
        </h3>
        {adminUnlocked && (
          <button
            type="button"
            onClick={onLockAdmin}
            className="text-[11px] font-bold text-[#0F734F] dark:text-[#6AD8A7] flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Kunci Admin</span>
          </button>
        )}
      </div>

      {!adminUnlocked ? (
        <form
          onSubmit={handleAdminUnlockSubmit}
          className="rounded-[20px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/65 p-4 space-y-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F6E3B8] dark:bg-[#382C11] text-[#B8860B] dark:text-[#F2D06B] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#2F4F4F] dark:text-[#F4EBD0]">
                Akses Terbatas Pengurus (PIN Admin Khusus)
              </p>
              <p className="text-[11.5px] text-[#6C7F76] dark:text-[#B8B2A2] mt-0.5 leading-relaxed">
                Gunakan PIN Admin khusus untuk unggah, edit, dan hapus materi. PIN Komunitas tidak berlaku di sini. (PIN Admin uji coba: <span className="font-bold text-[#B8860B] dark:text-[#F2D06B]">7860</span>)
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="password"
              inputMode="numeric"
              value={adminPinInput}
              onChange={(e) => {
                setAdminPinInput(e.target.value);
                setAdminPinError('');
              }}
              placeholder="Masukkan PIN Admin..."
              aria-label="PIN Admin"
              className="flex-1 min-h-[44px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/70 px-3 text-sm text-[#2F4F4F] dark:text-[#EAE4D3] focus:outline-none focus:border-[#0F734F]"
            />
            <button
              type="submit"
              className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Unlock className="w-4 h-4" />
              <span>Masuk Admin</span>
            </button>
          </div>

          {adminPinError && (
            <p className="text-xs font-semibold text-[#C0504D] dark:text-[#F28B82]">
              {adminPinError}
            </p>
          )}
        </form>
      ) : (
        <div className="space-y-4">
          {/* Form Tambah / Edit Materi */}
          <form
            onSubmit={handleSaveMaterial}
            className="rounded-[20px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/60 p-4 space-y-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#0F734F] dark:text-[#6AD8A7] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {editingBookId ? 'Edit Materi Koleksi' : 'Unggah / Tambah Materi Baru'}
                </span>
              </span>
              {editingBookId && (
                <button
                  type="button"
                  onClick={cancelEditBook}
                  className="text-[11px] font-bold text-[#C0504D]"
                >
                  Batal Edit
                </button>
              )}
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#B8860B] dark:text-[#F2D06B] mb-1">
                Judul Materi
              </label>
              <input
                type="text"
                value={admJudul}
                onChange={(e) => setAdmJudul(e.target.value)}
                placeholder="cth. Sholawat Badar / Qomarun"
                className="w-full min-h-[42px] rounded-xl bg-[#FFFDF7] dark:bg-[#143025] border border-[#E8C872]/60 px-3 text-[13px] text-[#2F4F4F] dark:text-[#EAE4D3] focus:outline-none focus:border-[#0F734F]"
              />
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#B8860B] dark:text-[#F2D06B] mb-1">
                Kategori Filter (beranda)
              </label>
              <select
                value={admKategori}
                onChange={(e) => setAdmKategori(e.target.value as FilterKey)}
                className="w-full min-h-[42px] rounded-xl bg-[#FFFDF7] dark:bg-[#143025] border border-[#E8C872]/60 px-3 text-[13px] text-[#2F4F4F] dark:text-[#EAE4D3] focus:outline-none focus:border-[#0F734F]"
              >
                <option value="Syi'iran">Syi&apos;iran</option>
                <option value="Sholawat Pembuka">Sholawat Pembuka</option>
                <option value="Doa Pembuka">Doa Pembuka</option>
                <option value="Wirid Harian">Wirid Harian</option>
                <option value="Sholawat Badar">Sholawat Badar</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="block text-[11.5px] font-bold text-[#B8860B] dark:text-[#F2D06B] mb-1">
                Penulisan Teks (Arab / Latin / Terjemahan)
              </label>
              <textarea
                rows={3}
                value={admTeks}
                onChange={(e) => setAdmTeks(e.target.value)}
                placeholder="Tulis isi materi di sini…"
                className="w-full rounded-xl bg-[#FFFDF7] dark:bg-[#143025] border border-[#E8C872]/60 px-3 py-2.5 text-[13px] text-[#2F4F4F] dark:text-[#EAE4D3] focus:outline-none focus:border-[#0F734F]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="rounded-[13px] border border-dashed border-[#E8C872]/80 p-3 text-center cursor-pointer text-[#0F734F] dark:text-[#6AD8A7] text-[11.5px] font-semibold flex flex-col items-center justify-center gap-1 hover:bg-[#FFF9EA] dark:hover:bg-[#143025]">
                <ImageIcon className="w-4 h-4" />
                <span className="truncate max-w-full">
                  {admImgName ? admImgName : 'Upload Gambar'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <label className="rounded-[13px] border border-dashed border-[#E8C872]/80 p-3 text-center cursor-pointer text-[#0F734F] dark:text-[#6AD8A7] text-[11.5px] font-semibold flex flex-col items-center justify-center gap-1 hover:bg-[#FFF9EA] dark:hover:bg-[#143025]">
                <FileText className="w-4 h-4" />
                <span className="truncate max-w-full">
                  {admPdfName ? admPdfName : 'Upload PDF'}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="hidden"
                />
              </label>
            </div>

            <p className="text-[11.5px] text-[#6C7F76] dark:text-[#B8B2A2] leading-relaxed">
              {admNotice}
            </p>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-[15px] bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-xs font-bold shadow-sm hover:opacity-95 transition-opacity"
            >
              {editingBookId ? 'Simpan Perubahan Materi' : '+ Tambah ke Koleksi Beranda'}
            </button>
          </form>

          {/* Daftar Materi untuk Edit / Hapus */}
          <div className="rounded-[20px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/60 p-4 space-y-2.5">
            <h4 className="text-xs font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
              Daftar Materi Koleksi ({collections.length})
            </h4>
            <div className="space-y-2">
              {collections.map((col) => (
                <div
                  key={col.id}
                  className="rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/45 px-3 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#2F4F4F] dark:text-[#F4EBD0] truncate">
                      {col.title}
                    </p>
                    <p className="text-[10.5px] text-[#93A39B] truncate">
                      {col.cat || 'Umum'} · {col.countLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditBook(col)}
                      aria-label={`Edit ${col.title}`}
                      className="min-h-[36px] min-w-[36px] rounded-lg bg-[#E3F5EC] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {col.kind !== 'scan' && (
                      confirmDeleteId === col.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteBook(col.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[36px] px-2.5 rounded-lg bg-[#C0504D] text-white text-[10.5px] font-bold"
                        >
                          Hapus?
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(col.id)}
                          aria-label={`Hapus ${col.title}`}
                          className="min-h-[36px] min-w-[36px] rounded-lg bg-[#F8D9D9] dark:bg-[#3A1E24] text-[#C0504D] flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

