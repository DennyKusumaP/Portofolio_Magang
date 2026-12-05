import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FolderKanban } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProjectCard, ProjectLightbox } from "@/components/projects/ProjectCard";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Proyek — Denny Kusuma Putra" },
      {
        name: "description",
        content:
          "Kumpulan proyek Web Development, Robotika Humanoid, dan UI/UX Design oleh Denny Kusuma Putra.",
      },
      { property: "og:title", content: "Proyek — Denny Kusuma Putra" },
      { property: "og:description", content: "Galeri proyek Web, Robotika, dan UI/UX." },
    ],
  }),
  component: ProjectsPage,
});

const categories: Array<"Semua" | ProjectCategory> = [
  "Semua",
  "Web Development",
  "Robotika",
  "UI/UX Design",
];

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<"Semua" | ProjectCategory>("Semua");
  const [selectedProject, setSelectedProject] = useState<{
    project: Project;
    photoIndex: number;
  } | null>(null);

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden="true"
          className="bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-16 -top-24 hidden h-72 w-72 rounded-full bg-primary/[0.05] blur-3xl dark:block dark:bg-primary/15"
        />
        <div className="container-base relative py-14 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-4 hidden select-none font-display text-8xl font-bold leading-none tracking-tight text-foreground/[0.02] lg:block"
          >
            
          </span>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <FolderKanban className="h-4 w-4" />
            Galeri Proyek
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Proyek &amp; Dokumentasi Karya
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Kumpulan proyek pengembangan web, riset robot sepak bola humanoid, dan desain UI/UX.
            Klik foto proyek mana saja untuk memperbesar atau melihat detailnya.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
            {categories.map((category) => {
              const count =
                category === "Semua"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-[var(--color-surface)] text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? "bg-black/20 text-primary-foreground"
                        : "bg-[var(--color-surface-2)] text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-base py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={(item, photoIndex = 0) =>
                setSelectedProject({ project: item, photoIndex })
              }
            />
          ))}
        </div>
      </section>

      <section className="container-base pb-8">
        <div className="surface-panel flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              Tertarik membahas salah satu proyek di atas?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Silakan hubungi saya untuk demo lebih lanjut, source code, atau diskusi magang.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Hubungi Saya
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <ProjectLightbox
        project={selectedProject?.project ?? null}
        initialIndex={selectedProject?.photoIndex ?? 0}
        onClose={() => setSelectedProject(null)}
      />
    </SiteLayout>
  );
}
