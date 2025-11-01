import React from "react";
import { cn } from "@/lib/utils";

export type HoverCardItem = {
  title: string;
  description?: string;
  link?: string;
  className?: string;
};

type HoverEffectProps = {
  items: HoverCardItem[];
  className?: string;
};

export function HoverEffect({ items, className }: HoverEffectProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-6", className)}>
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.link ?? undefined}
          className={cn(
            "group relative block rounded-2xl border border-border bg-card p-6",
            "transition-all duration-300 ease-out",
            "hover:-translate-y-1 hover:shadow-xl",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            item.className,
          )}
        >
          {/* subtle spotlight */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(600px circle at var(--x,50%) var(--y,50%), hsl(var(--primary)/0.08), transparent 40%)",
            }}
          />

          <div className="relative z-10">
            <div className="text-3xl font-bold">{item.title}</div>
            {item.description && (
              <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

// optional mouse position CSS vars for spotlight
export function withSpotlightHandlers<T extends React.HTMLAttributes<HTMLElement>>(
  props: T,
): T {
  const onMouseMove: React.MouseEventHandler<HTMLElement> = (e) => {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };
  return { ...props, onMouseMove };
}
