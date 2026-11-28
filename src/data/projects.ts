import NutriTumbuh2 from "@/assets/NutriTumbuh2.png";
import KasFlow2 from "@/assets/KasFlow2.png";
import QrSafe2 from "@/assets/QrSafe2.png";
import KeuanganPribadi from "@/assets/KeuanganPribadi.png";
import Robotika from "@/assets/Robotika.jpeg";
import EasyWorkout from "@/assets/EasyWorkOut.png";

export type ProjectCategory = "Web Development" | "Robotika" | "UI/UX Design";

export type ProjectPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  role: string;
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  accent: "primary" | "secondary";
  featured?: boolean;
  url?: string;
  linkLabel?: string;
  photos: ProjectPhoto[];
};

export const projects: Project[] = [
  {
    id: "nutritumbuh",
    title: "NutriTumbuh",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    year: "2026",
    featured: true,
    description:
      "Desain aplikasi pemantauan gizi anak balita untuk membantu mencegah stunting melalui pencatatan asupan harian, pemantauan tumbuh kembang, dan rencana makan mingguan.",
    highlights: [
      "Pencatatan asupan harian anak dan analisis status pemenuhan gizi",
      "Pemantauan perkembangan fisik balita (tinggi badan dan berat badan)",
      "Rekomendasi rencana makan mingguan berdasarkan anggaran dan bahan yang tersedia",
    ],
    tags: ["Figma", "Prototype", "UI/UX Research"],
    accent: "secondary",
    url: "https://www.figma.com/proto/RubaK9ekD5d7zUxQZgG0oU/UI-UX-Gizi-Anak?node-id=5-2455&p=f&t=CUU8KkdQG0Yd6yXT-0&scaling=min-zoom&content-scaling=fixed&page-id=1%3A1886&starting-point-node-id=5%3A2455&show-proto-sidebar=1",
    linkLabel: "Buka Prototype Figma",
    photos: [
      {
        src: NutriTumbuh2,
        alt: "Preview Desain Aplikasi NutriTumbuh di Figma",
        caption: "Dashboard pemantauan gizi balita & rencana makan mingguan NutriTumbuh",
      },
    ],
  },
  {
    id: "kas-flow-umkm",
    title: "Sistem Kasir Kas-Flow UMKM",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2026",
    featured: true,
    description:
      "Sistem kasir terintegrasi untuk UMKM dengan fitur pencatatan transaksi, manajemen stok, dan laporan keuangan otomatis.",
    highlights: [
      "Antarmuka kasir POS dengan keranjang belanja dan metode pembayaran",
      "Dashboard pendapatan, pengeluaran, laba-rugi, dan produk terlaris",
      "Manajemen stok dan riwayat transaksi otomatis untuk UMKM",
    ],
    tags: ["React", "JavaScript", "Database"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/KAS-FLOW-UMKM.git",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: KasFlow2,
        alt: "Preview Sistem Kasir Kas-Flow UMKM",
        caption: "Tampilan kasir POS & dashboard keuangan Kas-Flow UMKM",
      },
    ],
  },
  {
    id: "qr-safe-scanner",
    title: "QR Safe Scanner",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2026",
    featured: true,
    description:
      "PWA pemindai QR Code dengan analisis keamanan tautan berbasis Rule Engine Heuristik membantu pengguna mendeteksi ancaman quishing (QR Phishing) sebelum membuka tautan berbahaya.",
    highlights: [
      "Rule Engine Heuristik 12 aturan (R01–R12) dengan sistem pembobotan risiko: Aman, Waspada, Risiko Tinggi",
      "Pemindai QR menggunakan BarcodeDetector API + fallback jsQR, diproses lokal tanpa kirim data ke server",
      "PWA (Progressive Web App) berbasis React + TypeScript + Tailwind CSS dapat diinstal di perangkat",
    ],
    tags: ["TypeScript", "React", "Vite", "PWA", "Tailwind CSS", "Keamanan Siber"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/qr-safe-scanner",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: QrSafe2,
        alt: "Preview Aplikasi QR Safe Scanner",
        caption: "Tampilan hasil scan QR — indikator risiko & peringatan quishing",
      },
    ],
  },
  {
    id: "keuangan-pribadi",
    title: "Keuangan Pribadi",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2025",
    featured: false,
    description:
      "Aplikasi manajemen keuangan pribadi untuk pencatatan pemasukan, pengeluaran, dan visualisasi laporan keuangan harian/bulanan.",
    highlights: [
      "Pencatatan transaksi masuk dan keluar berdasarkan kategori",
      "Grafik perbandingan arus kas 12 bulan terakhir dan diagram pemasukan/pengeluaran",
      "Filter daftar transaksi serta ringkasan saldo akhir secara real-time",
    ],
    tags: ["React", "JavaScript", "HTML", "CSS"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/keuangan_pribadi.git",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: KeuanganPribadi,
        alt: "Preview Aplikasi Keuangan Pribadi",
        caption: "Dashboard ringkasan pemasukan, pengeluaran, dan daftar transaksi",
      },
    ],
  },
  {
    id: "robot-sepak-bola-humanoid",
    title: "Robot Sepak Bola Humanoid (KRSBI-H)",
    category: "Robotika",
    role: "Ketua Tim KRSBI-H · Dewo Robotic UNESA",
    year: "2025 — Sekarang",
    featured: false,
    description:
      "Memimpin tim riset dan pengembangan robot sepak bola humanoid Dewo Robotic UNESA meraih Juara 3 Kompetisi KSTI 2026 Cabang Humanoid Penalty Kick di ITS.",
    highlights: [
      "Perancangan 3D Modeling dan fabrikasi komponen mekanik (Inventor, AutoCAD, Fusion)",
      "Pengembangan dan kalibrasi sistem kendali gerak berbasis C++ dan Python",
      "Juara 3 Kompetisi KSTI 2026 — Cabang Humanoid Penalty Kick di ITS",
    ],
    tags: ["C++", "Python", "Inventor", "AutoCAD", "Fusion"],
    accent: "primary",
    url: "https://drive.google.com/drive/folders/1xPxg7mtwNtXzAQHChk_J1PuYf-6GH11F",
    linkLabel: "Dokumentasi Drive",
    photos: [
      {
        src: Robotika,
        alt: "Preview Proyek Robot Sepak Bola Humanoid Dewo Robotic UNESA",
        caption: "Riset mekanik 3D & sistem kendali Robot Sepak Bola Humanoid KRSBI-H",
      },
    ],
  },
  {
    id: "easyworkout",
    title: "EasyWorkout",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    year: "2025",
    featured: false,
    description:
      "Desain aplikasi fitness dengan prototype interaktif di Figma, mencakup alur latihan berdasarkan tingkat kesulitan, tracking progres, dan panduan gerakan olahraga.",
    highlights: [
      "Kategori latihan Pemula, Menengah, dan Expert sesuai target otot",
      "Tracking progres latihan, estimasi kalori, durasi, dan riwayat berat badan",
      "Prototype mobile interaktif lengkap di Figma",
    ],
    tags: ["Figma", "Prototype", "Mobile UI/UX"],
    accent: "secondary",
    url: "https://www.figma.com/proto/bR7QwO188l4TfFtakuXFzp/EasyWorkout?node-id=0-1&t=IKbyDiPRvAGfCzgT-1",
    linkLabel: "Buka Prototype Figma",
    photos: [
      {
        src: EasyWorkout,
        alt: "Preview Desain Aplikasi EasyWorkout di Figma",
        caption: "Prototype alur latihan & progress tracker EasyWorkout",
      },
    ],
  },
];
