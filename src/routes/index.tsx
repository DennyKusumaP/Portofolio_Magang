import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Code2,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import Foto_Profil from "@/assets/Foto-Profil.jpeg";
import NutriTumbuh1 from "@/assets/NutriTumbuh1.png";
import KasFlow1 from "@/assets/KasFlow1.png";
import QrSafe1 from "@/assets/QrSafe1.png";
import { SiteLayout } from "@/components/site/SiteLayout";
import { LanyardCard } from "@/components/site/LanyardCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProjectLightbox } from "@/components/projects/ProjectCard";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Denny Kusuma Putra — Web Developer & Robotics Enthusiast" },
      {
        name: "description",
        content:
          "Portofolio Denny Kusuma Putra, mahasiswa Semester 6 S1 Teknik Informatika Universitas Negeri Surabaya yang memiliki minat pada UI/UX Design, Web Development, Desain 3D, dan Robotika.",
      },
      { property: "og:title", content: "Denny Kusuma Putra — Portofolio" },
      {
        property: "og:description",
        content:
          "Web Developer, 3D Modeling & Ketua Tim KRSBI-H Dewo Robotic UNESA (Juara 3 KSTI 2026).",
      },
      { property: "og:image", content: Foto_Profil },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [selectedProject, setSelectedProject] = useState<{
    project: Project;
    photoIndex: number;
  } | null>(null);

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <SiteLayout>
      <Hero />
      <TechTicker />
      <AboutAndEducation />
      <Experience />
      <Skills />
      <FeaturedProjects
        items={featuredProjects}
        onInspect={(project, photoIndex = 0) => setSelectedProject({ project, photoIndex })}
      />
      <ClosingCTA />

      <ProjectLightbox
        project={selectedProject?.project ?? null}
        initialIndex={selectedProject?.photoIndex ?? 0}
        onClose={() => setSelectedProject(null)}
      />
    </SiteLayout>
  );
}

const heroActionClass =
  "group inline-flex items-center gap-2.5 rounded-lg border border-border bg-[var(--color-surface)] px-6 py-3 text-[15px] font-medium text-foreground/80 transition-all duration-200 hover:scale-[1.04] hover:border-primary/60 hover:bg-primary/10 hover:text-primary/80 hover:shadow-md";

function Hero() {
  return (
    <section className="relative overflow-x-clip border-b border-border/70">
      <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden dark:block">
        <div className="animate-float-slow absolute -left-24 top-6 h-72 w-72 rounded-full bg-primary/[0.045] blur-3xl dark:bg-primary/15" />
        <div className="animate-float-slow absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-secondary/[0.03] blur-3xl [animation-delay:-4s] dark:bg-secondary/10" />
      </div>

      <div className="container-base relative py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-[var(--color-surface)] px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="animate-ping-soft absolute h-2 w-2 rounded-full bg-primary/40" />
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-mono">Siap Berkolaborasi</span>
              <span className="text-muted-foreground/50">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-primary" />
                Sidoarjo, ID
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Denny Kusuma <span className="text-gradient-accent">Putra</span>
            </h1>

            <p className="mt-3 font-mono text-sm text-primary sm:text-base">
              Web Developer · 3D Modeling &amp; UI/UX · Ketua Tim KRSBI-H
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Mahasiswa Semester 6 Program Studi{" "}
              <span className="font-medium text-foreground">S1 Teknik Informatika</span> Universitas
              Negeri Surabaya. Memiliki minat pada{" "}
              <span className="font-medium text-foreground">
                UI/UX Design, Web Development, Desain 3D, dan Robotika
              </span>{" "}
              serta berpengalaman memimpin divisi{" "}
              <span className="font-medium text-foreground">KRSBI-H Dewo Robotic UNESA</span>.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/CV-Denny-Kusuma-Putra.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={heroActionClass}
              >
                <FileText className="h-[18px] w-[18px] text-muted-foreground transition-colors group-hover:text-primary" />
                Lihat CV
                <span className="rounded bg-[var(--color-surface-2)] px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide text-muted-foreground transition-colors group-hover:bg-primary/20 group-hover:text-primary">
                  PDF
                </span>
              </a>
              <Link to="/projects" className={heroActionClass}>
                Lihat Proyek &amp; Foto
                <ArrowRight className="h-[18px] w-[18px] text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
              <Link to="/contact" className={heroActionClass}>
                Hubungi Saya
                <ArrowRight className="h-[18px] w-[18px] text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            </div>

            <dl className="mt-11 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border/60 pt-8">
              {[
                { label: "Pendidikan", value: "UNESA · Semester 6" },
                { label: "Organisasi", value: "Dewo Robotic UNESA" },
                { label: "Prestasi", value: "Juara 3 KSTI 2026" },
                { label: "Sertifikasi", value: "Red Hat RH104" },
              ].map((item) => (
                <div key={item.label} className="border-l-[3px] border-primary/70 pl-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 whitespace-nowrap text-base font-semibold text-foreground sm:text-[17px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[340px] lg:ml-auto">
            <LanyardCard />
          </div>
        </div>
      </div>
    </section>
  );
}

const tickerItems = [
  "Python",
  "C++",
  "JavaScript",
  "Tailwind CSS",
  "Figma",
  "Inventor",
  "AutoCAD",
  "Fusion 360",
  "Git",
  "3D Modeling",
  "UI/UX",
];

function TechTicker() {
  return (
    <section
      aria-label="Keahlian teknis"
      className="relative overflow-hidden border-b border-border/70 bg-[var(--color-surface)]/60 py-3.5"
    >
      <div className="edge-fade-x overflow-hidden">
        <div className="animate-marquee flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy !== 0} className="flex shrink-0 items-center">
              {tickerItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
                >
                  <span>{item}</span>
                  <span className="text-primary/70">◆</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

const homeCoverOverrides: Record<string, string> = {
  nutritumbuh: NutriTumbuh1,
  "kas-flow-umkm": KasFlow1,
  "qr-safe-scanner": QrSafe1,
};

function FeaturedProjects({
  items,
  onInspect,
}: {
  items: Project[];
  onInspect: (project: Project, photoIndex?: number) => void;
}) {
  const homeItems = items.map((project) => {
    const src = homeCoverOverrides[project.id];

    return src
      ? {
          ...project,
          photos: project.photos.map((photo, index) => (index === 0 ? { ...photo, src } : photo)),
        }
      : project;
  });

  return (
    <section className="container-base py-8">
      <SectionHeading
        index="04"
        eyebrow="Proyek Pilihan"
        title="Proyek"
        action={
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:underline"
          >
            Semua proyek ({projects.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <ProjectExplorer items={homeItems} onInspect={onInspect} />
    </section>
  );
}

function AboutAndEducation() {
  return (
    <section id="profil" className="container-base py-8">
      <SectionHeading
        index="01"
        eyebrow="Tentang Saya"
        title="UI/UX Design, Web Development, Desain 3D, dan Robotika"
      />
      <div className="mt-8 space-y-4">
        <div className="surface-panel p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Mahasiswa Semester 6 Program Studi{" "}
            <span className="font-medium text-foreground">S1 Teknik Informatika</span> di
            Universitas Negeri Surabaya. Memiliki pengalaman dalam perancangan komponen mekanik
            robot humanoid serta memahami bahasa pemrograman seperti{" "}
            <span className="font-medium text-foreground">HTML, JavaScript, Python,</span> dan{" "}
            <span className="font-medium text-foreground">C++</span>. Siap berkontribusi dan bekerja
            sama dalam tim maupun secara mandiri.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30">
              <Code2 className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs font-semibold text-foreground">Web Development</p>
              <p className="mt-1 text-xs text-muted-foreground">
                HTML, JavaScript, dan React untuk aplikasi web UMKM &amp; keuangan.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30">
              <Cpu className="h-4 w-4 text-primary" />
              <p className="mt-2 text-xs font-semibold text-foreground">3D CAD &amp; Robotika</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Inventor, AutoCAD, Fusion untuk mekanik serta kendali C++/Python.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30">
              <Layers className="h-4 w-4 text-secondary" />
              <p className="mt-2 text-xs font-semibold text-foreground">UI/UX Design</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Perancangan antarmuka hingga prototype interaktif di Figma.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-stretch">
          <div className="surface-panel p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
              <GraduationCap className="h-4 w-4" />
              Pendidikan
            </div>
            <div className="mt-4 divide-y divide-border/80">
              <div className="pb-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Universitas Negeri Surabaya
                  </h3>
                  <span className="font-mono text-xs text-primary">2024 — Sekarang</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  S1 Teknik Informatika · Semester 6
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">Surabaya, Indonesia</p>
              </div>
              <div className="pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    SMA Negeri 1 Waru
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">2021 — 2024</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Jurusan Ilmu Pengetahuan Alam</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Sidoarjo, Indonesia</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="surface-panel flex flex-1 items-start gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-secondary/30 bg-secondary/15 text-secondary">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                  Prestasi
                </p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-foreground">
                  Juara 3 Kompetisi KSTI 2026 — Cabang Humanoid Penalty Kick
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  Institut Teknologi Sepuluh Nopember (ITS) · 2026
                </p>
              </div>
            </div>

            <div className="surface-panel flex flex-1 items-start gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/15 text-primary">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Sertifikasi
                </p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-foreground">
                  Red Hat Training — Getting Started with Linux Fundamentals
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">RH104 — RHA · Ver. 9.1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const experiences = [
  {
    role: "Ketua Divisi KRSBI-H (Robot Sepak Bola Humanoid)",
    org: "Dewo Robotic UNESA",
    place: "Surabaya, Indonesia",
    date: "2026 — Sekarang",
    current: true,
    points: [
      "Memimpin dan mengoordinasikan kegiatan riset serta pengembangan tim Robot Sepak Bola Humanoid dalam persiapan dan pelaksanaan kompetisi robotika.",
      "Mengarahkan dan membimbing anggota divisi dalam pengembangan teknis robot, mulai dari SOP hingga kalibrasi pergerakan.",
      "Bertanggung jawab atas perancangan dan pengembangan mekanik robot humanoid, meliputi 3D Modeling, realisasi desain, serta evaluasi komponen mekanik.",
    ],
  },
  {
    role: "Anggota Divisi KRSBI-H (Robot Sepak Bola Humanoid)",
    org: "Dewo Robotic UNESA",
    place: "Surabaya, Indonesia",
    date: "2025 — 2026",
    current: false,
    points: [
      "Merancang dan merealisasikan desain komponen mekanik robot humanoid melalui pemodelan 3D (Inventor, AutoCAD, Fusion) sesuai kebutuhan dan spesifikasi kompetisi.",
      "Melakukan pemahaman pada kode program kendali robot humanoid menggunakan bahasa pemrograman C++/Python dalam lingkungan pengembangan robotik.",
    ],
  },
];

function Experience() {
  return (
    <section className="container-base py-8">
      <SectionHeading
        index="02"
        eyebrow="Pengalaman Organisasi"
        title="Dewo Robotic UNESA — Divisi KRSBI-H"
      />

      <div className="relative mt-8 space-y-5 before:absolute before:bottom-3 before:left-3.5 before:top-3 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent">
        {experiences.map((exp) => (
          <div key={exp.role} className="relative pl-10">
            <span
              className={`absolute left-[9px] top-6 h-2.5 w-2.5 rounded-full border-2 ${
                exp.current ? "border-primary bg-primary" : "border-muted-foreground bg-background"
              }`}
            />
            <div className="surface-panel p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-primary">
                    {exp.org}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                    {exp.role}
                  </h3>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm font-medium text-foreground">{exp.place}</p>
                  <p className="font-mono text-xs text-muted-foreground">{exp.date}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 border-t border-border/70 pt-4 text-sm text-muted-foreground">
                {exp.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const skillGroups = [
  {
    title: "Bahasa Pemrograman",
    icon: Code2,
    items: ["Python", "C++", "JavaScript", "HTML / CSS"],
  },
  {
    title: "Tools & Software CAD",
    icon: Wrench,
    items: ["Figma", "VS Code", "Inventor", "AutoCAD", "Fusion 360", "Canva", "Microsoft Office"],
  },
  {
    title: "Keterampilan Lainnya",
    icon: Users,
    items: [
      "UI/UX Design",
      "3D Modeling & Mekanik",
      "Sistem Kendali Robot",
      "Photography",
      "Kepemimpinan & Tim",
      "Problem Solving",
    ],
  },
];

function Skills() {
  return (
    <section className="container-base py-8">
      <SectionHeading
        index="03"
        eyebrow="Kemampuan & Tools"
        title="Tech stack dan keahlian kerja"
      />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div
              key={group.title}
              className="surface-panel p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30 sm:p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-md border border-border bg-[var(--color-surface-2)] text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {group.title}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tech-tag font-mono text-xs text-foreground/90">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section className="container-base pt-8">
      <div className="surface-panel relative overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="bg-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_80%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-12 -top-20 hidden h-56 w-56 rounded-full bg-primary/[0.05] blur-3xl dark:block dark:bg-primary/20"
        />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
              Tertarik berkolaborasi?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Jangan ragu untuk menghubungi saya mari diskusi dan wujudkan ide bersama.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:dedeeny99@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Kirim Email
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-[var(--color-surface-2)] px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/50"
            >
              Semua Kontak
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
