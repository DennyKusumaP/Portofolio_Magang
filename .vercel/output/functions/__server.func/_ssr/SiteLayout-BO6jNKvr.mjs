import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { d as useLocation, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { F as FotoProfil } from "./router-BXz3MmX7.mjs";
import { G as Github, L as Linkedin, M as Mail, S as Sun, a as Moon } from "../_libs/lucide-react.mjs";
const STORAGE_KEY = "theme";
const themeColor = {
  dark: "#121110",
  light: "#fdfcf9"
};
function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", themeColor[theme]);
}
function ThemeToggle() {
  const [theme, setTheme] = reactExports.useState("dark");
  reactExports.useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);
  const isDark = theme === "dark";
  const toggle = () => {
    const next = isDark ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: toggle,
      "aria-label": isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap",
      "aria-pressed": isDark,
      title: isDark ? "Mode terang" : "Mode gelap",
      className: "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-[var(--color-surface)] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-9 sm:w-9",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Sun,
          {
            "aria-hidden": "true",
            className: `absolute h-4 w-4 transition-all duration-300 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Moon,
          {
            "aria-hidden": "true",
            className: `absolute h-4 w-4 transition-all duration-300 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`
          }
        )
      ]
    }
  );
}
const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/projects", label: "Proyek" },
  { to: "/contact", label: "Kontak" }
];
function SiteLayout({ children }) {
  const location = useLocation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": "true", className: "pointer-events-none fixed inset-0 z-0 hidden overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/[0.04] blur-[110px] dark:bg-primary/[0.12]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-secondary/[0.03] blur-[110px] dark:bg-secondary/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-base flex h-16 items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "group flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: FotoProfil,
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 border-l border-border pl-3 sm:pl-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden items-center gap-1 sm:flex", children: [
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
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "animate-page-enter relative z-10 flex-1", children: children ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }, location.pathname),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "relative z-10 mt-20 overflow-hidden border-t border-border/80 bg-[var(--color-surface)]/50 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "bg-dots pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_right,transparent,black,transparent)]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-base relative flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center", children: [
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
      ] })
    ] })
  ] });
}
export {
  SiteLayout as S
};
