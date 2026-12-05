import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";
import Foto_Profil from "@/assets/Foto-Profil.jpeg";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/projects", label: "Proyek" },
  { to: "/contact", label: "Kontak" },
] as const;

export function SiteLayout({ children }: { children?: ReactNode }) {
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden dark:block">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary/[0.04] blur-[110px] dark:bg-primary/[0.12]" />
        <div className="absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-secondary/[0.03] blur-[110px] dark:bg-secondary/[0.08]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md">
        <div className="container-base flex h-16 items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src={Foto_Profil}
              alt="Denny Kusuma Putra"
              className="h-9 w-9 rounded-lg border border-border object-cover transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-foreground">
                Denny Kusuma Putra
              </span>
              <span className="hidden font-mono text-[11px] text-muted-foreground sm:block">
                Teknik Informatika · UNESA
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-5">
            <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  activeProps={{
                    className: "border-primary/50 bg-[var(--color-surface-2)] text-foreground",
                  }}
                  inactiveProps={{
                    className:
                      "border-transparent text-muted-foreground hover:text-foreground hover:bg-[var(--color-surface)]",
                  }}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 border-l border-border pl-3 sm:pl-4">
              <ThemeToggle />
              <div className="hidden items-center gap-1 sm:flex">
                <a
                  href="https://github.com/DennyKusumaP"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub DennyKusumaP"
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/denny-kusuma-putra-080a55408"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Denny Kusuma Putra"
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="mailto:dedeeny99@gmail.com"
                  aria-label="Email Denny Kusuma Putra"
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--color-surface)] hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main key={location.pathname} className="animate-page-enter relative z-10 flex-1">
        {children ?? <Outlet />}
      </main>

      <footer className="relative z-10 mt-20 overflow-hidden border-t border-border/80 bg-[var(--color-surface)]/50 py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="bg-dots pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_right,transparent,black,transparent)]"
        />
        <div className="container-base relative flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>
            <p className="font-medium text-foreground">Denny Kusuma Putra</p>
            <p className="mt-0.5 font-mono">
              © {new Date().getFullYear()} · Sidoarjo, Indonesia
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:dedeeny99@gmail.com"
              className="transition-colors hover:text-foreground"
            >
              dedeeny99@gmail.com
            </a>
            <a
              href="https://github.com/DennyKusumaP"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/denny-kusuma-putra-080a55408"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com/dennykp_"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
