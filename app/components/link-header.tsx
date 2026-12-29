import { motion, useReducedMotion } from "motion/react";
import { type ReactNode } from "react";

type LinkHeaderProps = {
  id: string;
  children: ReactNode;
  eyebrow?: string;
  align?: "center" | "left";
};

export default function LinkHeader({
  id,
  children,
  eyebrow,
  align = "center",
}: LinkHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={
        align === "left"
          ? "pt-24 text-left md:pt-28"
          : "pt-24 text-center md:pt-28"
      }
    >
      {eyebrow ? (
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-300">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl md:text-5xl dark:text-white"
        id={id}
      >
        <motion.a
          className="group inline-flex items-baseline gap-2 rounded-sm hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:hover:text-indigo-300 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950"
          href={`#${id}`}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { scale: 1.03, transition: { duration: 0.2 } }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
        >
          <span>{children}</span>
          <span
            aria-hidden="true"
            className="font-mono text-xl font-normal text-indigo-400/0 transition-colors group-hover:text-indigo-500/70 dark:group-hover:text-indigo-300/70"
          >
            #
          </span>
        </motion.a>
      </h2>
    </div>
  );
}
