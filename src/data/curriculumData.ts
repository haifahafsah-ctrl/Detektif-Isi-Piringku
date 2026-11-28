import {
  DigestiveOrgan,
  HabitCardItem,
  LocalFoodItem,
  MissionKey,
  NutrientInfo,
  PageRoute,
  PlateFoodItem,
} from '../types';

export interface MissionMeta {
  key: MissionKey;
  letter: string;
  stageName: string;
  pageTitle: string;
  route: PageRoute;
  shortDesc: string;
  accentBg: string;
  accentText: string;
  borderColor: string;
}

export const MISSIONS_META: MissionMeta[] = [
  {
    key: 'd',
    letter: 'D',
    stageName: 'Dekatkan',
    pageTitle: 'Ayo Mulai',
    route: 'misi-1',
    shortDesc: 'Mengamati cerita dua piring makanan dan memantik rasa ingin tahu.',
    accentBg: 'bg-[#E9F3EC]',
    accentText: 'text-[#2D6242]',
    borderColor: 'border-[#C5DEC9]',
  },
  {
    key: 'h',
    letter: 'H',
    stageName: 'Hubungkan',
    pageTitle: 'Hubungkan dengan Hidupku',
    route: 'misi-2',
    shortDesc: 'Mengaitkan gizi seimbang dengan kebiasaan makan dan pangan lokal.',
    accentBg: 'bg-[#FDF0C4]',
    accentText: 'text-[#6A5209]',
    borderColor: 'border-[#EED88E]',
  },
  {
    key: 'e',
    letter: 'E',
    stageName: 'Eksplorasi',
    pageTitle: 'Ayo Menjelajah',
    route: 'misi-3',
    shortDesc: 'Menjelajahi 4 pos penyelidikan, simulasi, permainan, dan LKPD.',
    accentBg: 'bg-[#FDE4CF]',
    accentText: 'text-[#874312]',
    borderColor: 'border-[#F2C39A]',
  },
  {
    key: 't',
    letter: 'T',
    stageName: 'Tukar Gagasan',
    pageTitle: 'Ruang Diskusi',
    route: 'misi-4',
    shortDesc: 'Berdiskusi memecahkan kasus kebiasaan makan Andi bersama kelompok.',
    accentBg: 'bg-[#FCE4EC]',
    accentText: 'text-[#8C2B4D]',
    borderColor: 'border-[#F2BDCE]',
  },
  {
    key: 'i',
    letter: 'I',
    stageName: 'Ikat Konsep',
    pageTitle: 'Ikat Ilmuku',
    route: 'misi-5',
    shortDesc: 'Peta konsep, infografis, fakta atau mitos, dan kuis penguatan.',
    accentBg: 'bg-[#EDE7F6]',
    accentText: 'text-[#4B3482]',
    borderColor: 'border-[#CFC1E8]',
  },
  {
    key: 'k',
    letter: 'K',
    stageName: 'Karya & Refleksi',
    pageTitle: 'Karyaku',
    route: 'misi-6',
    shortDesc: 'Merancang menu sehat, galeri karya, refleksi diri, dan janji detektif.',
    accentBg: 'bg-[#E5F2EE]',
    accentText: 'text-[#205E50]',
    borderColor: 'border-[#BEE0D6]',
  },
];

export const CAPAIAN_PEMBELAJARAN =
  'Merefleksikan sistem organ tubuh manusia yang dikaitkan dengan cara menjaga kesehatan tubuhnya.';

export const TUJUAN_PEMBELAJARAN: string[] = [
  'Melalui pengamatan ilustrasi, peserta didik mampu menjelaskan hubungan antara proses pencernaan makanan dan pemenuhan kebutuhan gizi tubuh dengan tepat.',
  'Melalui eksplorasi website, peserta didik mampu menganalisis kandungan zat gizi pada berbagai jenis makanan berdasarkan manfaatnya bagi kesehatan tubuh.',
  'Melalui diskusi kelompok, peserta didik mampu menganalisis hubungan kebiasaan makan dengan kesehatan sistem organ tubuh manusia berdasarkan permasalahan yang disajikan.',
  'Melalui kegiatan proyek, peserta didik mampu merancang menu makanan sehari-hari berdasarkan prinsip gizi seimbang secara kreatif dan tepat.',
  'Melalui kegiatan refleksi, peserta didik mampu mengevaluasi kebiasaan makan sehari-hari dan menentukan upaya perbaikan untuk menjaga kesehatan tubuhnya.',
];

export const AKU_BISA_LIST: string[] = [
  'Menjelaskan hubungan pencernaan makanan dengan kebutuhan gizi tubuh.',
  'Mengetahui jenis zat gizi dan manfaatnya.',
  'Menganalisis kebiasaan makan dan pengaruhnya terhadap kesehatan.',
  'Menyusun menu makanan bergizi seimbang.',
  'Memperbaiki kebiasaan makan dan pola hidup sehari-hari.',
];

export const DAILY_HABIT_CARDS = [
  {
    id: 'sarapan',
    label: 'Sarapan sebelum berangkat sekolah',
    desc: 'Memberi energi awal agar fokus belajar di pagi hari.',
    emoji: '🥣',
  },
  {
    id: 'bekal',
    label: 'Membawa bekal makanan',
    desc: 'Bekal buatan rumah lebih bersih, hemat, dan terjamin gizinya.',
    emoji: '🍱',
  },
  {
    id: 'kantin',
    label: 'Membeli jajanan di kantin',
    desc: 'Perlu teliti memilih jajanan yang bersih dan tidak terlalu manis.',
    emoji: '🏫',
  },
  {
    id: 'keluarga',
    label: 'Makan bersama keluarga',
    desc: 'Menumbuhkan kebiasaan makan teratur dengan menu beragam.',
    emoji: '👨‍👩‍👧‍👦',
  },
  {
    id: 'air',
    label: 'Minum air putih',
    desc: 'Menjaga cairan tubuh tetap terpenuhi sepanjang aktivitas.',
    emoji: '💧',
  },
  {
    id: 'buah-sayur',
    label: 'Mengonsumsi buah dan sayuran',
    desc: 'Kaya vitamin, mineral, dan serat untuk pencernaan sehat.',
    emoji: '🥗',
  },
];

export const LOCAL_FOODS_DATA: LocalFoodItem[] = [
  {
    id: 'nasi',
    name: 'Nasi',
    group: 'Makanan Pokok (1/3 Piring)',
    plateCategory: 'pokok',
    nutrients: 'Karbohidrat, sedikit protein nabati',
    benefit: 'Menjadi sumber energi utama agar tubuh bertenaga saat belajar dan bermain.',
    emoji: '🍚',
    accentBg: 'bg-[#FDF0C4]',
  },
  {
    id: 'jagung',
    name: 'Jagung',
    group: 'Makanan Pokok (1/3 Piring)',
    plateCategory: 'pokok',
    nutrients: 'Karbohidrat, serat, vitamin B',
    benefit: 'Memberi tenaga sekaligus membantu melancarkan kerja pencernaan.',
    emoji: '🌽',
    accentBg: 'bg-[#FDF0C4]',
  },
  {
    id: 'tempe',
    name: 'Tempe',
    group: 'Lauk-Pauk (1/6 Piring)',
    plateCategory: 'lauk',
    nutrients: 'Protein nabati, vitamin B12, mineral zat besi',
    benefit: 'Mendukung pertumbuhan tubuh, memperbaiki jaringan, dan menjaga kesehatan pencernaan.',
    emoji: '🫘',
    accentBg: 'bg-[#FDE4CF]',
  },
  {
    id: 'tahu',
    name: 'Tahu',
    group: 'Lauk-Pauk (1/6 Piring)',
    plateCategory: 'lauk',
    nutrients: 'Protein nabati, kalsium',
    benefit: 'Membantu pertumbuhan sel tubuh dan menjaga kekuatan tulang.',
    emoji: '🧈',
    accentBg: 'bg-[#FDE4CF]',
  },
  {
    id: 'ikan-pepes',
    name: 'Ikan Pepes',
    group: 'Lauk-Pauk (1/6 Piring)',
    plateCategory: 'lauk',
    nutrients: 'Protein hewani, lemak sehat (omega-3), mineral',
    benefit: 'Membantu pertumbuhan otak, membangun otot, dan diolah tanpa minyak berlebih.',
    emoji: '🐟',
    accentBg: 'bg-[#FDE4CF]',
  },
  {
    id: 'sayur-asem',
    name: 'Sayur Asem',
    group: 'Sayuran (1/3 Piring)',
    plateCategory: 'sayur',
    nutrients: 'Vitamin A, vitamin C, mineral, dan serat',
    benefit: 'Membantu daya tahan tubuh dan melancarkan proses pencernaan.',
    emoji: '🍲',
    accentBg: 'bg-[#E9F3EC]',
  },
  {
    id: 'lalapan',
    name: 'Lalapan',
    group: 'Sayuran (1/3 Piring)',
    plateCategory: 'sayur',
    nutrients: 'Serat, vitamin, mineral, dan air',
    benefit: 'Menyegarkan tubuh, membantu pencernaan lancar, dan menjaga kesehatan kulit.',
    emoji: '🥬',
    accentBg: 'bg-[#E9F3EC]',
  },
  {
    id: 'karedok',
    name: 'Karedok',
    group: 'Sayuran (1/3 Piring)',
    plateCategory: 'sayur',
    nutrients: 'Serat, vitamin, mineral, dan lemak nabati dari kacang',
    benefit: 'Membantu memenuhi kebutuhan sayuran segar dan sumber energi tambahan.',
    emoji: '🥗',
    accentBg: 'bg-[#E9F3EC]',
  },
  {
    id: 'pisang',
    name: 'Pisang',
    group: 'Buah-Buahan (1/6 Piring)',
    plateCategory: 'buah',
    nutrients: 'Vitamin B6, vitamin C, mineral kalium, karbohidrat alami',
    benefit: 'Memberi energi cepat yang sehat dan membantu kerja otot serta pencernaan.',
    emoji: '🍌',
    accentBg: 'bg-[#FCE4EC]',
  },
  {
    id: 'pepaya',
    name: 'Pepaya',
    group: 'Buah-Buahan (1/6 Piring)',
    plateCategory: 'buah',
    nutrients: 'Vitamin C, vitamin A, serat, dan air',
    benefit: 'Sangat baik membantu kelancaran buang air besar dan menjaga daya tahan tubuh.',
    emoji: '🥭',
    accentBg: 'bg-[#FCE4EC]',
  },
];

export const BEKAL_CHOICES = [
  { id: 'nasi-hangat', name: 'Nasi Putih / Nasi Merah', category: 'Makanan Pokok', healthy: true, emoji: '🍚' },
  { id: 'jagung-rebus', name: 'Jagung Rebus', category: 'Makanan Pokok', healthy: true, emoji: '🌽' },
  { id: 'ayam-panggang', name: 'Ayam Panggang / Ikan Pepes', category: 'Lauk-Pauk', healthy: true, emoji: '🍗' },
  { id: 'telur-tempe', name: 'Telur Dadar & Tempe Goreng Tipis', category: 'Lauk-Pauk', healthy: true, emoji: '🍳' },
  { id: 'tumis-bayam', name: 'Sayur Bayam & Wortel', category: 'Sayuran', healthy: true, emoji: '🥬' },
  { id: 'lalap-timun', name: 'Lalapan Timun & Tomat Bersih', category: 'Sayuran', healthy: true, emoji: '🥒' },
  { id: 'potongan-pisang', name: 'Buah Pisang / Jeruk', category: 'Buah-Buahan', healthy: true, emoji: '🍌' },
  { id: 'potongan-pepaya', name: 'Potongan Pepaya Segar', category: 'Buah-Buahan', healthy: true, emoji: '🍈' },
  { id: 'air-putih-bekal', name: 'Air Putih dalam Tumbler', category: 'Minuman Sehat', healthy: true, emoji: '💧' },
  { id: 'minuman-manis-kemasan', name: 'Minuman Rasa Manis Kemasan', category: 'Tinggi Gula', healthy: false, emoji: '🧃' },
  { id: 'gorengan-plastik', name: 'Gorengan Terbuka Tanpa Penutup', category: 'Kurang Higienis & Tinggi Lemak', healthy: false, emoji: '🥟' },
  { id: 'keripik-asin', name: 'Camilan Keripik Tinggi Garam', category: 'Tinggi Garam', healthy: false, emoji: '🥨' },
];

export const NUTRIENTS_DATA: NutrientInfo[] = [
  {
    id: 'karbohidrat',
    name: 'Karbohidrat',
    functionText: 'Berfungsi sebagai sumber energi utama bagi tubuh untuk belajar, bergerak, dan bermain.',
    examples: 'Nasi, jagung, kentang, dan singkong.',
    sampleFood: 'Nasi',
    sampleEmoji: '🍚',
    colorBg: 'bg-[#FDF0C4]',
    colorText: 'text-[#6A5209]',
    borderColor: 'border-[#EED88E]',
  },
  {
    id: 'protein',
    name: 'Protein',
    functionText: 'Berfungsi mendukung pertumbuhan dan memperbaiki jaringan tubuh yang rusak.',
    examples: 'Ikan, telur, daging, tahu, dan tempe.',
    sampleFood: 'Ikan & Telur',
    sampleEmoji: '🐟',
    colorBg: 'bg-[#FDE4CF]',
    colorText: 'text-[#874312]',
    borderColor: 'border-[#F2C39A]',
  },
  {
    id: 'lemak',
    name: 'Lemak',
    functionText: 'Berfungsi sebagai sumber dan cadangan energi serta membantu penyerapan vitamin tertentu.',
    examples: 'Alpukat, kacang-kacangan, dan minyak.',
    sampleFood: 'Alpukat',
    sampleEmoji: '🥑',
    colorBg: 'bg-[#EDE7F6]',
    colorText: 'text-[#4B3482]',
    borderColor: 'border-[#CFC1E8]',
  },
  {
    id: 'vitamin',
    name: 'Vitamin',
    functionText: 'Berfungsi membantu menjaga fungsi dan kesehatan tubuh serta meningkatkan daya tahan tubuh.',
    examples: 'Berbagai jenis buah dan sayuran.',
    sampleFood: 'Jeruk & Wortel',
    sampleEmoji: '🍊',
    colorBg: 'bg-[#FCE4EC]',
    colorText: 'text-[#8C2B4D]',
    borderColor: 'border-[#F2BDCE]',
  },
  {
    id: 'mineral',
    name: 'Mineral',
    functionText: 'Berfungsi mendukung berbagai fungsi tubuh, termasuk kesehatan tulang dan pembentukan darah.',
    examples: 'Susu, ikan, dan sayuran hijau.',
    sampleFood: 'Susu & Bayam',
    sampleEmoji: '🥛',
    colorBg: 'bg-[#E9F3EC]',
    colorText: 'text-[#2D6242]',
    borderColor: 'border-[#C5DEC9]',
  },
  {
    id: 'air',
    name: 'Air',
    functionText: 'Berfungsi membantu mengatur suhu tubuh, mengangkut zat gizi, dan memenuhi kebutuhan cairan tubuh.',
    examples: 'Air putih matang dan air dari buah segar.',
    sampleFood: 'Air Putih',
    sampleEmoji: '💧',
    colorBg: 'bg-[#E5F2EE]',
    colorText: 'text-[#205E50]',
    borderColor: 'border-[#BEE0D6]',
  },
];

export const PLATE_FOODS_DATA: PlateFoodItem[] = [
  { id: 'nasi', name: 'Nasi', category: 'pokok', emoji: '🍚' },
  { id: 'jagung', name: 'Jagung', category: 'pokok', emoji: '🌽' },
  { id: 'kentang', name: 'Kentang', category: 'pokok', emoji: '🥔' },
  { id: 'singkong', name: 'Singkong', category: 'pokok', emoji: '🍠' },
  { id: 'ikan', name: 'Ikan', category: 'lauk', emoji: '🐟' },
  { id: 'ayam', name: 'Ayam', category: 'lauk', emoji: '🍗' },
  { id: 'telur', name: 'Telur', category: 'lauk', emoji: '🥚' },
  { id: 'tahu', name: 'Tahu', category: 'lauk', emoji: '🧈' },
  { id: 'tempe', name: 'Tempe', category: 'lauk', emoji: '🫘' },
  { id: 'bayam', name: 'Bayam', category: 'sayur', emoji: '🥬' },
  { id: 'wortel', name: 'Wortel', category: 'sayur', emoji: '🥕' },
  { id: 'kangkung', name: 'Kangkung', category: 'sayur', emoji: '🌿' },
  { id: 'brokoli', name: 'Brokoli', category: 'sayur', emoji: '🥦' },
  { id: 'pisang', name: 'Pisang', category: 'buah', emoji: '🍌' },
  { id: 'jeruk', name: 'Jeruk', category: 'buah', emoji: '🍊' },
  { id: 'pepaya', name: 'Pepaya', category: 'buah', emoji: '🥭' },
  { id: 'apel', name: 'Apel', category: 'buah', emoji: '🍎' },
];

export const DIGESTIVE_ORGANS: DigestiveOrgan[] = [
  {
    id: 'mulut',
    order: 1,
    name: 'Mulut',
    shortRole: 'Mengunyah & air liur',
    functionText: 'Tempat makanan dikunyah dan bercampur dengan air liur untuk memulai proses pencernaan.',
    processText: 'Gigi menghancurkan makanan menjadi potongan kecil dan air liur membantu melembutkan serta mulai memecah zat gizi.',
    colorHex: '#E88D48',
  },
  {
    id: 'kerongkongan',
    order: 2,
    name: 'Kerongkongan',
    shortRole: 'Menyalurkan makanan',
    functionText: 'Berfungsi menyalurkan makanan dari mulut menuju lambung.',
    processText: 'Otot kerongkongan melakukan gerakan meremas-remas (peristaltik) untuk mendorong makanan ke lambung.',
    colorHex: '#D99B26',
  },
  {
    id: 'lambung',
    order: 3,
    name: 'Lambung',
    shortRole: 'Mengaduk dengan asam & enzim',
    functionText: 'Berfungsi mengaduk dan mencerna makanan dengan bantuan asam dan enzim.',
    processText: 'Makanan diaduk hingga menjadi bubur halus; asam lambung membantu membunuh kuman dan enzim memecah protein.',
    colorHex: '#C95B7A',
  },
  {
    id: 'usus-halus',
    order: 4,
    name: 'Usus Halus',
    shortRole: 'Menyerap zat gizi',
    functionText: 'Berfungsi melanjutkan proses pencernaan dan menyerap sebagian besar zat gizi.',
    processText: 'Zat gizi yang sudah diubah menjadi bagian sangat sederhana diserap oleh dinding usus halus dan diedarkan darah ke seluruh tubuh.',
    colorHex: '#3D7A55',
  },
  {
    id: 'usus-besar',
    order: 5,
    name: 'Usus Besar',
    shortRole: 'Menyerap air & bentuk feses',
    functionText: 'Berfungsi menyerap sebagian air yang tersisa dan membantu membentuk feses.',
    processText: 'Sisa makanan yang tidak diserap diambil kembali airnya sehingga menjadi padat dan mudah dikeluarkan.',
    colorHex: '#6F52A8',
  },
  {
    id: 'rektum',
    order: 6,
    name: 'Rektum',
    shortRole: 'Menyimpan feses sementara',
    functionText: 'Berfungsi menyimpan feses sementara sebelum dikeluarkan.',
    processText: 'Saat rektum penuh, tubuh memberi sinyal bahwa sudah waktunya buang air besar.',
    colorHex: '#4F778E',
  },
  {
    id: 'anus',
    order: 7,
    name: 'Anus',
    shortRole: 'Jalan keluar feses',
    functionText: 'Merupakan tempat keluarnya feses dari tubuh.',
    processText: 'Sisa pencernaan yang tidak dibutuhkan tubuh dikeluarkan melalui anus.',
    colorHex: '#5B6B60',
  },
];

export const HABIT_SORT_ITEMS: HabitCardItem[] = [
  {
    id: 'h1',
    title: 'Cuci tangan pakai sabun sebelum makan',
    description: 'Membersihkan tangan dengan air mengalir dan sabun sebelum menyentuh makanan.',
    category: 'terapkan',
    feedback: 'Benar! Mencuci tangan mencegah kuman ikut masuk bersama makanan ke dalam saluran pencernaan.',
    emoji: '🧼',
  },
  {
    id: 'h2',
    title: 'Minum air putih 6–8 gelas setiap hari',
    description: 'Membawa botol air putih dan rutin minum sepanjang hari.',
    category: 'terapkan',
    feedback: 'Tepat! Air putih membantu mengangkut zat gizi, mengatur suhu tubuh, dan melancarkan pencernaan.',
    emoji: '💧',
  },
  {
    id: 'h3',
    title: 'Makan sayur dan buah setiap hari',
    description: 'Selalu melengkapi piring makan dengan aneka sayuran dan buah.',
    category: 'terapkan',
    feedback: 'Hebat! Sayur dan buah kaya vitamin, mineral, dan serat yang penting untuk daya tahan tubuh.',
    emoji: '🥦',
  },
  {
    id: 'h4',
    title: 'Jajan minuman manis kemasan setiap hari',
    description: 'Sering mengganti air putih dengan minuman tinggi gula.',
    category: 'perbaiki',
    feedback: 'Perlu diperbaiki! Konsumsi gula berlebihan tidak baik untuk kesehatan tubuh dan membuat tubuh kurang cairan sehat.',
    emoji: '🥤',
  },
  {
    id: 'h5',
    title: 'Melewatkan sarapan dan makan jajanan gorengan saja',
    description: 'Berangkat sekolah tanpa sarapan lalu hanya makan gorengan.',
    category: 'perbaiki',
    feedback: 'Perlu diperbaiki! Tidak sarapan membuat tubuh mudah lemas dan sulit berkonsentrasi di kelas.',
    emoji: '🍟',
  },
  {
    id: 'h6',
    title: 'Berolahraga dan tidur cukup 8–9 jam',
    description: 'Aktif bermain atau berolahraga sore hari dan tidak tidur larut malam.',
    category: 'terapkan',
    feedback: 'Benar! Aktivitas fisik membuat tubuh bugar dan tidur cukup membantu organ tubuh pulih.',
    emoji: '🏃',
  },
];

export const FACT_MYTH_ITEMS = [
  {
    id: 1,
    statement: 'Semua makanan yang mengandung lemak harus dihindari.',
    answer: 'Mitos' as const,
    explanation:
      'Tubuh tetap membutuhkan lemak dalam jumlah yang sesuai. Lemak berfungsi sebagai sumber dan cadangan energi serta membantu penyerapan vitamin tertentu.',
  },
  {
    id: 2,
    statement: 'Makanan bergizi harus selalu mahal.',
    answer: 'Mitos' as const,
    explanation:
      'Makanan bergizi dapat diperoleh dari bahan makanan lokal yang terjangkau, seperti tempe, tahu, sayuran, dan buah-buahan.',
  },
  {
    id: 3,
    statement: 'Sebagian besar penyerapan zat gizi terjadi di usus halus.',
    answer: 'Fakta' as const,
    explanation:
      'Usus halus merupakan organ tempat sebagian besar zat gizi diserap agar dapat dimanfaatkan oleh tubuh.',
  },
  {
    id: 4,
    statement: 'Mengonsumsi satu jenis makanan saja sudah cukup untuk memenuhi seluruh kebutuhan gizi.',
    answer: 'Mitos' as const,
    explanation:
      'Tubuh membutuhkan berbagai zat gizi sehingga kita perlu mengonsumsi makanan yang beragam dan seimbang.',
  },
  {
    id: 5,
    statement: 'Mengonsumsi makanan yang beragam membantu memenuhi kebutuhan gizi tubuh.',
    answer: 'Fakta' as const,
    explanation:
      'Berbagai jenis makanan menyediakan kandungan zat gizi yang berbeda dan saling melengkapi.',
  },
];

export const CONCEPT_QUIZ_ITEMS = [
  {
    id: 1,
    question: 'Mengapa kita perlu mengonsumsi makanan yang beragam?',
    options: [
      { key: 'A', text: 'Karena setiap makanan memiliki kandungan zat gizi yang berbeda.' },
      { key: 'B', text: 'Karena semua makanan memiliki manfaat yang sama.' },
      { key: 'C', text: 'Karena tubuh hanya membutuhkan karbohidrat.' },
      { key: 'D', text: 'Karena makanan yang beragam tidak perlu dicerna.' },
    ],
    correct: 'A',
    explanation:
      'Tidak ada satu jenis makanan pun yang memiliki semua zat gizi secara lengkap, sehingga kita perlu makan makanan beragam.',
  },
  {
    id: 2,
    question: 'Bagaimana sistem pencernaan membantu tubuh memperoleh zat gizi?',
    options: [
      { key: 'A', text: 'Menghentikan perjalanan makanan.' },
      { key: 'B', text: 'Mengolah makanan menjadi zat yang lebih sederhana sehingga dapat diserap.' },
      { key: 'C', text: 'Mengubah seluruh makanan menjadi air.' },
      { key: 'D', text: 'Menghilangkan seluruh zat gizi dari makanan.' },
    ],
    correct: 'B',
    explanation:
      'Sistem pencernaan memecah makanan menjadi zat-zat sederhana agar mudah diserap oleh usus halus.',
  },
  {
    id: 3,
    question: 'Mengapa sayur, buah, makanan pokok, dan lauk-pauk perlu dikonsumsi secara seimbang?',
    options: [
      { key: 'A', text: 'Agar semua makanan memiliki rasa yang sama.' },
      { key: 'B', text: 'Agar tubuh tidak membutuhkan air.' },
      { key: 'C', text: 'Agar kebutuhan berbagai zat gizi tubuh dapat terpenuhi.' },
      { key: 'D', text: 'Agar proses pencernaan berhenti.' },
    ],
    correct: 'C',
    explanation:
      'Prinsip Isi Piringku memastikan karbohidrat, protein, lemak, vitamin, dan mineral terpenuhi secara seimbang.',
  },
  {
    id: 4,
    question: 'Apa hubungan konsumsi makanan berserat dan air putih yang cukup dengan sistem pencernaan?',
    options: [
      { key: 'A', text: 'Menghentikan kerja usus.' },
      { key: 'B', text: 'Membantu mendukung kelancaran buang air besar.' },
      { key: 'C', text: 'Menghilangkan seluruh bakteri dalam tubuh.' },
      { key: 'D', text: 'Menggantikan semua kebutuhan zat gizi.' },
    ],
    correct: 'B',
    explanation:
      'Serat dari sayur dan buah bersama air putih membuat feses lebih lunak sehingga buang air besar lancar.',
  },
  {
    id: 5,
    question: 'Bagaimana cara menjaga kesehatan tubuh melalui kebiasaan sehari-hari?',
    options: [
      { key: 'A', text: 'Mengonsumsi satu jenis makanan saja.' },
      { key: 'B', text: 'Menghindari aktivitas fisik.' },
      { key: 'C', text: 'Mengonsumsi minuman manis setiap saat.' },
      { key: 'D', text: 'Mengonsumsi makanan bergizi seimbang, menjaga kebersihan, dan aktif bergerak.' },
    ],
    correct: 'D',
    explanation:
      'Pola hidup sehat memadukan gizi seimbang, kebersihan diri, air putih cukup, dan aktivitas fisik rutin.',
  },
];

export const EVALUATION_QUESTIONS = [
  {
    id: 1,
    question: 'Zat gizi yang menjadi sumber energi utama bagi tubuh adalah ....',
    options: [
      { key: 'A', text: 'Vitamin' },
      { key: 'B', text: 'Karbohidrat' },
      { key: 'C', text: 'Mineral' },
      { key: 'D', text: 'Air' },
    ],
    correct: 'B',
    explanation: 'Karbohidrat merupakan sumber energi utama bagi tubuh.',
  },
  {
    id: 2,
    question: 'Berikut ini makanan yang merupakan sumber protein adalah ....',
    options: [
      { key: 'A', text: 'Nasi dan jagung' },
      { key: 'B', text: 'Bayam dan wortel' },
      { key: 'C', text: 'Telur dan ikan' },
      { key: 'D', text: 'Apel dan jeruk' },
    ],
    correct: 'C',
    explanation: 'Telur dan ikan merupakan sumber protein yang membantu pertumbuhan dan perbaikan jaringan tubuh.',
  },
  {
    id: 3,
    question: 'Salah satu manfaat vitamin bagi tubuh adalah ....',
    options: [
      { key: 'A', text: 'Membantu menjaga kesehatan tubuh' },
      { key: 'B', text: 'Menggantikan fungsi air' },
      { key: 'C', text: 'Menjadi satu-satunya sumber energi' },
      { key: 'D', text: 'Menghentikan proses pencernaan' },
    ],
    correct: 'A',
    explanation: 'Vitamin membantu menjaga fungsi dan kesehatan tubuh.',
  },
  {
    id: 4,
    question:
      'Dalam konsep Isi Piringku, setengah bagian piring diisi oleh sayuran dan buah-buahan. Setengah bagian lainnya diisi oleh ....',
    options: [
      { key: 'A', text: 'Lauk-pauk dan minyak' },
      { key: 'B', text: 'Buah dan lauk-pauk' },
      { key: 'C', text: 'Sayur dan buah' },
      { key: 'D', text: 'Makanan pokok dan lauk-pauk' },
    ],
    correct: 'D',
    explanation:
      'Setengah bagian piring terdiri atas makanan pokok dan lauk-pauk, sedangkan setengah bagian lainnya terdiri atas sayuran dan buah-buahan.',
  },
  {
    id: 5,
    question: 'Rani ingin membuat bekal yang sesuai dengan prinsip gizi seimbang. Menu yang paling tepat adalah ....',
    options: [
      { key: 'A', text: 'Nasi, ayam, sayur bayam, buah jeruk, dan air putih' },
      { key: 'B', text: 'Mi instan dan keripik kentang' },
      { key: 'C', text: 'Roti manis dan minuman bersoda' },
      { key: 'D', text: 'Nasi dan kerupuk saja' },
    ],
    correct: 'A',
    explanation: 'Menu tersebut mencakup makanan pokok, lauk-pauk, sayuran, buah-buahan, dan air putih.',
  },
  {
    id: 6,
    question: 'Proses pencernaan makanan pertama kali terjadi di ....',
    options: [
      { key: 'A', text: 'Lambung' },
      { key: 'B', text: 'Usus halus' },
      { key: 'C', text: 'Mulut' },
      { key: 'D', text: 'Usus besar' },
    ],
    correct: 'C',
    explanation: 'Proses pencernaan dimulai di mulut melalui pengunyahan dan bantuan air liur.',
  },
  {
    id: 7,
    question: 'Organ pencernaan yang berfungsi menyerap sebagian besar zat gizi dari makanan adalah ....',
    options: [
      { key: 'A', text: 'Kerongkongan' },
      { key: 'B', text: 'Usus halus' },
      { key: 'C', text: 'Lambung' },
      { key: 'D', text: 'Mulut' },
    ],
    correct: 'B',
    explanation: 'Sebagian besar penyerapan zat gizi terjadi di usus halus.',
  },
  {
    id: 8,
    question: 'Setelah makanan dikunyah dan ditelan, makanan akan melewati organ ....',
    options: [
      { key: 'A', text: 'Usus besar' },
      { key: 'B', text: 'Lambung' },
      { key: 'C', text: 'Usus halus' },
      { key: 'D', text: 'Kerongkongan' },
    ],
    correct: 'D',
    explanation: 'Kerongkongan menyalurkan makanan yang telah ditelan menuju lambung.',
  },
  {
    id: 9,
    question:
      'Dito sering mengonsumsi makanan cepat saji dan jarang makan sayur serta buah. Kebiasaan yang sebaiknya dilakukan Dito untuk memperbaiki pola makannya adalah ....',
    options: [
      { key: 'A', text: 'Mengurangi minum air putih' },
      { key: 'B', text: 'Mengonsumsi makanan yang beragam dan bergizi seimbang' },
      { key: 'C', text: 'Menghindari semua makanan yang mengandung lemak' },
      { key: 'D', text: 'Mengganti makanan utama dengan camilan' },
    ],
    correct: 'B',
    explanation: 'Mengonsumsi makanan yang beragam dan bergizi seimbang membantu memenuhi kebutuhan zat gizi tubuh.',
  },
  {
    id: 10,
    question: 'Berikut ini tindakan yang menunjukkan kebiasaan hidup sehat adalah ....',
    options: [
      { key: 'A', text: 'Tidur larut malam setiap hari' },
      { key: 'B', text: 'Tidak sarapan sebelum sekolah' },
      { key: 'C', text: 'Berolahraga secara teratur dan mengonsumsi makanan bergizi' },
      { key: 'D', text: 'Mengonsumsi minuman manis setiap hari' },
    ],
    correct: 'C',
    explanation: 'Aktivitas fisik dan konsumsi makanan bergizi membantu menjaga kesehatan tubuh.',
  },
];

export const HABIT_REFLECTION_STATEMENTS: string[] = [
  'Saya sarapan sebelum berangkat sekolah.',
  'Saya makan sayur dan buah setiap hari.',
  'Saya minum air putih yang cukup.',
  'Saya mengonsumsi makanan yang beragam dan bergizi seimbang.',
  'Saya mencuci tangan sebelum makan.',
  'Saya membatasi konsumsi makanan dan minuman yang terlalu manis.',
  'Saya berolahraga atau melakukan aktivitas fisik.',
  'Saya tidur dan beristirahat dengan cukup.',
];

export const RUBRIC_ASPECTS = [
  {
    id: 'aspect1' as const,
    title: 'Kesesuaian dengan Prinsip Isi Piringku',
    levels: [
      { score: 4, desc: 'Seluruh menu sesuai dengan prinsip Isi Piringku.' },
      { score: 3, desc: 'Sebagian besar menu sesuai dengan prinsip Isi Piringku.' },
      { score: 2, desc: 'Sebagian kecil menu sesuai dengan prinsip Isi Piringku.' },
      { score: 1, desc: 'Menu belum sesuai dengan prinsip Isi Piringku.' },
    ],
  },
  {
    id: 'aspect2' as const,
    title: 'Keberagaman Makanan',
    levels: [
      { score: 4, desc: 'Menu sangat beragam dan mencakup seluruh kelompok makanan.' },
      { score: 3, desc: 'Menu cukup beragam dengan sedikit kekurangan.' },
      { score: 2, desc: 'Menu kurang beragam.' },
      { score: 1, desc: 'Menu tidak menunjukkan keberagaman makanan.' },
    ],
  },
  {
    id: 'aspect3' as const,
    title: 'Penjelasan Manfaat Makanan',
    levels: [
      { score: 4, desc: 'Menjelaskan kandungan dan manfaat zat gizi dengan tepat dan lengkap.' },
      { score: 3, desc: 'Menjelaskan manfaat zat gizi dengan tepat tetapi kurang lengkap.' },
      { score: 2, desc: 'Penjelasan manfaat zat gizi masih kurang tepat.' },
      { score: 1, desc: 'Belum mampu menjelaskan manfaat zat gizi.' },
    ],
  },
  {
    id: 'aspect4' as const,
    title: 'Kreativitas dan Kerapian',
    levels: [
      { score: 4, desc: 'Karya sangat menarik, kreatif, dan rapi.' },
      { score: 3, desc: 'Karya menarik dan cukup rapi.' },
      { score: 2, desc: 'Karya kurang menarik dan kurang rapi.' },
      { score: 1, desc: 'Karya belum tersusun dengan baik.' },
    ],
  },
];
