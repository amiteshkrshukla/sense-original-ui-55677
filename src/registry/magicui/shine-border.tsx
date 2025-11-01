import React from "react";
import clsx from "clsx";

type ShineBorderProps = {
  children?: React.ReactNode;
  className?: string;
  borderRadius?: string; // e.g., '1rem'
  borderWidth?: number; // px
  duration?: number; // seconds
  shineColor?: string[]; // gradient colors
  animated?: boolean; // rotate gradient
};

export const ShineBorder: React.FC<ShineBorderProps> = ({
  children,
  className,
  borderRadius = "0.75rem",
  borderWidth = 2,
  duration = 6,
  shineColor = ["#A07CFE", "#FE8FB5", "#FFBE7B"],
  animated = false,
}) => {
  const gradient = `conic-gradient(from 0deg, ${shineColor.join(", ")})`;

  return (
    <div
      className={clsx("relative rounded-xl", className)}
      style={{ borderRadius }}
    >
      {/* Animated border */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          padding: borderWidth,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude" as any,
          background: gradient,
          animation: animated ? `magicui-spin ${duration}s linear infinite` : "none",
        }}
      />
      {/* Content container */}
      <div className="relative rounded-[inherit] bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {children}
      </div>
      {/* Keyframes */}
      <style>{`
        @keyframes magicui-spin { to { transform: rotate(1turn); } }
      `}</style>
    </div>
  );
};
