import React, { useEffect, useRef } from "react";
import clsx from "clsx";

interface WavyBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  colors?: string[];
  waveCount?: number;
  speed?: number;
}

export function WavyBackground({
  className,
  children,
  colors = ["#2563eb20", "#22c55e20", "#a855f720"],
  waveCount = 3,
  speed = 0.8,
}: WavyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    const waves = Array.from({ length: waveCount }).map((_, i) => ({
      amplitude: 20 + i * 10,
      wavelength: 120 + i * 40,
      phase: i * Math.PI * 0.33,
      color: colors[i % colors.length],
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      waves.forEach((w) => {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 1) {
          const y =
            height / 2 +
            Math.sin((x + w.phase + t * speed * 60) / w.wavelength) * w.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // fill gradient below each wave subtly
        const grad = ctx.createLinearGradient(0, height / 2, 0, height);
        grad.addColorStop(0, w.color);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fill();

        w.phase += 0.5; // slight drift per frame
      });
    };

    const loop = (time: number) => {
      draw(time / 1000);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [colors, speed, waveCount]);

  return (
    <div className={clsx("relative w-full", className)}>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black" aria-hidden />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 px-4 py-8">{children}</div>
    </div>
  );
}
