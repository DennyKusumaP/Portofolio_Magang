import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { F as Foto_Profil } from "./router-nguwt1YL.mjs";
import { S as SiteLayout } from "./SiteLayout-3FrSq_Ne.mjs";
import { p as projects, a as ProjectLightbox, P as ProjectCard } from "./projects-TfdWWMhC.mjs";
import { f as MapPin, g as FileText, A as ArrowRight, h as CodeXml, i as Cpu, j as Layers, k as GraduationCap, T as Trophy, l as Award, W as Wrench, U as Users } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
const DewoRoboticLogo = "/assets/Logo-Dewo-ChyNKATp.png";
const NutriTumbuh1 = "/assets/NutriTumbuh1-DpZnfa2L.png";
const KasFlow1 = "/assets/KasFlow1-C1RZwkt-.png";
const QrSafe1 = "/assets/QrSafe1-D1vkqiLl.png";
function HomePage() {
  const [selectedProject, setSelectedProject] = reactExports.useState(null);
  const featuredProjects = projects.filter((p) => p.featured);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedProjects, { items: featuredProjects, onInspect: (project, photoIndex = 0) => setSelectedProject({
      project,
      photoIndex
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutAndEducation, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Experience, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skills, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ClosingCTA, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectLightbox, { project: selectedProject?.project ?? null, initialIndex: selectedProject?.photoIndex ?? 0, onClose: () => setSelectedProject(null) })
  ] });
}
const heroActionClass = "group inline-flex items-center gap-2.5 rounded-lg border border-border bg-[var(--color-surface)] px-6 py-3 text-[15px] font-medium text-foreground transition-all duration-200 hover:scale-[1.04] hover:border-primary/60 hover:bg-primary/10 hover:text-primary hover:shadow-md";
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative border-b border-border/70", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-blueprint pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-base relative py-14 sm:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-[1.25fr_0.9fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-md border border-border bg-[var(--color-surface)] px-3 py-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "Siap Berkolaborasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 text-primary" }),
            "Sidoarjo, ID"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl", children: "Denny Kusuma Putra" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-mono text-sm text-primary sm:text-base", children: "Web Developer · 3D Modeling & UI/UX · Ketua Tim KRSBI-H" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg", children: [
          "Mahasiswa Semester 6 Program Studi",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "S1 Teknik Informatika" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Universitas Negeri Surabaya. Memiliki minat pada",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
            "UI/UX Design, ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Web Development, Desain 3D, dan Robotika"
          ] }),
          " ",
          "serta berpengalaman memimpin divisi",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "KRSBI-H Dewo Robotic UNESA" }),
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "/CV-Denny-Kusuma-Putra.pdf", target: "_blank", rel: "noopener noreferrer", className: heroActionClass, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-[18px] w-[18px] text-muted-foreground transition-colors group-hover:text-primary" }),
            "Lihat CV",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-[var(--color-surface-2)] px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide text-muted-foreground transition-colors group-hover:bg-primary/20 group-hover:text-primary", children: "PDF" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", className: heroActionClass, children: [
            "Lihat Proyek & Foto",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-[18px] w-[18px] text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: heroActionClass, children: [
            "Hubungi Saya",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-[18px] w-[18px] text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "mt-11 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border/60 pt-8", children: [{
          label: "Pendidikan",
          value: "UNESA · Semester 6"
        }, {
          label: "Organisasi",
          value: "Dewo Robotic UNESA"
        }, {
          label: "Prestasi",
          value: "Juara 3 KSTI 2026"
        }, {
          label: "Sertifikasi",
          value: "Red Hat RH104"
        }].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-[3px] border-primary/70 pl-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-mono text-xs uppercase tracking-wider text-muted-foreground", children: item.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "mt-1.5 whitespace-nowrap text-base font-semibold text-foreground sm:text-[17px]", children: item.value })
        ] }, item.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-sm lg:ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel overflow-hidden p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-xl border border-border/80 bg-[var(--color-background)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Foto_Profil, alt: "Foto Denny Kusuma Putra", width: 768, height: 768, className: "aspect-[4/4.2] w-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 rounded-xl border border-border bg-[var(--color-surface-2)] p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: DewoRoboticLogo, alt: "Logo Dewo Robotic UNESA", className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-semibold text-foreground", children: "Ketua Tim KRSBI-H" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate font-mono text-xs text-muted-foreground", children: "Dewo Robotic UNESA · 2026" })
          ] })
        ] })
      ] }) })
    ] }) })
  ] });
}
const homeCoverOverrides = {
  nutritumbuh: NutriTumbuh1,
  "kas-flow-umkm": KasFlow1,
  "qr-safe-scanner": QrSafe1
};
function FeaturedProjects({
  items,
  onInspect
}) {
  const homeItems = items.map((project) => {
    const src = homeCoverOverrides[project.id];
    return src ? {
      ...project,
      photos: project.photos.map((photo, index) => index === 0 ? {
        ...photo,
        src
      } : photo)
    } : project;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "Proyek Pilihan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1.5 font-display text-2xl font-bold sm:text-3xl", children: "Proyek & dokumentasi terbaru" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:underline", children: [
        "Semua proyek (",
        projects.length,
        ")",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: homeItems.map((project) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project, onInspect, compact: true }, project.id)) })
  ] });
}
function AboutAndEducation() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "profil", className: "container-base py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-[1.1fr_1fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-6 sm:p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "Tentang Saya" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl font-bold", children: "UI/UX Design, Web Development, Desain 3D, dan Robotika" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base", children: [
        "Mahasiswa Semester 6 Program Studi",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "S1 Teknik Informatika" }),
        " di Universitas Negeri Surabaya. Memiliki pengalaman dalam perancangan komponen mekanik robot humanoid serta memahami bahasa pemrograman seperti",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "HTML, JavaScript, Python," }),
        " dan",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "C++" }),
        ". Siap berkontribusi dan bekerja sama dalam tim maupun secara mandiri."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-3 sm:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "Web Development" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "HTML, JavaScript, dan React untuk aplikasi web UMKM & keuangan." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "3D CAD & Robotika" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Inventor, AutoCAD, Fusion untuk mekanik serta kendali C++/Python." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4 text-secondary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "UI/UX Design" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Perancangan antarmuka hingga prototype interaktif di Figma." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-4 w-4" }),
          "Pendidikan"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 divide-y divide-border/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: "Universitas Negeri Surabaya" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary", children: "2024 — Sekarang" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "S1 Teknik Informatika · Semester 6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "Surabaya, Indonesia" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: "SMA Negeri 1 Waru" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: "2021 — 2024" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Jurusan Ilmu Pengetahuan Alam" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "Sidoarjo, Indonesia" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex items-start gap-4 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-secondary/30 bg-secondary/15 text-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-secondary", children: "Prestasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0.5 font-display text-base font-semibold text-foreground", children: "Juara 3 Kompetisi KSTI 2026 — Cabang Humanoid Penalty Kick" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: "Institut Teknologi Sepuluh Nopember (ITS) · 2026" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex items-start gap-4 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/15 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-primary", children: "Sertifikasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0.5 font-display text-base font-semibold text-foreground", children: "Red Hat Training — Getting Started with Linux Fundamentals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: "RH104 — RHA · Ver. 9.1" })
        ] })
      ] })
    ] })
  ] }) });
}
const experiences = [{
  role: "Ketua Divisi KRSBI-H (Robot Sepak Bola Humanoid)",
  org: "Dewo Robotic UNESA",
  place: "Surabaya, Indonesia",
  date: "2026 — Sekarang",
  current: true,
  points: ["Memimpin dan mengoordinasikan kegiatan riset serta pengembangan tim Robot Sepak Bola Humanoid dalam persiapan dan pelaksanaan kompetisi robotika.", "Mengarahkan dan membimbing anggota divisi dalam pengembangan teknis robot, mulai dari SOP hingga kalibrasi pergerakan.", "Bertanggung jawab atas perancangan dan pengembangan mekanik robot humanoid, meliputi 3D Modeling, realisasi desain, serta evaluasi komponen mekanik."]
}, {
  role: "Anggota Divisi KRSBI-H (Robot Sepak Bola Humanoid)",
  org: "Dewo Robotic UNESA",
  place: "Surabaya, Indonesia",
  date: "2025 — 2026",
  current: false,
  points: ["Merancang dan merealisasikan desain komponen mekanik robot humanoid melalui pemodelan 3D (Inventor, AutoCAD, Fusion) sesuai kebutuhan dan spesifikasi kompetisi.", "Melakukan pemahaman pada kode program kendali robot humanoid menggunakan bahasa pemrograman C++/Python dalam lingkungan pengembangan robotik."]
}];
function Experience() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/70 pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "Pengalaman Organisasi" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1.5 font-display text-2xl font-bold sm:text-3xl", children: "Dewo Robotic UNESA — Divisi KRSBI-H" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mt-8 space-y-5 before:absolute before:bottom-3 before:left-3.5 before:top-3 before:w-px before:bg-border", children: experiences.map((exp) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pl-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute left-[9px] top-6 h-2.5 w-2.5 rounded-full border-2 ${exp.current ? "border-primary bg-primary" : "border-muted-foreground bg-background"}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-5 sm:p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between gap-2 md:flex-row md:items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs uppercase tracking-wider text-primary", children: exp.org }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 font-display text-lg font-semibold text-foreground", children: exp.role })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left md:text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: exp.place }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground", children: exp.date })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-2 border-t border-border/70 pt-4 text-sm text-muted-foreground", children: exp.points.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: point })
        ] }, point)) })
      ] })
    ] }, exp.role)) })
  ] });
}
const skillGroups = [{
  title: "Bahasa Pemrograman",
  icon: CodeXml,
  items: ["Python", "C++", "JavaScript", "HTML / CSS"]
}, {
  title: "Tools & Software CAD",
  icon: Wrench,
  items: ["Figma", "VS Code", "Inventor", "AutoCAD", "Fusion 360", "Canva", "Microsoft Office"]
}, {
  title: "Keterampilan Lainnya",
  icon: Users,
  items: ["UI/UX Design", "3D Modeling & Mekanik", "Sistem Kendali Robot", "Photography", "Kepemimpinan & Tim", "Problem Solving"]
}];
function Skills() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border/70 pb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "Kemampuan & Tools" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-1.5 font-display text-2xl font-bold sm:text-3xl", children: "Tech stack dan keahlian kerja" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-4 md:grid-cols-3", children: skillGroups.map((group) => {
      const Icon = group.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-5 sm:p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-8 w-8 place-items-center rounded-md border border-border bg-[var(--color-surface-2)] text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: group.title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: group.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tech-tag font-mono text-xs text-foreground/90", children: item }, item)) })
      ] }, group.title);
    }) })
  ] });
}
function ClosingCTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-base pt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl font-bold text-foreground", children: "Tertarik berkolaborasi?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Jangan ragu untuk menghubungi saya mari diskusi dan wujudkan ide bersama." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:dedeeny99@gmail.com", className: "inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90", children: "Kirim Email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "inline-flex items-center gap-2 rounded-lg border border-border bg-[var(--color-surface-2)] px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/50", children: [
        "Semua Kontak",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] })
  ] }) });
}
export {
  HomePage as component
};
