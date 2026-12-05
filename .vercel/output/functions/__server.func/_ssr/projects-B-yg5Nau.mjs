import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { r as reactDomExports } from "../_libs/react-dom.mjs";
import { I as Images, E as Expand, b as ArrowUpRight, X, C as ChevronLeft, c as ChevronRight } from "../_libs/lucide-react.mjs";
function ProjectCard({
  project,
  onInspect,
  compact = false
}) {
  const cover = project.photos[0];
  const photoCount = project.photos.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "surface-panel group relative flex flex-col overflow-hidden transition-colors duration-200 hover:border-primary/40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 rounded-tr border-r border-t border-primary/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onInspect(project, 0),
        className: "relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[var(--color-background)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "aria-label": `Lihat foto proyek ${project.title}`,
        children: [
          cover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: cover.src,
              alt: cover.alt,
              loading: "lazy",
              className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            }
          ) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-3 bottom-3 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-md border border-border bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm", children: project.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1.5 rounded-md border border-border bg-background/85 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm transition-colors group-hover:border-primary/50 group-hover:text-foreground", children: photoCount > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "h-3.5 w-3.5 text-primary" }),
              photoCount,
              " Foto"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Expand, { className: "h-3.5 w-3.5 text-primary" }),
              "Perbesar"
            ] }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col p-5 sm:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: project.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: project.year })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2.5 font-display text-xl font-semibold tracking-tight text-foreground", children: project.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `mt-2 text-sm leading-relaxed text-muted-foreground ${compact ? "line-clamp-2" : ""}`,
          children: project.description
        }
      ),
      !compact && project.highlights.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-1.5 border-t border-border/70 pt-4 text-xs text-muted-foreground", children: project.highlights.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
      ] }, item)) }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: project.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tech-tag font-mono text-[11px]", children: tag }, tag)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between border-t border-border/70 pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => onInspect(project, 0),
              className: "text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
              children: [
                "Preview Foto (",
                photoCount,
                ")"
              ]
            }
          ),
          project.url ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: project.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:underline",
              children: [
                project.linkLabel ?? "Lihat Proyek",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3.5 w-3.5" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Dokumentasi internal" })
        ] })
      ] })
    ] })
  ] });
}
function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose
}) {
  const [index, setIndex] = reactExports.useState(initialIndex);
  reactExports.useEffect(() => {
    setIndex(initialIndex);
  }, [project, initialIndex]);
  reactExports.useEffect(() => {
    if (!project) return;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [project]);
  reactExports.useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && project.photos.length > 1) {
        setIndex((prev) => (prev + 1) % project.photos.length);
      }
      if (event.key === "ArrowLeft" && project.photos.length > 1) {
        setIndex((prev) => (prev - 1 + project.photos.length) % project.photos.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);
  if (!project) return null;
  if (typeof document === "undefined") return null;
  const currentPhoto = project.photos[index] ?? project.photos[0];
  const hasMultiple = project.photos.length > 1;
  return reactDomExports.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Galeri ${project.title}`,
        onClick: onClose,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "surface-panel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden",
            onClick: (event) => event.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-5 py-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[11px] tracking-wide text-primary", children: [
                    project.role,
                    " · ",
                    project.year
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "truncate font-display text-lg font-semibold text-foreground", children: project.title })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-2 text-muted-foreground transition-colors hover:text-foreground",
                    "aria-label": "Tutup preview",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-y-auto overscroll-contain", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-black/40", children: [
                  currentPhoto ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: currentPhoto.src,
                      alt: currentPhoto.alt,
                      className: "max-h-[58vh] w-full object-contain"
                    }
                  ) : null,
                  hasMultiple ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setIndex((prev) => (prev - 1 + project.photos.length) % project.photos.length),
                        className: "absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm transition hover:border-primary",
                        "aria-label": "Foto sebelumnya",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-5 w-5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setIndex((prev) => (prev + 1) % project.photos.length),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm transition hover:border-primary",
                        "aria-label": "Foto berikutnya",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-5 w-5" })
                      }
                    )
                  ] }) : null
                ] }),
                hasMultiple ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto border-t border-border bg-[var(--color-background)] px-5 py-3", children: project.photos.map((photo, photoIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setIndex(photoIdx),
                    className: `h-14 w-24 shrink-0 overflow-hidden rounded-md border transition ${photoIdx === index ? "border-primary ring-1 ring-primary" : "border-border opacity-60 hover:opacity-100"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: photo.src, alt: photo.alt, className: "h-full w-full object-cover" })
                  },
                  `${photo.src}-${photoIdx}`
                )) }) : null,
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 border-t border-border p-5 sm:grid-cols-[1.4fr_1fr] sm:p-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-primary", children: project.category }),
                    currentPhoto?.caption ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: currentPhoto.caption }) : null,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: project.description }),
                    project.highlights.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-1.5 border-t border-border/70 pt-4 text-xs text-muted-foreground", children: project.highlights.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
                    ] }, item)) }) : null
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: project.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tech-tag font-mono text-[11px]", children: tag }, tag)) }),
                    project.url ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: project.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90",
                        children: [
                          project.linkLabel ?? "Buka Tautan Proyek",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-4 w-4" })
                        ]
                      }
                    ) : null
                  ] })
                ] })
              ] })
            ]
          }
        )
      }
    ),
    document.body
  );
}
const NutriTumbuh2 = "/assets/NutriTumbuh2-D-QfhJMx.png";
const KasFlow2 = "/assets/KasFlow2-Cl84Txqr.png";
const QrSafe2 = "/assets/QrSafe2-DQXd62UX.png";
const KeuanganPribadi = "/assets/KeuanganPribadi-g7lP2xK9.png";
const Robotika = "/assets/Robotika-7o5_wRAb.jpeg";
const EasyWorkout = "/assets/EasyWorkOut-BDBsbnwv.png";
const projects = [
  {
    id: "nutritumbuh",
    title: "NutriTumbuh",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    year: "2026",
    featured: true,
    description: "Desain aplikasi pemantauan gizi anak balita untuk membantu mencegah stunting melalui pencatatan asupan harian, pemantauan tumbuh kembang, dan rencana makan mingguan.",
    highlights: [
      "Pencatatan asupan harian anak dan analisis status pemenuhan gizi",
      "Pemantauan perkembangan fisik balita (tinggi badan dan berat badan)",
      "Rekomendasi rencana makan mingguan berdasarkan anggaran dan bahan yang tersedia"
    ],
    tags: ["Figma", "Prototype", "UI/UX Research"],
    accent: "secondary",
    url: "https://www.figma.com/proto/RubaK9ekD5d7zUxQZgG0oU/UI-UX-Gizi-Anak?node-id=5-2455&p=f&t=CUU8KkdQG0Yd6yXT-0&scaling=min-zoom&content-scaling=fixed&page-id=1%3A1886&starting-point-node-id=5%3A2455&show-proto-sidebar=1",
    linkLabel: "Buka Prototype Figma",
    photos: [
      {
        src: NutriTumbuh2,
        alt: "Preview Desain Aplikasi NutriTumbuh di Figma",
        caption: "Dashboard pemantauan gizi balita & rencana makan mingguan NutriTumbuh"
      }
    ]
  },
  {
    id: "kas-flow-umkm",
    title: "Sistem Kasir Kas-Flow UMKM",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2026",
    featured: true,
    description: "Sistem kasir terintegrasi untuk UMKM dengan fitur pencatatan transaksi, manajemen stok, dan laporan keuangan otomatis.",
    highlights: [
      "Antarmuka kasir POS dengan keranjang belanja dan metode pembayaran",
      "Dashboard pendapatan, pengeluaran, laba-rugi, dan produk terlaris",
      "Manajemen stok dan riwayat transaksi otomatis untuk UMKM"
    ],
    tags: ["React", "JavaScript", "Database"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/KAS-FLOW-UMKM.git",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: KasFlow2,
        alt: "Preview Sistem Kasir Kas-Flow UMKM",
        caption: "Tampilan kasir POS & dashboard keuangan Kas-Flow UMKM"
      }
    ]
  },
  {
    id: "qr-safe-scanner",
    title: "QR Safe Scanner",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2026",
    featured: true,
    description: "PWA pemindai QR Code dengan analisis keamanan tautan berbasis Rule Engine Heuristik membantu pengguna mendeteksi ancaman quishing (QR Phishing) sebelum membuka tautan berbahaya.",
    highlights: [
      "Rule Engine Heuristik 12 aturan (R01–R12) dengan sistem pembobotan risiko: Aman, Waspada, Risiko Tinggi",
      "Pemindai QR menggunakan BarcodeDetector API + fallback jsQR, diproses lokal tanpa kirim data ke server",
      "PWA (Progressive Web App) berbasis React + TypeScript + Tailwind CSS dapat diinstal di perangkat"
    ],
    tags: ["TypeScript", "React", "Vite", "PWA", "Tailwind CSS", "Keamanan Siber"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/qr-safe-scanner",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: QrSafe2,
        alt: "Preview Aplikasi QR Safe Scanner",
        caption: "Tampilan hasil scan QR — indikator risiko & peringatan quishing"
      }
    ]
  },
  {
    id: "keuangan-pribadi",
    title: "Keuangan Pribadi",
    category: "Web Development",
    role: "Frontend Developer",
    year: "2025",
    featured: false,
    description: "Aplikasi manajemen keuangan pribadi untuk pencatatan pemasukan, pengeluaran, dan visualisasi laporan keuangan harian/bulanan.",
    highlights: [
      "Pencatatan transaksi masuk dan keluar berdasarkan kategori",
      "Grafik perbandingan arus kas 12 bulan terakhir dan diagram pemasukan/pengeluaran",
      "Filter daftar transaksi serta ringkasan saldo akhir secara real-time"
    ],
    tags: ["React", "JavaScript", "HTML", "CSS"],
    accent: "primary",
    url: "https://github.com/DennyKusumaP/keuangan_pribadi.git",
    linkLabel: "Lihat di GitHub",
    photos: [
      {
        src: KeuanganPribadi,
        alt: "Preview Aplikasi Keuangan Pribadi",
        caption: "Dashboard ringkasan pemasukan, pengeluaran, dan daftar transaksi"
      }
    ]
  },
  {
    id: "robot-sepak-bola-humanoid",
    title: "Robot Sepak Bola Humanoid (KRSBI-H)",
    category: "Robotika",
    role: "Ketua Tim KRSBI-H · Dewo Robotic UNESA",
    year: "2025 — Sekarang",
    featured: false,
    description: "Memimpin tim riset dan pengembangan robot sepak bola humanoid Dewo Robotic UNESA meraih Juara 3 Kompetisi KSTI 2026 Cabang Humanoid Penalty Kick di ITS.",
    highlights: [
      "Perancangan 3D Modeling dan fabrikasi komponen mekanik (Inventor, AutoCAD, Fusion)",
      "Pengembangan dan kalibrasi sistem kendali gerak berbasis C++ dan Python",
      "Juara 3 Kompetisi KSTI 2026 — Cabang Humanoid Penalty Kick di ITS"
    ],
    tags: ["C++", "Python", "Inventor", "AutoCAD", "Fusion"],
    accent: "primary",
    url: "https://drive.google.com/drive/folders/1xPxg7mtwNtXzAQHChk_J1PuYf-6GH11F",
    linkLabel: "Dokumentasi Drive",
    photos: [
      {
        src: Robotika,
        alt: "Preview Proyek Robot Sepak Bola Humanoid Dewo Robotic UNESA",
        caption: "Riset mekanik 3D & sistem kendali Robot Sepak Bola Humanoid KRSBI-H"
      }
    ]
  },
  {
    id: "easyworkout",
    title: "EasyWorkout",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    year: "2025",
    featured: false,
    description: "Desain aplikasi fitness dengan prototype interaktif di Figma, mencakup alur latihan berdasarkan tingkat kesulitan, tracking progres, dan panduan gerakan olahraga.",
    highlights: [
      "Kategori latihan Pemula, Menengah, dan Expert sesuai target otot",
      "Tracking progres latihan, estimasi kalori, durasi, dan riwayat berat badan",
      "Prototype mobile interaktif lengkap di Figma"
    ],
    tags: ["Figma", "Prototype", "Mobile UI/UX"],
    accent: "secondary",
    url: "https://www.figma.com/proto/bR7QwO188l4TfFtakuXFzp/EasyWorkout?node-id=0-1&t=IKbyDiPRvAGfCzgT-1",
    linkLabel: "Buka Prototype Figma",
    photos: [
      {
        src: EasyWorkout,
        alt: "Preview Desain Aplikasi EasyWorkout di Figma",
        caption: "Prototype alur latihan & progress tracker EasyWorkout"
      }
    ]
  }
];
export {
  ProjectCard as P,
  ProjectLightbox as a,
  projects as p
};
