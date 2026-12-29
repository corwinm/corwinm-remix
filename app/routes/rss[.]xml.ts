import { buildRssFeed } from "~/lib/feeds";
import { getBlogPostSummaries } from "~/content/blog";
import { siteOrigin } from "~/lib/seo";

export function loader() {
  const posts = import.meta.glob("./blog.*.mdx", { eager: true });

  return new Response(buildRssFeed(siteOrigin, getBlogPostSummaries(posts)), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "s-maxage=3600, stale-while-revalidate=86400, stale-if-error=604800",
    },
  });
}
