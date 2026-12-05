import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Judul bagian dengan nomor indeks, garis aksen, dan slot aksi opsional. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end",
        className,
      )}
    >
      <div>
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-primary">
          <span className="grid h-5 min-w-5 place-items-center rounded border border-primary/35 bg-primary/10 px-1 text-[10px] font-semibold">
            {index}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-primary/70 to-transparent"
          />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold sm:text-5xl">{title}</h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
