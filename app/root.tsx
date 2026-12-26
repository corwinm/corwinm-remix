import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  type MetaFunction,
  type LoaderFunctionArgs,
  type LinksFunction,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import styles from "./app.css?url";
import AppLayout from "./components/layout";
import { buildMeta } from "./lib/seo";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },
  { rel: "icon", type: "image/png", href: "/apple-touch-icon.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => [
  ...buildMeta({ origin: loaderData?.origin }),
];

export const loader = async ({ request }: LoaderFunctionArgs) => {
  return {
    origin: new URL(request.url).origin,
  };
};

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
      <body className="dark:bg-stone-800 dark:text-white font-sans">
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
