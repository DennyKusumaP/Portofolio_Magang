import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Images, X } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  onInspect,
  compact = false,
}: {
  project: Project;
  onInspect: (project: Project, photoIndex?: number) => void;
  compact?: boolean;
}) {
  const cover = project.photos[0];
  const photoCount = project.photos.length;

  return (
    <article className="surface-panel group relative flex flex-col overflow-hidden transition-colors duration-200 hover:border-primary/40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 z-10 h-5 w-5 rounded-tr border-r border-t border-primary/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <button
        type="button"
        onClick={() => onInspect(project, 0)}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-[var(--color-background)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Lihat foto proyek ${project.title}`}
      >
        {cover ? (
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70" />

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="rounded-md border border-border bg-background/85 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm">
            {project.role}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/85 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm transition-colors group-hover:border-primary/50 group-hover:text-foreground">
            {photoCount > 1 ? (
              <>
                <Images className="h-3.5 w-3.5 text-primary" />
                {photoCount} Foto
              </>
            ) : (
              <>
                <Expand className="h-3.5 w-3.5 text-primary" />
                Perbesar
              </>
            )}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-primary">{project.role}</span>
          <span className="font-mono text-muted-foreground">{project.year}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed text-muted-foreground ${
            compact ? "line-clamp-2" : ""
          }`}
        >
          {project.description}
        </p>

        {!compact && project.highlights.length > 0 ? (
          <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag font-mono text-[11px]">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-4">
            <button
              type="button"
              onClick={() => onInspect(project, 0)}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Preview Foto ({photoCount})
            </button>

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:underline"
              >
                {project.linkLabel ?? "Lihat Proyek"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="text-xs text-muted-foreground">Dokumentasi internal</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose,
}: {
  project: Project | null;
  initialIndex?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
  }, [project, initialIndex]);

  useEffect(() => {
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

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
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

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri ${project.title}`}
      onClick={onClose}
    >
      <div
        className="surface-panel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-wide text-primary">
              {project.role} · {project.year}
            </p>
            <h2 className="truncate font-display text-lg font-semibold text-foreground">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border bg-[var(--color-surface-2)] p-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Tutup preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain">
          <div className="relative bg-black/40">
            {currentPhoto ? (
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="max-h-[58vh] w-full object-contain"
              />
            ) : null}

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setIndex((prev) => (prev - 1 + project.photos.length) % project.photos.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm transition hover:border-primary"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % project.photos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur-sm transition hover:border-primary"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>

          {hasMultiple ? (
            <div className="flex gap-2 overflow-x-auto border-t border-border bg-[var(--color-background)] px-5 py-3">
              {project.photos.map((photo, photoIdx) => (
                <button
                  key={`${photo.src}-${photoIdx}`}
                  type="button"
                  onClick={() => setIndex(photoIdx)}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-md border transition ${
                    photoIdx === index
                      ? "border-primary ring-1 ring-primary"
                      : "border-border opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}

          <div className="grid gap-5 border-t border-border p-5 sm:grid-cols-[1.4fr_1fr] sm:p-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                {project.category}
              </p>
              {currentPhoto?.caption ? (
                <p className="mt-1 font-mono text-xs text-muted-foreground">{currentPhoto.caption}</p>
              ) : null}
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              {project.highlights.length > 0 ? (
                <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag font-mono text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  {project.linkLabel ?? "Buka Tautan Proyek"}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
