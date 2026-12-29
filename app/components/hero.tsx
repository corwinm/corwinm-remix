import { ArrowDownRight, Sparkles, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { publicProfile } from "~/content/profile";
import {
  dispatchWorkbenchSelect,
  type WorkbenchToolId,
} from "./command-palette";
import {
  heroCtaLayoutClassNames,
  heroHeadingLines,
  heroPrimaryCta,
  heroSecondaryCtas,
} from "./hero-content";
import ProfileImage from "./profile-image";
import { Button } from "./ui/button";

const heroLineStyles = [
  "text-slate-950 dark:text-white",
  "bg-linear-to-r from-indigo-600 via-sky-500 to-teal-500 bg-clip-text text-transparent dark:from-indigo-300 dark:via-sky-300 dark:to-teal-300",
  "text-slate-500 dark:text-slate-400",
] as const;

const quickTools: { id: WorkbenchToolId; label: string; state: string }[] = [
  { id: "oil-code", label: "oil.code", state: "buffer" },
  { id: "arashi", label: "arashi", state: "worktree" },
  { id: "tmux", label: "tmux-agents", state: "live" },
  { id: "pi", label: "pi-ext", state: "4 active" },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const handleQuickToolClick = (toolId: WorkbenchToolId) => {
    dispatchWorkbenchSelect(toolId);
    document
      .getElementById("workbench")
      ?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="relative pt-8 pb-6 md:pt-14 md:pb-12">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="text-center md:text-left lg:col-span-7">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1.5 font-mono text-xs text-slate-600 shadow-xs backdrop-blur-md md:justify-start dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>
              {publicProfile.city}, WA · {publicProfile.jobTitle} @{" "}
              {publicProfile.employer.name}
            </span>
            <span
              aria-hidden="true"
              className="hidden text-slate-300 sm:inline dark:text-slate-700"
            >
              |
            </span>
            <span className="hidden text-slate-400 sm:inline dark:text-slate-500">
              47.61°N 122.33°W
            </span>
          </div>

          <h1 className="font-display text-5xl leading-[1.03] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            {heroHeadingLines.map((line, index) => (
              <motion.span
                data-motion-entrance=""
                className={`block pb-1.5 ${heroLineStyles[index] ?? heroLineStyles[0]}`}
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

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 md:mx-0 md:text-xl dark:text-slate-300">
            Architecting resilient frontend platforms, keyboard-first developer
            tools, and reviewable AI-assisted workflows from the Pacific
            Northwest.
          </p>

          <div className="mt-8 flex justify-center md:mt-10 md:justify-start">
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
                className={heroCtaLayoutClassNames.primaryButton}
              >
                <a href={heroPrimaryCta.href}>{heroPrimaryCta.label}</a>
              </Button>
              <div className={heroCtaLayoutClassNames.secondaryGroup}>
                {heroSecondaryCtas.map((cta) => (
                  <Button
                    key={cta.href}
                    asChild
                    variant="outline"
                    className={heroCtaLayoutClassNames.secondaryButton}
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

          <p className="mt-5 hidden items-center gap-2 font-mono text-xs text-slate-500 md:inline-flex dark:text-slate-400">
            <Sparkles
              aria-hidden="true"
              className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-300"
            />
            <span>
              Interactive workbench below — or press{" "}
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                ⌘K
              </kbd>{" "}
              anywhere
            </span>
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="observatory-card relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-6 backdrop-blur-xl sm:p-7 dark:border-slate-800/90 dark:bg-slate-900/65">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 180"
              fill="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full opacity-20 dark:opacity-25"
              preserveAspectRatio="none"
            >
              <path
                d="M0 150 L62 102 L120 132 L195 66 L268 124 L330 88 L400 138 L400 180 L0 180 Z"
                className="fill-indigo-500/35 dark:fill-indigo-400/25"
              />
              <path
                d="M0 165 L85 126 L160 148 L242 98 L315 136 L400 112 L400 180 L0 180 Z"
                className="fill-sky-500/30 dark:fill-teal-400/20"
              />
            </svg>

            <div className="relative flex items-center justify-between border-b border-slate-200/80 pb-4 font-mono text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Terminal
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-300"
                />
                pnw-observatory :: profile
              </span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                since 2014
              </span>
            </div>

            <div className="relative my-6">
              <ProfileImage />
            </div>

            <div className="relative space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    10+
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Yrs Shipped
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    100+
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Org Scale
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    4
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    OSS Tools
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-950 p-3 text-left text-slate-100 dark:border-slate-800 dark:bg-black/60">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>interactive workbench</span>
                  <span className="inline-flex items-center gap-1 text-sky-300">
                    try live
                    <ArrowDownRight aria-hidden="true" className="h-3 w-3" />
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {quickTools.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handleQuickToolClick(tool.id)}
                      className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-indigo-400/70 hover:bg-indigo-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span className="truncate">{tool.label}</span>
                      <span className="text-[10px] text-emerald-400">
                        {tool.state}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
