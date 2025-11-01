import React, { useRef } from "react";
import clsx from "clsx";

type MagicCardProps = {
  children: React.ReactNode;
  className?: string;
  gradientColor?: string; // e.g. "#D9D9D955"
  radius?: string; // e.g. "0.75rem"
};

// Simple gradient border card with a soft spotlight that follows the cursor.
export const MagicCard: React.FC<MagicCardProps> = ({
  children,
  className,
  gradientColor = "#D9D9D955",
  radius = "0.75rem",
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={clsx("relative rounded-xl", className)}
      style={{ borderRadius: radius }}
    >
      {/* Border */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          padding: 1,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude" as any,
          background: `linear-gradient(135deg, ${gradientColor}, transparent)`,
        }}
      />
      {/* Soft spotlight that follows cursor */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-8 rounded-[inherit] opacity-60 blur-2xl"
        style={{
          background: `radial-gradient(200px 200px at var(--mx, 50%) var(--my, 50%), ${gradientColor}, transparent 60%)`,
        }}
      />
      {/* Content */}
      <div className="relative rounded-[inherit] bg-background/80 supports-[backdrop-filter]:bg-background/70">
        {children}
      </div>
    </div>
  );
};
