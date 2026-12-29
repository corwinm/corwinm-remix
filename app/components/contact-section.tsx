import { motion, useReducedMotion } from "motion/react";
import { publicProfile } from "~/content/profile";
import ContactSocialLinks from "./contact-social-links";
import LinkHeader from "./link-header";
import ProfileSection from "./profile-section";

const pnwBannerImage = "/pnw-stars-banner.png";

function PnwContactCard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-slate-950 text-white shadow-2xl shadow-slate-950/40"
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.25 }}
    >
      <img
        src={pnwBannerImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-slate-950 via-slate-950/75 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-radial from-sky-400/25 via-indigo-400/10 to-transparent blur-2xl"
      />

      <div className="relative px-6 py-12 sm:px-12 sm:py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="mb-4 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs text-sky-200 backdrop-blur-md">
            {publicProfile.location} · 47.61°N 122.33°W
          </p>
          <h3 className="mb-3 bg-linear-to-r from-white via-sky-200 to-indigo-200 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
            Find me online
          </h3>
          <p className="mb-9 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
            I’m always up for a good conversation about building useful things,
            frontend architecture, developer tools, or practical AI workflows.
          </p>
          <ContactSocialLinks />
        </div>
      </div>
    </motion.div>
  );
}

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <ProfileSection>
      <LinkHeader id="contact" eyebrow="05 / Horizon">
        Connect with me
      </LinkHeader>
      <div className="mt-12 pb-6">
        <motion.div
          data-motion-entrance=""
          className="mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="mx-auto mb-10 max-w-2xl text-center text-base text-slate-600 sm:text-lg dark:text-slate-400">
            Want to talk software, developer tools, or AI-assisted workflows?
            I’m easiest to find on LinkedIn or Bluesky.
          </p>

          <PnwContactCard />
        </motion.div>
      </div>
    </ProfileSection>
  );
}
