import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { S as SiteLayout } from "./SiteLayout-BO6jNKvr.mjs";
import { F as FotoProfil } from "./router-BXz3MmX7.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { p as projects, a as ProjectLightbox } from "./projects-B-yg5Nau.mjs";
import "../_libs/react-dom.mjs";
import { g as MapPin, h as FileText, A as ArrowRight, i as CodeXml, j as Cpu, k as Layers, l as GraduationCap, T as Trophy, m as Award, W as Wrench, U as Users, n as GripHorizontal, o as FolderOpen, P as PenTool, B as Bot, p as Globe, E as Expand } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
const NutriTumbuh1 = "/assets/NutriTumbuh1-DpZnfa2L.png";
const KasFlow1 = "/assets/KasFlow1-C1RZwkt-.png";
const QrSafe1 = "/assets/QrSafe1-D1vkqiLl.png";
const DewoRoboticLogo = "/assets/Logo-Dewo-ChyNKATp.png";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const REST_GAP = 36;
const DAMPING = 10;
const MAX_ANGLE = 46;
const STRAP_TANGENT = 64;
const STRAP_START_Y = 8;
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? reactExports.useLayoutEffect : reactExports.useEffect;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function LanyardCard({ className }) {
  const rootRef = reactExports.useRef(null);
  const cardRef = reactExports.useRef(null);
  const cardWrapRef = reactExports.useRef(null);
  const svgRef = reactExports.useRef(null);
  const strapEdgeRef = reactExports.useRef(null);
  const strapFaceRef = reactExports.useRef(null);
  const strapWeaveRef = reactExports.useRef(null);
  const strapShadeRef = reactExports.useRef(null);
  const strapShadeGradRef = reactExports.useRef(null);
  const strapTextRef = reactExports.useRef(null);
  const physRef = reactExports.useRef({ x: 0, y: 140, vx: 0, vy: 0 });
  const restRef = reactExports.useRef({ x: 0, y: 140 });
  const anchorRef = reactExports.useRef({ x: 0, y: 0 });
  const dragOffsetRef = reactExports.useRef({ x: 0, y: 0 });
  const lastPointerRef = reactExports.useRef(null);
  const draggingRef = reactExports.useRef(false);
  const readyRef = reactExports.useRef(false);
  const [ready, setReady] = reactExports.useState(false);
  const [grabbed, setGrabbed] = reactExports.useState(false);
  const [interacted, setInteracted] = reactExports.useState(false);
  const applyFrame = reactExports.useCallback(() => {
    const wrap = cardWrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;
    const { x, y } = physRef.current;
    const angle = clamp(-Math.atan2(x, Math.max(y, 1)) * (180 / Math.PI), -MAX_ANGLE, MAX_ANGLE);
    const rad = angle * Math.PI / 180;
    wrap.style.setProperty("--lanyard-x", `${x}px`);
    wrap.style.setProperty("--lanyard-y", `${y}px`);
    wrap.style.setProperty("--lanyard-angle", `${angle}deg`);
    const width = svg.clientWidth || rootRef.current?.clientWidth || 0;
    const ax = width / 2;
    const bx = ax + x;
    const by = y;
    const c1y = STRAP_START_Y + Math.max(42, (by - STRAP_START_Y) * 0.38);
    const c2x = bx + Math.sin(rad) * STRAP_TANGENT;
    const c2y = by - Math.cos(rad) * STRAP_TANGENT;
    const d = `M ${ax.toFixed(2)} ${STRAP_START_Y} C ${ax.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${bx.toFixed(2)} ${by.toFixed(2)}`;
    strapEdgeRef.current?.setAttribute("d", d);
    strapFaceRef.current?.setAttribute("d", d);
    strapWeaveRef.current?.setAttribute("d", d);
    strapShadeRef.current?.setAttribute("d", d);
    strapTextRef.current?.setAttribute("d", d);
    const shadeGrad = strapShadeGradRef.current;
    if (shadeGrad) {
      shadeGrad.setAttribute("x1", (ax - 13).toFixed(2));
      shadeGrad.setAttribute("x2", (ax + 13).toFixed(2));
    }
  }, []);
  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      const card = cardRef.current;
      if (!root || !card) return;
      const rect = root.getBoundingClientRect();
      const restY = Math.max(0, root.clientHeight - card.offsetHeight - REST_GAP);
      restRef.current = { x: 0, y: restY };
      anchorRef.current = { x: rect.left + rect.width / 2, y: rect.top };
      if (!readyRef.current) {
        const p = physRef.current;
        p.x = 0;
        p.y = restY;
        p.vx = 0;
        p.vy = 0;
        readyRef.current = true;
        setReady(true);
      }
      applyFrame();
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (rootRef.current) observer.observe(rootRef.current);
    if (cardRef.current) observer.observe(cardRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [applyFrame]);
  reactExports.useEffect(() => {
    let frame = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1e3, 1 / 30);
      last = now;
      if (!draggingRef.current) {
        const p = physRef.current;
        const rest = restRef.current;
        const dx = p.x - rest.x;
        const dy = p.y - rest.y;
        const moving = Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05 || Math.abs(p.vx) > 0.05 || Math.abs(p.vy) > 0.05;
        if (moving) {
          p.vx += (-140 * dx - DAMPING * p.vx) * dt;
          p.vy += (-140 * dy - DAMPING * p.vy) * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (Math.abs(p.x - rest.x) < 0.05 && Math.abs(p.y - rest.y) < 0.05 && Math.abs(p.vx) < 0.05 && Math.abs(p.vy) < 0.05) {
            p.x = rest.x;
            p.y = rest.y;
            p.vx = 0;
            p.vy = 0;
          }
          applyFrame();
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [applyFrame]);
  const finishDrag = reactExports.useCallback((event) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setGrabbed(false);
    const p = physRef.current;
    const last = lastPointerRef.current;
    if (!last || performance.now() - last.t > 90) {
      p.vx = 0;
      p.vy = 0;
    } else {
      p.vx = clamp(p.vx, -1200, 1200);
      p.vy = clamp(p.vy, -1200, 1200);
    }
    lastPointerRef.current = null;
    if (event) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
      }
    }
  }, []);
  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    anchorRef.current = { x: rect.left + rect.width / 2, y: rect.top };
    const px = event.clientX - anchorRef.current.x;
    const py = event.clientY - anchorRef.current.y;
    dragOffsetRef.current = {
      x: px - physRef.current.x,
      y: py - physRef.current.y
    };
    lastPointerRef.current = {
      x: physRef.current.x,
      y: physRef.current.y,
      t: performance.now()
    };
    physRef.current.vx = 0;
    physRef.current.vy = 0;
    draggingRef.current = true;
    setGrabbed(true);
    setInteracted(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };
  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    const px = event.clientX - anchorRef.current.x - dragOffsetRef.current.x;
    const py = event.clientY - anchorRef.current.y - dragOffsetRef.current.y;
    const rest = restRef.current;
    const maxX = Math.max(90, rest.y * 0.9 + 40);
    const maxY = rest.y * 1.3 + 90;
    const nextX = clamp(px, -maxX, maxX);
    const nextY = clamp(py, -rest.y * 0.3, maxY);
    const now = performance.now();
    const last = lastPointerRef.current;
    if (last) {
      const dt = Math.max(now - last.t, 8) / 1e3;
      physRef.current.vx = (nextX - last.x) / dt;
      physRef.current.vy = (nextY - last.y) / dt;
    }
    lastPointerRef.current = { x: nextX, y: nextY, t: now };
    physRef.current.x = nextX;
    physRef.current.y = nextY;
    applyFrame();
    event.preventDefault();
  };
  const handlePointerUp = (event) => {
    finishDrag(event);
  };
  const handleLostPointerCapture = () => {
    finishDrag();
  };
  const handleKeyDown = (event) => {
    const step = 18;
    const p = physRef.current;
    let moved = false;
    if (event.key === "ArrowLeft") {
      p.x -= step;
      moved = true;
    } else if (event.key === "ArrowRight") {
      p.x += step;
      moved = true;
    } else if (event.key === "ArrowUp") {
      p.y -= step;
      moved = true;
    } else if (event.key === "ArrowDown") {
      p.y += step;
      moved = true;
    }
    if (moved) {
      event.preventDefault();
      p.vx = 0;
      p.vy = 0;
      setInteracted(true);
      applyFrame();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: rootRef, className: cn("relative h-[540px] w-full sm:h-[600px]", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": "true",
        className: "absolute left-1/2 top-[-10px] z-10 h-5 w-[72px] -translate-x-1/2 rounded-full border border-border bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-surface-2)] shadow-sm"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        ref: svgRef,
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 h-full w-full overflow-visible",
        fill: "none",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "linearGradient",
              {
                ref: strapShadeGradRef,
                id: "lanyard-strap-shade",
                gradientUnits: "userSpaceOnUse",
                x1: "0",
                y1: "0",
                x2: "26",
                y2: "0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#000", stopOpacity: "0.22" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "18%", stopColor: "#000", stopOpacity: "0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "50%", stopColor: "#fff", stopOpacity: "0.16" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "82%", stopColor: "#000", stopOpacity: "0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#000", stopOpacity: "0.22" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "pattern",
              {
                id: "lanyard-weave",
                width: "7",
                height: "7",
                patternUnits: "userSpaceOnUse",
                patternTransform: "rotate(45)",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "line",
                  {
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "7",
                    stroke: "var(--color-primary-foreground)",
                    strokeOpacity: "0.12",
                    strokeWidth: "1.3"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              ref: strapEdgeRef,
              stroke: "var(--color-primary)",
              strokeOpacity: "0.3",
              strokeWidth: "30",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              ref: strapFaceRef,
              stroke: "var(--color-primary)",
              strokeWidth: "26",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              ref: strapShadeRef,
              stroke: "url(#lanyard-strap-shade)",
              strokeWidth: "26",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              ref: strapWeaveRef,
              stroke: "url(#lanyard-weave)",
              strokeWidth: "24",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { ref: strapTextRef, id: "lanyard-text-path", fill: "none", stroke: "none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              fill: "var(--color-primary-foreground)",
              fillOpacity: "0.55",
              fontSize: "8",
              fontWeight: "700",
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              letterSpacing: "1.2",
              dominantBaseline: "central",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("textPath", { href: "#lanyard-text-path", startOffset: "50%", textAnchor: "middle", children: "DENNY KUSUMA PUTRA" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: cardWrapRef,
        className: cn(
          "lanyard-card-wrap absolute left-1/2 top-0 z-20 w-[230px] touch-none select-none rounded-[20px] outline-none sm:w-[272px]",
          grabbed ? "cursor-grabbing" : "cursor-grab",
          ready ? "opacity-100" : "opacity-0",
          "transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
        ),
        role: "group",
        "aria-label": "Kartu profil Denny Kusuma Putra. Tarik kartunya ke segala arah lalu lepaskan.",
        title: "Tarik dan lepaskan kartunya",
        tabIndex: 0,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerUp,
        onLostPointerCapture: handleLostPointerCapture,
        onKeyDown: handleKeyDown,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute left-1/2 top-[-13px] z-30 h-[40px] w-[48px] -translate-x-1/2 overflow-visible",
              viewBox: "0 0 48 40",
              fill: "none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "lanyard-crimp", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#f4f6f9" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "16%", stopColor: "#d9dde4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "46%", stopColor: "#b3b9c4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "52%", stopColor: "#8d94a1" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#c6cbd4" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "lanyard-ring", x1: "0", y1: "0", x2: "1", y2: "1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#eef1f5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "38%", stopColor: "#a9b0bc" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "62%", stopColor: "#6f7684" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#dfe3e9" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("filter", { id: "lanyard-clip-shadow", x: "-60%", y: "-60%", width: "220%", height: "220%", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "feDropShadow",
                    {
                      dx: "0",
                      dy: "2.5",
                      stdDeviation: "2.5",
                      floodColor: "#000",
                      floodOpacity: "0.4"
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { filter: "url(#lanyard-clip-shadow)", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "rect",
                    {
                      x: "9",
                      y: "8",
                      width: "30",
                      height: "12",
                      rx: "3",
                      fill: "url(#lanyard-crimp)",
                      stroke: "#6d7480",
                      strokeWidth: "0.6"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "10", y: "10.4", width: "28", height: "0.9", fill: "#fff", fillOpacity: "0.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "10", y: "13.6", width: "28", height: "0.7", fill: "#000", fillOpacity: "0.22" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "10", y: "16.6", width: "28", height: "0.7", fill: "#000", fillOpacity: "0.18" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "10", y: "18.2", width: "28", height: "0.9", fill: "#fff", fillOpacity: "0.22" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("g", { filter: "url(#lanyard-clip-shadow)", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: "24",
                    cy: "28",
                    r: "7.4",
                    stroke: "url(#lanyard-ring)",
                    strokeWidth: "3.2",
                    fill: "none"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M 19.2 23.2 A 7.4 7.4 0 0 1 28.8 23.2",
                    stroke: "#fff",
                    strokeOpacity: "0.55",
                    strokeWidth: "0.9",
                    fill: "none",
                    strokeLinecap: "round"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: cardRef,
              className: "lanyard-card relative w-full overflow-hidden rounded-[20px] border border-border bg-[var(--color-surface)] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.55)] ring-1 ring-white/10 dark:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)] dark:ring-white/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "lanyard-slot", "aria-hidden": "true" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 p-2.5 pt-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-xl border border-border/80 bg-[var(--color-background)]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: FotoProfil,
                        alt: "Foto Denny Kusuma Putra",
                        width: 719,
                        height: 1280,
                        draggable: false,
                        className: "aspect-square w-full object-cover"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 top-2 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-white/80 backdrop-blur-sm", children: "ID · 2026" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-2 right-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85", children: "KRSBI-H" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 px-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[17px] font-bold leading-tight text-foreground sm:text-lg", children: "Denny Kusuma Putra" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.08em] text-primary sm:text-[10px]", children: "Web Developer · 3D & Robotics" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2.5 rounded-lg border border-border/80 bg-[var(--color-surface-2)] p-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 shrink-0 overflow-hidden rounded-md border border-border bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: DewoRoboticLogo,
                        alt: "Logo Dewo Robotic UNESA",
                        draggable: false,
                        className: "h-full w-full object-cover"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-[11px] font-semibold text-foreground", children: "Ketua Tim KRSBI-H" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate font-mono text-[9px] text-muted-foreground", children: "Dewo Robotic UNESA · 2026" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2.5 flex items-center justify-between gap-2 px-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lanyard-barcode h-4 flex-1 text-foreground", "aria-hidden": "true" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground", children: "UNESA" })
                  ] })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center gap-1.5 rounded-full border border-border bg-[var(--color-surface)]/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground shadow-sm backdrop-blur transition-opacity duration-300",
          interacted || !ready ? "opacity-0" : "opacity-100"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GripHorizontal, { className: "h-3 w-3 text-primary" }),
          "Tarik kartunya"
        ]
      }
    ) })
  ] });
}
function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col justify-between gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-5 min-w-5 place-items-center rounded border border-primary/35 bg-primary/10 px-1 text-[10px] font-semibold", children: index }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                "aria-hidden": "true",
                className: "h-px w-6 bg-gradient-to-r from-primary/70 to-transparent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: eyebrow })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-display text-2xl font-bold sm:text-5xl", children: title }),
          description ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground", children: description }) : null
        ] }),
        action ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: action }) : null
      ]
    }
  );
}
const categoryMeta = {
  "Web Development": { ext: "web", Icon: Globe, tone: "text-primary" },
  Robotika: { ext: "robot", Icon: Bot, tone: "text-secondary" },
  "UI/UX Design": { ext: "uiux", Icon: PenTool, tone: "text-secondary" }
};
const deckLayout = [
  {
    rest: { x: "34%", y: "6px", rot: "-4deg", scale: "0.99" },
    open: { x: "20%", y: "2px", rot: "-3deg", scale: "1" },
    z: "z-30"
  },
  {
    rest: { x: "0%", y: "-14px", rot: "0deg", scale: "1" },
    open: { x: "0%", y: "-10px", rot: "0deg", scale: "1" },
    z: "z-20"
  },
  {
    rest: { x: "-34%", y: "14px", rot: "4deg", scale: "0.98" },
    open: { x: "-20%", y: "12px", rot: "3deg", scale: "0.99" },
    z: "z-10"
  }
];
function ProjectFileCard({
  project,
  onInspect
}) {
  const { ext, Icon, tone } = categoryMeta[project.category];
  const cover = project.photos[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: () => onInspect(project, 0),
      "aria-label": `Buka detail proyek ${project.title}`,
      className: "group/card relative block w-full text-left focus-visible:outline-none",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-lg border border-border bg-[var(--color-background)] shadow-sm transition-all duration-300 group-hover/card:-translate-y-2 group-hover/card:border-primary/40 group-hover/card:shadow-[0_24px_40px_-24px_rgba(0,0,0,0.5)] group-focus-visible:-translate-y-2 group-focus-visible:border-primary/40 group-focus-visible:ring-2 group-focus-visible:ring-ring", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/10] overflow-hidden", children: [
          cover ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: cover.src,
              alt: cover.alt,
              loading: "lazy",
              className: "h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.04]"
            }
          ) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-x-2 bottom-2 translate-y-2 rounded-md border border-border bg-[var(--color-surface)]/95 p-2.5 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-primary", children: project.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground", children: project.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Expand, { className: "h-3 w-3 text-primary" }),
              "Klik untuk memperbesar"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-[var(--color-surface)] p-3 sm:p-3.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-mono text-[11px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-3.5 w-3.5 shrink-0 ${tone}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate text-foreground", children: [
              project.id,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: tone, children: [
                ".",
                ext
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto shrink-0 text-muted-foreground", children: project.year })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1.5 truncate font-display text-[15px] font-semibold text-foreground", children: project.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 truncate text-xs text-muted-foreground", children: project.role }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5 flex flex-wrap gap-1", children: project.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "rounded border border-border bg-[var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground",
              children: tag
            },
            tag
          )) })
        ] })
      ] })
    }
  );
}
function MobileCarousel({
  items,
  onInspect
}) {
  const scrollerRef = reactExports.useRef(null);
  const [active, setActive] = reactExports.useState(0);
  const scrollToIndex = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[index];
    if (!child) return;
    el.scrollTo({
      left: child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
      behavior: "smooth"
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
      const child = node;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    setActive(best);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: scrollerRef,
        onScroll: handleScroll,
        className: "relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        children: items.map((project) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full shrink-0 snap-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectFileCard, { project, onInspect }) }, project.id))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex items-center justify-center gap-1.5", children: items.map((project, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => scrollToIndex(index),
        "aria-label": `Tampilkan proyek ${project.title}`,
        "aria-current": index === active,
        className: `h-1.5 rounded-full transition-all ${index === active ? "w-5 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground"}`
      },
      project.id
    )) })
  ] });
}
function ProjectExplorer({
  items,
  onInspect
}) {
  const [deckOpen, setDeckOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-2xl border border-border bg-[var(--color-surface)] shadow-[var(--shadow-card)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-t-2xl border-b border-border bg-[var(--color-surface-2)]/60 px-4 py-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full border border-border bg-[var(--color-background)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-1 h-3.5 w-px bg-border", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-3.5 w-3.5 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-wide text-muted-foreground", children: "proyek-pilihan" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto hidden font-mono text-[11px] text-muted-foreground lg:inline", children: "Hover untuk detail" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-mono text-[11px] text-muted-foreground lg:hidden", children: [
        "Geser · ",
        items.length,
        " item"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-3 hidden font-mono text-[11px] text-muted-foreground lg:inline", children: [
        items.length,
        " item"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-1.5 pb-6 pt-4 sm:px-2 sm:pt-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "relative grid grid-cols-3 items-start gap-4 pb-3",
          onPointerEnter: () => setDeckOpen(true),
          onPointerLeave: () => setDeckOpen(false),
          onFocus: () => setDeckOpen(true),
          onBlur: (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setDeckOpen(false);
            }
          },
          children: items.map((project, index) => {
            const layout = deckLayout[index % deckLayout.length];
            const pos = deckOpen ? layout.open : layout.rest;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  transform: `translateX(${pos.x}) translateY(${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`
                },
                className: `relative transition-transform duration-500 ease-out will-change-transform hover:z-40 focus-within:z-40 ${layout.z}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectFileCard, { project, onInspect })
              },
              project.id
            );
          })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MobileCarousel, { items, onInspect }) })
    ] })
  ] });
}
function HomePage() {
  const [selectedProject, setSelectedProject] = reactExports.useState(null);
  const featuredProjects = projects.filter((p) => p.featured);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TechTicker, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AboutAndEducation, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Experience, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skills, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedProjects, { items: featuredProjects, onInspect: (project, photoIndex = 0) => setSelectedProject({
      project,
      photoIndex
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ClosingCTA, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectLightbox, { project: selectedProject?.project ?? null, initialIndex: selectedProject?.photoIndex ?? 0, onClose: () => setSelectedProject(null) })
  ] });
}
const heroActionClass = "group inline-flex items-center gap-2.5 rounded-lg border border-border bg-[var(--color-surface)] px-6 py-3 text-[15px] font-medium text-foreground/80 transition-all duration-200 hover:scale-[1.04] hover:border-primary/60 hover:bg-primary/10 hover:text-primary/80 hover:shadow-md";
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-x-clip border-b border-border/70", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 hidden overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-float-slow absolute -left-24 top-6 h-72 w-72 rounded-full bg-primary/[0.045] blur-3xl dark:bg-primary/15" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-float-slow absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-secondary/[0.03] blur-3xl [animation-delay:-4s] dark:bg-secondary/10" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container-base relative py-14 sm:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-[1.25fr_0.9fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-md border border-border bg-[var(--color-surface)] px-3 py-1.5 text-xs text-muted-foreground shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2 items-center justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping-soft absolute h-2 w-2 rounded-full bg-primary/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: "Siap Berkolaborasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "·" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 text-primary" }),
            "Sidoarjo, ID"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl", children: [
          "Denny Kusuma ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-accent", children: "Putra" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-mono text-sm text-primary sm:text-base", children: "Web Developer · 3D Modeling & UI/UX · Ketua Tim KRSBI-H" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg", children: [
          "Mahasiswa Semester 6 Program Studi",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "S1 Teknik Informatika" }),
          " Universitas Negeri Surabaya. Memiliki minat pada",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "UI/UX Design, Web Development, Desain 3D, dan Robotika" }),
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-[340px] lg:ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LanyardCard, {}) })
    ] }) })
  ] });
}
const tickerItems = ["Python", "C++", "JavaScript", "Tailwind CSS", "Figma", "Inventor", "AutoCAD", "Fusion 360", "Git", "3D Modeling", "UI/UX"];
function TechTicker() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": "Keahlian teknis", className: "relative overflow-hidden border-b border-border/70 bg-[var(--color-surface)]/60 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "edge-fade-x overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-marquee flex w-max", children: [0, 1, 2, 3].map((copy) => /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { "aria-hidden": copy !== 0, className: "flex shrink-0 items-center", children: tickerItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary/70", children: "◆" })
  ] }, item)) }, copy)) }) }) });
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { index: "04", eyebrow: "Proyek Pilihan", title: "Proyek", action: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:underline", children: [
      "Semua proyek (",
      projects.length,
      ")",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectExplorer, { items: homeItems, onInspect })
  ] });
}
function AboutAndEducation() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "profil", className: "container-base py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { index: "01", eyebrow: "Tentang Saya", title: "UI/UX Design, Web Development, Desain 3D, dan Robotika" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-6 sm:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm leading-relaxed text-muted-foreground sm:text-base", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "Web Development" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "HTML, JavaScript, dan React untuk aplikasi web UMKM & keuangan." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "3D CAD & Robotika" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Inventor, AutoCAD, Fusion untuk mekanik serta kendali C++/Python." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[var(--color-surface-2)] p-3.5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4 text-secondary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs font-semibold text-foreground", children: "UI/UX Design" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Perancangan antarmuka hingga prototype interaktif di Figma." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-stretch", children: [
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex flex-1 items-start gap-4 p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-secondary/30 bg-secondary/15 text-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-secondary", children: "Prestasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0.5 font-display text-base font-semibold text-foreground", children: "Juara 3 Kompetisi KSTI 2026 — Cabang Humanoid Penalty Kick" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: "Institut Teknologi Sepuluh Nopember (ITS) · 2026" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel flex flex-1 items-start gap-4 p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/15 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-5 w-5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[11px] uppercase tracking-wider text-primary", children: "Sertifikasi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-0.5 font-display text-base font-semibold text-foreground", children: "Red Hat Training — Getting Started with Linux Fundamentals" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-xs text-muted-foreground", children: "RH104 — RHA · Ver. 9.1" })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { index: "02", eyebrow: "Pengalaman Organisasi", title: "Dewo Robotic UNESA — Divisi KRSBI-H" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mt-8 space-y-5 before:absolute before:bottom-3 before:left-3.5 before:top-3 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent", children: experiences.map((exp) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative pl-10", children: [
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container-base py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { index: "03", eyebrow: "Kemampuan & Tools", title: "Tech stack dan keahlian kerja" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-4 md:grid-cols-3", children: skillGroups.map((group) => {
      const Icon = group.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-primary/30 sm:p-6", children: [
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container-base pt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "surface-panel relative overflow-hidden p-6 sm:p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "bg-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_80%_0%,black,transparent)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true", className: "animate-float-slow pointer-events-none absolute -right-12 -top-20 hidden h-56 w-56 rounded-full bg-primary/[0.05] blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center", children: [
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
    ] })
  ] }) });
}
export {
  HomePage as component
};
