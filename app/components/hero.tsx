import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { publicProfile } from "~/content/profile";
import {
  heroCtaLayoutClassNames,
  heroHeadingLines,
  heroPrimaryCta,
  heroSecondaryCtas,
} from "./hero-content";
import {
  PnwHorizonBackdrop,
  type SkyMode,
  skyPalettes,
  useSeattleClock,
} from "./pnw-horizon";
import ProfileImage from "./profile-image";
import { Button } from "./ui/button";

const skyOrder: SkyMode[] = ["dawn", "day", "dusk", "night"];

const heroLineStyles = [
  "text-white",
  "italic text-[#f6cba0]",
  "text-slate-200/90",
] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [skyMode, setSkyMode] = useState<SkyMode>("dusk");
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const seattleTime = useSeattleClock();

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x, y });
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="relative mt-4 mb-12 overflow-hidden rounded-3xl border border-slate-900/10 text-white shadow-2xl shadow-slate-950/20 md:mt-6 md:mb-16 dark:border-white/10"
    >
      <PnwHorizonBackdrop mode={skyMode} pointerOffset={pointerOffset} />

      <div className="relative z-10 px-6 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 md:px-10 md:py-12 lg:px-14 lg:py-14">
        {/* Top atmospheric bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-xs text-slate-200/90 md:mb-10">
          <span>
            {publicProfile.city}, WA · {publicProfile.jobTitle} at{" "}
            {publicProfile.employer.name}
          </span>
          <div className="flex items-center gap-3">
            <span className="tabular-nums text-slate-200/80">
              {seattleTime ?? "Pacific Time"}
            </span>
          </div>
        </div>

        {/* Dual-pane ready from md (768px — opened foldable!) upward */}
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-10">
          <div className="text-center md:col-span-8 md:text-left">
            <h1 className="font-serif text-[clamp(2.35rem,4.35vw,4.15rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
              {heroHeadingLines.map((line, index) => (
                <motion.span
                  data-motion-entrance=""
                  className={`block pb-1 ${heroLineStyles[index] ?? heroLineStyles[0]}`}
                  initial={{ scale: 1.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: index === 0 ? 0.65 : 0.75,
                          delay: index * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  key={line}
                >
                  <span>{line}</span>
                </motion.span>
              ))}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-100/90 sm:text-lg md:mx-0">
              Architecting frontend platforms, keyboard-first developer tools,
              and human-in-the-loop agentic workflows from the Pacific
              Northwest.
            </p>

            <div className="mt-7 flex justify-center md:mt-8 md:justify-start">
              <motion.div
                data-motion-entrance=""
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: 0.4 }
                }
                className={heroCtaLayoutClassNames.container}
              >
                <Button
                  asChild
                  variant="gradient"
                  className={`${heroCtaLayoutClassNames.primaryButton} bg-white text-[#0b1326] hover:bg-[#f6cba0] hover:text-[#0b1326] dark:bg-white dark:text-[#0b1326] dark:hover:bg-[#f6cba0]`}
                >
                  <a href={heroPrimaryCta.href}>{heroPrimaryCta.label}</a>
                </Button>
                <div className={heroCtaLayoutClassNames.secondaryGroup}>
                  {heroSecondaryCtas.map((cta) => (
                    <Button
                      key={cta.href}
                      asChild
                      variant="outline"
                      className={`${heroCtaLayoutClassNames.secondaryButton} border-white/30 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white/20 hover:text-white dark:border-white/30 dark:bg-white/10 dark:text-white dark:hover:border-white dark:hover:bg-white/20`}
                    >
                      {cta.href.startsWith("/") ? (
                        <Link to={cta.href} viewTransition>
                          {cta.label}
                        </Link>
                      ) : (
                        <a href={cta.href}>{cta.label}</a>
                      )}
                    </Button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <div className="flex flex-col items-center md:col-span-4 md:items-end">
            <div
              className="flex flex-col items-center gap-4 md:items-end"
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      transform: `perspective(900px) rotateY(${pointerOffset.x * 6}deg) rotateX(${pointerOffset.y * -6}deg)`,
                      transition: "transform 240ms ease-out",
                    }
              }
            >
              <ProfileImage />

              {/* Tactile Pacific Northwest Sky Scrubber */}
              <fieldset className="rounded-2xl border border-white/15 bg-black/30 p-1.5 backdrop-blur-md">
                <legend className="sr-only">
                  Pacific Northwest sky atmosphere
                </legend>
                <div className="flex items-center gap-1 font-mono text-[11px]">
                  {skyOrder.map((mode) => {
                    const active = mode === skyMode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSkyMode(mode)}
                        className={`rounded-xl px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          active
                            ? "bg-white font-medium text-[#0b1326]"
                            : "text-slate-200/85 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {skyPalettes[mode].label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
