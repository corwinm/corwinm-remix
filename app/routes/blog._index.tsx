import { ArrowUpRight, Rss } from "lucide-react";
import BookshopEffects from "~/components/bookshop-effects";
import PageBanner from "~/components/page-banner";
import { Link } from "react-router";
import { getBlogPostSummaries } from "~/content/blog";
import { buildMeta, getOriginFromMatches } from "~/lib/seo";
import { type Route } from "./+types/blog._index";

export const meta: Route.MetaFunction = ({ matches }) => [
  ...buildMeta({
    origin: getOriginFromMatches(matches),
    pathname: "/blog",
    title: "Blog - Corwin W. Marsh",
    description:
      "Blog posts by Corwin Marsh about software engineering, developer tooling, and AI-assisted software workflows.",
  }),
];

export async function loader() {
  return getBlogPostSummaries(
    import.meta.glob("./blog.*.mdx", { eager: true }),
  );
}

export default function Index({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageBanner scene="bookshop" effects={<BookshopEffects />}>
        <h1>Blog</h1>
        <p>
          Things I’m building, breaking, learning, and occasionally
          overthinking.
        </p>
        <a href="/rss.xml" className="feed-link">
          <Rss aria-hidden size={16} /> RSS feed
        </a>
      </PageBanner>
      <div className="post-grid site-width">
        {loaderData.map((post) => (
          <Link
            key={post.slug}
            to={post.slug}
            viewTransition
            className="post-card"
          >
            <h2 style={{ viewTransitionName: `blog-title-${post.slug}` }}>
              {post.title}
            </h2>
            {post.cardImage && (
              <img
                src={post.cardImage}
                alt=""
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="post-meta">
              {post.created && (
                <time dateTime={post.created}>{post.displayDate}</time>
              )}
              <ArrowUpRight size={20} aria-hidden />
            </div>
            {post.description && <p>{post.description}</p>}
          </Link>
        ))}
      </div>
    </>
  );
}
