import { ArrowUp } from "lucide-react";
import { useState } from "react";
import SocialLinks from "./social-links";
import { publicProfile } from "~/content/profile";

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());
  return (
    <footer className="site-footer site-width">
      <span>
        © {year} {publicProfile.name}
      </span>
      <SocialLinks />
      <a href="#home">
        Back to top <ArrowUp aria-hidden size={15} />
      </a>
    </footer>
  );
}
