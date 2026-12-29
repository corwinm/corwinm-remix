import { useState } from "react";
import { Link } from "react-router";
import SocialLinks from "./social-links";
import { publicProfile } from "~/content/profile";

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer className="border-t border-[#161614]/10 bg-[#f0ede6]/80 px-4 pt-12 pb-16 print:hidden sm:px-6 dark:border-[#f2efe9]/10 dark:bg-[#0d0d0c]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-center md:text-left">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <span className="font-serif text-2xl text-[#161614] dark:text-[#f2efe9]">
              {publicProfile.name}
            </span>
            <p className="mt-1 text-sm text-[#5c5b55] dark:text-[#9a978e]">
              {publicProfile.jobTitle} · {publicProfile.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#5c5b55] dark:text-[#9a978e]">
            <Link
              to="/blog"
              viewTransition
              className="transition-colors hover:text-[#161614] dark:hover:text-[#f2efe9]"
            >
              Articles
            </Link>
            <Link
              to="/resume"
              viewTransition
              className="transition-colors hover:text-[#161614] dark:hover:text-[#f2efe9]"
            >
              Resume
            </Link>
            <a
              href="/rss.xml"
              className="transition-colors hover:text-[#161614] dark:hover:text-[#f2efe9]"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="my-4 md:relative md:my-0">
          <SocialLinks />
        </div>

        <span className="text-xs text-[#5c5b55] md:mt-2 dark:text-[#9a978e]">
          All rights reserved © {publicProfile.name} {year}
        </span>
      </div>
    </footer>
  );
}
