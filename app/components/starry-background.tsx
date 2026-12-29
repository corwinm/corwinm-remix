import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface StarPoint {
  x: number;
  y: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

function seedStars(width: number, height: number): StarPoint[] {
  const count = Math.min(
    64,
    Math.max(28, Math.floor((width * height) / 28000)),
  );
  return Array.from({ length: count }, (_, index) => ({
    x: ((index * 137.508) % 100) * 0.01 * width,
    y: ((index * 73.13) % 100) * 0.01 * height,
    vy: -0.025 - (index % 4) * 0.008,
    radius: index % 9 === 0 ? 1.25 : 0.75,
    alpha: 0.14 + (index % 5) * 0.07,
    phase: index * 0.85,
  }));
}

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    let isDark = darkQuery.matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = seedStars(width, height);
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = seedStars(width, height);
    };

    const draw = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (!isDark) {
        return;
      }

      for (const star of stars) {
        if (animate) {
          star.y += star.vy;
          if (star.y < -4) star.y = height + 4;
        }
        const twinkle = animate
          ? 0.72 + 0.28 * Math.sin(time * 0.0007 + star.phase)
          : 0.85;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 239, 233, ${star.alpha * twinkle})`;
        ctx.fill();
      }
    };

    const onSchemeChange = (event: MediaQueryListEvent) => {
      isDark = event.matches;
      draw(0, false);
    };

    resize();
    window.addEventListener("resize", resize);
    darkQuery.addEventListener("change", onSchemeChange);

    if (shouldReduceMotion) {
      draw(0, false);
    } else {
      const tick = (time: number) => {
        draw(time, true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      darkQuery.removeEventListener("change", onSchemeChange);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden print:hidden"
    >
      <div className="absolute inset-0 bg-[#f5f4f0] dark:bg-[#0b1018]" />
      <div className="absolute inset-x-0 top-0 h-[36rem] bg-gradient-to-b from-[#e8e5dc]/50 via-transparent to-transparent dark:from-[#132033]/50 dark:via-transparent dark:to-transparent" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
