import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { c as createRouter, a as createRootRouteWithContext, b as createFileRoute, l as lazyRouteComponent, H as HeadContent, S as Scripts, O as Outlet, u as useRouter, L as Link } from "../_libs/tanstack__react-router.mjs";
import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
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
const appCss = "/assets/styles-DH_O4SJn.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-display text-3xl font-bold text-foreground", children: "Halaman tidak ditemukan" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Halaman yang kamu cari tidak tersedia atau sudah dipindahkan." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Kembali ke Beranda"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component"
    });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-semibold tracking-tight text-foreground", children: "Terjadi kesalahan saat memuat halaman" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Coba muat ulang halaman atau kembali ke beranda." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Coba lagi"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
          children: "Beranda"
        }
      )
    ] })
  ] }) });
}
const Route$3 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Denny Kusuma Putra — Portofolio" },
      {
        name: "description",
        content: "Portofolio Denny Kusuma Putra — Mahasiswa S1 Teknik Informatika UNESA, Web Developer, UI/UX Designer, dan Ketua Divisi Robot Sepak Bola Humanoid."
      },
      { name: "author", content: "Denny Kusuma Putra" },
      { name: "theme-color", content: "#121110" },
      { property: "og:title", content: "Denny Kusuma Putra — Portofolio" },
      {
        property: "og:description",
        content: "Web Development, UI/UX Design, dan Robotika Humanoid."
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.ico"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t!=="light";var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){document.documentElement.classList.add("dark");}})();`;
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "id", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("script", { dangerouslySetInnerHTML: { __html: themeInitScript } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$3.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter$2 = () => import("./projects-D9qBw5QI.mjs");
const Route$2 = createFileRoute("/projects")({
  head: () => ({
    meta: [{
      title: "Proyek — Denny Kusuma Putra"
    }, {
      name: "description",
      content: "Kumpulan proyek Web Development, Robotika Humanoid, dan UI/UX Design oleh Denny Kusuma Putra."
    }, {
      property: "og:title",
      content: "Proyek — Denny Kusuma Putra"
    }, {
      property: "og:description",
      content: "Galeri proyek Web, Robotika, dan UI/UX."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./contact-BzDMYz3P.mjs");
const Route$1 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Kontak — Denny Kusuma Putra"
    }, {
      name: "description",
      content: "Hubungi Denny Kusuma Putra melalui Email, Instagram, LinkedIn, GitHub, atau WhatsApp."
    }, {
      property: "og:title",
      content: "Kontak — Denny Kusuma Putra"
    }, {
      property: "og:description",
      content: "Mari berkolaborasi — email, sosial media, dan WhatsApp."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const FotoProfil = "/assets/Foto-Profil-BJsJqnPr.jpeg";
const $$splitComponentImporter = () => import("./routes-BdBGXg4q.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Denny Kusuma Putra — Web Developer & Robotics Enthusiast"
    }, {
      name: "description",
      content: "Portofolio Denny Kusuma Putra, mahasiswa Semester 6 S1 Teknik Informatika Universitas Negeri Surabaya yang memiliki minat pada UI/UX Design, Web Development, Desain 3D, dan Robotika."
    }, {
      property: "og:title",
      content: "Denny Kusuma Putra — Portofolio"
    }, {
      property: "og:description",
      content: "Web Developer, 3D Modeling & Ketua Tim KRSBI-H Dewo Robotic UNESA (Juara 3 KSTI 2026)."
    }, {
      property: "og:image",
      content: FotoProfil
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ProjectsRoute = Route$2.update({
  id: "/projects",
  path: "/projects",
  getParentRoute: () => Route$3
});
const ContactRoute = Route$1.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$3
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$3
});
const rootRouteChildren = {
  IndexRoute,
  ContactRoute,
  ProjectsRoute
};
const routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  FotoProfil as F,
  router as r
};
