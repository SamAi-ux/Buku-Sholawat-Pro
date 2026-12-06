export type CollectionId =
  | 'al-barzanji'
  | 'simtuddurar'
  | 'syiiran'
  | 'doa-pembuka'
  | 'sholawat-pembuka'
  | 'wirid-harian';

export type FilterKey =
  | ''
  | "Syi'iran"
  | 'Sholawat Pembuka'
  | 'Wirid Harian'
  | 'Doa Pembuka'
  | 'Barzanji'
  | 'Sholawat Badar'
  | 'Lainnya';

export interface FilterChip {
  label: string;
  filter: FilterKey;
}

export interface BookSection {
  name: string;
  from: number;
  to: number;
}

export interface CustomBookPage {
  type: 'text' | 'image' | 'pdf';
  title?: string;
  body?: string;
  src?: string;
}

export interface CollectionMeta {
  id: string;
  title: string;
  countLabel: string;
  subtitle: string;
  cat: FilterKey;
  kind: 'scan' | 'book';
  scanDir?: string;
  totalScanPages?: number;
  sections?: BookSection[];
  customPages?: CustomBookPage[];
  iconBg: string;
  iconBgDark: string;
  iconColor: string;
  iconColorDark: string;
  isCustom?: boolean;
}

export interface SholawatVerse {
  arabic: string;
  latin: string;
  translation: string;
}

export interface SholawatItem {
  id: string;
  title: string;
  arabicTitle: string;
  collectionId: string;
  cat: FilterKey;
  author: string;
  fadhilah: string;
  recommendedCount: number;
  openCountLabel?: string;
  verses: SholawatVerse[];
}

export interface PrayerCity {
  city: string;
  temp: string;
  weather: string;
  nextLabel: string;
  activePrayer: string;
  times: {
    name: string;
    time: string;
  }[];
}

export interface MajelisEvent {
  id: string;
  title: string;
  dayTime: string;
  location: string;
  host: string;
  kitab: string;
  attendees: number;
}

export const SIM_SECTIONS: BookSection[] = [
  { name: 'Sampul Naskah', from: 1, to: 1 },
  { name: '1. Ya Robbi Sholli', from: 2, to: 3 },
  { name: '2. Assalamu ’Alaik', from: 4, to: 4 },
  { name: '3. Isyfa’ Lana', from: 5, to: 5 },
  { name: '4. Li Khomsatun', from: 5, to: 5 },
  { name: '5. Maulid — Kisah Kelahiran & Akhlak Beliau', from: 6, to: 28 },
  { name: '6. Do’a Simthud Dhuror', from: 29, to: 34 },
  { name: '7. Ya Habibana ’Ali', from: 35, to: 35 },
];

export const BARZ_SECTIONS: BookSection[] = [
  { name: 'Sampul Naskah', from: 1, to: 1 },
  { name: 'Pembuka — Ya Rabi Sholla (Doa Sebelum Maulid)', from: 2, to: 2 },
  { name: 'Mawlid Al-Barzanji — Pembuka & Bismillah', from: 3, to: 3 },
  { name: 'Silsilah Nasab Nabi SAW', from: 4, to: 6 },
  { name: 'Kejadian Sebelum Kelahiran Nabi', from: 7, to: 7 },
  { name: 'Kisah Kelahiran Nabi & Makam Al-Qiyam', from: 8, to: 8 },
  { name: 'Sholawat & Penutup Maulid', from: 9, to: 9 },
];

export const INITIAL_COLLECTIONS: CollectionMeta[] = [
  {
    id: 'al-barzanji',
    title: 'Al Barzanji',
    countLabel: '9 hal.',
    subtitle: 'Miftahul Khoir · Maulid Al Barzanji',
    cat: 'Barzanji',
    kind: 'scan',
    scanDir: '/assets/scans/barzanji',
    totalScanPages: 9,
    sections: BARZ_SECTIONS,
    iconBg: 'bg-[#D8EFE2]',
    iconBgDark: 'dark:bg-[#163B2C]',
    iconColor: 'text-[#0F734F]',
    iconColorDark: 'dark:text-[#5AD29D]',
  },
  {
    id: 'simtuddurar',
    title: 'Simṭuddurar',
    countLabel: '35 hal.',
    subtitle: 'Maulid Simthud Dhuror · Majelis Ta’lim Sabilu Taubah',
    cat: 'Barzanji',
    kind: 'scan',
    scanDir: '/assets/scans/simtuddurar',
    totalScanPages: 35,
    sections: SIM_SECTIONS,
    iconBg: 'bg-[#DCE8F8]',
    iconBgDark: 'dark:bg-[#162D3F]',
    iconColor: 'text-[#3E6FA8]',
    iconColorDark: 'dark:text-[#7BB8EE]',
  },
  {
    id: 'syiiran',
    title: "Syi'iran",
    countLabel: '4 naskah',
    subtitle: 'Lagu sholawat · 4 naskah',
    cat: "Syi'iran",
    kind: 'book',
    iconBg: 'bg-[#EDE2F8]',
    iconBgDark: 'dark:bg-[#2A2044]',
    iconColor: 'text-[#7A4FA8]',
    iconColorDark: 'dark:text-[#B59DF0]',
  },
  {
    id: 'doa-pembuka',
    title: 'Doa Pembuka',
    countLabel: '5 naskah',
    subtitle: 'Doa pembuka majelis · 5 naskah',
    cat: 'Doa Pembuka',
    kind: 'book',
    iconBg: 'bg-[#F8ECC4]',
    iconBgDark: 'dark:bg-[#3A3014]',
    iconColor: 'text-[#B8860B]',
    iconColorDark: 'dark:text-[#F2D06B]',
  },
  {
    id: 'sholawat-pembuka',
    title: 'Sholawat Pembuka',
    countLabel: '6 naskah',
    subtitle: 'Sholawat awal majelis · 6 naskah',
    cat: 'Sholawat Pembuka',
    kind: 'book',
    iconBg: 'bg-[#F6E3B8]',
    iconBgDark: 'dark:bg-[#382C11]',
    iconColor: 'text-[#B8860B]',
    iconColorDark: 'dark:text-[#F2D06B]',
  },
  {
    id: 'wirid-harian',
    title: 'Wirid Harian',
    countLabel: '9 naskah',
    subtitle: 'Wirid & dzikir harian · 9 naskah',
    cat: 'Wirid Harian',
    kind: 'book',
    iconBg: 'bg-[#D9EED2]',
    iconBgDark: 'dark:bg-[#173A21]',
    iconColor: 'text-[#2E8B57]',
    iconColorDark: 'dark:text-[#66D19E]',
  },
];

export const FILTER_CHIPS: FilterChip[] = [
  { label: 'Semua', filter: '' },
  { label: "Syi'iran", filter: "Syi'iran" },
  { label: 'Sholawat Pembuka', filter: 'Sholawat Pembuka' },
  { label: 'Wirid Sehari-hari', filter: 'Wirid Harian' },
  { label: 'Doa & Nariyah', filter: 'Doa Pembuka' },
  { label: 'Barzanji', filter: 'Barzanji' },
];

export const PRAYER_CITIES: PrayerCity[] = [
  {
    city: 'Surabaya, Jawa Timur',
    temp: '32°C',
    weather: 'Gerimis ringan',
    nextLabel: 'Besok Subuh · 03:39',
    activePrayer: 'SUBUH',
    times: [
      { name: 'SUBUH', time: '03:39' },
      { name: 'SYURUQ', time: '05:04' },
      { name: 'DZUHUR', time: '11:19' },
      { name: 'ASHAR', time: '14:46' },
      { name: 'MAGHRIB', time: '17:35' },
      { name: 'ISYA', time: '18:51' },
    ],
  },
  {
    city: 'Malang, Jawa Timur',
    temp: '26°C',
    weather: 'Sejuk berawan',
    nextLabel: 'Besok Subuh · 03:41',
    activePrayer: 'SUBUH',
    times: [
      { name: 'SUBUH', time: '03:41' },
      { name: 'SYURUQ', time: '05:06' },
      { name: 'DZUHUR', time: '11:20' },
      { name: 'ASHAR', time: '14:47' },
      { name: 'MAGHRIB', time: '17:37' },
      { name: 'ISYA', time: '18:53' },
    ],
  },
  {
    city: 'Yogyakarta, DIY',
    temp: '29°C',
    weather: 'Cerah berawan',
    nextLabel: 'Besok Subuh · 03:49',
    activePrayer: 'SUBUH',
    times: [
      { name: 'SUBUH', time: '03:49' },
      { name: 'SYURUQ', time: '05:13' },
      { name: 'DZUHUR', time: '11:28' },
      { name: 'ASHAR', time: '14:54' },
      { name: 'MAGHRIB', time: '17:44' },
      { name: 'ISYA', time: '19:00' },
    ],
  },
  {
    city: 'Jakarta, DKI Jakarta',
    temp: '31°C',
    weather: 'Berawan hangat',
    nextLabel: 'Besok Subuh · 04:05',
    activePrayer: 'SUBUH',
    times: [
      { name: 'SUBUH', time: '04:05' },
      { name: 'SYURUQ', time: '05:27' },
      { name: 'DZUHUR', time: '11:42' },
      { name: 'ASHAR', time: '15:07' },
      { name: 'MAGHRIB', time: '17:56' },
      { name: 'ISYA', time: '19:11' },
    ],
  },
];

export const SHOLAWAT_ITEMS: SholawatItem[] = [
  {
    id: 'nariyah',
    title: 'Sholawat Nariyah (Tafrijiyah)',
    arabicTitle: 'الصَّلَاةُ النَّارِيَّةُ',
    collectionId: 'doa-pembuka',
    cat: 'Doa Pembuka',
    author: 'Syekh Ibrahim At-Tazi',
    fadhilah: 'Pembuka pintu rezeki, pelapang kesulitan, dan penguat ikhtiar majelis.',
    recommendedCount: 11,
    openCountLabel: 'Al Barzanji · dibuka 12 kali',
    verses: [
      {
        arabic:
          'اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلٰى سَيِّدِنَا مُحَمَّدِ الَّذِيْ تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ',
        latin:
          'Allāhumma ṣalli ṣalātan kāmilatan wa sallim salāman tāmman ‘alā sayyidinā Muḥammadinil-lażī tanḥallu bihil-‘uqadu wa tanfariju bihil-kurabu',
        translation:
          'Ya Allah, limpahkanlah sholawat yang sempurna dan salam yang penuh kesejahteraan kepada junjungan kami Nabi Muhammad, yang dengan berkahnya terurai segala ikatan kesukaran dan terlepas segala kesusahan.',
      },
      {
        arabic:
          'وَتُقْضٰى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيْمِ وَعَلٰى آلِهِ وَصَحْبِهِ فِيْ كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُوْمٍ لَكَ',
        latin:
          'wa tuqḍā bihil-ḥawā’iju wa tunālu bihir-raghā’ibu wa ḥusnul-khawātimi wa yustasqal-ghamāmu biwajhihil-karīmi wa ‘alā ālihī wa ṣaḥbihī fī kulli lamḥatin wa nafasin bi‘adadi kulli ma‘lūmil-lak.',
        translation:
          'Ditunaikan segala hajat, diraih segala cita-cita dan husnul khotimah, serta diturunkan hujan rahmat berkat wajahnya yang mulia; juga kepada keluarga dan sahabatnya di setiap kedipan mata dan hembusan napas sebanyak ilmu-Mu.',
      },
    ],
  },
  {
    id: 'badar',
    title: 'Sholawat Badar (Badriyah)',
    arabicTitle: 'صَلَوَاتُ بَدْرِيَّة',
    collectionId: 'sholawat-pembuka',
    cat: 'Sholawat Pembuka',
    author: 'KH. M. Ali Manshur',
    fadhilah: 'Pujian penuh mahabbah kepada Rasulullah SAW dan para ahli Badar, diamalkan saat pembukaan majelis.',
    recommendedCount: 3,
    verses: [
      {
        arabic:
          'صَلَاةُ اللهِ سَلَامُ اللهِ ۞ عَلٰى طٰهَ رَسُوْلِ اللهِ\nصَلَاةُ اللهِ سَلَامُ اللهِ ۞ عَلٰى يٰسٓ حَبِيْبِ اللهِ',
        latin:
          'Ṣalātullāhi salāmullāhi ‘alā Ṭāhā Rasūlillāh · Ṣalātullāhi salāmullāhi ‘alā Yāsīn Ḥabībillāh',
        translation:
          'Rahmat dan keselamatan Allah semoga tercurah kepada Thaha (Nabi Muhammad) utusan Allah. Rahmat dan keselamatan Allah semoga tercurah kepada Yasin kekasih Allah.',
      },
      {
        arabic:
          'تَوَسَّلْنَا بِبِسْمِ اللهِ ۞ وَبِالْهَادِيْ رَسُوْلِ اللهِ\nوَكُلِّ مُجَاهِدٍ لِلّٰهِ ۞ بِأَهْلِ الْبَدْرِ يَا اَللهُ',
        latin:
          'Tawassalnā bibismillāh wa bil-hādī Rasūlillāh · Wa kulli mujāhidin lillāh bi-ahlil-badri yā Allāh',
        translation:
          'Kami bertawasul dengan menyebut nama Allah dan dengan sang pemberi petunjuk utusan Allah, serta seluruh pejuang di jalan Allah bersama ahli Badar, ya Allah.',
      },
    ],
  },
  {
    id: 'qomarun',
    title: "Qomarun (Syi'iran)",
    arabicTitle: 'قَمَرٌ سَيِّدْنَا النَّبِيْ قَمَرٌ',
    collectionId: 'syiiran',
    cat: "Syi'iran",
    author: 'Qasidah Syi\'ir Pujian Nabi',
    fadhilah: 'Lantunan syi\'ir lembut menggambarkan keelokan akhlak dan rupa Rasulullah SAW.',
    recommendedCount: 3,
    openCountLabel: "Syi'iran · dibuka 8 kali",
    verses: [
      {
        arabic:
          'قَمَرٌ قَمَرٌ ۞ قَمَرٌ سَيِّدْنَا النَّبِيْ قَمَرٌ\nوَجَمِيْلٌ وَجَمِيْلٌ ۞ وَجَمِيْلٌ سَيِّدْنَا النَّبِيْ وَجَمِيْلٌ',
        latin:
          'Qamarun, qamarun, qamarun sayyidnā n-Nabī qamarun · Wa jamīl, wa jamīl, wa jamīl sayyidnā n-Nabī wa jamīl.',
        translation:
          'Bagaikan bulan purnama, junjungan kita Nabi Muhammad bagaikan purnama. Dan sungguh indah mempesona, junjungan kita Nabi Muhammad sungguh indah.',
      },
      {
        arabic:
          'وَكَفُّ الْمُصْطَفٰى كَالْوَرْدِ نَادِيْ ۞ وَعِطْرُهَا يَبْقٰى إِذَا مَسَّتْ أَيَادِيْ',
        latin:
          'Wa kafful-Muṣṭafā kal-wardi nādī · Wa ‘iṭruhā yabqā iżā massat ayādī.',
        translation:
          'Telapak tangan Nabi Al-Musthafa bagaikan bunga mawar yang segar mewangi, dan keharumannya tetap melekat bila disentuh tangan-tangan.',
      },
    ],
  },
  {
    id: 'tibbil-qulub',
    title: 'Sholawat Tibbil Qulub (Syifa)',
    arabicTitle: 'صَلَوَاتُ طِبِّ الْقُلُوْبِ',
    collectionId: 'sholawat-pembuka',
    cat: 'Sholawat Pembuka',
    author: 'Habib Ahmad bin Umar Al-Hinduan',
    fadhilah: 'Penyejuk hati, penyembuh lahir dan batin, serta penenang jiwa yang gelisah.',
    recommendedCount: 7,
    verses: [
      {
        arabic:
          'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ طِبِّ الْقُلُوْبِ وَدَوَائِهَا، وَعَافِيَةِ الْأَبْدَانِ وَشِفَائِهَا، وَنُوْرِ الْأَبْصَارِ وَضِيَائِهَا، وَعَلٰى آلِهِ وَصَحْبِهِ وَسَلِّمْ',
        latin:
          'Allāhumma ṣalli ‘alā sayyidinā Muḥammadin ṭibbil-qulūbi wa dawā’ihā, wa ‘āfiyatil-abdāni wa syifā’ihā, wa nūril-abṣāri wa ḍiyā’ihā, wa ‘alā ālihī wa ṣaḥbihī wa sallim.',
        translation:
          'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad, sang penyembuh hati dan obatnya, penyehat badan dan kesembuhannya, cahaya penglihatan dan sinarnya; serta kepada keluarga dan sahabatnya.',
      },
    ],
  },
  {
    id: 'syiir-tanpo-waton',
    title: "Syi'ir Tanpo Waton",
    arabicTitle: 'أَسْتَغْفِرُ اللهَ رَبَّ الْبَرَايَا',
    collectionId: 'syiiran',
    cat: "Syi'iran",
    author: 'Syi\'ir Nasihat Pesantren',
    fadhilah: 'Mengajak jamaah menjaga kelembutan hati, kerukunan sosial, dan istiqamah dzikir.',
    recommendedCount: 1,
    verses: [
      {
        arabic:
          'أَسْتَغْفِرُ اللهَ رَبَّ الْبَرَايَا ۞ أَسْتَغْفِرُ اللهَ مِنَ الْخَطَايَا\nرَبِّ زِدْنِيْ عِلْمًا نَافِعًا ۞ وَوَفِّقْنِيْ عَمَلًا صَالِحًا',
        latin:
          'Astaghfirullāha rabbal-barāyā, astaghfirullāha minal-khaṭāyā · Rabbi zidnī ‘ilman nāfi‘ā, wa waffiqnī ‘amalan ṣāliḥā.',
        translation:
          'Aku memohon ampun kepada Allah Tuhan seluruh makhluk; aku memohon ampun dari segala kesalahan. Ya Tuhanku tambahkanlah ilmu yang bermanfaat dan bimbinglah aku pada amal saleh.',
      },
      {
        arabic:
          'ياَ رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ ۞ يَا رَفِيْعَ الشَّانِ وَالدَّرَجِ',
        latin:
          'Ngawiti ingsun nglaras syi’iran · Kelawan muji maring Pangeran · Kang paring rahmat lan kenikmatan · Rino wengine tanpo pitungan.',
        translation:
          'Kupersembahkan lantunan syi\'ir ini dengan memuji kepada Tuhan yang melimpahkan rahmat dan kenikmatan siang dan malam tanpa terhitung.',
      },
    ],
  },
  {
    id: 'doa-iftitah-majelis',
    title: 'Doa Pembuka Majelis & Tawassul',
    arabicTitle: 'دُعَاءُ افْتِتَاحِ الْمَجْلِسِ',
    collectionId: 'doa-pembuka',
    cat: 'Doa Pembuka',
    author: 'Adab Majelis Al-Hidayah',
    fadhilah: 'Menghadirkan niat tulus dan mengharap keberkahan sebelum melantunkan sholawat.',
    recommendedCount: 1,
    verses: [
      {
        arabic:
          'اَللّٰهُمَّ افْتَحْ لَنَا أَبْوَابَ الْخَيْرِ وَأَبْوَابَ الْبَرَكَةِ وَأَبْوَابَ النِّعْمَةِ وَأَبْوَابَ الرِّزْقِ وَأَبْوَابَ الْقُوَّةِ وَأَبْوَابَ الصِّحَّةِ وَأَبْوَابَ السَّلَامَةِ',
        latin:
          'Allāhummaftaḥ lanā abwābal-khairi wa abwābal-barakati wa abwāban-ni‘mati wa abwābar-rizqi wa abwābal-quwwati wa abwābaṣ-ṣiḥḥati wa abwābas-salāmah.',
        translation:
          'Ya Allah, bukakanlah bagi kami pintu-pintu kebaikan, keberkahan, kenikmatan, rezeki, kekuatan, kesehatan, dan keselamatan.',
      },
    ],
  },
  {
    id: 'wirid-setelah-sholat',
    title: 'Wirid Setelah Sholat (Tasbih 33×)',
    arabicTitle: 'سُبْحَانَ اللهِ وَالْحَمْدُ لِلّٰهِ وَاللهُ أَكْبَرُ',
    collectionId: 'wirid-harian',
    cat: 'Wirid Harian',
    author: 'Amalan Ba\'da Sholat',
    fadhilah: 'Menenangkan hati setelah sholat fardhu serta menghapus kekhilafan harian.',
    recommendedCount: 33,
    openCountLabel: 'Wirid Harian · dibuka 21 kali',
    verses: [
      {
        arabic:
          'سُبْحَانَ اللهِ (٣٣×) ۞ اَلْحَمْدُ لِلّٰهِ (٣٣×) ۞ اَللهُ أَكْبَرُ (٣٣×)',
        latin: 'Subḥānallāh (33x) · Alḥamdulillāh (33x) · Allāhu Akbar (33x)',
        translation:
          'Maha Suci Allah (33x), Segala puji bagi Allah (33x), Allah Maha Besar (33x).',
      },
    ],
  },
  {
    id: 'wirid-sayyidul-istighfar',
    title: 'Sayyidul Istighfar & Wirid Pagi',
    arabicTitle: 'سَيِّدُ الْاِسْتِغْفَارِ',
    collectionId: 'wirid-harian',
    cat: 'Wirid Harian',
    author: 'Hadis Riwayat Bukhari',
    fadhilah: 'Induk dari segala istighfar, dianjurkan dibaca setiap pagi dan petang dengan penuh keyakinan.',
    recommendedCount: 3,
    verses: [
      {
        arabic:
          'اَللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ خَلَقْتَنِيْ وَأَنَا عَبْدُكَ وَأَنَا عَلٰى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ',
        latin:
          'Allāhumma anta rabbī lā ilāha illā anta khalaqtanī wa ana ‘abduka wa ana ‘alā ‘ahdika wa wa‘dika mastaṭa‘tu, a‘ūżu bika min syarri mā ṣana‘tu.',
        translation:
          'Ya Allah, Engkaulah Tuhanku, tiada Tuhan selain Engkau. Engkau menciptakanku dan aku adalah hamba-Mu, aku berada dalam janji dan ikatan-Mu semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku.',
      },
    ],
  },
];

export const YASIN_TAHLIL_SECTIONS = [
  {
    id: 'yasin-1',
    title: 'Surat Yasin · 83 Ayat',
    subtitle: 'Dilengkapi terjemahan & tajwid warna',
    arabic:
      'يٰسٓ ۝ وَالْقُرْاٰنِ الْحَكِيْمِ ۝ اِنَّكَ لَمِنَ الْمُرْسَلِيْنَ ۝ عَلٰى صِرَاطٍ مُّسْتَقِيْمٍ ۝ تَنْزِيْلَ الْعَزِيْزِ الرَّحِيْمِ',
    latin:
      'Yā Sīn (1) · Wal-Qur’ānil-ḥakīm (2) · Innaka laminal-mursalīn (3) · ‘Alā ṣirāṭim-mustaqīm (4) · Tanzīlal-‘azīzir-raḥīm (5)',
    translation:
      'Ya Sin. Demi Al-Qur\'an yang penuh hikmah, sungguh engkau (Muhammad) adalah salah seorang dari rasul-rasul yang berada di atas jalan yang lurus, sebagai wahyu yang diturunkan oleh Yang Maha Perkasa lagi Maha Penyayang.',
  },
  {
    id: 'tahlil-1',
    title: 'Tahlil Lengkap',
    subtitle: 'Bacaan rutin ziarah & hajat',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ ۞ مُحَمَّدٌ رَّسُوْلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
    latin: 'Lā ilāha illallāh · Muḥammadur-Rasūlullāhi ṣallallāhu ‘alaihi wa sallam.',
    translation:
      'Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah, semoga sholawat dan salam tercurah kepada beliau.',
  },
  {
    id: 'tahlil-doa',
    title: 'Doa Arwah',
    subtitle: 'Doa untuk almarhum & keluarga',
    arabic:
      'اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ وَأَكْرِمْ نُزُلَهُمْ وَوَسِّعْ مَدْخَلَهُمْ',
    latin:
      'Allāhummaghfir lahum warḥamhum wa ‘āfihim wa‘fu ‘anhum wa akrim nuzulahum wa wassi‘ madkhalahum.',
    translation:
      'Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakanlah dan maafkanlah mereka, muliakanlah tempat tinggalnya serta luaskanlah tempat masuknya.',
  },
];

export const INITIAL_MAJELIS_EVENTS: MajelisEvent[] = [
  {
    id: 'ev-1',
    title: "Jamaah Ba'dah Maghrib",
    dayTime: "Setiap Hari · Ba'dah Maghrib",
    location: 'Masjid Al-Hidayah, Wonokromo, Surabaya',
    host: 'Majelis Sholawat Al-Hidayah',
    kitab: 'Jumlah hadir hari ini: 42 orang',
    attendees: 42,
  },
  {
    id: 'ev-2',
    title: 'Kajian Mingguan',
    dayTime: 'Sabtu, 19:30 WIB',
    location: 'Pendopo Majelis Al-Hidayah, Wonokromo',
    host: 'Ustadz Ahmad Fauzi',
    kitab: 'Simṭuddurar & Kajian Akhlak',
    attendees: 86,
  },
  {
    id: 'ev-3',
    title: 'Amalan Sholawat Rutin',
    dayTime: 'Kamis, 19:30 WIB (Malam Jumat)',
    location: 'Musholla & Majelis Al-Hidayah RW 04',
    host: '248 Anggota Aktif',
    kitab: 'Total sholawat jamaah: 12.480 kali',
    attendees: 124,
  },
];

export const COMMUNITY_PIN = '1447';
export const ADMIN_PIN = '7860';
export const SESSION_STORAGE_KEY = 'buku_sholawat_community_session_v1';
export const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

