import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  CloudDrizzle,
  Download,
  Heart,
  Home,
  KeyRound,
  LogOut,
  MapPin,
  Moon,
  Music,
  Search,
  Star,
  Sun,
  User,
  Users,
  X,
} from 'lucide-react';
import { MosqueDomeIcon, MosqueSilhouette } from './components/Icons';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { ScanBookReader } from './components/ScanBookReader';
import { SholawatReader } from './components/SholawatReader';
import {
  FavoritTab,
  KomunitasTab,
  ProfilTab,
  YasinTahlilTab,
} from './components/SecondaryTabs';
import {
  COMMUNITY_PIN,
  CollectionMeta,
  FILTER_CHIPS,
  FilterKey,
  INITIAL_COLLECTIONS,
  INITIAL_MAJELIS_EVENTS,
  PRAYER_CITIES,
  SESSION_STORAGE_KEY,
  SHOLAWAT_ITEMS,
  SholawatItem,
  THIRTY_DAYS_MS,
} from './data/sholawatData';

type BottomTab = 'beranda' | 'yasin' | 'komunitas' | 'favorit' | 'profil';
type DesktopPaneMode = 'book' | 'sholawat';

interface StoredSession {
  loggedIn: boolean;
  lastActiveAt: number;
}

const PREFS_STORAGE_KEY = 'buku_sholawat_prefs_v1';

function loadStoredPrefs(): {
  darkMode?: boolean;
  cityIndex?: number;
  favoriteIds?: string[];
  joinedEventIds?: string[];
  memberName?: string;
  communityName?: string;
  communityScope?: string;
} {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const initialPrefs = useMemo(() => loadStoredPrefs(), []);

  const [darkMode, setDarkMode] = useState<boolean>(initialPrefs.darkMode ?? false);
  const [activeTab, setActiveTab] = useState<BottomTab>('beranda');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('');
  const [collections, setCollections] = useState<CollectionMeta[]>(INITIAL_COLLECTIONS);
  const [cityIndex, setCityIndex] = useState<number>(initialPrefs.cityIndex ?? 0);

  // Community PIN & 30-day session state
  const [communityLoggedIn, setCommunityLoggedIn] = useState<boolean>(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Separate Admin PIN state (only for Dashboard Admin in Profil)
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  // Active reading states
  const [activeBook, setActiveBook] = useState<CollectionMeta>(INITIAL_COLLECTIONS[1]);
  const [landingBook, setLandingBook] = useState<CollectionMeta | null>(null);
  const [fullscreenBook, setFullscreenBook] = useState<CollectionMeta | null>(null);
  const [selectedSholawat, setSelectedSholawat] = useState<SholawatItem>(SHOLAWAT_ITEMS[0]);
  const [mobileReaderOpen, setMobileReaderOpen] = useState(false);
  const [desktopPane, setDesktopPane] = useState<DesktopPaneMode>('book');

  // Community & Favorites state
  const [favoriteIds, setFavoriteIds] = useState<string[]>(
    initialPrefs.favoriteIds ?? ['nariyah', 'qomarun', 'wirid-setelah-sholat']
  );
  const [joinedEventIds, setJoinedEventIds] = useState<string[]>(
    initialPrefs.joinedEventIds ?? ['ev-1']
  );
  const [memberName, setMemberName] = useState(
    initialPrefs.memberName ?? 'Umar Abdullah'
  );
  const [communityName, setCommunityName] = useState(
    initialPrefs.communityName ?? 'Al-Hidayah'
  );
  const [communityScope, setCommunityScope] = useState(
    initialPrefs.communityScope ??
      'Majelis Sholawat Al-Hidayah · Wonokromo, Surabaya'
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  // Restore & validate 30-day session on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredSession;
        if (parsed.loggedIn && typeof parsed.lastActiveAt === 'number') {
          const elapsed = Date.now() - parsed.lastActiveAt;
          if (elapsed > THIRTY_DAYS_MS) {
            localStorage.removeItem(SESSION_STORAGE_KEY);
            setCommunityLoggedIn(false);
            showToast('Sesi komunitas berakhir (>30 hari tidak aktif). Silakan masukkan PIN kembali.');
          } else {
            setCommunityLoggedIn(true);
            localStorage.setItem(
              SESSION_STORAGE_KEY,
              JSON.stringify({ loggedIn: true, lastActiveAt: Date.now() })
            );
          }
        }
      }
    } catch {
      // Ignore storage parse error
    }
  }, []);

  // Keep session alive while user actively uses the app
  useEffect(() => {
    if (!communityLoggedIn) return;
    const touchSession = () => {
      try {
        localStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ loggedIn: true, lastActiveAt: Date.now() })
        );
      } catch {
        // Ignore storage error
      }
    };
    touchSession();
    window.addEventListener('pointerdown', touchSession, { passive: true });
    window.addEventListener('keydown', touchSession);
    return () => {
      window.removeEventListener('pointerdown', touchSession);
      window.removeEventListener('keydown', touchSession);
    };
  }, [communityLoggedIn]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        PREFS_STORAGE_KEY,
        JSON.stringify({
          darkMode,
          cityIndex,
          favoriteIds,
          joinedEventIds,
          memberName,
          communityName,
          communityScope,
        })
      );
    } catch {
      // Ignore storage error
    }
  }, [
    darkMode,
    cityIndex,
    favoriteIds,
    joinedEventIds,
    memberName,
    communityName,
    communityScope,
  ]);

  const handleCommunityPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === COMMUNITY_PIN) {
      setCommunityLoggedIn(true);
      setPinInput('');
      setPinError('');
      setShowPinModal(false);
      try {
        localStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ loggedIn: true, lastActiveAt: Date.now() })
        );
      } catch {
        // Ignore storage error
      }
      showToast(`Berhasil masuk ke Versi Komunitas ${communityName}`);
    } else {
      setPinError('PIN yang Anda masukkan salah, silakan coba kembali');
      showToast('PIN yang Anda masukkan salah, silakan coba kembali');
    }
  };

  const handleConfirmLogout = () => {
    setCommunityLoggedIn(false);
    setShowLogoutConfirm(false);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    showToast('Anda telah keluar dari akses komunitas');
  };

  const currentCity = PRAYER_CITIES[cityIndex];

  const visibleCollections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return collections.filter((col) => {
      const matchesFilter = !activeFilter || col.cat === activeFilter;
      const matchesQuery =
        !q ||
        col.title.toLowerCase().includes(q) ||
        col.subtitle.toLowerCase().includes(q) ||
        col.cat.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [collections, activeFilter, searchQuery]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHOLAWAT_ITEMS.filter((item) => {
      const matchesFilter =
        !activeFilter ||
        item.cat === activeFilter ||
        (activeFilter === 'Barzanji' &&
          (item.collectionId === 'al-barzanji' || item.collectionId === 'simtuddurar'));
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.fadhilah.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [searchQuery, activeFilter]);

  const favoriteItems = useMemo(
    () => SHOLAWAT_ITEMS.filter((item) => favoriteIds.includes(item.id)),
    [favoriteIds]
  );

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleJoinEvent = (id: string) => {
    setJoinedEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenSholawat = (item: SholawatItem) => {
    setSelectedSholawat(item);
    setDesktopPane('sholawat');
    setMobileReaderOpen(true);
  };

  // LOGIKA BUKA MATERI:
  // Al Barzanji & Simṭuddurar -> langsung masuk layar penuh naskah scan + zoom
  // Materi lainnya -> muncul halaman subjudul terlebih dahulu lalu tombol "BUKA BUKU LAYAR PENUH"
  const handleCardClick = (col: CollectionMeta) => {
    setActiveBook(col);
    setDesktopPane('book');
    if (col.kind === 'scan') {
      setLandingBook(null);
      setFullscreenBook(col);
    } else {
      setLandingBook(col);
    }
  };

  const handleAddCustomBook = (newBook: CollectionMeta) => {
    setCollections((prev) => [...prev, newBook]);
    setActiveBook(newBook);
    setDesktopPane('book');
    showToast(`"${newBook.title}" ditambahkan ke koleksi`);
  };

  const handleUpdateBook = (updated: CollectionMeta) => {
    setCollections((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    if (activeBook.id === updated.id) {
      setActiveBook(updated);
    }
    if (landingBook?.id === updated.id) {
      setLandingBook(updated);
    }
    showToast(`"${updated.title}" berhasil diperbarui`);
  };

  const handleDeleteBook = (bookId: string) => {
    setCollections((prev) => prev.filter((c) => c.id !== bookId));
    if (landingBook?.id === bookId) {
      setLandingBook(null);
    }
    if (activeBook.id === bookId) {
      setActiveBook(INITIAL_COLLECTIONS[1]);
    }
    showToast('Materi dihapus dari koleksi');
  };

  const handleResetFilters = () => {
    setActiveFilter('');
    setSearchQuery('');
    setLandingBook(null);
  };

  const renderCollectionIcon = (col: CollectionMeta) => {
    if (col.isCustom) {
      return <Music className="w-[22px] h-[22px]" />;
    }
    switch (col.id) {
      case 'al-barzanji':
        return <BookOpen className="w-[22px] h-[22px]" />;
      case 'simtuddurar':
        return <Moon className="w-[22px] h-[22px]" />;
      case 'syiiran':
        return <Music className="w-[22px] h-[22px]" />;
      case 'doa-pembuka':
        return <Star className="w-[22px] h-[22px]" />;
      case 'sholawat-pembuka':
        return <MosqueDomeIcon className="w-[22px] h-[22px]" />;
      case 'wirid-harian':
        return <Sun className="w-[22px] h-[22px]" />;
      default:
        return <BookOpen className="w-[22px] h-[22px]" />;
    }
  };

  const navItems: { id: BottomTab; label: string; icon: React.ReactNode }[] = [
    { id: 'beranda', label: 'Beranda', icon: <Home className="w-5 h-5" /> },
    { id: 'yasin', label: 'Yasin & Tahlil', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'komunitas', label: 'Komunitas', icon: <Users className="w-5 h-5" /> },
    { id: 'favorit', label: 'Favorit', icon: <Heart className="w-5 h-5" /> },
    { id: 'profil', label: 'Profil', icon: <User className="w-5 h-5" /> },
  ];

  const activeBookSholawatList = useMemo(
    () => SHOLAWAT_ITEMS.filter((i) => i.collectionId === activeBook.id),
    [activeBook.id]
  );

  return (
    <div className="min-h-screen bg-[#FFF9EA] dark:bg-[#091812] text-[#2F4F4F] dark:text-[#EAE4D3] transition-colors duration-200">
      <OfflineIndicator />
      {/* Main Responsive Shell */}
      <div className="lg:max-w-6xl lg:mx-auto lg:px-6 lg:py-6 lg:grid lg:grid-cols-12 lg:gap-7 lg:items-start">
        {/* LEFT COLUMN (9:16 Mobile App Frame on Desktop / Full Viewport on Mobile) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full lg:max-w-[420px] min-h-screen lg:min-h-[820px] lg:max-h-[860px] lg:rounded-[34px] lg:border lg:border-[#E8C872]/60 lg:shadow-[0_24px_60px_rgba(15,70,50,0.22)] bg-[#FFF9EA] dark:bg-[#14291F] flex flex-col relative lg:overflow-hidden">
            {/* Scrollable Mobile Content Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
              {/* 1. HEADER BAGIAN ATAS */}
              <header className="relative bg-gradient-to-r from-[#0F734F] via-[#17875C] to-[#23A070] rounded-b-[26px] px-4 pt-4 pb-5 overflow-hidden">
                <div
                  className="absolute inset-x-0 bottom-0 h-11 bg-[radial-gradient(120%_100%_at_80%_110%,rgba(242,208,107,0.35),transparent_60%)] pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex items-center justify-between gap-3">
                  {/* Left icon */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('komunitas');
                      setLandingBook(null);
                    }}
                    title="Menu majelis"
                    aria-label="Buka halaman majelis komunitas"
                    className="w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-white/15 border border-[#F2D06B]/45 flex items-center justify-center shrink-0 hover:bg-white/25 transition-colors"
                  >
                    <Moon className="w-5 h-5 text-white" />
                  </button>

                  {/* Center title */}
                  <div className="flex-1 text-center min-w-0">
                    <h1 className="text-[21px] font-extrabold tracking-wide bg-gradient-to-r from-[#F7E3A1] via-[#F2D06B] to-[#E9C45A] bg-clip-text text-transparent leading-tight truncate">
                      Buku Sholawat
                    </h1>
                    <p className="text-[11.5px] text-[#F3E7C3] font-medium leading-snug mt-0.5 truncate">
                      Kumpulan Sholawat &amp; Wirid Nabi SAW
                    </p>
                  </div>

                  {/* Right dark mode toggle */}
                  <button
                    type="button"
                    onClick={() => {
                      setDarkMode((prev) => {
                        const next = !prev;
                        showToast(next ? 'Mode gelap aktif' : 'Mode terang aktif');
                        return next;
                      });
                    }}
                    aria-label={darkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                    className="w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-[#063826]/60 hover:bg-[#063826]/80 border border-[#F2D06B]/45 flex items-center justify-center transition-colors shrink-0"
                  >
                    {darkMode ? (
                      <Sun className="w-[17px] h-[17px] text-[#F2D06B]" />
                    ) : (
                      <Moon className="w-[17px] h-[17px] text-[#F2D06B]" />
                    )}
                  </button>
                </div>
              </header>

              {/* Main Body */}
              <main className="px-4 pt-3.5 space-y-3.5">
                {activeTab === 'beranda' && landingBook ? (
                  /* LANDING MATERI VIEW (Materi Lainnya: Syi'iran, Doa Pembuka, Sholawat Pembuka, Wirid Harian, & materi tambahan) */
                  <div className="space-y-4 pt-1">
                    <div className="rounded-[24px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/55 p-6 text-center shadow-[0_3px_10px_rgba(184,134,11,0.10)]">
                      <span className="inline-block text-[11px] font-bold text-white bg-gradient-to-r from-[#0F734F] to-[#23A070] px-3.5 py-1 rounded-full tracking-wide mb-3">
                        MATERI MAJELIS
                      </span>
                      <h2 className="text-[20px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
                        {landingBook.title}
                      </h2>
                      <p className="text-[12.5px] text-[#2F4F4F] dark:text-[#D5CEBC] mt-1.5 leading-relaxed">
                        {landingBook.subtitle}
                      </p>

                      <div className="flex justify-center gap-2.5 mt-3.5 flex-wrap text-[11px] font-semibold text-[#8A7434] dark:text-[#F2D06B]">
                        <span>{landingBook.countLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>Kategori: {landingBook.cat || 'Umum'}</span>
                      </div>

                      <div className="mt-5 space-y-2.5">
                        <button
                          type="button"
                          onClick={() => setFullscreenBook(landingBook)}
                          className="w-full min-h-[44px] rounded-[15px] bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-[12.5px] font-bold shadow-sm hover:opacity-95 transition-opacity tracking-wide"
                        >
                          BUKA BUKU LAYAR PENUH
                        </button>
                        <button
                          type="button"
                          onClick={() => setLandingBook(null)}
                          className="w-full min-h-[44px] rounded-[15px] bg-[#FFFAF0] dark:bg-[#244434] text-[#0F734F] dark:text-[#6AD8A7] border border-[#E8C872]/60 text-[12.5px] font-bold flex items-center justify-center gap-1.5"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Kembali ke Beranda</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
                        Isi Materi
                      </h3>
                      {SHOLAWAT_ITEMS.filter((i) => i.collectionId === landingBook.id).length > 0 ? (
                        SHOLAWAT_ITEMS.filter((i) => i.collectionId === landingBook.id).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleOpenSholawat(item)}
                            className="w-full text-left rounded-[18px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/50 p-3.5 flex items-center justify-between gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-11 h-11 rounded-[14px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
                                <BookOpen className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#E4F2EA] truncate">
                                  {item.title}
                                </div>
                                <div className="text-[11.5px] text-[#93A39B] truncate mt-0.5">
                                  {item.author} · Anjuran {item.recommendedCount}×
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#0F734F] dark:text-[#6AD8A7] shrink-0" />
                          </button>
                        ))
                      ) : (
                        <div className="rounded-[18px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/50 p-3.5 flex items-center gap-3 shadow-[0_3px_10px_rgba(184,134,11,0.08)]">
                          <div className="w-11 h-11 rounded-[14px] bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#E4F2EA]">
                              {landingBook.countLabel} tersedia
                            </div>
                            <div className="text-[11.5px] text-[#93A39B] mt-0.5">
                              Ketuk tombol BUKA BUKU LAYAR PENUH untuk membaca dengan fitur zoom
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : activeTab === 'beranda' ? (
                  <>
                    {/* 2. KARTU SAPAAN DI BERANDA (DENGAN LOGIKA PIN KOMUNITAS & SESI 30 HARI) */}
                    <section
                      aria-label="Sapaan Komunitas"
                      className="rounded-[20px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/60 px-4 py-3.5 shadow-[0_3px_10px_rgba(184,134,11,0.10)] space-y-2.5"
                    >
                      {!communityLoggedIn ? (
                        <>
                          <div>
                            <p className="text-[14px] font-bold text-[#0F734F] dark:text-[#BFE9D2] leading-snug">
                              Assalamu&apos;alaikum, Sahabat
                            </p>
                            <p className="text-[11.5px] text-[#6C7F76] dark:text-[#A8B8AF] mt-0.5">
                              Masuk menggunakan PIN untuk membuka akses Versi Komunitas
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPinInput('');
                              setPinError('');
                              setShowPinModal(true);
                            }}
                            className="w-full min-h-[44px] rounded-[14px] bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-[12px] font-bold tracking-wide flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(15,115,79,0.18)] active:scale-[0.99] transition-transform"
                          >
                            <KeyRound className="w-4 h-4 text-[#F2D06B]" />
                            <span>🔑 MASUK AKSES PIN KOMUNITAS</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[13.5px] font-bold text-[#0F734F] dark:text-[#BFE9D2] leading-snug">
                                Assalamu&apos;alaikum, Sahabat{' '}
                                <span className="text-[#B8860B] dark:text-[#F2D06B]">
                                  {communityName}
                                </span>
                              </p>
                              <p className="text-[12px] font-medium text-[#B8860B] dark:text-[#E8C872] mt-1 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{communityScope}</span>
                              </p>
                            </div>
                            <span className="text-[10px] font-bold tracking-wider text-[#0F734F] dark:text-[#F2D06B] shrink-0 pt-0.5">
                              ANGGOTA
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowLogoutConfirm(true)}
                            className="w-full min-h-[42px] rounded-[14px] bg-[#FFF9EA] dark:bg-[#244434] border border-[#E8C872]/75 text-[#B8860B] dark:text-[#F2D06B] text-[12px] font-bold tracking-wide flex items-center justify-center gap-2 hover:border-[#B8860B] transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>🚪 KELUAR (LOG OUT)</span>
                          </button>
                        </>
                      )}
                    </section>

                    <PWAInstallButton variant="banner" />

                    {/* 3. KOLOM PENCARIAN */}
                    <section aria-label="Pencarian Sholawat">
                      <div className="relative flex items-center">
                        <Search className="w-[17px] h-[17px] text-[#0F734F] dark:text-[#5AD29D] absolute left-4 pointer-events-none" />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Cari sholawat, mis. Nariyah, Barzanji, Badar…"
                          aria-label="Cari sholawat"
                          className="w-full min-h-[46px] rounded-[18px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872] pl-10 pr-10 text-[13.5px] text-[#2F4F4F] dark:text-[#E4F2EA] placeholder:text-[#9AA8A0] shadow-[0_3px_10px_rgba(184,134,11,0.10)] focus:outline-none focus:border-[#0F734F] dark:focus:border-[#5AD29D] transition-colors"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Hapus pencarian"
                            className="absolute right-2 min-w-[36px] min-h-[36px] rounded-full flex items-center justify-center text-[#7A8B84] hover:text-[#2F4F4F] dark:hover:text-white"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </section>

                    {/* 4. BANNER JADWAL SHOLAT REAL-TIME */}
                    <section
                      aria-label="Jadwal Sholat Real-Time"
                      className="relative rounded-[24px] bg-gradient-to-br from-[#0F734F] via-[#157F57] to-[#23A070] border border-[#E8C872]/55 p-4 text-white overflow-hidden shadow-[0_6px_18px_rgba(15,115,79,0.14)]"
                    >
                      <div
                        className="absolute right-2 bottom-0 pointer-events-none text-white/13"
                        aria-hidden="true"
                      >
                        <MosqueSilhouette className="w-48 h-28" />
                      </div>
                      <div
                        className="absolute -right-10 -bottom-12 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(242,208,107,0.32),transparent_65%)] pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <MosqueDomeIcon className="w-3.5 h-3.5 text-[#F2D06B] shrink-0" />
                              <span className="text-[11px] font-extrabold tracking-wider text-white">
                                JADWAL SHOLAT REAL-TIME
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                setCityIndex((i) => (i + 1) % PRAYER_CITIES.length)
                              }
                              title="Ketuk untuk ganti kota"
                              className="mt-1 text-[12px] text-[#E9F4EC] hover:text-[#F2D06B] transition-colors inline-flex items-center gap-1"
                            >
                              <span>{currentCity.city}</span>
                              <span className="text-[10px] text-[#F2D06B]">· Ganti</span>
                            </button>

                            <div className="mt-1.5">
                              <span className="block text-[11.5px] font-medium text-[#F3E7C3]">
                                Waktu berikutnya
                              </span>
                              <p className="text-[20px] font-extrabold text-white leading-tight tabular-nums">
                                {currentCity.nextLabel}
                              </p>
                            </div>
                          </div>

                          <div className="rounded-[16px] bg-white/14 border border-[#F2D06B]/40 px-3 py-2 text-center backdrop-blur-xs shrink-0">
                            <CloudDrizzle className="w-5 h-5 text-white mx-auto mb-0.5" />
                            <div className="text-[17px] font-extrabold text-white leading-none tabular-nums">
                              {currentCity.temp}
                            </div>
                            <div className="text-[10px] text-[#E9F4EC] mt-1 whitespace-nowrap">
                              {currentCity.weather}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-6 gap-1.5 mt-3.5">
                          {currentCity.times.map((prayer) => {
                            const isActivePrayer = prayer.name === currentCity.activePrayer;
                            return (
                              <div
                                key={prayer.name}
                                className={`rounded-[12px] py-1.5 px-0.5 text-center border ${
                                  isActivePrayer
                                    ? 'bg-[#F2D06B]/28 border-[#F2D06B]'
                                    : 'bg-[#063A28]/38 border-[#E8C872]/50'
                                }`}
                              >
                                <div className="text-[8px] font-semibold tracking-tight text-[#DCEFE4] leading-none">
                                  {prayer.name}
                                </div>
                                <div className="text-[11px] font-extrabold text-white mt-1 leading-none tabular-nums">
                                  {prayer.time}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </section>

                    {/* 5. PEMISAH */}
                    <div
                      className="h-2 mx-1.5 rounded-lg bg-gradient-to-r from-[#0F734F] via-[#23A070] to-[#9FDCC0]"
                      aria-hidden="true"
                    />

                    {/* 6. JUDUL KOLEKSI */}
                    <section aria-label="Koleksi Sholawat" className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-[17px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
                          Koleksi Sholawat
                        </h2>
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="text-[12px] font-semibold text-[#23A070] dark:text-[#5AD29D] hover:underline"
                        >
                          Lihat semua →
                        </button>
                      </div>

                      {/* 7. GRID MENU KOLEKSI — 2 BARIS x 3 KOLOM */}
                      <div className="rounded-[22px] bg-[#FFFAF0] dark:bg-[#1D372A] border border-[#E8C872]/50 p-3 shadow-[0_3px_10px_rgba(184,134,11,0.10)]">
                        {visibleCollections.length === 0 ? (
                          <div className="py-6 text-center text-xs text-[#7A8B84]">
                            Tidak ada koleksi yang cocok dengan filter ini.
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 gap-2.5">
                            {visibleCollections.map((col) => {
                              const isSelected = activeBook.id === col.id && desktopPane === 'book';
                              return (
                                <button
                                  key={col.id}
                                  type="button"
                                  onClick={() => handleCardClick(col)}
                                  className={`rounded-[16px] px-2 pt-3 pb-2.5 text-center transition-transform active:scale-[0.96] flex flex-col items-center justify-center ${
                                    isSelected
                                      ? 'bg-[#FFFDF7] dark:bg-[#244434] border border-[#0F734F] shadow-[0_3px_10px_rgba(15,115,79,0.16)]'
                                      : 'bg-[#FFFDF7] dark:bg-[#244434] border border-[#E8C872]/40 shadow-[0_3px_8px_rgba(15,115,79,0.08)] hover:border-[#B8860B]/70'
                                  }`}
                                >
                                  <div
                                    className={`w-[42px] h-[42px] rounded-[14px] flex items-center justify-center mb-2 ${col.iconBg} ${col.iconBgDark} ${col.iconColor} ${col.iconColorDark}`}
                                  >
                                    {renderCollectionIcon(col)}
                                  </div>
                                  <div className="text-[11px] font-bold text-[#2F4F4F] dark:text-[#E4F2EA] leading-tight min-h-[26px] flex items-center justify-center">
                                    {col.title}
                                  </div>
                                  <div className="text-[10px] font-medium text-[#93A39B] mt-1 tabular-nums">
                                    {col.countLabel}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </section>

                    {/* 8. FILTER KATEGORI */}
                    <section aria-label="Filter Kategori" className="space-y-3">
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                        {FILTER_CHIPS.map((chip) => {
                          const isActive = activeFilter === chip.filter;
                          return (
                            <button
                              key={chip.label}
                              type="button"
                              onClick={() => setActiveFilter(chip.filter)}
                              className={`min-h-[38px] px-3.5 py-2 rounded-[14px] text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                isActive
                                  ? 'bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white border border-transparent'
                                  : 'bg-[#FFF9EA] dark:bg-[#244434] text-[#2F4F4F] dark:text-[#EAE4D3] border border-[#E8C872]/55 hover:border-[#B8860B]'
                              }`}
                            >
                              {chip.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Daftar Bacaan Cepat */}
                      <div className="space-y-2">
                        {filteredItems.map((item) => {
                          const isFav = favoriteIds.includes(item.id);
                          const isSelectedDesktop =
                            selectedSholawat.id === item.id && desktopPane === 'sholawat';
                          return (
                            <div
                              key={item.id}
                              className={`rounded-[18px] p-3 border transition-all flex items-center justify-between gap-2.5 ${
                                isSelectedDesktop
                                  ? 'bg-[#FFFAF0] dark:bg-[#244434] border-[#0F734F] shadow-[0_4px_12px_rgba(15,115,79,0.12)]'
                                  : 'bg-[#FFFAF0] dark:bg-[#1D372A] border-[#E8C872]/50 shadow-[0_3px_10px_rgba(184,134,11,0.06)] hover:border-[#B8860B]/70'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => handleOpenSholawat(item)}
                                className="flex-1 text-left min-w-0"
                              >
                                <div className="flex items-center gap-1.5 text-[10.5px] text-[#B8860B] dark:text-[#E8C872] font-semibold">
                                  <span>{item.cat || 'Sholawat'}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    Anjuran {item.recommendedCount}×
                                  </span>
                                </div>
                                <p className="text-[13.5px] font-bold text-[#2F4F4F] dark:text-[#E4F2EA] truncate mt-0.5">
                                  {item.title}
                                </p>
                                <p className="font-arabic text-[16px] text-[#0F734F] dark:text-[#6AD8A7] truncate leading-relaxed">
                                  {item.arabicTitle}
                                </p>
                              </button>

                              <div className="flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleFavorite(item.id)}
                                  aria-label={
                                    isFav ? 'Hapus dari favorit' : 'Tambah ke favorit'
                                  }
                                  className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center transition-colors ${
                                    isFav
                                      ? 'text-[#C0504D]'
                                      : 'text-[#93A39B] hover:text-[#C0504D]'
                                  }`}
                                >
                                  <Heart
                                    className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`}
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenSholawat(item)}
                                  aria-label={`Baca ${item.title}`}
                                  className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#0F734F] dark:text-[#5AD29D]"
                                >
                                  <ChevronRight className="w-5 h-5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </>
                ) : null}

                {activeTab === 'yasin' && <YasinTahlilTab />}

                {activeTab === 'komunitas' && (
                  <KomunitasTab
                    communityName={communityName}
                    communityScope={communityScope}
                    events={INITIAL_MAJELIS_EVENTS}
                    joinedIds={joinedEventIds}
                    onToggleJoin={handleToggleJoinEvent}
                  />
                )}

                {activeTab === 'favorit' && (
                  <FavoritTab
                    favorites={favoriteItems}
                    onSelect={handleOpenSholawat}
                    onToggleFavorite={handleToggleFavorite}
                  />
                )}

                {activeTab === 'profil' && (
                  <ProfilTab
                    memberName={memberName}
                    communityName={communityName}
                    communityScope={communityScope}
                    communityLoggedIn={communityLoggedIn}
                    collections={collections}
                    adminUnlocked={adminUnlocked}
                    onUnlockAdmin={() => {
                      setAdminUnlocked(true);
                      showToast('Dashboard Admin terbuka');
                    }}
                    onLockAdmin={() => {
                      setAdminUnlocked(false);
                      showToast('Dashboard Admin dikunci');
                    }}
                    onUpdateProfile={(member, name, scope) => {
                      setMemberName(member);
                      setCommunityName(name);
                      setCommunityScope(scope);
                      showToast('Identitas komunitas diperbarui');
                    }}
                    onAddCustomBook={handleAddCustomBook}
                    onUpdateBook={handleUpdateBook}
                    onDeleteBook={handleDeleteBook}
                    darkMode={darkMode}
                    onToggleDarkMode={() => setDarkMode((prev) => !prev)}
                  />
                )}
              </main>
            </div>

            {/* POP-UP MODAL: MASUK PIN KOMUNITAS */}
            {showPinModal && (
              <div
                className="fixed lg:absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-5"
                role="dialog"
                aria-modal="true"
                aria-label="Masuk Akses PIN Komunitas"
              >
                <div className="w-full max-w-[340px] rounded-[24px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/80 p-5 shadow-2xl space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#D8EFE2] dark:bg-[#163B2C] text-[#0F734F] dark:text-[#6AD8A7] flex items-center justify-center shrink-0">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-extrabold text-[#B8860B] dark:text-[#F2D06B]">
                          Akses PIN Komunitas
                        </h3>
                        <p className="text-[11px] text-[#6C7F76] dark:text-[#B8B2A2]">
                          Khusus anggota majelis sholawat
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPinModal(false)}
                      aria-label="Tutup modal PIN"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#6C7F76] hover:bg-[#FFF9EA]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleCommunityPinSubmit} className="space-y-3">
                    <div>
                      <label
                        htmlFor="community-pin-input"
                        className="block text-xs font-bold text-[#2F4F4F] dark:text-[#EAE4D3] mb-1.5"
                      >
                        Masukkan PIN Komunitas
                      </label>
                      <input
                        id="community-pin-input"
                        type="password"
                        inputMode="numeric"
                        autoFocus
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value);
                          setPinError('');
                        }}
                        placeholder="Masukkan PIN (uji coba: 1447)"
                        className="w-full min-h-[44px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/80 px-3.5 text-sm text-[#2F4F4F] dark:text-[#EAE4D3] focus:outline-none focus:border-[#0F734F]"
                      />
                    </div>

                    {pinError && (
                      <div className="rounded-xl bg-[#FDECEA] dark:bg-[#3A1E24] border border-[#C0504D]/40 px-3 py-2 text-[11.5px] font-semibold text-[#C0504D] dark:text-[#F28B82]">
                        {pinError}
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowPinModal(false)}
                        className="flex-1 min-h-[42px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/70 text-xs font-bold text-[#2F4F4F] dark:text-[#EAE4D3]"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="flex-1 min-h-[42px] rounded-xl bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-xs font-bold"
                      >
                        Masuk
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* POP-UP MODAL: KONFIRMASI LOG OUT KOMUNITAS */}
            {showLogoutConfirm && (
              <div
                className="fixed lg:absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-5"
                role="dialog"
                aria-modal="true"
                aria-label="Konfirmasi Keluar Komunitas"
              >
                <div className="w-full max-w-[340px] rounded-[24px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/80 p-5 shadow-2xl space-y-4 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#F6E3B8] dark:bg-[#382C11] text-[#B8860B] dark:text-[#F2D06B] flex items-center justify-center mx-auto">
                    <LogOut className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[15px] font-extrabold text-[#2F4F4F] dark:text-[#F4EBD0]">
                      Konfirmasi Keluar
                    </h3>
                    <p className="text-xs text-[#6C7F76] dark:text-[#B8B2A2] leading-relaxed">
                      Apakah Anda yakin ingin keluar dari akses komunitas?
                    </p>
                  </div>
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowLogoutConfirm(false)}
                      className="flex-1 min-h-[42px] rounded-xl bg-[#FFF9EA] dark:bg-[#143025] border border-[#E8C872]/70 text-xs font-bold text-[#2F4F4F] dark:text-[#EAE4D3]"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmLogout}
                      className="flex-1 min-h-[42px] rounded-xl bg-[#C0504D] text-white text-xs font-bold"
                    >
                      Ya, Keluar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Toast Notification */}
            {toastMsg && (
              <div className="fixed lg:absolute left-1/2 bottom-20 -translate-x-1/2 z-40 max-w-[90%] text-center bg-[#0F4D36]/95 text-[#F7E3A1] text-xs font-semibold px-4 py-2.5 rounded-full border border-[#F2D06B]/50 shadow-lg pointer-events-none">
                {toastMsg}
              </div>
            )}

            {/* 9. BILAH NAVIGASI BAWAH */}
            <nav
              aria-label="Navigasi utama"
              className="fixed lg:absolute bottom-0 left-0 right-0 z-30 bg-[#FFFAF0]/95 dark:bg-[#1D372A]/95 backdrop-blur-md border-t border-[#E8C872]/45 px-1"
            >
              <div className="grid grid-cols-5 items-center h-16">
                {navItems.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setLandingBook(null);
                      }}
                      className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors px-1 ${
                        isActive
                          ? 'text-[#0F734F] dark:text-[#5AD29D]'
                          : 'text-[#93A39B] dark:text-[#86998F] hover:text-[#2F4F4F] dark:hover:text-[#D5CEBC]'
                      }`}
                    >
                      <span className={`transition-transform ${isActive ? 'scale-105' : ''}`}>
                        {tab.icon}
                      </span>
                      <span
                        className={`text-[9.5px] leading-tight whitespace-nowrap truncate max-w-full ${
                          isActive ? 'font-bold' : 'font-medium'
                        }`}
                      >
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>

        {/* RIGHT COLUMN (Desktop Companion Reader + Offline HTML Download) */}
        <aside className="hidden lg:flex lg:col-span-7 flex-col gap-4 sticky top-6">
          <div className="rounded-[22px] bg-[#FFFAF0] dark:bg-[#10261D] border border-[#E8C872]/60 px-5 py-3.5 flex items-center justify-between gap-3 shadow-[0_4px_14px_rgba(184,134,11,0.06)]">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#B8860B] dark:text-[#F2D06B]">
                KITAB PINDAI &amp; BACAAN MAJELIS
              </p>
              <p className="text-sm font-bold text-[#2F4F4F] dark:text-[#F4EBD0] truncate mt-0.5">
                {desktopPane === 'book'
                  ? `${activeBook.title} — ${activeBook.subtitle}`
                  : selectedSholawat.title}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 bg-[#FFF9EA] dark:bg-[#143025] p-1 rounded-xl border border-[#E8C872]/50">
                <button
                  type="button"
                  onClick={() => setDesktopPane('book')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    desktopPane === 'book'
                      ? 'bg-[#0F734F] text-white'
                      : 'text-[#2F4F4F] dark:text-[#D5CEBC] hover:text-[#0F734F]'
                  }`}
                >
                  Naskah ({activeBook.countLabel})
                </button>
                <button
                  type="button"
                  onClick={() => setDesktopPane('sholawat')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    desktopPane === 'sholawat'
                      ? 'bg-[#0F734F] text-white'
                      : 'text-[#2F4F4F] dark:text-[#D5CEBC] hover:text-[#0F734F]'
                  }`}
                >
                  Teks &amp; Tasbih
                </button>
              </div>

              <PWAInstallButton variant="compact" />

              <a
                href="/Buku-Sholawat-Versi-Komunitas-Offline.html"
                download="Buku-Sholawat-Versi-Komunitas.html"
                className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#0F734F] to-[#23A070] text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shadow-xs hover:opacity-95 transition-opacity"
              >
                <Download className="w-3.5 h-3.5 text-[#F2D06B]" />
                <span>Unduh HTML Offline</span>
              </a>
            </div>
          </div>

          {desktopPane === 'book' ? (
            <ScanBookReader
              book={activeBook}
              sholawatItems={activeBookSholawatList}
            />
          ) : (
            <SholawatReader
              item={selectedSholawat}
              isFavorite={favoriteIds.includes(selectedSholawat.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </aside>
      </div>

      {/* FULLSCREEN SCAN / BOOK OVERLAY (#fsOverlay) */}
      {fullscreenBook && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center md:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenBook.title}
        >
          <ScanBookReader
            book={fullscreenBook}
            sholawatItems={SHOLAWAT_ITEMS.filter(
              (i) => i.collectionId === fullscreenBook.id
            )}
            onClose={() => setFullscreenBook(null)}
            isModal
          />
        </div>
      )}

      {/* MOBILE / TABLET SLIDE-UP SHOLAWAT READER SHEET */}
      {mobileReaderOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-xs flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={selectedSholawat.title}
        >
          <div
            className="absolute inset-0"
            onClick={() => setMobileReaderOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg">
            <SholawatReader
              item={selectedSholawat}
              isFavorite={favoriteIds.includes(selectedSholawat.id)}
              onToggleFavorite={handleToggleFavorite}
              onClose={() => setMobileReaderOpen(false)}
              isModal
            />
          </div>
        </div>
      )}
    </div>
  );
}
