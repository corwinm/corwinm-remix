import { motion, useReducedMotion } from "motion/react";
import ContactSocialLinks from "./contact-social-links";
import LinkHeader from "./link-header";
import ProfileSection from "./profile-section";

const pnwBannerImage = "/pnw-stars-banner.png";

function PnwContactCard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-slate-900/15 bg-[#0a1220] text-white shadow-xl dark:border-white/12"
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
      <div className="absolute inset-0 bg-[#08101c]/58" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-[#08101c] via-[#08101c]/70 to-transparent" />

      <div className="relative px-6 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h3 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Find me online
          </h3>
          <p className="mb-8 max-w-lg text-base leading-relaxed text-slate-200">
            I’m always up for a good conversation about building useful things.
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
      <div className="border-t border-slate-900/10 pt-14 pb-12 md:pt-20 md:pb-16 dark:border-white/10">
        <div className="grid items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <LinkHeader id="contact">Connect with me</LinkHeader>
          </div>
          <p className="text-base leading-relaxed text-slate-600 md:col-span-7 dark:text-slate-300">
            Want to talk software, developer tools, or AI-assisted workflows?
            I’m easiest to find on LinkedIn or Bluesky.
          </p>
        </div>

        <motion.div
          data-motion-entrance=""
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
          viewport={{ once: true }}
        >
          <PnwContactCard />
        </motion.div>
      </div>
    </ProfileSection>
  );
}
