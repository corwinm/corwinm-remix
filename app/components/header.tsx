import { type FunctionComponent } from "react";
import { Link, useLocation, useMatches } from "react-router";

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
    <header className="sticky top-0 z-40 border-b border-[#161614]/10 bg-[#f7f5f0]/88 backdrop-blur-md print:hidden dark:border-[#f2efe9]/10 dark:bg-[#111110]/88">
      <div
        className={`mx-auto flex items-center justify-between gap-6 px-4 py-4 sm:px-6 ${
          isHome ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <Link
          to="/"
          viewTransition
          className="rounded-sm font-serif text-2xl tracking-tight text-[#161614] transition-colors hover:text-[#2b5c73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-[#f2efe9] dark:hover:text-[#7ab8c9] dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-slate-950"
        >
          {title}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const className =
              "text-sm text-[#5c5b55] transition-colors hover:text-[#161614] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:text-[#9a978e] dark:hover:text-[#f2efe9]";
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
      </div>
    </header>
  );
};

export default Header;
