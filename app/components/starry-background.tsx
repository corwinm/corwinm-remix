import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: "indigo" | "sky" | "white";
}

function createStars(width: number, height: number): StarNode[] {
  const count = Math.min(
    95,
    Math.max(48, Math.floor((width * height) / 17000)),
  );
  const tints: StarNode["tint"][] = ["white", "indigo", "sky"];

  return Array.from({ length: count }, (_, index) => {
    const radius = (index % 7 === 0 ? 1.7 : 0.75) + ((index * 19) % 10) * 0.08;
    const speedFactor = 1.4 - radius * 0.35;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.08 * speedFactor,
      vy: (Math.random() - 0.5) * 0.06 * speedFactor,
      radius,
      baseAlpha: 0.25 + Math.random() * 0.55,
      twinkleSpeed: 0.0008 + Math.random() * 0.0014,
      phase: Math.random() * Math.PI * 2,
      tint: tints[index % tints.length] ?? "white",
    };
  });
}

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    let isDark = darkQuery.matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    const drawFrame = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (animate) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.x < -8) star.x = width + 8;
          if (star.x > width + 8) star.x = -8;
          if (star.y < -8) star.y = height + 8;
          if (star.y > height + 8) star.y = -8;
        }

        const twinkle = animate
          ? 0.65 + 0.35 * Math.sin(time * star.twinkleSpeed + star.phase)
          : 0.85;
        const alpha = star.baseAlpha * twinkle * (isDark ? 0.92 : 0.45);

        let fill = isDark
          ? `rgba(226, 232, 240, ${alpha})`
          : `rgba(79, 70, 229, ${alpha})`;
        if (star.tint === "indigo") {
          fill = isDark
            ? `rgba(165, 180, 252, ${alpha})`
            : `rgba(99, 102, 241, ${alpha})`;
        } else if (star.tint === "sky") {
          fill = isDark
            ? `rgba(125, 211, 252, ${alpha})`
            : `rgba(14, 165, 233, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      if (animate && pointer.active) {
        const nearby: StarNode[] = [];
        for (const star of stars) {
          const dx = star.x - pointer.x;
          const dy = star.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 180 * 180) {
            nearby.push(star);
          }
        }

        ctx.lineWidth = 0.8;
        for (let i = 0; i < nearby.length; i++) {
          const a = nearby[i];
          if (!a) continue;

          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          const pAlpha = (1 - pDist / 180) * (isDark ? 0.24 : 0.14);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = isDark
            ? `rgba(125, 211, 252, ${pAlpha})`
            : `rgba(79, 70, 229, ${pAlpha})`;
          ctx.stroke();

          for (let j = i + 1; j < nearby.length; j++) {
            const b = nearby[j];
            if (!b) continue;
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 130) {
              const lineAlpha = (1 - dist / 130) * (isDark ? 0.2 : 0.12);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = isDark
                ? `rgba(165, 180, 252, ${lineAlpha})`
                : `rgba(99, 102, 241, ${lineAlpha})`;
              ctx.stroke();
            }
          }
        }
      }
    };

    const handleColorScheme = (event: MediaQueryListEvent) => {
      isDark = event.matches;
      if (shouldReduceMotion) {
        drawFrame(0, false);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    darkQuery.addEventListener("change", handleColorScheme);

    if (shouldReduceMotion) {
      drawFrame(0, false);
    } else {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerleave", handlePointerLeave);

      const loop = (time: number) => {
        drawFrame(time, true);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      darkQuery.removeEventListener("change", handleColorScheme);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden print:hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-[#f4f7fc] to-slate-100 dark:from-[#060913] dark:via-[#080d1c] dark:to-[#05070f]" />
      <div className="bg-architectural-grid absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_18%,transparent_76%)]" />
      <div className="absolute -top-44 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-radial from-indigo-400/18 via-sky-400/8 to-transparent blur-3xl dark:from-indigo-500/22 dark:via-teal-400/10 dark:to-transparent" />
      <div className="absolute top-[42%] -right-32 h-[28rem] w-[28rem] rounded-full bg-radial from-sky-300/14 via-transparent to-transparent blur-3xl dark:from-sky-500/12" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
