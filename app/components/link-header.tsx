import { motion, useReducedMotion } from "motion/react";
import { type ReactNode } from "react";

type LinkHeaderProps = {
  id: string;
  children: ReactNode;
  align?: "left" | "center";
};

export default function LinkHeader({
  id,
  children,
  align = "left",
}: LinkHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <h2
      className={`font-serif text-4xl font-normal tracking-tight text-[#161614] sm:text-5xl dark:text-[#f2efe9] ${
        align === "center" ? "text-center" : "text-left"
      }`}
      id={id}
    >
      <motion.a
        className="group inline-flex items-baseline gap-2 rounded-sm transition-colors hover:text-[#2b5c73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:hover:text-[#7ab8c9] dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950"
        href={`#${id}`}
        whileHover={
          shouldReduceMotion
            ? undefined
            : { x: 2, transition: { duration: 0.18 } }
        }
        whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="font-mono text-base text-[#161614]/0 transition-colors group-hover:text-[#2b5c73]/70 dark:text-[#f2efe9]/0 dark:group-hover:text-[#7ab8c9]/70"
        >
          #
        </span>
      </motion.a>
    </h2>
  );
}
