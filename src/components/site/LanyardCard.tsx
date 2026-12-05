import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { GripHorizontal } from "lucide-react";
import FotoProfil from "@/assets/Foto-Profil.jpeg";
import DewoRoboticLogo from "@/assets/Logo-Dewo.png";
import { cn } from "@/lib/utils";

type Point = { x: number; y: number };
type PhysicsState = Point & { vx: number; vy: number };

const REST_GAP = 36;
const SPRING = 140;
const DAMPING = 10;
const MAX_ANGLE = 46;
const STRAP_TANGENT = 64;
const STRAP_START_Y = 8;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function LanyardCard({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const strapEdgeRef = useRef<SVGPathElement | null>(null);
  const strapFaceRef = useRef<SVGPathElement | null>(null);
  const strapWeaveRef = useRef<SVGPathElement | null>(null);
  const strapShadeRef = useRef<SVGPathElement | null>(null);
  const strapShadeGradRef = useRef<SVGLinearGradientElement | null>(null);
  const strapTextRef = useRef<SVGPathElement | null>(null);

  const physRef = useRef<PhysicsState>({ x: 0, y: 140, vx: 0, vy: 0 });
  const restRef = useRef<Point>({ x: 0, y: 140 });
  const anchorRef = useRef<Point>({ x: 0, y: 0 });
  const dragOffsetRef = useRef<Point>({ x: 0, y: 0 });
  const lastPointerRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const draggingRef = useRef(false);
  const readyRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [grabbed, setGrabbed] = useState(false);
  const [interacted, setInteracted] = useState(false);

  const applyFrame = useCallback(() => {
    const wrap = cardWrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    const { x, y } = physRef.current;
    const angle = clamp(-Math.atan2(x, Math.max(y, 1)) * (180 / Math.PI), -MAX_ANGLE, MAX_ANGLE);
    const rad = (angle * Math.PI) / 180;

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

  useEffect(() => {
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;

      if (!draggingRef.current) {
        const p = physRef.current;
        const rest = restRef.current;
        const dx = p.x - rest.x;
        const dy = p.y - rest.y;
        const moving =
          Math.abs(dx) > 0.05 ||
          Math.abs(dy) > 0.05 ||
          Math.abs(p.vx) > 0.05 ||
          Math.abs(p.vy) > 0.05;

        if (moving) {
          p.vx += (-SPRING * dx - DAMPING * p.vx) * dt;
          p.vy += (-SPRING * dy - DAMPING * p.vy) * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (
            Math.abs(p.x - rest.x) < 0.05 &&
            Math.abs(p.y - rest.y) < 0.05 &&
            Math.abs(p.vx) < 0.05 &&
            Math.abs(p.vy) < 0.05
          ) {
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

  const finishDrag = useCallback((event?: ReactPointerEvent<HTMLDivElement>) => {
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
        // pointer may already be released
      }
    }
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const root = rootRef.current;
    if (!root) return;

    const rect = root.getBoundingClientRect();
    anchorRef.current = { x: rect.left + rect.width / 2, y: rect.top };

    const px = event.clientX - anchorRef.current.x;
    const py = event.clientY - anchorRef.current.y;
    dragOffsetRef.current = {
      x: px - physRef.current.x,
      y: py - physRef.current.y,
    };
    lastPointerRef.current = {
      x: physRef.current.x,
      y: physRef.current.y,
      t: performance.now(),
    };
    physRef.current.vx = 0;
    physRef.current.vy = 0;
    draggingRef.current = true;
    setGrabbed(true);
    setInteracted(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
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
      const dt = Math.max(now - last.t, 8) / 1000;
      physRef.current.vx = (nextX - last.x) / dt;
      physRef.current.vy = (nextY - last.y) / dt;
    }
    lastPointerRef.current = { x: nextX, y: nextY, t: now };
    physRef.current.x = nextX;
    physRef.current.y = nextY;
    applyFrame();
    event.preventDefault();
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    finishDrag(event);
  };

  const handleLostPointerCapture = () => {
    finishDrag();
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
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

  return (
    <div ref={rootRef} className={cn("relative h-[540px] w-full sm:h-[600px]", className)}>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-10px] z-10 h-5 w-[72px] -translate-x-1/2 rounded-full border border-border bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-surface-2)] shadow-sm"
      />

      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient
            ref={strapShadeGradRef}
            id="lanyard-strap-shade"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="26"
            y2="0"
          >
            <stop offset="0%" stopColor="#000" stopOpacity="0.22" />
            <stop offset="18%" stopColor="#000" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.16" />
            <stop offset="82%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
          </linearGradient>
          <pattern
            id="lanyard-weave"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="7"
              stroke="var(--color-primary-foreground)"
              strokeOpacity="0.12"
              strokeWidth="1.3"
            />
          </pattern>
        </defs>
        <path
          ref={strapEdgeRef}
          stroke="var(--color-primary)"
          strokeOpacity="0.3"
          strokeWidth="30"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={strapFaceRef}
          stroke="var(--color-primary)"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={strapShadeRef}
          stroke="url(#lanyard-strap-shade)"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          ref={strapWeaveRef}
          stroke="url(#lanyard-weave)"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path ref={strapTextRef} id="lanyard-text-path" fill="none" stroke="none" />
        <text
          fill="var(--color-primary-foreground)"
          fillOpacity="0.55"
          fontSize="8"
          fontWeight="700"
          fontFamily='"JetBrains Mono", ui-monospace, monospace'
          letterSpacing="1.2"
          dominantBaseline="central"
        >
          <textPath href="#lanyard-text-path" startOffset="50%" textAnchor="middle">
            DENNY KUSUMA PUTRA
          </textPath>
        </text>
      </svg>

      <div
        ref={cardWrapRef}
        className={cn(
          "lanyard-card-wrap absolute left-1/2 top-0 z-20 w-[230px] touch-none select-none rounded-[20px] outline-none sm:w-[272px]",
          grabbed ? "cursor-grabbing" : "cursor-grab",
          ready ? "opacity-100" : "opacity-0",
          "transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]",
        )}
        role="group"
        aria-label="Kartu profil Denny Kusuma Putra. Tarik kartunya ke segala arah lalu lepaskan."
        title="Tarik dan lepaskan kartunya"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handleLostPointerCapture}
        onKeyDown={handleKeyDown}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-13px] z-30 h-[40px] w-[48px] -translate-x-1/2 overflow-visible"
          viewBox="0 0 48 40"
          fill="none"
        >
          <defs>
            <linearGradient id="lanyard-crimp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f4f6f9" />
              <stop offset="16%" stopColor="#d9dde4" />
              <stop offset="46%" stopColor="#b3b9c4" />
              <stop offset="52%" stopColor="#8d94a1" />
              <stop offset="100%" stopColor="#c6cbd4" />
            </linearGradient>
            <linearGradient id="lanyard-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eef1f5" />
              <stop offset="38%" stopColor="#a9b0bc" />
              <stop offset="62%" stopColor="#6f7684" />
              <stop offset="100%" stopColor="#dfe3e9" />
            </linearGradient>
            <filter id="lanyard-clip-shadow" x="-60%" y="-60%" width="220%" height="220%">
              <feDropShadow
                dx="0"
                dy="2.5"
                stdDeviation="2.5"
                floodColor="#000"
                floodOpacity="0.4"
              />
            </filter>
          </defs>
          <g filter="url(#lanyard-clip-shadow)">
            <rect
              x="9"
              y="8"
              width="30"
              height="12"
              rx="3"
              fill="url(#lanyard-crimp)"
              stroke="#6d7480"
              strokeWidth="0.6"
            />
            <rect x="10" y="10.4" width="28" height="0.9" fill="#fff" fillOpacity="0.5" />
            <rect x="10" y="13.6" width="28" height="0.7" fill="#000" fillOpacity="0.22" />
            <rect x="10" y="16.6" width="28" height="0.7" fill="#000" fillOpacity="0.18" />
            <rect x="10" y="18.2" width="28" height="0.9" fill="#fff" fillOpacity="0.22" />
          </g>
          <g filter="url(#lanyard-clip-shadow)">
            <circle
              cx="24"
              cy="28"
              r="7.4"
              stroke="url(#lanyard-ring)"
              strokeWidth="3.2"
              fill="none"
            />
          </g>
          <path
            d="M 19.2 23.2 A 7.4 7.4 0 0 1 28.8 23.2"
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="round"
          />
        </svg>

        <div
          ref={cardRef}
          className="lanyard-card relative w-full overflow-hidden rounded-[20px] border border-border bg-[var(--color-surface)] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.55)] ring-1 ring-white/10 dark:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)] dark:ring-white/5"
        >
          <span className="lanyard-slot" aria-hidden="true" />
          <div className="relative z-10 p-2.5 pt-6">
            <div className="relative overflow-hidden rounded-xl border border-border/80 bg-[var(--color-background)]">
              <img
                src={FotoProfil}
                alt="Foto Denny Kusuma Putra"
                width={719}
                height={1280}
                draggable={false}
                className="aspect-square w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute left-2 top-2 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-white/80 backdrop-blur-sm">
                ID · 2026
              </span>
              <span className="absolute bottom-2 right-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
                KRSBI-H
              </span>
            </div>

            <div className="mt-3 px-1">
              <p className="font-display text-[17px] font-bold leading-tight text-foreground sm:text-lg">
                Denny Kusuma Putra
              </p>
              <p className="mt-1 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.08em] text-primary sm:text-[10px]">
                Web Developer · 3D &amp; Robotics
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-border/80 bg-[var(--color-surface-2)] p-2.5">
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-md border border-border bg-background">
                <img
                  src={DewoRoboticLogo}
                  alt="Logo Dewo Robotic UNESA"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-foreground">
                  Ketua Tim KRSBI-H
                </p>
                <p className="truncate font-mono text-[9px] text-muted-foreground">
                  Dewo Robotic UNESA · 2026
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
              <div className="lanyard-barcode h-4 flex-1 text-foreground" aria-hidden="true" />
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
                UNESA
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border border-border bg-[var(--color-surface)]/90 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground shadow-sm backdrop-blur transition-opacity duration-300",
            interacted || !ready ? "opacity-0" : "opacity-100",
          )}
        >
          <GripHorizontal className="h-3 w-3 text-primary" />
          Tarik kartunya
        </span>
      </div>
    </div>
  );
}
