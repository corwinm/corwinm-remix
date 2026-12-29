import {
  faBluesky,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { publicProfile } from "~/content/profile";
import { Button } from "./ui/button";

const socialItems = [
  {
    link: publicProfile.links.linkedin,
    title: `LinkedIn`,
    icon: faLinkedin,
  },
  {
    link: publicProfile.links.bluesky,
    title: `Bluesky`,
    icon: faBluesky,
  },
  {
    link: publicProfile.links.github,
    title: `GitHub`,
    icon: faGithub,
  },
  {
    link: publicProfile.links.resume,
    title: `Resume`,
    icon: faFilePdf,
  },
];

const ContactSocialLinks: React.FC = () => {
  return (
    <ul className="flex flex-wrap justify-center gap-3.5 sm:gap-4">
      {socialItems.map((item) => (
        <li key={item.title}>
          <Button
            asChild
            variant="outline"
            className="border-white/25 bg-slate-950/60 text-white backdrop-blur-md hover:border-sky-300/80 hover:bg-indigo-500/30 hover:text-white dark:border-white/20 dark:bg-slate-950/60 dark:text-white dark:hover:border-sky-300/80 dark:hover:bg-indigo-500/30"
          >
            <a
              href={item.link}
              title={item.title}
              rel="noopener noreferrer"
              target={item.link.startsWith("http") ? "_blank" : undefined}
            >
              <FontAwesomeIcon
                aria-hidden="true"
                icon={item.icon}
                size="lg"
                className="text-inherit"
              />
              <span>{item.title}</span>
            </a>
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default ContactSocialLinks;
