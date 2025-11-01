import React from "react";
import { cn } from "@/lib/utils";
import { FloatingCard } from "@/components/ui/aceternity/FloatingCard";

export type ThreeDImageProps = {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  caption?: string;
  description?: string;
  ctaLeft?: React.ReactNode;
  ctaRight?: React.ReactNode;
  containerClassName?: string;
  bodyClassName?: string;
  imageClassName?: string;
  intensity?: number;
};

export function ThreeDImage({
  src,
  alt,
  width = "100%",
  height = 240,
  caption,
  description,
  ctaLeft,
  ctaRight,
  containerClassName,
  bodyClassName,
  imageClassName,
  intensity = 15,
}: ThreeDImageProps) {
  return (
    <div className={cn("inter-var", containerClassName)}>
      <FloatingCard
        intensity={intensity}
        className={cn(
          "bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]",
          "dark:bg-black dark:border-white/[0.2] border border-black/[0.1] rounded-xl p-6 w-auto",
          bodyClassName,
        )}
      >
        {caption && (
          <div className="text-xl font-bold text-neutral-600 dark:text-white">
            {caption}
          </div>
        )}
        {description && (
          <p className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300">
            {description}
          </p>
        )}
        <div className="w-full mt-4">
          <img
            src={src}
            alt={alt}
            width={typeof width === "number" ? width : undefined}
            height={typeof height === "number" ? height : undefined}
            style={{ width: typeof width === "string" ? width : undefined, height: typeof height === "string" ? height : undefined }}
            className={cn(
              "h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl",
              imageClassName,
            )}
          />
        </div>
        {(ctaLeft || ctaRight) && (
          <div className="flex justify-between items-center mt-6">
            <div className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white">
              {ctaLeft}
            </div>
            <div className="px-4 py-2 rounded-xl text-xs font-bold">
              {ctaRight}
            </div>
          </div>
        )}
      </FloatingCard>
    </div>
  );
}
