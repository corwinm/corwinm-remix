import { type FunctionComponent } from "react";
import { Link, useLocation, useMatches } from "react-router";
import { dispatchCommandBarToggle } from "./vim-statusline";

type HeaderProps = {
  siteTitle: string;
};

type DataWithTitleOrPath = {
  title?: string;
  path?: string;
};

const navLinks = [
  { label: "About", href: "/#about", isRouter: false },
  { label: "Work", href: "/#projects", isRouter: false },
  { label: "Experience", href: "/#experience", isRouter: false },
  { label: "Writing", href: "/blog", isRouter: true },
  { label: "Resume", href: "/resume", isRouter: true },
] as const;

const Header: FunctionComponent<HeaderProps> = ({ siteTitle = `` }) => {
  const matches = useMatches();
  const location = useLocation();
  const title =
    (
      [...matches]
        .reverse()
        .find((match) => (match.loaderData as DataWithTitleOrPath)?.title)
        ?.loaderData as DataWithTitleOrPath
    )?.title ?? siteTitle;

  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-[#f5f4f0]/88 backdrop-blur-md print:hidden dark:border-white/10 dark:bg-[#0b1018]/88">
      <div
        className={`mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 ${
          isHome ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <Link
          to="/"
          viewTransition
          className="rounded-sm font-serif text-xl font-semibold tracking-tight text-[#11161f] transition-colors hover:text-[#24597a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:text-2xl dark:text-[#eef2f6] dark:hover:text-[#7ab8c9] dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950"
        >
          {title}
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navLinks.map((item) => {
              const className =
                "text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:text-slate-300 dark:hover:text-white";
              return item.isRouter ? (
                <Link
                  key={item.href}
                  to={item.href}
                  viewTransition
                  className={className}
                >
                  {item.label}
                </Link>
              ) : (
                <a key={item.href} href={item.href} className={className}>
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={dispatchCommandBarToggle}
            aria-label="Open command bar"
            className="rounded-full border border-slate-900/15 bg-white/70 px-3 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-[#24597a] hover:text-[#24597a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24597a] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#7ab8c9] dark:hover:text-[#7ab8c9]"
          >
            :cmd
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
