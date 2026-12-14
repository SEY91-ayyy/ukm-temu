import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Camera,
  Check,
  ChevronRight,
  CircleHelp,
  Compass,
  Dumbbell,
  ExternalLink,
  Handshake,
  Heart,
  Languages,
  Leaf,
  Lightbulb,
  Menu,
  Mic2,
  Mountain,
  Newspaper,
  Palette,
  PenLine,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react';

type View = 'home' | 'login' | 'quiz' | 'result';
type ScoreMap = Record<string, number>;

type Category = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  tone: string;
};

type Ukm = {
  id: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
};

type QuizOption = {
  id: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  scores: ScoreMap;
};

type QuizQuestion = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  options: QuizOption[];
};

const categories: Category[] = [
  {
    id: 'keagamaan',
    label: 'Keagamaan & Keislaman',
    description: 'Ruang bertumbuh bersama nilai, kajian, dan spiritualitas.',
    icon: BookOpen,
    tone: 'sage',
  },
  {
    id: 'pengembangan',
    label: 'Jurnalistik & Pengembangan Diri',
    description: 'Asah gagasan, komunikasi, bahasa, dan jiwa kepemimpinan.',
    icon: Lightbulb,
    tone: 'amber',
  },
  {
    id: 'olahraga',
    label: 'Olahraga',
    description: 'Bangun stamina, disiplin, dan chemistry dalam tim.',
    icon: Dumbbell,
    tone: 'coral',
  },
  {
    id: 'bela-diri',
    label: 'Bela Diri',
    description: 'Latih fokus, keberanian, mental, dan kekuatan fisik.',
    icon: Target,
    tone: 'navy',
  },
  {
    id: 'seni',
    label: 'Seni & Kreativitas',
    description: 'Temukan panggung untuk mengekspresikan ide dan karya.',
    icon: Palette,
    tone: 'sky',
  },
  {
    id: 'alam',
    label: 'Pecinta Alam',
    description: 'Berpetualang sambil merawat lingkungan dan sesama.',
    icon: Leaf,
    tone: 'forest',
  },
  {
    id: 'ukk',
    label: 'UKK Universitas',
    description: 'Unit kegiatan khusus yang terbuka untuk seluruh fakultas.',
    icon: ShieldCheck,
    tone: 'navy',
  },
];

const ukms: Ukm[] = [
  { id: 'ldm', name: 'LDM', category: 'keagamaan', description: 'Lembaga dakwah mahasiswa untuk syiar Islam di kampus, pembinaan keagamaan, dan penguatan spiritual melalui kegiatan keislaman bersama.', keywords: ['dakwah', 'spiritual', 'komunitas'] },
  { id: 'pupq', name: 'UPTQ (PUPQ)', category: 'keagamaan', description: 'Unit Pengembangan Tilawatil Qur’an, kerap tertulis PUPQ: wadah mengkaji Al-Qur’an, melatih tilawah dan tahfidz, serta mengembangkan seni Islami.', keywords: ['tilawah', 'tahfidz', 'seni Islami'] },
  { id: 'lpik', name: 'LPIK', category: 'keagamaan', description: 'Lembaga pengkajian ilmu keislaman: ruang diskusi, telaah, dan pendalaman wawasan Islam secara ilmiah dan kritis.', keywords: ['kajian', 'ilmu', 'diskusi'] },
  { id: 'suaka', name: 'LPM SUAKA', category: 'pengembangan', description: 'Pers mahasiswa kampus: menulis berita, meliput kegiatan, memotret, dan menerbitkan informasi serta tulisan kritis seputar kampus.', keywords: ['menulis', 'media', 'foto'] },
  { id: 'wsc', name: 'WSC', category: 'pengembangan', description: 'Pusat kajian perempuan: diskusi, pemberdayaan, kesetaraan, dan isu-isu sosial yang dekat dengan kehidupan mahasiswa.', keywords: ['sosial', 'kesetaraan', 'kajian'] },
  { id: 'likm', name: 'LIKM', category: 'pengembangan', description: 'Mengembangkan kreativitas, inovasi, dan kewirausahaan, dari menggagas ide hingga mewujudkannya menjadi karya atau usaha.', keywords: ['bisnis', 'inovasi', 'kreatif'] },
  { id: 'lpb', name: 'LPB', category: 'pengembangan', description: 'Pembinaan kemampuan bahasa mahasiswa untuk melatih komunikasi lisan dan tulisan serta rasa percaya diri dalam berbahasa.', keywords: ['bahasa', 'komunikasi', 'percaya diri'] },
  { id: 'bkc', name: 'BKC', category: 'bela-diri', description: 'Karate: latihan teknik dasar, jurus, dan pertarungan terkontrol untuk membangun kedisiplinan, kebugaran, dan prestasi.', keywords: ['karate', 'fokus', 'prestasi'] },
  { id: 'fabbis', name: 'FABBIS', category: 'olahraga', description: 'Bola basket: latihan rutin, permainan tim, dan kompetisi bagi mahasiswa yang ingin berkembang di lapangan basket.', keywords: ['basket', 'tim', 'kompetisi'] },
  { id: 'ivmu', name: 'IVMU', category: 'olahraga', description: 'Bola voli untuk mahasiswa dan mahasiswi: melatih servis, umpan, dan serangan, sekaligus kekompakan serta prestasi tim.', keywords: ['voli', 'tim', 'aktif'] },
  { id: 'liga', name: 'LIGA', category: 'olahraga', description: 'Sepak bola: latihan keterampilan bermain, kebugaran, dan strategi permainan bersama tim kampus.', keywords: ['sepak bola', 'tim', 'kebugaran'] },
  { id: 'perbama', name: 'PERBAMA', category: 'olahraga', description: 'Bulu tangkis: melatih teknik pukulan, kelincahan, dan ketahanan fisik, serta mengikuti kompetisi.', keywords: ['badminton', 'kompetisi', 'aktif'] },
  { id: 'taekwondo', name: 'Tae Kwon Do', category: 'bela-diri', description: 'Bela diri asal Korea yang menonjolkan teknik tendangan, untuk melatih kedisiplinan, kebugaran, dan prestasi.', keywords: ['taekwondo', 'disiplin', 'fisik'] },
  { id: 'gahaki', name: 'PS GAHAKI', category: 'bela-diri', description: 'Perguruan pencak silat tradisional di UIN SGD yang berfokus pada pelatihan pencak silat, pelestarian budaya, dan pengkondisian fisik.', keywords: ['pencak silat', 'budaya', 'fisik'] },
  { id: 'pskm', name: 'PSKM', category: 'bela-diri', description: 'Perguruan pencak silat Krachtology Matahari: melatih jurus, olah napas, konsentrasi, dan pengendalian emosi untuk kekuatan fisik dan batin.', keywords: ['pencak silat', 'olah napas', 'mental'] },
  { id: 'tadjimalela', name: 'TADJIMALELA', category: 'bela-diri', description: 'Perguruan pencak silat yang melatih kemampuan bela diri sekaligus melestarikan budaya dan tradisi.', keywords: ['silat', 'budaya', 'tradisi'] },
  { id: 'pspspb', name: 'PS-PSPB', category: 'bela-diri', description: 'Perguruan Silat Pusaka Saputra Paku Banten: pencak silat yang mengangkat tradisi dan budaya Banten, terbuka bagi mahasiswa dari Banten maupun luar Banten.', keywords: ['silat', 'budaya Banten', 'debus'] },
  { id: 'srd', name: 'SRD', category: 'seni', description: 'Wadah berkarya seni rupa dan desain: menggambar, ilustrasi, desain, dan karya visual.', keywords: ['desain', 'ilustrasi', 'visual'] },
  { id: 'psm', name: 'PSM', category: 'seni', description: 'Paduan suara mahasiswa: melatih teknik vokal, harmonisasi suara, dan penampilan bersama di atas panggung.', keywords: ['vokal', 'musik', 'panggung'] },
  { id: 'teater', name: 'TEATER AWAL', category: 'seni', description: 'Seni pertunjukan: olah peran, drama, dan pementasan untuk melatih ekspresi serta keberanian tampil.', keywords: ['akting', 'drama', 'ekspresi'] },
  { id: 'mahapeka', name: 'MAHAPEKA', category: 'alam', description: 'Pecinta alam: pendakian, penjelajahan, dan kegiatan alam terbuka, serta aksi pelestarian lingkungan.', keywords: ['outdoor', 'lingkungan', 'petualangan'] },
  { id: 'menwa', name: 'Resimen Mahasiswa (Menwa)', category: 'ukk', description: 'Unit kegiatan khusus untuk pengembangan kepemimpinan, bela negara, disiplin, serta latihan upacara dan lapangan.', keywords: ['kepemimpinan', 'disiplin', 'bela negara'] },
  { id: 'pramuka', name: 'Pramuka', category: 'ukk', description: 'Unit kepramukaan tingkat universitas (racana) untuk pembentukan karakter, solidaritas sosial, kegiatan alam terbuka, dan pengabdian masyarakat.', keywords: ['karakter', 'sosial', 'pengabdian'] },
  { id: 'kopma', name: 'Koperasi Mahasiswa (Kopma)', category: 'ukk', description: 'Unit kegiatan khusus di bidang kewirausahaan kampus: mengelola usaha bersama dan belajar ekonomi koperasi.', keywords: ['wirausaha', 'bisnis', 'ekonomi'] },
  { id: 'ksr-pmi', name: 'KSR PMI', category: 'ukk', description: 'Relawan kemanusiaan Palang Merah Indonesia: pertolongan pertama, tanggap darurat, donor darah, dan layanan kesehatan masyarakat.', keywords: ['kemanusiaan', 'kesehatan', 'relawan'] },
];

const questions: QuizQuestion[] = [
  {
    id: 'psych-thinking',
    eyebrow: 'PSIKOTES 01 / Pola berpikir',
    title: 'Saat mendapat tugas baru yang belum pernah Anda lakukan, apa yang paling mungkin Anda lakukan?',
    description: 'Pilih kecenderungan yang paling sering muncul dalam diri Anda. Ini adalah refleksi ringan, bukan diagnosis psikologis.',
    options: [
      { id: 'step-by-step', label: 'Menyusun langkah kecil lalu mengerjakannya satu per satu', detail: 'Anda nyaman dengan struktur, konsistensi, dan progres yang jelas', icon: Target, scores: { bkc: 3, taekwondo: 3, gahaki: 3, pskm: 3, pspspb: 3, psm: 2, menwa: 5, pramuka: 3 } },
      { id: 'understand', label: 'Mencari sudut pandang dan memahami konteks sebelum mengambil kesimpulan', detail: 'Anda cenderung melihat gambaran besar sebelum mengambil kesimpulan', icon: Brain, scores: { lpik: 5, pupq: 4, wsc: 4, suaka: 2 } },
      { id: 'invent', label: 'Membuat ide dan mencoba cara yang belum biasa', detail: 'Anda berkembang saat diberi ruang untuk bereksperimen', icon: Lightbulb, scores: { likm: 6, srd: 5, teater: 2 } },
      { id: 'together', label: 'Mengajak orang lain berdiskusi atau bergerak bersama', detail: 'Anda menemukan energi dari kolaborasi dan hubungan yang dekat', icon: Users, scores: { ldm: 3, wsc: 4, fabbis: 3, ivmu: 3, liga: 3, psm: 2, pramuka: 5, 'ksr-pmi': 4, kopma: 3 } },
    ],
  },
  {
    id: 'psych-energy',
    eyebrow: 'PSIKOTES 02 / Sumber energi',
    title: 'Dalam kegiatan kampus, situasi seperti apa yang paling meningkatkan semangat Anda?',
    description: 'Bayangkan Anda sedang mengikuti kegiatan pengenalan kampus bersama mahasiswa baru lainnya.',
    options: [
      { id: 'welcome', label: 'Berinteraksi dan membuat orang merasa diterima', detail: 'Anda peka pada suasana dan senang membangun koneksi', icon: Handshake, scores: { ldm: 4, wsc: 5, psm: 3, lpb: 2 } },
      { id: 'observe', label: 'Mengamati detail lalu mengubahnya menjadi cerita', detail: 'Anda tertarik pada momen, sudut pandang, dan hal yang sering terlewat', icon: Camera, scores: { suaka: 6, srd: 3, wsc: 2 } },
      { id: 'move', label: 'Bergerak aktif dengan target yang jelas', detail: 'Anda menikmati ritme yang cepat, latihan, dan tantangan nyata', icon: Dumbbell, scores: { fabbis: 4, ivmu: 4, liga: 4, perbama: 4 } },
      { id: 'explore', label: 'Mencoba hal baru di luar rutinitas', detail: 'Rasa ingin tahu Anda berkembang ketika berada di lingkungan yang berbeda', icon: Mountain, scores: { mahapeka: 6, tadjimalela: 2, likm: 2 } },
    ],
  },
  {
    id: 'psych-decision',
    eyebrow: 'PSIKOTES 03 / Cara memilih',
    title: 'Saat memilih di antara beberapa peluang, aspek apa yang biasanya paling Anda pertimbangkan?',
    description: 'Tidak perlu berpikir terlalu lama. Pilih jawaban yang paling menggambarkan kecenderungan Anda.',
    options: [
      { id: 'meaning', label: 'Nilai dan makna yang dapat diperoleh', detail: 'Anda ingin pilihan yang diambil selaras dengan keyakinan dan tujuan hidup', icon: Heart, scores: { ldm: 4, pupq: 4, lpik: 4, mahapeka: 2 } },
      { id: 'information', label: 'Informasi, bukti, dan hal yang bisa dipelajari', detail: 'Anda menikmati proses memahami sesuatu secara mendalam', icon: BookOpen, scores: { lpik: 5, suaka: 3, wsc: 3, lpb: 2 } },
      { id: 'opportunity', label: 'Ruang untuk mencipta dan mengembangkan ide', detail: 'Anda tertarik pada kemungkinan baru dan hasil yang bisa dibuat', icon: Sparkles, scores: { likm: 6, srd: 5, teater: 2 } },
      { id: 'challenge', label: 'Tantangan yang bisa menguji kemampuan', detail: 'Anda terdorong oleh target, keberanian, dan kesempatan berprestasi', icon: Trophy, scores: { bkc: 4, taekwondo: 4, gahaki: 4, pskm: 4, pspspb: 4, fabbis: 3, ivmu: 3, liga: 3 } },
    ],
  },
  {
    id: 'psych-challenge',
    eyebrow: 'PSIKOTES 04 / Respons menghadapi tantangan',
    title: 'Ketika menghadapi situasi yang menantang, bagaimana kecenderungan Anda?',
    description: 'Tidak ada tipe yang lebih baik. Setiap kecenderungan bisa menjadi kekuatan di UKM yang berbeda.',
    options: [
      { id: 'consistent', label: 'Tetap berlatih dan memperbaiki diri sedikit demi sedikit', detail: 'Anda meyakini bahwa hasil yang baik dibangun melalui kebiasaan yang konsisten', icon: RotateCcw, scores: { bkc: 5, taekwondo: 5, gahaki: 5, pskm: 5, pspspb: 5, perbama: 2, menwa: 6, pramuka: 3 } },
      { id: 'communicate', label: 'Mencari teman bicara dan membangun dukungan', detail: 'Anda berkembang optimal ketika dapat berbagi peran dan saling memberikan dukungan', icon: Users, scores: { ldm: 3, wsc: 5, psm: 3, fabbis: 3, ivmu: 3, liga: 3, pramuka: 4, 'ksr-pmi': 5, kopma: 3 } },
      { id: 'analyze', label: 'Menjaga tenang, mengamati, lalu menyusun strategi', detail: 'Anda nyaman menggunakan pemahaman sebelum bertindak', icon: Brain, scores: { lpik: 5, pupq: 4, suaka: 3, wsc: 3 } },
      { id: 'face-it', label: 'Menghadapinya langsung dengan keberanian', detail: 'Anda memperoleh banyak pengalaman ketika berani keluar dari zona nyaman', icon: ShieldCheck, scores: { mahapeka: 4, bkc: 4, taekwondo: 4, gahaki: 4, pskm: 4, pspspb: 4, teater: 2, menwa: 5 } },
    ],
  },
  {
    id: 'psych-lead',
    eyebrow: 'PSIKOTES 05 / Gaya mengambil peran',
    title: 'Ketika kelompok belum memiliki ketua dan kegiatan harus segera berjalan, apa yang Anda lakukan?',
    description: 'Bayangkan situasi kepanitiaan atau tugas kelompok di awal perkuliahan.',
    options: [
      { id: 'take-lead', label: 'Mengambil inisiatif dan mengarahkan langkah awal', detail: 'Anda nyaman memikul tanggung jawab dan mengambil keputusan', icon: Trophy, scores: { menwa: 6, kopma: 5, pramuka: 4, likm: 3, ldm: 2 } },
      { id: 'divide', label: 'Mengusulkan pembagian tugas yang jelas', detail: 'Anda melihat kekuatan setiap orang lalu menyusun perannya', icon: Target, scores: { pramuka: 5, wsc: 4, kopma: 4, fabbis: 2, ivmu: 2 } },
      { id: 'support', label: 'Mendukung dari belakang dan menjalankan peran dengan baik', detail: 'Anda andal dalam pelaksanaan dan konsisten pada tugas Anda', icon: RotateCcw, scores: { bkc: 4, taekwondo: 4, psm: 3, gahaki: 3, pskm: 3, pspspb: 3, liga: 2 } },
      { id: 'align', label: 'Memastikan seluruh anggota saling memahami lebih dulu', detail: 'Anda menjaga kekompakan sebelum kegiatan dimulai', icon: Heart, scores: { ldm: 4, lpik: 3, wsc: 4, 'ksr-pmi': 4, lpb: 2 } },
    ],
  },
  {
    id: 'psych-rhythm',
    eyebrow: 'PSIKOTES 06 / Ritme kegiatan',
    title: 'Ritme kegiatan seperti apa yang paling nyaman bagi Anda?',
    description: 'Setiap UKM memiliki ritme yang berbeda. Pilih yang paling sesuai dengan gaya hidup Anda.',
    options: [
      { id: 'structured', label: 'Terjadwal rutin dengan aturan yang jelas', detail: 'Struktur dan kedisiplinan membuat Anda lebih fokus', icon: ShieldCheck, scores: { menwa: 6, bkc: 4, taekwondo: 4, gahaki: 3, pskm: 3, pspspb: 3, psm: 2 } },
      { id: 'flexible', label: 'Fleksibel dan dapat dikerjakan kapan saja', detail: 'Anda bekerja optimal dengan ruang dan waktu yang bebas', icon: Lightbulb, scores: { likm: 5, srd: 4, suaka: 4, lpik: 3, lpb: 3 } },
      { id: 'intense', label: 'Padat, aktif, dan penuh latihan fisik', detail: 'Anda justru semakin bersemangat ketika jadwal penuh gerak', icon: Dumbbell, scores: { fabbis: 5, ivmu: 5, liga: 5, perbama: 4, mahapeka: 3 } },
      { id: 'moderate', label: 'Santai dengan frekuensi yang wajar', detail: 'Anda menyisipkan kegiatan tanpa mengabaikan studi utama', icon: Brain, scores: { pupq: 4, wsc: 3, lpik: 3, ldm: 3, 'ksr-pmi': 3, pramuka: 3 } },
    ],
  },
  {
    id: 'weekend',
    eyebrow: 'MINAT 07 / Cara mengisi energi',
    title: 'Saat akhir pekan tiba, aktivitas apa yang paling meningkatkan antusiasme Anda?',
    description: 'Pilih pernyataan yang paling menggambarkan diri Anda saat ini. Tidak ada jawaban benar atau salah.',
    options: [
      { id: 'spiritual', label: 'Mengikuti kajian atau memperdalam ilmu agama', detail: 'Mencari ruang untuk bertumbuh secara batin dan intelektual', icon: BookOpen, scores: { ldm: 5, pupq: 6, lpik: 6 } },
      { id: 'create', label: 'Membuat karya atau mencoba ide baru', detail: 'Mendesain, menulis, membuat konten, atau membangun sesuatu', icon: Lightbulb, scores: { likm: 6, srd: 6, suaka: 3 } },
      { id: 'sport', label: 'Bergerak, latihan, atau berlatih bersama tim', detail: 'Menikmati aktivitas yang menjaga kebugaran dan membangun kebersamaan', icon: Trophy, scores: { fabbis: 5, ivmu: 5, liga: 5, perbama: 5 } },
      { id: 'outdoor', label: 'Pergi ke tempat terbuka dan menjelajah', detail: 'Menghirup udara segar, melihat alam, dan mencoba pengalaman baru', icon: Mountain, scores: { mahapeka: 8, tadjimalela: 2 } },
    ],
  },
  {
    id: 'role',
    eyebrow: 'MINAT 08 / Peran alami',
    title: 'Saat bekerja dalam kelompok, peran apa yang paling sering Anda ambil?',
    description: 'Bayangkan tugas kelompok atau kegiatan orientasi di kampus.',
    options: [
      { id: 'storyteller', label: 'Mencari cerita dan menyampaikannya', detail: 'Mewawancarai, menulis, mendokumentasikan, atau berbicara', icon: Newspaper, scores: { suaka: 7, lpb: 3, wsc: 2 } },
      { id: 'connector', label: 'Menyatukan anggota dan menjaga suasana', detail: 'Mendengarkan, mengajak, dan memastikan seluruh anggota terlibat', icon: Handshake, scores: { ldm: 3, wsc: 6, likm: 3, psm: 2, pramuka: 4, 'ksr-pmi': 4, kopma: 3 } },
      { id: 'performer', label: 'Berbicara di hadapan audiens dan menghidupkan suasana', detail: 'Menghadirkan energi, ekspresi, dan keberanian untuk tampil', icon: Mic2, scores: { teater: 7, psm: 6, lpb: 2 } },
      { id: 'strategist', label: 'Menyusun rencana dan mengejar target', detail: 'Fokus pada strategi, disiplin, dan hasil terbaik', icon: Target, scores: { likm: 4, fabbis: 3, menwa: 4, kopma: 4 } },
    ],
  },
  {
    id: 'growth',
    eyebrow: 'MINAT 09 / Arah bertumbuh',
    title: 'Kemampuan apa yang ingin paling Anda kembangkan sebagai mahasiswa baru?',
    description: 'Pilih kemampuan yang ingin Anda bawa dari kampus ke masa depan.',
    options: [
      { id: 'communication', label: 'Komunikasi dan percaya diri', detail: 'Berani menyampaikan ide dengan bahasa yang lebih kuat', icon: Languages, scores: { lpb: 7, suaka: 4, teater: 3, wsc: 2 } },
      { id: 'discipline', label: 'Disiplin, stamina, dan ketahanan mental', detail: 'Membangun rutinitas yang meningkatkan ketangguhan Anda', icon: ShieldCheck, scores: { bkc: 6, taekwondo: 6, gahaki: 5, pskm: 5, pspspb: 5, menwa: 5 } },
      { id: 'creative', label: 'Kreativitas dan portofolio karya', detail: 'Punya karya nyata yang bisa terus dikembangkan', icon: Palette, scores: { srd: 7, likm: 5, suaka: 3, teater: 2 } },
      { id: 'knowledge', label: 'Wawasan dan kedalaman berpikir', detail: 'Memahami isu, nilai, dan gagasan secara lebih kritis', icon: Brain, scores: { lpik: 7, pupq: 5, wsc: 4, ldm: 3 } },
    ],
  },
  {
    id: 'social',
    eyebrow: 'MINAT 10 / Lingkar pertemanan',
    title: 'Lingkungan seperti apa yang ingin Anda temukan di kampus?',
    description: 'Pilih atmosfer yang membuat Anda nyaman untuk berkembang.',
    options: [
      { id: 'warm', label: 'Hangat, reflektif, dan berlandaskan nilai', detail: 'Teman diskusi yang saling menguatkan dalam kebaikan', icon: Heart, scores: { ldm: 6, pupq: 5, lpik: 4, pramuka: 3, 'ksr-pmi': 3 } },
      { id: 'dynamic', label: 'Dinamis, kritis, dan penuh gagasan', detail: 'Bertemu orang yang suka berdiskusi dan membuat perubahan', icon: Zap, scores: { wsc: 6, suaka: 5, likm: 4, kopma: 3 } },
      { id: 'competitive', label: 'Solid, aktif, dan suka tantangan', detail: 'Memiliki target bersama dan merayakan kemajuan tim', icon: Users, scores: { fabbis: 5, ivmu: 5, liga: 5, perbama: 4, menwa: 3 } },
      { id: 'expressive', label: 'Ekspresif, kreatif, dan suportif', detail: 'Memiliki ruang untuk bereksperimen secara terbuka', icon: Sparkles, scores: { srd: 5, psm: 5, teater: 6 } },
    ],
  },
  {
    id: 'cause',
    eyebrow: 'MINAT 11 / Hal yang Anda pedulikan',
    title: 'Topik apa yang paling ingin Anda suarakan atau perjuangkan?',
    description: 'Jawaban ini membantu kami memahami nilai yang paling penting bagi Anda.',
    options: [
      { id: 'islamic', label: 'Pembinaan keislaman dan kehidupan yang lebih baik', detail: 'Mengajak diri sendiri dan orang lain untuk bertumbuh', icon: BookOpen, scores: { ldm: 5, pupq: 6, lpik: 5 } },
      { id: 'social', label: 'Keadilan sosial dan pemberdayaan', detail: 'Memahami isu di sekitar dan ikut menciptakan ruang yang setara', icon: Heart, scores: { wsc: 8, suaka: 2, 'ksr-pmi': 5, pramuka: 4 } },
      { id: 'environment', label: 'Lingkungan dan keberlanjutan', detail: 'Menjaga alam lewat aksi dan pengalaman langsung', icon: Leaf, scores: { mahapeka: 8, pramuka: 5 } },
      { id: 'culture', label: 'Seni, budaya, dan ekspresi lokal', detail: 'Merawat identitas sambil membuat karya yang relevan', icon: PenLine, scores: { tadjimalela: 5, srd: 4, teater: 3, psm: 3 } },
    ],
  },
  {
    id: 'challenge',
    eyebrow: 'MINAT 12 / Cara menghadapi tantangan',
    title: 'Ketika mencoba hal baru, pendekatan apa yang biasanya Anda gunakan?',
    description: 'Anda boleh memilih berdasarkan kecenderungan, bukan pengalaman sebelumnya.',
    options: [
      { id: 'practice', label: 'Latihan rutin sampai makin mahir', detail: 'Konsisten, sabar, dan senang melihat peningkatan kecil', icon: RotateCcw, scores: { bkc: 5, taekwondo: 5, gahaki: 5, pskm: 5, pspspb: 5 } },
      { id: 'experiment', label: 'Eksperimen dan melihat hasilnya', detail: 'Suka mencoba format, ide, atau cara baru', icon: Lightbulb, scores: { likm: 7, srd: 5, suaka: 3 } },
      { id: 'team', label: 'Mengajak anggota agar kegiatan lebih menarik', detail: 'Membangun energi bersama dan saling menyemangati', icon: Users, scores: { fabbis: 4, ivmu: 5, liga: 5, psm: 4, ldm: 2 } },
      { id: 'reflect', label: 'Mencari makna dan memahami lebih dalam', detail: 'Menikmati proses membaca, merenungkan, lalu menyusun pemahaman', icon: Brain, scores: { lpik: 7, pupq: 5, wsc: 4 } },
    ],
  },
  {
    id: 'experience',
    eyebrow: 'MINAT 13 / Pengalaman yang diinginkan',
    title: 'Pengalaman kampus seperti apa yang ingin Anda ceritakan nanti?',
    description: 'Bayangkan satu tahun awal Anda di UIN Sunan Gunung Djati Bandung.',
    options: [
      { id: 'stage', label: 'Memiliki kesempatan tampil yang membanggakan', detail: 'Merasakan panggung, sorotan, dan apresiasi dari karya', icon: Mic2, scores: { psm: 7, teater: 7, suaka: 2 } },
      { id: 'match', label: 'Membawa tim bertanding dan berprestasi', detail: 'Berlatih bersama, berkompetisi, dan menang sebagai tim', icon: Trophy, scores: { fabbis: 6, ivmu: 6, liga: 6, perbama: 6 } },
      { id: 'impact', label: 'Membuat program yang berdampak', detail: 'Terlibat dalam gerakan yang bermanfaat untuk sekitar', icon: Handshake, scores: { ldm: 4, wsc: 6, likm: 5, mahapeka: 4, pramuka: 5, kopma: 4, 'ksr-pmi': 5 } },
      { id: 'adventure', label: 'Menaklukkan pengalaman di luar ruang', detail: 'Menguji diri, belajar dari alam, dan pulang dengan cerita', icon: Mountain, scores: { mahapeka: 8, gahaki: 2 } },
    ],
  },
  {
    id: 'first-step',
    eyebrow: 'MINAT 14 / Langkah pertama',
    title: 'Jika mulai minggu ini, kegiatan mana yang paling ingin Anda coba?',
    description: 'Pilih berdasarkan ketertarikan Anda. Pilihan ini dapat menjadi petunjuk yang paling relevan.',
    options: [
      { id: 'camera', label: 'Meliput acara dan memotret cerita kampus', detail: 'Bergerak, bertanya, lalu mengubah momen jadi informasi', icon: Camera, scores: { suaka: 8 } },
      { id: 'design', label: 'Membuat desain atau karya visual', detail: 'Menerjemahkan ide menjadi sesuatu yang bisa dilihat', icon: Palette, scores: { srd: 8, likm: 3 } },
      { id: 'voice', label: 'Latihan vokal atau olah peran', detail: 'Mengeksplorasi suara, emosi, dan keberanian tampil', icon: Mic2, scores: { psm: 7, teater: 7 } },
      { id: 'martial', label: 'Mencoba latihan bela diri', detail: 'Membangun fokus, keberanian, dan kekuatan tubuh', icon: ShieldCheck, scores: { bkc: 5, taekwondo: 5, gahaki: 5, pskm: 5, tadjimalela: 5, pspspb: 5 } },
    ],
  },
  {
    id: 'background',
    eyebrow: 'MINAT 15 / Pengalaman sebelumnya',
    title: 'Kegiatan seperti apa yang paling sering Anda ikuti sebelum kuliah?',
    description: 'Pengalaman sebelumnya membantu kami melihat pola minat yang sudah tumbuh sejak lama.',
    options: [
      { id: 'organization', label: 'Organisasi, kepanitiaan, atau OSIS', detail: 'Terbiasa merancang kegiatan dan berkoordinasi dengan banyak orang', icon: Users, scores: { wsc: 4, menwa: 4, kopma: 4, likm: 3, pramuka: 3, ldm: 2 } },
      { id: 'scout', label: 'Pramuka, keagamaan, atau kegiatan sosial', detail: 'Terbiasa kegiatan bermassa, kerja bakti, dan pengabdian', icon: Handshake, scores: { pramuka: 7, 'ksr-pmi': 5, ldm: 4, mahapeka: 3, pupq: 3 } },
      { id: 'sport-club', label: 'Klub olahraga atau bela diri', detail: 'Terbiasa latihan rutin dan pertandingan atau kejuaraan', icon: Trophy, scores: { fabbis: 5, ivmu: 5, liga: 5, perbama: 4, bkc: 4, taekwondo: 4, gahaki: 3, pskm: 3, tadjimalela: 3, pspspb: 3 } },
      { id: 'creative-hobby', label: 'Kursus seni, menulis, atau hobi kreatif', detail: 'Terbiasa berkarya, tampil, atau menghasilkan karya visual', icon: Palette, scores: { srd: 5, psm: 5, teater: 4, suaka: 4, lpb: 3 } },
    ],
  },
  {
    id: 'contribution',
    eyebrow: 'MINAT 16 / Bentuk kontribusi',
    title: 'Bentuk kontribusi seperti apa yang paling bermakna bagi Anda?',
    description: 'Pilih cara memberi manfaat yang paling ingin Anda lakukan selama kuliah.',
    options: [
      { id: 'humanity', label: 'Membantu sesama melalui aksi kemanusiaan', detail: 'Relawan, pertolongan pertama, dan layanan masyarakat', icon: Heart, scores: { 'ksr-pmi': 7, wsc: 4, pramuka: 3 } },
      { id: 'dawah', label: 'Menghidupkan dakwah dan pendidikan keagamaan', detail: 'Mengajak sesama pada kebaikan dan memperdalam ilmu', icon: BookOpen, scores: { ldm: 7, pupq: 6, lpik: 5 } },
      { id: 'environment-care', label: 'Merawat alam dan lingkungan hidup', detail: 'Aksi nyata menjaga bumi melalui kegiatan luar ruang', icon: Leaf, scores: { mahapeka: 7, pramuka: 5 } },
      { id: 'economy', label: 'Mendorong ekonomi umat melalui usaha bersama', detail: 'Kewirausahaan, koperasi, dan pemberdayaan mandiri', icon: Sparkles, scores: { kopma: 7, likm: 5 } },
    ],
  },
  {
    id: 'commitment',
    eyebrow: 'MINAT 17 / Komitmen kegiatan',
    title: 'Komitmen kegiatan seperti apa yang paling Anda sanggupi?',
    description: 'Pilih intensitas yang realistis untuk Anda, agar rekomendasi ini sesuai kondisi Anda.',
    options: [
      { id: 'intensive', label: 'Intensif dengan latihan dan target yang tinggi', detail: 'Siap berkomitmen penuh untuk prestasi dan kejuaraan', icon: Trophy, scores: { menwa: 5, bkc: 4, taekwondo: 4, fabbis: 4, ivmu: 4, liga: 4, perbama: 3, psm: 3 } },
      { id: 'weekly', label: 'Rutin mingguan dengan jadwal tetap', detail: 'Nyaman dengan latihan atau kajian berkala setiap minggu', icon: RotateCcw, scores: { gahaki: 4, pskm: 4, pspspb: 4, pupq: 4, ldm: 3, lpb: 3 } },
      { id: 'event-based', label: 'Aktif saat ada agenda atau kegiatan besar', detail: 'Menyisihkan waktu penuh untuk acara dan aksi lapangan', icon: Mountain, scores: { pramuka: 5, 'ksr-pmi': 5, mahapeka: 5, teater: 3 } },
      { id: 'light', label: 'Santai, fleksibel, dan berbasis minat pribadi', detail: 'Berkegiatan tanpa tekanan, sesuai waktu luang Anda', icon: Lightbulb, scores: { suaka: 4, srd: 4, lpik: 4, wsc: 3, likm: 3, lpb: 3 } },
    ],
  },
];

const ukmReasons: Record<string, string> = {
  'ldm': 'LDM menjadi ruang untuk menguatkan spiritualitas sekaligus mengajak sesama mahasiswa pada kebaikan melalui dakwah di lingkungan kampus.',
  'pupq': 'UPTQ menjadi ruang untuk mendalami Al-Qur’an melalui tilawah, tahfidz, dan seni Islami, cocok bagi Anda yang ingin dekat dengan Al-Qur’an bersama komunitas.',
  'lpik': 'LPIK cocok bagi Anda yang menikmati telaah ilmu keislaman, diskusi mendalam, dan cara berpikir yang kritis.',
  'suaka': 'LPM SUAKA mewadahi minat Anda pada tulisan, peliputan, dan fotografi untuk menyampaikan informasi seputar kampus.',
  'wsc': 'WSC mengajak Anda mengkaji isu perempuan, kesetaraan, dan keadilan sosial melalui diskusi serta kegiatan pemberdayaan.',
  'likm': 'LIKM memberi ruang untuk menguji ide, berinovasi, dan merintis usaha, sejalan dengan kecenderungan kreatif dan wirausaha Anda.',
  'lpb': 'LPB membantu melatih keterampilan berbahasa dan komunikasi, sesuai bagi Anda yang ingin lebih percaya diri menyampaikan gagasan.',
  'bkc': 'BKC melatih karate secara bertahap, cocok bagi Anda yang menyukai latihan konsisten, disiplin, dan target prestasi yang terukur.',
  'fabbis': 'FABBIS mempertemukan Anda dengan permainan basket yang menuntut kekompakan tim, latihan rutin, dan semangat berkompetisi.',
  'ivmu': 'IVMU cocok bagi Anda yang senang bermain bola voli dan menikmati kerja sama tim, baik saat latihan maupun pertandingan.',
  'liga': 'LIGA menyalurkan semangat Anda pada sepak bola, mulai dari kebugaran dan keterampilan bermain hingga strategi bersama tim.',
  'perbama': 'PERBAMA sesuai bagi Anda yang menyukai olahraga gesit seperti bulu tangkis, dengan latihan teknik dan peluang berkompetisi.',
  'taekwondo': 'Tae Kwon Do menawarkan latihan tendangan dan kebugaran yang menuntut kedisiplinan, cocok bagi Anda yang menyukai tantangan fisik terukur.',
  'gahaki': 'PS GAHAKI memadukan pencak silat tradisional, pelestarian budaya, dan pengkondisian fisik, sesuai bagi Anda yang ingin tangguh sekaligus mengenal budaya.',
  'pskm': 'PSKM melatih jurus, olah napas, dan pengendalian emosi, sehingga cocok bagi Anda yang ingin kuat secara fisik sekaligus tenang secara batin.',
  'tadjimalela': 'TADJIMALELA mengajak Anda berlatih pencak silat sambil merawat tradisi dan nilai budaya yang diwariskan perguruannya.',
  'pspspb': 'PS-PSPB cocok bagi Anda yang tertarik pada silat bernuansa budaya Banten dan menikmati kebersamaan dalam komunitas perguruan.',
  'srd': 'SRD memberi ruang untuk mengolah ide menjadi karya visual, sesuai dengan minat Anda pada seni rupa, desain, dan ilustrasi.',
  'psm': 'PSM menjadi tempat berlatih vokal dan harmonisasi suara, cocok bagi Anda yang senang bernyanyi dan tampil bersama di atas panggung.',
  'teater': 'TEATER AWAL melatih olah peran, ekspresi, dan keberanian tampil, sesuai bagi Anda yang ingin menghidupkan cerita di atas panggung.',
  'mahapeka': 'MAHAPEKA menyalurkan rasa ingin tahu Anda pada alam terbuka melalui penjelajahan serta kepedulian terhadap pelestarian lingkungan.',
  'menwa': 'Menwa melatih kepemimpinan, disiplin, dan jiwa bela negara melalui latihan upacara dan lapangan, sesuai bagi Anda yang menyukai struktur dan tanggung jawab.',
  'pramuka': 'Pramuka membentuk karakter lewat kegiatan alam terbuka dan pengabdian masyarakat, cocok bagi Anda yang menghargai kebersamaan dan solidaritas sosial.',
  'kopma': 'Kopma memberi pengalaman mengelola usaha bersama dan memahami ekonomi koperasi, sesuai bagi Anda yang tertarik pada kewirausahaan kampus.',
  'ksr-pmi': 'KSR PMI melatih pertolongan pertama dan tanggap darurat, cocok bagi Anda yang ingin menolong sesama melalui kerja kemanusiaan dan layanan kesehatan.',
};

function getMatchReason(ukm: Ukm, answers: Record<string, string>): string {
  const matchedAnswers = questions
    .map((question) => {
      const answer = question.options.find((option) => option.id === answers[question.id]);
      return { label: answer?.label, score: answer?.scores[ukm.id] ?? 0 };
    })
    .filter((answer): answer is { label: string; score: number } => Boolean(answer.label) && answer.score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, 2)
    .map((answer) => answer.label);

  const selectedText = matchedAnswers.length > 1
    ? `Anda memilih “${matchedAnswers[0]}” dan “${matchedAnswers[1]}”.`
    : matchedAnswers[0]
      ? `Anda memilih “${matchedAnswers[0]}”.`
      : 'Profil jawaban Anda secara keseluruhan sejalan dengan pilihan ini.';

  return `${selectedText} ${ukmReasons[ukm.id] ?? ukm.description}`;
}

function App() {
  const [view, setView] = useState<View>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [catalogFilter, setCatalogFilter] = useState('semua');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userUsername, setUserUsername] = useState('');
  const [loginName, setLoginName] = useState('');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginError, setLoginError] = useState('');

  const question = questions[currentQuestion];
  const selectedOption = answers[question?.id];

  const rankedResults = useMemo(() => {
    const scores: ScoreMap = {};
    ukms.forEach((ukm) => {
      scores[ukm.id] = 0;
    });

    questions.forEach((item) => {
      const answerId = answers[item.id];
      const answer = item.options.find((option) => option.id === answerId);
      if (!answer) return;
      const weight = item.id.startsWith('psych-') ? 1.25 : 1;
      Object.entries(answer.scores).forEach(([ukmId, score]) => {
        scores[ukmId] = (scores[ukmId] ?? 0) + score * weight;
      });
    });

    return ukms
      .map((ukm) => ({ ukm, score: scores[ukm.id] ?? 0 }))
      .sort((a, b) => b.score - a.score);
  }, [answers]);

  const normalizedQuery = catalogQuery.trim().toLowerCase();
  const filteredUkms = ukms.filter((ukm) => {
    if (catalogFilter !== 'semua' && ukm.category !== catalogFilter) return false;
    if (!normalizedQuery) return true;
    const categoryLabel = categories.find((item) => item.id === ukm.category)?.label ?? '';
    return [ukm.name, ukm.description, categoryLabel, ...ukm.keywords]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const openLogin = () => {
    setLoginError('');
    setView('login');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startQuiz = () => {
    if (!isLoggedIn) {
      openLogin();
      return;
    }
    setAnswers({});
    setCurrentQuestion(0);
    setView('quiz');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = loginName.trim();
    const username = loginUsername.trim();

    if (!name || !username) {
      setLoginError('Nama dan username wajib diisi sebelum melanjutkan.');
      return;
    }

    setUserName(name);
    setUserUsername(username.replace(/^@+/, ''));
    setIsLoggedIn(true);
    setLoginError('');
    setAnswers({});
    setCurrentQuestion(0);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chooseOption = (optionId: string) => {
    setAnswers((previous) => ({ ...previous, [question.id]: optionId }));
  };

  const goToResults = () => {
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextQuestion = () => {
    if (!selectedOption) return;
    if (currentQuestion === questions.length - 1) {
      goToResults();
      return;
    }
    setCurrentQuestion((previous) => previous + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const previousQuestion = () => {
    if (currentQuestion === 0) {
      setView('home');
      return;
    }
    setCurrentQuestion((previous) => previous - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToHome = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <button className="brand" onClick={backToHome} aria-label="Kembali ke beranda">
            <span className="brand-mark"><Compass size={19} strokeWidth={2.4} /></span>
            <span>
              <strong>temu</strong>
              <small>UKM UIN SGD</small>
            </span>
          </button>

          <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
            <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)}>Cara kerja</a>
            <a href="#pilihan-ukm" onClick={() => setMobileMenuOpen(false)}>Pilihan UKM</a>
            <a href="https://uinsgd.ac.id/unit-kegiatan-mahasiswa/" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>Daftar resmi <ExternalLink size={13} /></a>
          </nav>

          <div className="header-actions">
            {isLoggedIn ? <span className="logged-user">Halo, {userName} <small>@{userUsername}</small></span> : <button className="login-trigger" onClick={openLogin}>Masuk</button>}
            <button className="header-cta" onClick={startQuiz}>Mulai asesmen <ArrowRight size={16} /></button>
            <button className="menu-button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Buka menu">
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {view === 'login' && (
        <main className="login-page">
          <div className="container login-layout">
            <div className="login-intro"><span className="eyebrow-label">SURVEI MINAT UKM/UKK</span><h1>Mulai dengan<br /><em>identitas Anda.</em></h1><p>Masukkan nama dan username untuk mengikuti survei rekomendasi kegiatan mahasiswa di UIN Sunan Gunung Djati Bandung.</p><div className="login-benefits"><div><strong>25</strong><span>pilihan UKM dan UKK</span></div><div><strong>17</strong><span>pertanyaan terarah</span></div><div><strong>03</strong><span>rekomendasi terbaik</span></div></div></div>
            <form className="login-card" onSubmit={handleLogin}><div className="login-card-header"><span className="eyebrow-label">AKSES PESERTA</span><h2>Lengkapi data Anda</h2><p>Data ini digunakan untuk menampilkan nama pada survei dan hasil rekomendasi.</p></div><label className="field-label" htmlFor="login-name">Nama lengkap<input id="login-name" name="name" type="text" value={loginName} onChange={(event) => setLoginName(event.target.value)} placeholder="Masukkan nama lengkap" autoComplete="name" /></label><label className="field-label" htmlFor="login-username">Username<input id="login-username" name="username" type="text" value={loginUsername} onChange={(event) => setLoginUsername(event.target.value)} placeholder="Masukkan username" autoComplete="username" /></label>{loginError && <p className="login-error">{loginError}</p>}<button className="button-primary full-width" type="submit">Masuk dan mulai survei <ArrowRight size={17} /></button><button className="login-back" type="button" onClick={backToHome}><ArrowLeft size={16} /> Kembali ke halaman utama</button></form>
          </div>
        </main>
      )}

      {view === 'home' && (
        <main>
          <section className="hero-section">
            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />
            <div className="container hero-grid">
              <div className="hero-copy">
                <div className="eyebrow-pill"><span className="pulse-dot" /> Panduan mahasiswa baru UIN SGD Bandung</div>
                <h1>Temukan ruang berkembang yang <em>sesuai dengan diri Anda.</em></h1>
                <p className="hero-description">Jawab beberapa pertanyaan singkat mengenai minat, gaya belajar, dan kecenderungan Anda. Dapatkan rekomendasi UKM yang paling sesuai untuk mendukung langkah awal Anda di kampus.</p>
                <div className="hero-actions">
                  <button className="button-primary" onClick={startQuiz}>Mulai eksplorasi <ArrowRight size={18} /></button>
                  <a className="text-link" href="#pilihan-ukm">Lihat pilihan UKM <ChevronRight size={17} /></a>
                </div>
                <div className="hero-proof"><div className="avatar-stack"><span>RA</span><span>FA</span><span>NA</span></div><span>Mahasiswa baru lainnya juga sedang menemukan komunitas yang sesuai.</span></div>
              </div>

              <div className="hero-visual" aria-label="Pratinjau hasil rekomendasi">
                <div className="visual-backdrop" />
                <div className="compass-lines line-left" /><div className="compass-lines line-right" />
                <div className="floating-note note-top"><Sparkles size={15} /><span>dirancang untuk Anda</span></div>
                <div className="recommendation-card">
                  <div className="card-topline"><span className="mini-label">HASIL PERSONAL</span><span className="card-number">01</span></div>
                  <div className="card-icon"><Compass size={31} /></div>
                  <p className="card-kicker">Profil Anda menunjukkan kecocokan dengan ruang yang</p>
                  <h2>aktif, hangat,<br /><span>dan penuh makna.</span></h2>
                  <div className="card-divider" />
                  <div className="card-bottom"><span><strong>06</strong> psikotes</span><span><strong>11</strong> minat</span></div>
                </div>
                <div className="floating-note note-bottom"><div className="tiny-check"><Check size={12} /></div><span>tidak ada jawaban benar atau salah</span></div>
                <div className="visual-stamp"><span>UIN</span><strong>SGD</strong><small>BANDUNG</small></div>
              </div>
            </div>
          </section>

          <section className="trust-strip" id="cara-kerja">
            <div className="container trust-grid">
              <div className="trust-intro"><span className="section-index">01</span><p>Memilih UKM<br /><strong>dapat dilakukan dengan terarah.</strong></p></div>
              <div className="trust-item"><span className="trust-icon"><CircleHelp size={19} /></span><div><strong>Jawab dengan jujur</strong><p>Kenali kecenderungan Anda melalui pertanyaan singkat.</p></div></div>
              <div className="trust-item"><span className="trust-icon"><Target size={19} /></span><div><strong>Dapatkan rekomendasi</strong><p>Analisis sederhana membaca pola minat dan kecenderungan Anda.</p></div></div>
              <div className="trust-item"><span className="trust-icon"><Users size={19} /></span><div><strong>Mulai bergabung</strong><p>Temukan komunitas yang mendukung pengembangan diri.</p></div></div>
            </div>
          </section>

          <section className="categories-section">
            <div className="container">
              <div className="section-heading split-heading"><div><span className="eyebrow-label">JELAJAHI ARAHMU</span><h2>Tujuh ruang untuk<br /><em>mengembangkan potensi Anda.</em></h2></div><p>Setiap UKM punya warna dan ritmenya sendiri. Pilih bidang yang paling sesuai dengan minat Anda.</p></div>
              <div className="category-grid">{categories.map((category) => { const Icon = category.icon; return <button className={`category-card ${category.tone}`} key={category.id} onClick={() => { setCatalogFilter(category.id); document.getElementById('pilihan-ukm')?.scrollIntoView({ behavior: 'smooth' }); }}><span className="category-icon"><Icon size={23} /></span><span className="category-label">{category.label}</span><span className="category-description">{category.description}</span><span className="category-arrow"><ArrowRight size={16} /></span></button>; })}</div>
            </div>
          </section>

          <section className="catalog-section" id="pilihan-ukm">
            <div className="container">
              <div className="catalog-header"><div><span className="eyebrow-label">25 UNIT KEGIATAN MAHASISWA</span><h2>Temukan komunitas<br /><em>yang terasa dekat.</em></h2></div><div className="catalog-tools"><label className="search-box"><Search size={16} /><input type="search" value={catalogQuery} onChange={(event) => setCatalogQuery(event.target.value)} placeholder="Cari nama UKM, bidang, atau kata kunci" aria-label="Eksplorasi berdasarkan bidang" />{catalogQuery && <button type="button" className="search-clear" onClick={() => setCatalogQuery('')} aria-label="Hapus pencarian"><X size={14} /></button>}</label><a href="https://uinsgd.ac.id/unit-kegiatan-mahasiswa/" target="_blank" rel="noreferrer" className="catalog-link">Buka daftar resmi <ExternalLink size={14} /></a></div></div>
              <div className="filter-row"><button className={catalogFilter === 'semua' ? 'filter-chip active' : 'filter-chip'} onClick={() => setCatalogFilter('semua')}>Semua UKM <span>{ukms.length}</span></button>{categories.map((category) => <button className={catalogFilter === category.id ? 'filter-chip active' : 'filter-chip'} key={category.id} onClick={() => setCatalogFilter(category.id)}>{category.label}</button>)}</div>
              <p className="catalog-count" aria-live="polite">Menampilkan {filteredUkms.length} dari {ukms.length} pilihan</p>{filteredUkms.length === 0 && <div className="catalog-empty"><strong>Belum ada UKM yang cocok.</strong><span>Coba kata kunci lain atau pilih bidang “Semua UKM”.</span><button type="button" className="filter-chip" onClick={() => { setCatalogQuery(''); setCatalogFilter('semua'); }}>Atur ulang pencarian</button></div>}<div className="ukm-grid">{filteredUkms.map((ukm) => { const category = categories.find((item) => item.id === ukm.category); const Icon = category?.icon ?? Compass; return <article className="ukm-card" key={ukm.id}><div className="ukm-card-top"><span className={`ukm-icon ${category?.tone ?? 'navy'}`}><Icon size={19} /></span><span className="ukm-category">{category?.label}</span></div><h3>{ukm.name}</h3><p>{ukm.description}</p><div className="keyword-row">{ukm.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}</div></article>; })}</div>
            </div>
          </section>

          <section className="final-cta"><div className="container final-cta-inner"><div><span className="eyebrow-label">LANGKAH AWAL ANDA DIMULAI DI SINI</span><h2>Siap menemukan<br /><em>komunitas yang sesuai?</em></h2></div><button className="button-light" onClick={startQuiz}>Mulai asesmen rekomendasi <ArrowRight size={18} /></button></div></section>
        </main>
      )}

      {view === 'quiz' && <main className="quiz-page"><div className="container quiz-container"><div className="quiz-top"><button className="back-button" onClick={previousQuestion}><ArrowLeft size={17} /> Kembali</button><div className="quiz-meta"><span>MENEMUKAN UKM ANDA</span><span className="quiz-user">Dikerjakan oleh: {userName} (@{userUsername})</span><span>{String(currentQuestion + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}</span></div></div><div className="progress-track"><span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} /></div><div className="quiz-layout"><div className="quiz-intro"><span className="eyebrow-label">{question.eyebrow}</span><h1>{question.title}</h1><p>{question.description}</p><div className="quiz-side-note"><Sparkles size={17} /><span>Jawablah berdasarkan diri Anda saat ini, bukan berdasarkan harapan orang lain.</span></div>{currentQuestion < 6 && <div className="quiz-disclaimer"><ShieldCheck size={15} /><span>Bagian ini adalah psikotes reflektif ringan untuk membantu pemetaan UKM, bukan diagnosis psikologis.</span></div>}</div><div className="options-panel"><div className="option-list">{question.options.map((option, index) => { const Icon = option.icon; const isSelected = selectedOption === option.id; return <button className={`quiz-option ${isSelected ? 'selected' : ''}`} key={option.id} onClick={() => chooseOption(option.id)}><span className="option-number">0{index + 1}</span><span className="option-icon"><Icon size={21} /></span><span className="option-copy"><strong>{option.label}</strong><small>{option.detail}</small></span><span className="option-check">{isSelected && <Check size={16} />}</span></button>; })}</div><div className="quiz-footer"><span>{selectedOption ? 'Pilihan Anda telah tersimpan.' : 'Pilih satu jawaban untuk melanjutkan.'}</span><button className="button-primary" disabled={!selectedOption} onClick={nextQuestion}>{currentQuestion === questions.length - 1 ? 'Lihat hasil rekomendasi' : 'Lanjutkan'} <ArrowRight size={17} /></button></div></div></div></div></main>}

      {view === 'result' && <main className="result-page"><div className="result-hero"><div className="container result-heading"><span className="eyebrow-pill"><span className="pulse-dot" /> Profil UKM Anda telah dianalisis</span><h1>Ruang yang sesuai<br /><em>menanti langkah Anda.</em></h1><p>Hasil ini menggabungkan profil psikotes reflektif dan minat Anda untuk menemukan tiga UKM atau UKK yang paling selaras dengan potensi serta cara Anda berkembang.</p><div className="result-user">Survei dikerjakan oleh <strong>{userName}</strong> <span>(@{userUsername})</span></div><div className="result-summary"><span><strong>{questions.length}</strong> jawaban dianalisis</span><span className="summary-separator" /><span><strong>25</strong> UKM/UKK dipertimbangkan</span></div></div></div><div className="container result-content"><div className="result-list">{rankedResults.slice(0, 3).map((result, index) => { const category = categories.find((item) => item.id === result.ukm.category); const Icon = category?.icon ?? Compass; const topScore = rankedResults[0]?.score || 1;
    const match = Math.min(98, Math.max(55, Math.round(64 + (result.score / topScore) * 32))); return <article className={`result-card rank-${index + 1}`} key={result.ukm.id}><div className="result-rank">0{index + 1}</div><div className={`result-icon ${category?.tone ?? 'navy'}`}><Icon size={26} /></div><div className="result-details"><div className="result-card-label">REKOMENDASI {index === 0 ? 'UTAMA' : 'ALTERNATIF'}</div><h2>{result.ukm.name}</h2><span className="result-category">{category?.label}</span><p>{result.ukm.description}</p><div className="result-reason"><strong>Kenapa masuk Top 3</strong><p>{getMatchReason(result.ukm, answers)}</p></div><div className="keyword-row">{result.ukm.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}</div></div><div className="match-score"><strong>{match}%</strong><span>kecocokan</span><div className="match-bar"><span style={{ width: `${match}%` }} /></div></div></article>; })}</div><aside className="result-aside"><div className="aside-card"><span className="eyebrow-label">CATATAN KECIL</span><h3>Rekomendasi ini merupakan titik awal, bukan batas pilihan.</h3><p>Hadiri kegiatan penerimaan anggota, berdiskusilah dengan anggota UKM, kemudian kenali suasananya secara langsung. Anda dapat memilih lebih dari satu UKM.</p><div className="aside-line" /><span className="aside-signature">temu — untuk mendukung langkah awal Anda</span></div><button className="button-primary full-width" onClick={startQuiz}><RotateCcw size={17} /> Ulangi tes</button><button className="button-outline full-width" onClick={backToHome}>Lihat seluruh UKM <ArrowRight size={17} /></button></aside></div></main>}

      <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><span className="brand-mark"><Compass size={17} /></span><span><strong>temu</strong> <small>UKM UIN SGD</small></span></div><span>Untuk langkah awal Anda di kampus.</span><span>© 2026 Temu UKM</span></div></footer>
    </div>
  );
}

export default App;
