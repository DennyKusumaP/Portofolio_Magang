import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { S as SiteLayout } from "./SiteLayout-BO6jNKvr.mjs";
import { p as projects, P as ProjectCard, a as ProjectLightbox } from "./projects-B-yg5Nau.mjs";
import "../_libs/react-dom.mjs";
import { F as FolderKanban, A as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "./router-BXz3MmX7.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
const categories = ["Semua", "Web Development", "Robotika", "UI/UX Design"];
function ProjectsPage() {
  const [activeCategory, setActiveCategory] = reactExports.useState("Semua");
  const [selectedProject, setSelectedProject] = reactExports.useState(null);
  const filteredProjects = activeCategory === "Semua" ? projects : projects.filter((project) => project.category === activeCategory);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-b border-border/70", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "animate-float-slow pointer-events-none absolute -right-16 -top-24 hidden h-72 w-72 rounded-full bg-primary/[0.05] blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-base relative py-14 sm:py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute right-0 top-4 hidden select-none font-display text-8xl font-bold leading-none tracking-tight text-foreground/[0.02] lg:block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKanban, { className: "h-4 w-4" }),
          "Galeri Proyek"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl", children: "Proyek & Dokumentasi Karya" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base", children: "Kumpulan proyek pengembangan web, riset robot sepak bola humanoid, dan desain UI/UX. Klik foto proyek mana saja untuk memperbesar atau melihat detailnya." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-7 flex flex-wrap gap-2", role: "tablist", "aria-label": "Filter kategori", children: categories.map((category) => {
          const count = category === "Semua" ? projects.length : projects.filter((p) => p.category === category).length;
          const isActive = activeCategory === category;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "tab", "aria-selected": isActive, onClick: () => setActiveCategory(category), className: `inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${isActive ? "border-primary bg-primary text-primary-foreground" : "border-border bg-[var(--color-surface)] text-muted-foreground hover:border-primary/40 hover:text-foreground"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded px-1.5 py-0.5 font-mono text-[11px] ${isActive ? "bg-black/20 text-primary-foreground" : "bg-[var(--color-surface-2)] text-muted-foreground"}`, children: count })
          ] }, category);
        }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-base py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2", children: filteredProjects.map((project) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project, onInspect: (item, photoIndex = 0) => setSelectedProject({
      project: item,
      photoIndex
    }) }, project.id)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-base pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Tertarik membahas salah satu proyek di atas?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Silakan hubungi saya untuk demo lebih lanjut, source code, atau diskusi magang." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90", children: [
        "Hubungi Saya",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectLightbox, { project: selectedProject?.project ?? null, initialIndex: selectedProject?.photoIndex ?? 0, onClose: () => setSelectedProject(null) })
  ] });
}
export {
  ProjectsPage as component
};
