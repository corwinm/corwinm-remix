import { useState } from "react";
import { Link } from "react-router";
import SocialLinks from "./social-links";
import { publicProfile } from "~/content/profile";

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer className="border-t border-slate-900/10 bg-[#eceae3]/80 px-4 pt-10 pb-10 lg:pb-16 print:hidden sm:px-6 dark:border-white/10 dark:bg-[#080c13]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-center md:text-left">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <span className="font-serif text-xl font-semibold text-slate-950 dark:text-white">
              {publicProfile.name}
            </span>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {publicProfile.jobTitle} · {publicProfile.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <Link
              to="/blog"
              viewTransition
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Articles
            </Link>
            <Link
              to="/resume"
              viewTransition
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Resume
            </Link>
            <a
              href="/rss.xml"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="my-4 md:relative md:my-0">
          <SocialLinks />
        </div>

        <span className="text-xs text-slate-500 md:mt-2 dark:text-slate-400">
          All rights reserved © {publicProfile.name} {year}
        </span>
      </div>
    </footer>
  );
}
