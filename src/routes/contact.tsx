import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageSquare } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak — Denny Kusuma Putra" },
      {
        name: "description",
        content:
          "Hubungi Denny Kusuma Putra melalui Email, Instagram, LinkedIn, GitHub, atau WhatsApp.",
      },
      { property: "og:title", content: "Kontak — Denny Kusuma Putra" },
      {
        property: "og:description",
        content: "Mari berkolaborasi — email, sosial media, dan WhatsApp.",
      },
    ],
  }),
  component: ContactPage,
});

type Channel = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  hint: string;
  copyValue?: string;
};

const channels: Channel[] = [
  {
    label: "Email",
    value: "dedeeny99@gmail.com",
    href: "mailto:dedeeny99@gmail.com",
    hint: "Utama untuk lamaran magang & formal",
    copyValue: "dedeeny99@gmail.com",
    icon: <Mail className="h-5 w-5" />,
  },
  {
    label: "WhatsApp",
    value: "+62 857-4896-8950",
    href: "https://wa.me/6285748968950",
    hint: "Balasan cepat di jam kerja",
    copyValue: "+6285748968950",
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    label: "LinkedIn",
    value: "denny-kusuma-putra",
    href: "https://www.linkedin.com/in/denny-kusuma-putra-080a55408",
    hint: "Profil & jaringan profesional",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5ZM9 9.5h3.8v1.6h.1c.5-1 1.9-2 3.9-2 4.1 0 4.9 2.7 4.9 6.2V21h-4v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6V21H10V9.5Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "DennyKusumaP",
    href: "https://github.com/DennyKusumaP",
    hint: "Source code proyek & repositori",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    value: "@dennykp_",
    href: "https://instagram.com/dennykp_",
    hint: "Aktivitas harian & dokumentasi",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Lokasi",
    value: "Waru, Sidoarjo, Jawa Timur",
    href: "https://maps.app.goo.gl/nwg4L3TRiADZqKG3A",
    hint: "Wisma Tropodo, Jl. Citarum BH-18",
    icon: <MapPin className="h-5 w-5" />,
  },
];

function ContactPage() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border/70">
        <div
          aria-hidden="true"
          className="bg-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-16 -top-24 hidden h-72 w-72 rounded-full bg-secondary/[0.04] blur-3xl dark:block dark:bg-secondary/10"
        />
        <div className="container-base relative py-14 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-4 hidden select-none font-display text-8xl font-normal leading-none tracking-tight text-foreground/[0.01] lg:block"
          >
            
          </span>
          <p className="font-mono text-sm uppercase tracking-widest text-primary/70">Kontak</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Mari terhubung &amp; berdiskusi
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground/70 sm:text-base">
            Terbuka untuk kesempatan magang, kolaborasi pengembangan Web, UI/UX, maupun proyek
            robotika. Pilih kanal yang paling nyaman untuk menghubungi saya.
          </p>
        </div>
      </section>

      <section className="container-base py-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {channels.map((channel) => {
            const isMail = channel.href.startsWith("mailto:");
            const isCopied = copiedLabel === channel.label;

            return (
              <div
                key={channel.label}
                className="surface-panel flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-border bg-[var(--color-surface-2)] text-primary">
                    {channel.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      {channel.label}
                    </p>
                    <p className="mt-1 truncate font-display text-base font-semibold text-foreground">
                      {channel.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{channel.hint}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
                  {channel.copyValue ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(channel.label, channel.copyValue!)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-primary" />
                          <span className="text-primary">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground">Tautan langsung</span>
                  )}

                  <a
                    href={channel.href}
                    {...(!isMail ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline"
                  >
                    Buka
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
