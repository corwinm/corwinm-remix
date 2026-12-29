import { useLocation } from "react-router";
import Footer from "./footer";
import Header from "./header";
import StarryBackground from "./starry-background";
import VimStatusline from "./vim-statusline";
import { publicProfile } from "~/content/profile";

function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 print:hidden"
      >
        Skip to main content
      </a>
      <Header siteTitle={publicProfile.name} />
      <main
        id="main-content"
        tabIndex={-1}
        className={`mx-auto my-0 mb-16 flex w-full min-w-0 grow flex-col px-4 pb-6 sm:px-6 md:mb-12 print:m-0 print:max-w-none print:p-0 ${
          isHome ? "max-w-6xl" : "max-w-4xl"
        }`}
      >
        <StarryBackground />
        {children}
      </main>
      <Footer />
      <VimStatusline />
    </div>
  );
}

export default AppLayout;
