import { Command } from "lucide-react";
import { type FunctionComponent, useEffect, useState } from "react";
import { Link, useLocation, useMatches } from "react-router";
import CommandPalette from "./command-palette";

type HeaderProps = {
  siteTitle: string;
};

type DataWithTitleOrPath = {
  title?: string;
  path?: string;
};

const navLinks = [
  { label: "About", href: "/#about", isRouter: false },
  { label: "Workbench", href: "/#workbench", isRouter: false },
  { label: "Experience", href: "/#experience", isRouter: false },
  { label: "Writing", href: "/blog", isRouter: true },
  { label: "Resume", href: "/resume", isRouter: true },
] as const;

const Header: FunctionComponent<HeaderProps> = ({ siteTitle = `` }) => {
  const matches = useMatches();
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const title =
    (
      [...matches]
        .reverse()
        .find((match) => (match.loaderData as DataWithTitleOrPath)?.title)
        ?.loaderData as DataWithTitleOrPath
    )?.title ?? siteTitle;

  const isHome = location.pathname === "/";

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [location.pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/75 backdrop-blur-xl print:hidden dark:border-slate-800/80 dark:bg-[#060913]/75">
        <div
          className={`mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 ${
            isHome ? "max-w-6xl" : "max-w-4xl"
          }`}
        >
          <Link
            to="/"
            viewTransition
            className="group inline-flex items-center gap-2.5 rounded-md font-display text-xl font-bold tracking-tight text-slate-950 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:text-2xl dark:text-white dark:hover:text-indigo-300 dark:focus-visible:ring-offset-slate-950"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50/90 text-indigo-600 shadow-xs transition-colors group-hover:border-indigo-400/80 group-hover:bg-indigo-100 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 18L9 8l4 6 3-4 5 8H3z" />
                <circle cx="17.5" cy="5.5" r="1" fill="currentColor" />
              </svg>
            </span>
            <span>{title}</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((item) => {
              const linkClass =
                "rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white";
              if (item.isRouter) {
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    viewTransition
                    className={linkClass}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <a key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:border-indigo-400/70 hover:bg-indigo-50/70 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-200 dark:focus-visible:ring-offset-slate-950"
          >
            <Command aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="rounded bg-white/90 px-1.5 py-0.5 text-[10px] text-slate-500 shadow-2xs dark:bg-slate-800 dark:text-slate-300">
              ⌘K
            </kbd>
          </button>
        </div>

        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div
            className="h-full origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-teal-400 transition-transform duration-150"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
};

export default Header;
