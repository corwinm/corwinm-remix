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
  { rel: "icon", type: "image/png", href: "/apple-touch-icon.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="view-transition" content="same-origin" />
        <Meta />
        <Links />
      </head>
      <body
        ref={(body) => {
          body?.setAttribute("data-hydrated", "");
        }}
        className="dark:bg-stone-800 dark:text-white font-sans"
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
    <section className="mx-auto max-w-lg py-20 text-center">
      <p className="font-mono text-indigo-600 dark:text-indigo-300">
        Error {status}
      </p>
      <h1 className="mt-3 text-4xl font-bold">{errorTitle(error)}</h1>
      <p className="my-6">
        {status === 404
          ? "This page may have moved or the link may be incorrect."
          : "We couldn’t load this page. Please try again later."}
      </p>
      <Link className="font-semibold underline underline-offset-4" to="/">
        Back to home
      </Link>
    </section>
  );
}
