import React, { useState } from "react";
import clsx from "clsx";

export type FocusCard = {
  title: string;
  src: string;
  subtitle?: string;
};

export function FocusCards({ cards }: { cards: FocusCard[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const fallbackSrc =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
         <defs>
           <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
             <stop offset="0%" stop-color="%23e5e7eb"/>
             <stop offset="100%" stop-color="%23d1d5db"/>
           </linearGradient>
         </defs>
         <rect width="100%" height="100%" fill="url(%23g)"/>
       </svg>`
    );

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={clsx(
              "relative h-64 rounded-xl overflow-hidden transition-all duration-300",
              hovered === idx && "scale-[1.02] shadow-2xl z-10",
              hovered !== null && hovered !== idx && "opacity-60 blur-[1px]"
            )}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={card.src}
              alt={card.title}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                if (img.src !== fallbackSrc) {
                  img.src = fallbackSrc;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-lg font-semibold drop-shadow">{card.title}</h3>
              {card.subtitle && (
                <p className="text-white/80 text-sm mt-1 drop-shadow">{card.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
