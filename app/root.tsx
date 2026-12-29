import displayFont from "@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2?url";
import siteStyles from "./site.css?url";
import PageBanner from "./components/page-banner";
import { ArrowLeft } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  type MetaFunction,
  type LinksFunction,
  isRouteErrorResponse,
  Link,
  useRouteError,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import styles from "./app.css?url";
import AppLayout from "./components/layout";
import { buildMeta, siteName, siteOrigin } from "./lib/seo";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },

  {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    href: displayFont,
    crossOrigin: "anonymous",
  },
  { rel: "stylesheet", href: siteStyles },

  { rel: "icon", type: "image/svg+xml", href: "/campfire.svg" },
  { rel: "apple-touch-icon", href: "/campfire-192.png" },
  {
    rel: "alternate",
    type: "application/rss+xml",
    title: `${siteName} - Blog`,
    href: "/rss.xml",
  },
  { rel: "manifest", href: "/site.webmanifest" },
];

export const meta: MetaFunction<typeof loader> = ({ loaderData, error }) =>
  error
    ? [{ title: errorTitle(error) }, { name: "robots", content: "noindex" }]
    : [...buildMeta({ origin: loaderData?.origin })];

export function loader() {
  return { origin: siteOrigin };
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#050c20" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="view-transition" content="same-origin" />
        <Meta />
        <Links />
      </head>
      <body
        ref={(body) => {
          body?.setAttribute("data-hydrated", "");
        }}
        className="font-sans"
      >
        <AppLayout>{children}</AppLayout>
        <ScrollRestoration />
        <Scripts />
        <SpeedInsights />
        <Analytics
          mode={import.meta.env.PROD ? "production" : "development"}
          debug={import.meta.env.DEV}
        />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

function errorTitle(error: unknown) {
  return isRouteErrorResponse(error) && error.status === 404
    ? "Page not found"
    : "Something went wrong";
}

export function ErrorBoundary() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <PageBanner
      scene={status === 404 ? "lost" : "outage"}
      className="error-banner"
    >
      <span className="page-label">Error {status}</span>
      <h1>{errorTitle(error)}</h1>
      <p>
        {status === 404
          ? "This page may have moved or the link may be incorrect."
          : "We couldn’t load this page. Please try again later."}
      </p>
      <Link className="pixel-button" to="/">
        <ArrowLeft aria-hidden size={18} /> Back to home
      </Link>
    </PageBanner>
  );
}
