import { motion, useReducedMotion } from "motion/react";
import React from "react";
import { publicProfile } from "~/content/profile";

const ProfileImage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.img
      data-motion-entrance=""
      className="h-44 w-44 rounded-2xl border-2 border-white/25 object-cover shadow-2xl shadow-black/40 sm:h-52 sm:w-52 md:h-56 md:w-56"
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
  );
};

export default ProfileImage;
