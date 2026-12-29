import { buildRobotsTxt } from "~/lib/feeds";
import { siteOrigin } from "~/lib/seo";

export function loader() {
  return new Response(buildRobotsTxt(siteOrigin), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "s-maxage=3600, stale-while-revalidate=86400, stale-if-error=604800",
    },
  });
}
