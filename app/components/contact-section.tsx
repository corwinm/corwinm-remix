import { useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { publicProfile } from "~/content/profile";
import LinkHeader from "./link-header";
import { ProfileLink } from "./profile-link";

export default function ContactSection() {
  const [year] = useState(() => new Date().getFullYear());
  return (
    <footer className="home-section home-contact">
      <img src="/campfire.svg" width={54} height={54} alt="" />
      <LinkHeader id="contact">Get in touch</LinkHeader>
      <p>
        Working on a developer tool or trying out coding agents? I’d love to
        hear what you’re building.
      </p>
      <div className="home-links">
        <ProfileLink href={publicProfile.links.linkedin}>
          LinkedIn <ArrowUpRight aria-hidden size={16} />
        </ProfileLink>
        <ProfileLink href={publicProfile.links.bluesky}>
          Bluesky <ArrowUpRight aria-hidden size={16} />
        </ProfileLink>
        <ProfileLink href={publicProfile.links.github}>
          GitHub <ArrowUpRight aria-hidden size={16} />
        </ProfileLink>
      </div>
      <div className="home-colophon">
        <span>
          © {year} {publicProfile.name}
        </span>
        <a href="#home">
          Back to top <ArrowUp aria-hidden size={15} />
        </a>
      </div>
    </footer>
  );
}
