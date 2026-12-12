import { readdirSync } from "node:fs";
import { index, route, type RouteConfig } from "@react-router/dev/routes";

const blogPosts = readdirSync(new URL("./routes/", import.meta.url))
  .filter((file) => file.startsWith("blog.") && file.endsWith(".mdx"))
  .map((file) =>
    route(file.slice("blog.".length, -".mdx".length), `routes/${file}`),
  );

export default [
  index("routes/_index.tsx"),
  route("blog", "routes/blog.tsx", [
    index("routes/blog._index.tsx"),
    ...blogPosts,
  ]),
  route("resume", "routes/resume.tsx"),
  route("wishlist", "routes/wishlist.tsx"),
  route("robots.txt", "routes/robots[.]txt.ts"),
  route("rss.xml", "routes/rss[.]xml.ts"),
  route("sitemap.xml", "routes/sitemap[.]xml.ts"),
] satisfies RouteConfig;
