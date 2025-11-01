import React, { createContext, useContext, useEffect, useMemo, useRef } from "react";
import clsx from "clsx";

const ScrollCtx = createContext({ velocity: 0 });

type ContainerProps = {
  className?: string;
  children: React.ReactNode;
  minHeight?: number; // px height for the whole strip
};

export function ScrollVelocityContainer({ className, children, minHeight = 40 }: ContainerProps) {
  const lastY = useRef<number | null>(null);
  const lastT = useRef<number | null>(null);
  const velRef = useRef(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const t = performance.now();
      if (lastY.current == null || lastT.current == null) {
        lastY.current = y;
        lastT.current = t;
        return;
      }
      const dy = y - lastY.current;
      const dt = Math.max(1, t - lastT.current);
      // px per second
      const v = (dy / dt) * 1000;
      // ease existing velocity towards new value
      velRef.current = velRef.current * 0.9 + v * 0.1;
      lastY.current = y;
      lastT.current = t;
    };

    const onFrame = () => {
      // natural decay towards 0 when not scrolling
      velRef.current *= 0.96;
      frame.current = requestAnimationFrame(onFrame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frame.current = requestAnimationFrame(onFrame);
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const ctx = useMemo(() => ({ get velocity() { return velRef.current; } }), []);

  return (
    <ScrollCtx.Provider value={{ velocity: (ctx as any).velocity ?? 0 }}>
      <div className={clsx("w-full", className)} style={{ minHeight }}>
        {children}
      </div>
    </ScrollCtx.Provider>
  );
}

type RowProps = {
  baseVelocity?: number; // px/s base speed
  direction?: 1 | -1;
  className?: string;
  children: React.ReactNode;
};

export function ScrollVelocityRow({ baseVelocity = 40, direction = 1, className, children }: RowProps) {
  const { velocity } = useContext(ScrollCtx);
  const ref = useRef<HTMLDivElement | null>(null);
  const t0 = useRef<number | null>(null);
  const x = useRef(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const loop = (t: number) => {
      if (t0.current == null) t0.current = t;
      const dt = (t - t0.current) / 1000; // seconds since last tick
      t0.current = t;
      const scrollBoost = Math.max(-200, Math.min(200, velocity)); // clamp
      const speed = baseVelocity + scrollBoost * 0.25; // influence by scroll
      x.current += (speed * dt) * direction;
      // seamless wrap by translating and resetting at width
      const width = el.scrollWidth / 2; // since we duplicate content
      if (direction === 1 && x.current > width) x.current -= width;
      if (direction === -1 && x.current < -width) x.current += width;
      el.style.transform = `translateX(${x.current * -1}px)`; // move left positive
      frame.current = requestAnimationFrame(loop);
    };
    frame.current = requestAnimationFrame(loop);
    return () => { if (frame.current) cancelAnimationFrame(frame.current); };
  }, [baseVelocity, direction, velocity]);

  return (
    <div className={clsx("relative w-full overflow-hidden select-none", className)}>
      <div ref={ref} className="flex whitespace-nowrap will-change-transform">
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        {/* duplicate to allow seamless wrap */}
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
        <span className="px-12 py-1 opacity-70">{children}</span>
      </div>
    </div>
  );
}
