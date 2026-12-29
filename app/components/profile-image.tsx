import { motion, useReducedMotion } from "motion/react";
import React from "react";
import { publicProfile } from "~/content/profile";

const ProfileImage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-indigo-400/35 dark:border-indigo-300/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-indigo-500/35 via-sky-400/25 to-teal-300/35 blur-md dark:from-indigo-400/30 dark:via-sky-400/20 dark:to-teal-300/25"
      />
      <motion.img
        data-motion-entrance=""
        className="relative z-10 h-56 w-56 rounded-full border-2 border-white/90 object-cover shadow-xl dark:border-slate-800"
        src={publicProfile.displayImagePath}
        width={224}
        height={224}
        alt={`Portrait of ${publicProfile.name}`}
        decoding="async"
        fetchPriority="high"
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
        }
      />
    </div>
  );
};

export default ProfileImage;
