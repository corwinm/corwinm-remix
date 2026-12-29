import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { publicProfile } from "~/content/profile";
import {
  heroCtaLayoutClassNames,
  heroHeadingLines,
  heroPrimaryCta,
  heroSecondaryCtas,
} from "./hero-content";
import ProfileImage from "./profile-image";
import { Button } from "./ui/button";

const heroLineStyles = [
  "text-[#161614] dark:text-[#f2efe9]",
  "italic text-[#2b5c73] dark:text-[#7ab8c9]",
  "text-[#5c5b55] dark:text-[#9a978e]",
] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#161614]/10 pb-3 font-mono text-xs text-[#5c5b55] dark:border-[#f2efe9]/10 dark:text-[#9a978e]">
        <span>
          {publicProfile.city}, WA — {publicProfile.jobTitle} at{" "}
          {publicProfile.employer.name}
        </span>
        <span>Software since 2014</span>
      </div>

      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="text-center md:text-left lg:col-span-8">
          <h1 className="font-serif text-[clamp(3.3rem,7.8vw,6.4rem)] leading-[0.95] font-normal tracking-[-0.025em]">
            {heroHeadingLines.map((line, index) => (
              <motion.span
                data-motion-entrance=""
                className={`block ${heroLineStyles[index] ?? heroLineStyles[0]}`}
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
        </div>

        <div className="flex flex-col items-center md:items-start lg:col-span-4 lg:items-end">
          <figure className="flex flex-col items-center md:items-start lg:items-end">
            <ProfileImage />
            <figcaption className="mt-3 font-mono text-[11px] text-[#5c5b55] dark:text-[#9a978e]">
              {publicProfile.name} · {publicProfile.location}
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mt-12 grid items-center gap-8 border-t border-[#161614]/12 pt-8 md:mt-16 lg:grid-cols-12 dark:border-[#f2efe9]/12">
        <p className="text-center text-lg leading-relaxed text-[#5c5b55] md:text-left lg:col-span-6 dark:text-[#b5b2a8]">
          Designing resilient frontend platforms, keyboard-first developer
          tools, and reviewable AI-assisted engineering workflows.
        </p>

        <div className="flex justify-center md:justify-start lg:col-span-6 lg:justify-end">
          <motion.div
            data-motion-entrance=""
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.4 }
            }
            className={`${heroCtaLayoutClassNames.container} lg:justify-end`}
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
      </div>
    </section>
  );
}
