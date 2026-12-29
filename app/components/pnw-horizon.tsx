import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export type SkyMode = "dawn" | "day" | "dusk" | "night";

interface SkyPalette {
  label: string;
  skyGradient: string;
  celestialColor: string;
  celestialGlow: string;
  celestialPos: { cx: number; cy: number; r: number };
  isCrescent?: boolean;
  starOpacity: number;
  mistColor: string;
  ridgeFar: string;
  ridgeMid: string;
  ridgeNear: string;
  waterColor: string;
  waterShimmer: string;
}

export const skyPalettes: Record<SkyMode, SkyPalette> = {
  dawn: {
    label: "Dawn",
    skyGradient:
      "linear-gradient(180deg, #1d2744 0%, #48466d 32%, #a66974 64%, #f0b284 100%)",
    celestialColor: "#fff1d6",
    celestialGlow: "rgba(255, 209, 148, 0.65)",
    celestialPos: { cx: 880, cy: 335, r: 46 },
    starOpacity: 0.22,
    mistColor: "rgba(255, 214, 184, 0.34)",
    ridgeFar: "#4d4c6e",
    ridgeMid: "#313350",
    ridgeNear: "#1b1d30",
    waterColor: "#141726",
    waterShimmer: "rgba(255, 201, 148, 0.45)",
  },
  day: {
    label: "Day",
    skyGradient:
      "linear-gradient(180deg, #0c3b66 0%, #1c659c 38%, #4ea0cc 74%, #a8d5e5 100%)",
    celestialColor: "#fffbe8",
    celestialGlow: "rgba(255, 250, 214, 0.55)",
    celestialPos: { cx: 920, cy: 120, r: 34 },
    starOpacity: 0,
    mistColor: "rgba(224, 244, 252, 0.35)",
    ridgeFar: "#447c9e",
    ridgeMid: "#27536e",
    ridgeNear: "#123247",
    waterColor: "#0e2638",
    waterShimmer: "rgba(210, 240, 255, 0.4)",
  },
  dusk: {
    label: "Dusk",
    skyGradient:
      "linear-gradient(180deg, #0e1933 0%, #24385c 36%, #6a4c6b 68%, #d97c54 100%)",
    celestialColor: "#ffd4a3",
    celestialGlow: "rgba(245, 148, 92, 0.58)",
    celestialPos: { cx: 250, cy: 335, r: 42 },
    starOpacity: 0.45,
    mistColor: "rgba(235, 145, 98, 0.28)",
    ridgeFar: "#384162",
    ridgeMid: "#222c46",
    ridgeNear: "#111829",
    waterColor: "#0c1220",
    waterShimmer: "rgba(242, 152, 102, 0.42)",
  },
  night: {
    label: "Night",
    skyGradient:
      "linear-gradient(180deg, #04070f 0%, #0a1428 44%, #132a45 78%, #1f4863 100%)",
    celestialColor: "#eef6ff",
    celestialGlow: "rgba(147, 197, 253, 0.35)",
    celestialPos: { cx: 950, cy: 130, r: 24 },
    isCrescent: true,
    starOpacity: 0.95,
    mistColor: "rgba(122, 184, 201, 0.18)",
    ridgeFar: "#1a3350",
    ridgeMid: "#102238",
    ridgeNear: "#08121f",
    waterColor: "#050b14",
    waterShimmer: "rgba(147, 212, 245, 0.3)",
  },
};

const deterministicStars = Array.from({ length: 64 }, (_, i) => ({
  id: i,
  cx: ((i * 197 + 41) % 1160) + 20,
  cy: ((i * 89 + 17) % 270) + 14,
  r: i % 7 === 0 ? 1.85 : i % 3 === 0 ? 1.25 : 0.85,
  opacity: 0.35 + (i % 5) * 0.14,
}));

interface PnwHorizonProps {
  mode: SkyMode;
  pointerOffset: { x: number; y: number };
}

export function PnwHorizonBackdrop({ mode, pointerOffset }: PnwHorizonProps) {
  const shouldReduceMotion = useReducedMotion();
  const palette = skyPalettes[mode];

  const px = shouldReduceMotion ? 0 : pointerOffset.x;
  const py = shouldReduceMotion ? 0 : pointerOffset.y;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: palette.skyGradient }}
      />

      <svg
        viewBox="0 0 1200 540"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient
            id={`celestial-glow-${mode}`}
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor={palette.celestialGlow} />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <linearGradient id={`mist-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <stop offset="55%" stopColor={palette.mistColor} />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
          <mask id="crescent-moon-mask">
            <rect x="0" y="0" width="1200" height="540" fill="white" />
            <circle
              cx={palette.celestialPos.cx + 9}
              cy={palette.celestialPos.cy - 6}
              r={palette.celestialPos.r * 0.88}
              fill="black"
            />
          </mask>
        </defs>

        {/* Stars */}
        <g
          style={{
            opacity: palette.starOpacity,
            transition: "opacity 600ms ease",
          }}
        >
          {deterministicStars.map((star) => (
            <circle
              key={star.id}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#f8fafc"
              opacity={star.opacity}
            />
          ))}
        </g>

        {/* Sun / Crescent Moon */}
        <g
          style={{
            transform: `translate3d(${px * -8}px, ${py * -5}px, 0)`,
            transition: "transform 300ms ease-out",
          }}
        >
          <circle
            cx={palette.celestialPos.cx}
            cy={palette.celestialPos.cy}
            r={palette.celestialPos.r * 4.2}
            fill={`url(#celestial-glow-${mode})`}
          />
          <circle
            cx={palette.celestialPos.cx}
            cy={palette.celestialPos.cy}
            r={palette.celestialPos.r}
            fill={palette.celestialColor}
            mask={palette.isCrescent ? "url(#crescent-moon-mask)" : undefined}
            opacity="0.95"
          />
        </g>

        {/* Far Cascade Range (Rainier dome silhouette) */}
        <path
          d="M-40 430 L110 355 L210 375 L340 295 L420 330 L565 268 L630 264 L695 292 L820 250 L930 318 L1065 275 L1240 360 L1240 540 L-40 540 Z"
          fill={palette.ridgeFar}
          style={{
            transform: `translate3d(${px * -10}px, ${py * -3}px, 0)`,
            transition: "fill 600ms ease, transform 300ms ease-out",
          }}
        />

        {/* Atmospheric valley mist */}
        <rect
          x="0"
          y="305"
          width="1200"
          height="145"
          fill={`url(#mist-${mode})`}
        />

        {/* Mid Olympic Ridge */}
        <path
          d="M-40 455 L95 385 L220 412 L370 342 L515 398 L655 348 L790 388 L955 330 L1115 392 L1240 358 L1240 540 L-40 540 Z"
          fill={palette.ridgeMid}
          style={{
            transform: `translate3d(${px * -16}px, ${py * -4}px, 0)`,
            transition: "fill 600ms ease, transform 300ms ease-out",
          }}
        />

        {/* Near Evergreen Ridge */}
        <path
          d="M-40 480 L80 438 L175 456 L295 408 L430 448 L590 422 L735 458 L890 410 L1040 446 L1240 414 L1240 540 L-40 540 Z"
          fill={palette.ridgeNear}
          style={{
            transform: `translate3d(${px * -24}px, ${py * -5}px, 0)`,
            transition: "fill 600ms ease, transform 300ms ease-out",
          }}
        />

        {/* Puget Sound waterline & reflection */}
        <rect
          x="0"
          y="482"
          width="1200"
          height="60"
          fill={palette.waterColor}
          style={{ transition: "fill 600ms ease" }}
        />
        <g
          opacity="0.95"
          style={{
            transform: `translate3d(${px * -6}px, 0, 0)`,
            transition: "transform 300ms ease-out",
          }}
        >
          <rect
            x={palette.celestialPos.cx - 88}
            y="494"
            width="176"
            height="2.5"
            rx="1.25"
            fill={palette.waterShimmer}
          />
          <rect
            x={palette.celestialPos.cx - 58}
            y="506"
            width="116"
            height="2"
            rx="1"
            fill={palette.waterShimmer}
          />
          <rect
            x={palette.celestialPos.cx - 30}
            y="518"
            width="60"
            height="2"
            rx="1"
            fill={palette.waterShimmer}
          />
        </g>
      </svg>

      {/* Directional readability scrim that keeps sky colors vivid */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/45 via-[#070b14]/15 to-transparent" />
    </div>
  );
}

export function useSeattleClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}
