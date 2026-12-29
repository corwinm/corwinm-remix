import { motion, useReducedMotion } from "motion/react";
import * as React from "react";
import { Link } from "react-router";

const focusRingClassName =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950";

export const ProfileLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}): React.JSX.Element => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      className={`underline decoration-[#2b5c73]/40 underline-offset-4 hover:decoration-[#2b5c73] text-[#2b5c73] focus:text-[#2b5c73] dark:decoration-[#7ab8c9]/40 dark:hover:decoration-[#7ab8c9] dark:text-[#7ab8c9] dark:focus:text-[#7ab8c9] inline ${focusRingClassName}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.1, transition: { duration: 0.2 } }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
    >
      {children}
    </motion.a>
  );
};

const MotionLink = motion.create(Link);

export const ProfileRouterLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}): React.JSX.Element => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionLink
      className={`underline decoration-[#2b5c73]/40 underline-offset-4 hover:decoration-[#2b5c73] text-[#2b5c73] focus:text-[#2b5c73] dark:decoration-[#7ab8c9]/40 dark:hover:decoration-[#7ab8c9] dark:text-[#7ab8c9] dark:focus:text-[#7ab8c9] inline ${focusRingClassName}`}
      to={href}
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.1, transition: { duration: 0.2 } }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
    >
      {children}
    </MotionLink>
  );
};
