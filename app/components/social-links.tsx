import {
  faLinkedin,
  faGithub,
  faFacebook,
  faBluesky,
} from "@fortawesome/free-brands-svg-icons";
import { faExternalLinkSquareAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, useReducedMotion } from "motion/react";
import React from "react";
import { publicProfile } from "~/content/profile";

const focusRingClassName =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950";

const socialItems = [
  {
    link: publicProfile.links.linkedin,
    title: `LinkedIn`,
    icon: faLinkedin,
  },
  {
    link: publicProfile.links.github,
    title: `GitHub`,
    icon: faGithub,
  },
  {
    link: publicProfile.links.bluesky,
    title: `Bluesky`,
    icon: faBluesky,
  },
  {
    link: `https://www.facebook.com/CorwinMarsh`,
    title: `Facebook`,
    icon: faFacebook,
  },
];

const share = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: publicProfile.name,
        text: "Check out Corwin's website!",
        url: window.location.href,
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  } else {
    window.location.href = `mailto:?subject=${encodeURIComponent(
      `${publicProfile.name} website`,
    )}&body=${encodeURIComponent(
      "Check out Corwin's website at: " + window.location.href,
    )}`;
  }
};

const SocialLinks: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <ul>
      {socialItems.map((item) => (
        <li key={item.title}>
          <motion.a
            href={item.link}
            title={item.title}
            aria-label={item.title}
            rel="noopener noreferrer"
            target="_blank"
            className={`${focusRingClassName}`}
            whileHover={
              shouldReduceMotion
                ? undefined
                : { scale: 1.1, transition: { duration: 0.2 } }
            }
            whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
          >
            <FontAwesomeIcon icon={item.icon} size="lg" className="p-0" />
          </motion.a>
        </li>
      ))}
      <li className="share-page">
        <motion.button
          onClick={share}
          title="Share"
          aria-label="Share this page"
          className={`${focusRingClassName}`}
          whileHover={
            shouldReduceMotion
              ? undefined
              : { scale: 1.1, transition: { duration: 0.2 } }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
        >
          <FontAwesomeIcon
            aria-hidden="true"
            icon={faExternalLinkSquareAlt}
            size="lg"
            className="p-0"
          />
        </motion.button>
      </li>
    </ul>
  );
};

export default SocialLinks;
