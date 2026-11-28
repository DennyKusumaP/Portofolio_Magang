import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useLocation, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { F as Foto_Profil } from "./router-C5ULRs4g.mjs";
import { G as Github, L as Linkedin, M as Mail } from "../_libs/lucide-react.mjs";
const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/projects", label: "Proyek" },
  { to: "/contact", label: "Kontak" }
];
function SiteLayout({ children }) {
  const location = useLocation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-base flex h-16 items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "group flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: Foto_Profil,
            alt: "Denny Kusuma Putra",
            className: "h-9 w-9 rounded-lg border border-border object-cover transition-transform group-hover:scale-105"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-sm font-semibold tracking-tight text-foreground", children: "Denny Kusuma Putra" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden font-mono text-[11px] text-muted-foreground sm:block", children: "Teknik Informatika · UNESA" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 sm:gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": "Navigasi utama", className: "flex items-center gap-1 sm:gap-2", children: navItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: item.to,
            activeOptions: { exact: true },
            activeProps: {
              className: "border-primary/50 bg-[var(--color-surface-2)] text-foreground"
            },
            inactiveProps: {
              className: "border-transparent text-muted-foreground hover:text-foreground hover:bg-[var(--color-surface)]"
            },
            className: "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm",
            children: item.label
          },
          item.to
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden items-center gap-1 border-l border-border pl-4 sm:flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://github.com/DennyKusumaP",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "GitHub DennyKusumaP",
              className: "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Github, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.linkedin.com/in/denny-kusuma-putra-080a55408",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "LinkedIn Denny Kusuma Putra",
              className: "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "mailto:dedeeny99@gmail.com",
              "aria-label": "Email Denny Kusuma Putra",
              className: "rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" })
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "animate-page-enter flex-1", children: children ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }, location.pathname),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "mt-20 border-t border-border/80 bg-[var(--color-surface)]/40 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-base flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Denny Kusuma Putra" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 font-mono", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " · Sidoarjo, Indonesia"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "mailto:dedeeny99@gmail.com",
            className: "transition-colors hover:text-foreground",
            children: "dedeeny99@gmail.com"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://github.com/DennyKusumaP",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "transition-colors hover:text-foreground",
            children: "GitHub"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://www.linkedin.com/in/denny-kusuma-putra-080a55408",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "transition-colors hover:text-foreground",
            children: "LinkedIn"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "https://instagram.com/dennykp_",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "transition-colors hover:text-foreground",
            children: "Instagram"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  SiteLayout as S
};
