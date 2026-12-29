import { motion, useReducedMotion } from "motion/react";
import ContactSocialLinks from "./contact-social-links";
import LinkHeader from "./link-header";
import ProfileSection from "./profile-section";

const pnwBannerImage = "/pnw-stars-banner.png";

function PnwContactCard() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative overflow-hidden border border-[#161614]/15 bg-[#0f1722] text-[#f2efe9] dark:border-[#f2efe9]/15"
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.25 }}
    >
      <img
        src={pnwBannerImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-75"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-[#0c1118]/60" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-[#0c1118] via-[#0c1118]/70 to-transparent" />

      <div className="relative px-6 py-14 sm:px-12 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h3 className="mb-3 font-serif text-2xl font-normal tracking-tight text-[#f2efe9] sm:text-4xl">
            Find me online
          </h3>
          <p className="mb-9 max-w-lg text-base leading-relaxed text-[#d9d5cc]">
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
      <div className="border-t border-[#161614]/12 pt-16 pb-16 md:pt-24 md:pb-24 dark:border-[#f2efe9]/12">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LinkHeader id="contact">Connect with me</LinkHeader>
          </div>
          <p className="text-base leading-relaxed text-[#5c5b55] lg:col-span-7 dark:text-[#b5b2a8]">
            Want to talk software, developer tools, or AI-assisted workflows?
            I’m easiest to find on LinkedIn or Bluesky.
          </p>
        </div>

        <motion.div
          data-motion-entrance=""
          className="mt-10"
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
