import { useRef, useState } from "react";
import { Bot, Expand, FolderOpen, Globe, PenTool } from "lucide-react";
import type { Project } from "@/data/projects";

const categoryMeta: Record<
  Project["category"],
  { ext: string; Icon: typeof Globe; tone: string }
> = {
  "Web Development": { ext: "web", Icon: Globe, tone: "text-primary" },
  Robotika: { ext: "robot", Icon: Bot, tone: "text-secondary" },
  "UI/UX Design": { ext: "uiux", Icon: PenTool, tone: "text-secondary" },
};

/** Posisi tumpukan: rapat saat diam, mekar saat hover. Kartu tengah digeser naik
 *  supaya tetap terlihat walau kartu belakang sedang di-hover. Urut data: depan → belakang. */
const deckLayout = [
  {
    rest: { x: "34%", y: "6px", rot: "-4deg", scale: "0.99" },
    open: { x: "20%", y: "2px", rot: "-3deg", scale: "1" },
    z: "z-30",
  },
  {
    rest: { x: "0%", y: "-14px", rot: "0deg", scale: "1" },
    open: { x: "0%", y: "-10px", rot: "0deg", scale: "1" },
    z: "z-20",
  },
  {
    rest: { x: "-34%", y: "14px", rot: "4deg", scale: "0.98" },
    open: { x: "-20%", y: "12px", rot: "3deg", scale: "0.99" },
    z: "z-10",
  },
] as const;

function ProjectFileCard({
  project,
  onInspect,
}: {
  project: Project;
  onInspect: (project: Project, photoIndex?: number) => void;
}) {
  const { ext, Icon, tone } = categoryMeta[project.category];
  const cover = project.photos[0];

  return (
    <button
      type="button"
      onClick={() => onInspect(project, 0)}
      aria-label={`Buka detail proyek ${project.title}`}
      className="group/card relative block w-full text-left focus-visible:outline-none"
    >
      <div className="relative overflow-hidden rounded-lg border border-border bg-[var(--color-background)] shadow-sm transition-all duration-300 group-hover/card:-translate-y-2 group-hover/card:border-primary/40 group-hover/card:shadow-[0_24px_40px_-24px_rgba(0,0,0,0.5)] group-focus-visible:-translate-y-2 group-focus-visible:border-primary/40 group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div className="relative aspect-[16/10] overflow-hidden">
          {cover ? (
            <img
              src={cover.src}
              alt={cover.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.04]"
            />
          ) : null}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />

          <div className="pointer-events-none absolute inset-x-2 bottom-2 translate-y-2 rounded-md border border-border bg-[var(--color-surface)]/95 p-2.5 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
              {project.category}
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-foreground">
              <Expand className="h-3 w-3 text-primary" />
              Klik untuk memperbesar
            </span>
          </div>
        </div>

        <div className="border-t border-border bg-[var(--color-surface)] p-3 sm:p-3.5">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Icon className={`h-3.5 w-3.5 shrink-0 ${tone}`} />
            <span className="truncate text-foreground">
              {project.id}
              <span className={tone}>.{ext}</span>
            </span>
            <span className="ml-auto shrink-0 text-muted-foreground">{project.year}</span>
          </div>
          <h3 className="mt-1.5 truncate font-display text-[15px] font-semibold text-foreground">
            {project.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{project.role}</p>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-[var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}

function MobileCarousel({
  items,
  onInspect,
}: {
  items: Project[];
  onInspect: (project: Project, photoIndex?: number) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (!child) return;
    el.scrollTo({
      left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
      behavior: "smooth",
    });
    setActive(index);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    Array.from(el.children).forEach((node, index) => {
      const child = node as HTMLElement;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    setActive(best);
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((project) => (
          <div key={project.id} className="w-full shrink-0 snap-center">
            <ProjectFileCard project={project} onInspect={onInspect} />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5">
        {items.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Tampilkan proyek ${project.title}`}
            aria-current={index === active}
            className={`h-1.5 rounded-full transition-all ${
              index === active ? "w-5 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function ProjectExplorer({
  items,
  onInspect,
}: {
  items: Project[];
  onInspect: (project: Project, photoIndex?: number) => void;
}) {
  const [deckOpen, setDeckOpen] = useState(false);

  return (
    <div className="mt-8 rounded-2xl border border-border bg-[var(--color-surface)] shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2 rounded-t-2xl border-b border-border bg-[var(--color-surface-2)]/60 px-4 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" />
          <span className="h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" />
        </span>
        <span className="mx-1 h-3.5 w-px bg-border" aria-hidden="true" />
        <FolderOpen className="h-3.5 w-3.5 text-primary" />
        <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
          proyek-pilihan
        </span>
        <span className="ml-auto hidden font-mono text-[11px] text-muted-foreground lg:inline">
          Hover untuk detail
        </span>
        <span className="ml-auto font-mono text-[11px] text-muted-foreground lg:hidden">
          Geser · {items.length} item
        </span>
        <span className="ml-3 hidden font-mono text-[11px] text-muted-foreground lg:inline">
          {items.length} item
        </span>
      </div>

      <div className="px-1.5 pb-6 pt-4 sm:px-2 sm:pt-5">
        {/* Desktop: tumpukan kartu yang mengarah ke tengah */}
        <div className="hidden lg:block">
          <div
            className="relative grid grid-cols-3 items-start gap-4 pb-3"
            onPointerEnter={() => setDeckOpen(true)}
            onPointerLeave={() => setDeckOpen(false)}
            onFocus={() => setDeckOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setDeckOpen(false);
              }
            }}
          >
            {items.map((project, index) => {
              const layout = deckLayout[index % deckLayout.length];
              const pos = deckOpen ? layout.open : layout.rest;

              return (
                <div
                  key={project.id}
                  style={{
                    transform: `translateX(${pos.x}) translateY(${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`,
                  }}
                  className={`relative transition-transform duration-500 ease-out will-change-transform hover:z-40 focus-within:z-40 ${layout.z}`}
                >
                  <ProjectFileCard project={project} onInspect={onInspect} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: carousel geser */}
        <div className="lg:hidden">
          <MobileCarousel items={items} onInspect={onInspect} />
        </div>
      </div>
    </div>
  );
}
