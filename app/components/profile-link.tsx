import { motion, useReducedMotion } from "motion/react";
import * as React from "react";
import { Link } from "react-router";

const focusRingClassName =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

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
      className={`hover:underline inline ${focusRingClassName}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.025, transition: { duration: 0.2 } }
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
      className={`hover:underline inline ${focusRingClassName}`}
      to={href}
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.025, transition: { duration: 0.2 } }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
    >
      {children}
    </MotionLink>
  );
};
