import { useMatches } from "react-router";
import Footer from "./footer";
import Header from "./header";

function AppLayout({ children }: { children: React.ReactNode }) {
  const home = useMatches().some((match) => match.id === "routes/_index");
  return (
    <div className="site" id="home">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2 print:hidden"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      {!home && <Footer />}
    </div>
  );
}

export default AppLayout;
