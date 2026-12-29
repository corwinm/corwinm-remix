import { useState } from "react";
import { Link } from "react-router";
import SocialLinks from "./social-links";
import { publicProfile } from "~/content/profile";

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer className="border-t border-slate-200/90 bg-slate-100/80 px-6 py-12 backdrop-blur-md print:hidden dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-center md:text-left">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              {publicProfile.name}
            </span>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              {publicProfile.jobTitle} · {publicProfile.location} · Built with
              React Router
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <Link
              to="/blog"
              viewTransition
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              Articles
            </Link>
            <Link
              to="/resume"
              viewTransition
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              Resume
            </Link>
            <a
              href="/rss.xml"
              className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              RSS
            </a>
          </div>
        </div>

        <div className="my-4 md:relative md:my-0">
          <SocialLinks />
        </div>

        <span className="text-sm text-slate-500 md:mt-2 dark:text-slate-400">
          All rights reserved © {publicProfile.name} {year}
        </span>
      </div>
    </footer>
  );
}
